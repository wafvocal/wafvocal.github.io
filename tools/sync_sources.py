"""Keeps the case pages' figures and report notebooks in step with the project repos.

Runs nightly in the public repo (workflow "Build log") and can run locally:  python sync_sources.py
For each figure it downloads the repo's current PNG, and only when it changed writes figs/<name>.png and .webp
and fixes the image's width and height in the case pages. Notebooks are re-exported the same way.
Text on the pages (results, numbers, captions) is written by hand and does not change here.
"""
import base64, hashlib, io, json, os, re, subprocess, sys, tempfile, urllib.request

OWNER = "wafvocal"
FIGS = {  # site figure name: (repo, path in the repo)
    "deadlock-pipeline": ("BDCC-Final-Project", "figures/fig02_pipeline.png"),
    "deadlock-umap": ("BDCC-Final-Project", "figures/fig08_umap.png"),
    "deadlock-fight-gap": ("BDCC-Final-Project", "figures/fig12_fight_gap.png"),
    "deadlock-models": ("BDCC-Final-Project", "figures/fig17_models.png"),
    "wikipedia-pipeline": ("wikipedia-clickstream-referral-routes", "figures/fig01_pipeline.png"),
    "wikipedia-routes": ("wikipedia-clickstream-referral-routes", "figures/fig06_route_shares.png"),
    "wikipedia-decomposition": ("wikipedia-clickstream-referral-routes", "figures/fig10_decomposition.png"),
    "coursera-pipeline": ("coursera-next-course-recommender", "figures/fig01_pipeline.png"),
    "coursera-models": ("coursera-next-course-recommender", "figures/fig08_model_comparison.png"),
    "coursera-protocols": ("coursera-next-course-recommender", "figures/fig12_protocols.png"),
    "address-pipeline": ("ph-address-intelligence", "figures/fig01_pipeline.png"),
    "address-real": ("ph-address-intelligence", "figures/fig08_real_addresses.png"),
}
NOTEBOOKS = {  # file in source/: (repo, path, kind)
    "coursera-notebook.html": ("coursera-next-course-recommender", "main.html", "html"),
    "wikipedia-notebook.html": ("wikipedia-clickstream-referral-routes", "main.html", "html"),
    "address-notebook.html": ("ph-address-intelligence", "main.html", "html"),
    "reddit-notebook.html": ("reddit-community-network", "main.ipynb", "ipynb"),
    "pokemon-notebook.html": ("Data-Colloquium-LT-8", "main.ipynb", "ipynb"),
}

def fetch(repo, path):
    url = f"https://raw.githubusercontent.com/{OWNER}/{repo}/HEAD/{path}"
    with urllib.request.urlopen(url, timeout=60) as r:
        return r.read()

def same(a_path, data):
    return os.path.exists(a_path) and hashlib.sha1(open(a_path, "rb").read()).digest() == hashlib.sha1(data).digest()

def sync_figs(pages):
    from PIL import Image
    changed = []
    for name, (repo, path) in FIGS.items():
        try:
            data = fetch(repo, path)
        except Exception as e:
            print(f"skip {name}: {e}"); continue
        png = f"figs/{name}.png"
        if same(png, data):
            continue
        open(png, "wb").write(data)
        im = Image.open(io.BytesIO(data)).convert("RGB")
        im.save(f"figs/{name}.webp", quality=86)
        w, h = im.size
        for p in pages:
            s = open(p, encoding="utf-8").read()
            t = re.sub(rf'(figs/{re.escape(name)}\.webp" width=")\d+(" height=")\d+', rf"\g<1>{w}\g<2>{h}", s)
            if t != s:
                open(p, "w", encoding="utf-8").write(t)
        changed.append(name)
    return changed

def sync_notebooks():
    changed = []
    for out, (repo, path, kind) in NOTEBOOKS.items():
        try:
            data = fetch(repo, path)
        except Exception as e:
            print(f"skip {out}: {e}"); continue
        if kind == "ipynb":
            with tempfile.TemporaryDirectory() as d:
                nb = os.path.join(d, "nb.ipynb"); open(nb, "wb").write(data)
                subprocess.run([sys.executable, "-m", "nbconvert", "--to", "html", "--output-dir", d, nb], check=True, capture_output=True)
                data = open(os.path.join(d, "nb.html"), "rb").read()
            data = data.replace(b'src="figures/', f'src="https://raw.githubusercontent.com/{OWNER}/{repo}/HEAD/figures/'.encode())
        dest = f"source/{out}"
        if same(dest, data):
            continue
        open(dest, "wb").write(data)
        changed.append(out)
    return changed

if __name__ == "__main__":
    pages = [os.path.join("work", f) for f in os.listdir("work") if f.endswith(".html")]
    figs, nbs = sync_figs(pages), sync_notebooks()
    print("figures updated:", ", ".join(figs) or "none")
    print("notebooks updated:", ", ".join(nbs) or "none")
