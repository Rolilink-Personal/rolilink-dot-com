"""Prepare the web viewer from the original two Gamma PowerPoint exports.

Run from the repository root with Python 3, pypdfium2 and Pillow. The matching
print export is the visual reference because Gamma reflows some PPTX slides.
Only public slide content is exported. Speaker notes and file properties stay local.
"""
import json
import posixpath
import sys
from pathlib import Path
from xml.etree import ElementTree as XML
from zipfile import ZipFile

import pypdfium2 as pdfium
from PIL import Image

OUTPUT = Path("public/decks/fundamentos-de-ia")
RELS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"


def read_slides(filename):
    with ZipFile(filename) as deck:
        index = XML.fromstring(deck.read("ppt/presentation.xml"))
        rels = XML.fromstring(deck.read("ppt/_rels/presentation.xml.rels"))
        paths = {rel.attrib["Id"]: rel.attrib["Target"] for rel in rels}
        for ref in index.findall("{*}sldIdLst/{*}sldId"):
            target = paths[ref.attrib[f"{{{RELS}}}id"]]
            path = posixpath.normpath(posixpath.join("ppt", target)).lstrip("/")
            if not path.startswith("ppt/slides/"):
                raise ValueError(f"Unexpected slide path: {path}")
            slide = XML.fromstring(deck.read(path))
            paragraphs = []
            for p in slide.findall(".//{*}txBody/{*}p"):
                line = "".join(node.text or "" for node in p.findall(".//{*}t"))
                if line.strip():
                    paragraphs.append(" ".join(line.split()))
            yield "\n".join(paragraphs)


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: python3 scripts/prepare-course.py part-1.pptx part-2.pptx")
    text = [slide for file in sys.argv[1:] for slide in read_slides(file)]
    pdf = pdfium.PdfDocument(str(OUTPUT) + ".pdf")
    if len(pdf) != len(text) or len(text) != 194:
        raise ValueError("Expected matching exports of all 194 slides")
    OUTPUT.mkdir(exist_ok=True)
    # The single thumbnail sheet avoids requesting 194 images to browse the outline.
    columns = 10
    rows = (len(text) + columns - 1) // columns
    sheet = Image.new("RGB", (columns * 192, rows * 108), "#292c32")
    for index, page in enumerate(pdf):
        bitmap = page.render(scale=1920 / page.get_width())
        image = bitmap.to_pil().convert("RGB")
        image.save(OUTPUT / f"{index + 1}.webp", quality=87)
        sheet.paste(image.resize((192, 108), Image.Resampling.LANCZOS),
                    (index % columns * 192, index // columns * 108))
        bitmap.close()
        page.close()
    pdf.close()
    sheet.save(OUTPUT / "thumbnails.webp", quality=80)
    Path("content/course-slides.json").write_text(
        json.dumps(text, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
