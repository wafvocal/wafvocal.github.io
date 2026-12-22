"""Downloads whatever PDF sits in the public "Default Resume" Drive folder to resume.pdf, then renders the first page
as the two miniatures the site shows (resume-thumb-168.webp, resume-thumb-336.webp). Any line on the page that holds an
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
open("resume.pdf", "wb").write(data)
print(f"resume.pdf updated ({len(data):,} bytes)")

def thumbs(pdf="resume.pdf"):
    import re
    try:
        import fitz
        from PIL import Image, ImageFilter
    except ImportError:
        print("PyMuPDF or Pillow missing: miniatures not refreshed"); return
    page = fitz.open(pdf)[0]
    private = re.compile(r"@|\+?\d[\d\s()-]{6,}\d")
    boxes = [fitz.Rect(b[:4]) for b in page.get_text("blocks") if private.search(b[4])]
    for w in (168, 336):
        z = w / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        for r in boxes:
            box = (0, max(0, int((r.y0 - 2) * z)), im.width, min(im.height, int((r.y1 + 2) * z) + 1))
            im.paste(im.crop(box).filter(ImageFilter.GaussianBlur(w / 56)), box)
        im.save(f"resume-thumb-{w}.webp", quality=82)
    print(f"miniatures refreshed, {len(boxes)} contact line(s) blurred")

thumbs()
