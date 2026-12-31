"""Prepara las fotos del sitio: recorta, da a todas el mismo tratamiento (limpio, fresco, con las
sombras hacia el marino de la marca) y las guarda en WebP.

    python tools/grade_photos.py <carpeta con los originales>

Los originales no se guardan en el proyecto. De dónde salen y de quién son: docs/CREDITS.md.
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / 'src' / 'assets' / 'media'
HOME = ROOT / 'src' / 'assets' / 'images' / 'home'

# original, destino, ancho, alto, punto de interés (0 a 1), acercamiento
PHOTOS = [
    ('caregiver-walker', MEDIA / 'therapist-at-home.webp', 1600, 1200, (0.52, 0.5), 1.0),
    ('clinicians-tablet', MEDIA / 'clinic-team.webp', 1600, 1200, (0.5, 0.42), 1.0),
    ('office-coordinator', MEDIA / 'staffing-office.webp', 1600, 1200, (0.42, 0.5), 1.0),
    ('blood-pressure-device', HOME / 'vitals-at-home.webp', 1600, 1100, (0.5, 0.5), 1.0),
    ('weights-therapy', HOME / 'exercise.webp', 1200, 1200, (0.55, 0.55), 1.0),
    ('woman-walker-bedroom', HOME / 'patient-at-home.webp', 1200, 1200, (0.74, 0.55), 1.12),
    ('band-therapy', HOME / 'band.webp', 1200, 900, (0.45, 0.45), 1.0),
    ('standing-up', MEDIA / 'home-visit.webp', 1600, 1200, (0.68, 0.5), 1.0),
    ('arm-exercise', HOME / 'arm-exercise.webp', 1200, 1200, (0.55, 0.45), 1.0),
    ('hallway-walk', HOME / 'hallway-walk.webp', 1200, 1200, (0.55, 0.6), 1.35),
    ('table-talk', HOME / 'table-talk.webp', 1200, 1200, (0.5, 0.6), 1.0),
    ('clinic-corridor', HOME / 'clinic-corridor.webp', 1600, 900, (0.5, 0.62), 1.0),
]

# Marcas de terceros que se ven en la foto: cada renglón de la caja se rellena con el paso
# suave entre lo que hay a su izquierda y a su derecha.
PATCHES = {'office-coordinator': [(388, 362, 482, 516)]}

NAVY = (10, 30, 60)


def crop(image, width, height, focus, zoom):
    """El recorte más grande con la proporción pedida, centrado en el punto de interés."""
    w, h = image.size
    scale = min(w / width, h / height) / zoom
    cw, ch = width * scale, height * scale
    x = min(max(focus[0] * w - cw / 2, 0), w - cw)
    y = min(max(focus[1] * h - ch / 2, 0), h - ch)
    return image.crop((round(x), round(y), round(x + cw), round(y + ch))).resize(
        (width, height), Image.LANCZOS
    )


def curve(value, lift=0, gain=1.0):
    """Contraste suave en S; `lift` aclara solo las sombras."""
    x = value / 255
    s = x * x * (3 - 2 * x)
    y = (x + 0.16 * (s - x)) * gain + lift * (1 - x) ** 2 / 255
    return max(0, min(255, round(y * 255)))


def grade(image):
    red, green, blue = image.split()
    red = red.point([curve(v, lift=2, gain=0.985) for v in range(256)])
    green = green.point([curve(v, lift=5) for v in range(256)])
    blue = blue.point([curve(v, lift=14, gain=1.01) for v in range(256)])
    image = Image.merge('RGB', (red, green, blue))
    image = ImageEnhance.Color(image).enhance(0.9)
    # Bordes un poco más oscuros y marinos: la mirada se queda en el centro.
    edge = Image.radial_gradient('L').resize(image.size).point(lambda v: max(0, v - 96) * 1.1)
    image = Image.composite(Image.blend(image, Image.new('RGB', image.size, NAVY), 0.42), image, edge)
    return image.filter(ImageFilter.UnsharpMask(radius=1.4, percent=45, threshold=2))


def erase(image, box):
    left, top, right, bottom = box
    pixels = image.load()
    for y in range(top, bottom):
        a = [sum(pixels[left - 2 - k, y][c] for k in range(6)) / 6 for c in range(3)]
        b = [sum(pixels[right + 2 + k, y][c] for k in range(6)) / 6 for c in range(3)]
        for x in range(left, right):
            t = (x - left) / (right - left)
            pixels[x, y] = tuple(round(a[c] + (b[c] - a[c]) * t) for c in range(3))
    area = (left - 8, top - 8, right + 8, bottom + 8)
    soft = image.crop(area).filter(ImageFilter.GaussianBlur(2.5))
    mask = Image.new('L', soft.size, 0)
    mask.paste(255, (6, 6, soft.size[0] - 6, soft.size[1] - 6))
    image.paste(soft, area[:2], mask.filter(ImageFilter.GaussianBlur(3)))


def main(folder):
    MEDIA.mkdir(parents=True, exist_ok=True)
    HOME.mkdir(parents=True, exist_ok=True)
    for name, target, width, height, focus, zoom in PHOTOS:
        image = Image.open(Path(folder) / f'{name}.jpg').convert('RGB')
        for box in PATCHES.get(name, []):
            erase(image, box)
        grade(crop(image, width, height, focus, zoom)).save(target, 'WEBP', quality=82, method=6)
        print(f'{target.relative_to(ROOT)}  {width} x {height}  {target.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main(sys.argv[1])
