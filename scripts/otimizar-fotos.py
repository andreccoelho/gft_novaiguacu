"""Gera as fotos do site em AVIF e WebP, em várias larguras.

Uso: python3 scripts/otimizar-fotos.py

Lê os originais em fotos-originais/ (fora de public/, para não irem ao build),
grava em public/imagens/fotos/<nome>-<largura>.{avif,webp} e atualiza
src/data/fotos.json com largura, altura e larguras geradas de cada foto.
Para trocar ou adicionar uma foto, coloque o JPG em fotos-originais/ e rode de novo.
Requer Pillow 11+ (pip install pillow).
"""
import json
from pathlib import Path

from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "fotos-originais"
DESTINO = RAIZ / "public" / "imagens" / "fotos"
MANIFESTO = RAIZ / "src" / "data" / "fotos.json"
LARGURAS = (480, 800, 1200)

DESTINO.mkdir(parents=True, exist_ok=True)
for antigo in DESTINO.glob("*"):
    antigo.unlink()

dados = {}
for arquivo in sorted(ORIGEM.glob("*.jpg")):
    nome = arquivo.stem
    img = ImageOps.exif_transpose(Image.open(arquivo)).convert("RGB")
    larguras = [w for w in LARGURAS if w < img.width] + [min(img.width, LARGURAS[-1])]
    larguras = sorted(set(larguras))
    for w in larguras:
        h = round(img.height * w / img.width)
        menor = img.resize((w, h), Image.LANCZOS)
        menor.save(DESTINO / f"{nome}-{w}.webp", "WEBP", quality=74, method=6)
        menor.save(DESTINO / f"{nome}-{w}.avif", "AVIF", quality=55, speed=4)
    dados[nome] = {"w": img.width, "h": img.height, "larguras": larguras}

MANIFESTO.write_text(json.dumps(dados, indent=2) + "\n", encoding="utf-8")
total = sum(f.stat().st_size for f in DESTINO.glob("*"))
print(f"{len(dados)} fotos, {total // 1024} KB em {DESTINO.relative_to(RAIZ)}")
