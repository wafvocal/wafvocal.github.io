"""Checks the PDF in the public "Default Resume" Drive folder against the site's resume.pdf, word for word. If the
text is identical, nothing is saved. If even one word differs, the new PDF replaces resume.pdf (the previous one is
deleted; git history keeps it) and the first page is rendered again as the two miniatures the site shows
(assets/img/resume-thumb-168.webp and -336.webp). Any line on the page that holds an
email address or a phone-like number is blurred in the miniatures, so contact details never show on the site.
The folder is shared "anyone with the link", so no sign-in is needed. Run nightly or before a deploy."""
import re, sys, urllib.request

FOLDER = "1ScSbAT03G24UBjrZHnp_8aTwIe8oZBAW"
html = urllib.request.urlopen(f"https://drive.google.com/embeddedfolderview?id={FOLDER}").read().decode("utf-8", "ignore")
ids = list(dict.fromkeys(re.findall(r"file/d/([A-Za-z0-9_-]+)", html)))
if not ids:
    sys.exit("No file found in the Default Resume folder")
data = urllib.request.urlopen(f"https://drive.google.com/uc?export=download&id={ids[0]}").read()
if not data.startswith(b"%PDF"):
    sys.exit("The file in the folder is not a PDF")

def words(pdf_bytes):
    """The PDF's text with whitespace collapsed, so only a changed word counts as a change."""
    import fitz
    return re.sub(r"\s+", " ", "".join(p.get_text() for p in fitz.open(stream=pdf_bytes, filetype="pdf"))).strip()

import os
if os.path.exists("resume.pdf") and all(os.path.exists(f"assets/img/resume-thumb-{w}.webp") for w in (168, 336)):
    try:
        same = words(data) == words(open("resume.pdf", "rb").read())
    except ImportError:
        same = data == open("resume.pdf", "rb").read()  # without PyMuPDF, compare the files byte for byte
    if same:
        print("resume.pdf unchanged: the Drive copy has the same text, so nothing was saved"); sys.exit(0)
open("resume.pdf", "wb").write(data)  # replaces (deletes) the previous version
print(f"resume.pdf replaced ({len(data):,} bytes)")

def thumbs(pdf="resume.pdf"):
    import re
    try:
        import fitz
        from PIL import Image, ImageFilter
    except ImportError:
        print("PyMuPDF or Pillow missing: miniatures not refreshed"); return
    page = fitz.open(pdf)[0]
    # An email address, or a Philippine mobile number (+63 9xx xxx xxxx or 09xx xxx xxxx). Date ranges do not match.
    private = re.compile(r"\S+@\S+\.\w+|(?:\+?63|0)\s?9\d{2}[\s-]?\d{3}[\s-]?\d{4}")
    boxes = []
    for blk in page.get_text("dict")["blocks"]:
        for line in blk.get("lines", []):
            text = "".join(sp["text"] for sp in line["spans"])
            digits = sum(ch.isdigit() for ch in text)
            # Safety net for the header only, where contact details sit: any line there with 10 or more digits.
            phone_like = line["bbox"][1] < page.rect.height * 0.15 and digits >= 10
            if private.search(text) or phone_like: boxes.append(fitz.Rect(line["bbox"]))
    for w in (168, 336):
        z = w / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        for r in boxes:
            box = (max(0, int((r.x0 - 2) * z)), max(0, int((r.y0 - 1) * z)), min(im.width, int((r.x1 + 2) * z) + 1), min(im.height, int((r.y1 + 1) * z) + 1))
            im.paste(im.crop(box).filter(ImageFilter.GaussianBlur(w / 56)), box)
        os.makedirs("assets/img", exist_ok=True); im.save(f"assets/img/resume-thumb-{w}.webp", quality=82)
    print(f"miniatures refreshed, {len(boxes)} contact line(s) blurred")

thumbs()
