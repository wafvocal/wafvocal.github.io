"""Downloads whatever PDF sits in the public "Default Resume" Drive folder to resume.pdf.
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
