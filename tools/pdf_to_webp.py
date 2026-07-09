from pathlib import Path
import fitz
from PIL import Image
import json
import shutil
import time

# ------------------------------------
# Настройки
# ------------------------------------

ROOT = Path(__file__).resolve().parent.parent

PDF_FILE = ROOT / "menu" / "menu.pdf"
OUTPUT = ROOT / "images"

ZOOM = 2.2
QUALITY = 82

# ------------------------------------

start = time.time()

print("========== SHINKO MENU BUILDER ==========")

if not PDF_FILE.exists():
    print("Файл menu.pdf не найден.")
    exit()

OUTPUT.mkdir(exist_ok=True)

# очищаем старые изображения

for file in OUTPUT.glob("*.webp"):
    file.unlink()

doc = fitz.open(PDF_FILE)

pages = len(doc)

print(f"Страниц найдено: {pages}")
print()

manifest = {
    "pages": pages,
    "files": []
}

for i, page in enumerate(doc):

    print(f"[{i+1}/{pages}] обработка...")

    matrix = fitz.Matrix(ZOOM, ZOOM)

    pix = page.get_pixmap(matrix=matrix, alpha=False)

    img = Image.frombytes(
        "RGB",
        [pix.width, pix.height],
        pix.samples
    )

    filename = f"page_{i+1:03}.webp"

    img.save(
        OUTPUT / filename,
        "WEBP",
        quality=QUALITY,
        method=6
    )

    manifest["files"].append(filename)

doc.close()

with open(ROOT / "menu.json", "w", encoding="utf-8") as f:
    json.dump(
        manifest,
        f,
        indent=4,
        ensure_ascii=False
    )

elapsed = time.time() - start

print()
print("===================================")
print("Готово.")
print(f"Время: {elapsed:.2f} сек.")
print("===================================")