"""Genera el mapa de la región y un equipo inventado.

Uso: python tools/build_map.py CARPETA_GEO
CARPETA_GEO tiene los GeoJSON de la Oficina del Censo: tierra, verde, zip, vias, rutas y
nombres. Las personas son inventadas: nombres sacados al azar de dos listas.
"""

import json
import math
import random
import sys
from pathlib import Path

GEO = Path(sys.argv[1])
SRC = Path(__file__).parent.parent / "src"
WEST, EAST, SOUTH, NORTH = -119.75, -116.75, 33.3, 34.8
SCALE = 1000  # unidades por grado de longitud
MILE = SCALE / (69.17 * math.cos(math.radians(34)))


def merc(lat):
    return math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))


TOP = merc(NORTH)
WIDTH = round((EAST - WEST) * SCALE)
HEIGHT = round((TOP - merc(SOUTH)) * SCALE)


def project(lon, lat):
    return round((lon - WEST) * SCALE), round((TOP - merc(lat)) * SCALE)


def load(name):
    return json.loads((GEO / f"{name}.json").read_text(encoding="utf8"))


def trace(points, closed):
    """Trazo relativo en enteros, sin puntos repetidos ni alineados."""
    pts = []
    for p in (project(*q[:2]) for q in points):
        if pts and p == pts[-1]:
            continue
        if len(pts) > 1:
            (ax, ay), (bx, by) = pts[-2], pts[-1]
            if (bx - ax) * (p[1] - ay) == (by - ay) * (p[0] - ax):
                pts[-1] = p
                continue
        pts.append(p)
    if len(pts) < (3 if closed else 2):
        return ""
    if not any(-60 < x < WIDTH + 60 and -60 < y < HEIGHT + 60 for x, y in pts):
        return ""
    steps = "".join(
        f"{b[0] - a[0]} {b[1] - a[1]} " for a, b in zip(pts, pts[1:], strict=False)
    )
    steps = steps.replace(" -", "-").strip()
    return f"M{pts[0][0]} {pts[0][1]}l{steps}{'z' if closed else ''}"


def shape(geometry):
    kind, c = geometry["type"], geometry["coordinates"]
    if kind == "LineString":
        return trace(c, False)
    if kind == "MultiLineString":
        return "".join(trace(line, False) for line in c)
    polygons = [c] if kind == "Polygon" else c
    return "".join(trace(ring, True) for polygon in polygons for ring in polygon)


def center(d):
    """Centro de la caja del primer contorno: basta para medir distancias."""
    x, y = map(int, d[1:].split("l")[0].split())
    xs, ys = [x], [y]
    body = d.split("l")[1].split("z")[0].replace("-", " -").split()
    for dx, dy in zip(body[::2], body[1::2], strict=False):
        x, y = x + int(dx), y + int(dy)
        xs.append(x)
        ys.append(y)
    return (min(xs) + max(xs)) // 2, (min(ys) + max(ys)) // 2


def joined(features, keep=lambda p: True):
    return "".join(shape(f["geometry"]) for f in features if keep(f["properties"]))


def inside(x, y, margin=0):
    return margin < x < WIDTH - margin and margin < y < HEIGHT - margin


green = load("verde")["features"]
zips = []
for f in load("zip")["features"]:
    d = shape(f["geometry"])
    if d:
        x, y = center(d)
        if inside(x, y):
            zips.append({"zip": f["properties"]["z"], "x": x, "y": y, "d": d})
cities = []
for name, lon, lat, size in load("nombres")["c"]:
    x, y = project(lon, lat)
    if inside(x, y):
        cities.append([name, x, y, size])
routes = []
for name, lon, lat, kind in load("rutas"):
    x, y = project(lon, lat)
    if inside(x, y):
        routes.append([name, x, y, kind])

region = {
    "width": WIDTH,
    "height": HEIGHT,
    "mile": round(MILE, 2),
    "land": joined(load("tierra")["features"]),
    "parks": joined(green, lambda p: p["k"] != "a"),
    "airports": joined(green, lambda p: p["k"] == "a"),
    "roads": joined(load("vias")["features"], lambda p: str(p["t"]) == "1"),
    "zips": zips,
    "cities": cities[:70],
    "routes": routes,
}
out = SRC / "features/staff-map/region.json"
out.write_text(json.dumps(region, separators=(",", ":")), encoding="utf8")

random.seed(10)
FIRST = "Ada Alma Anton Bruno Celia Cora Dario Delia Dora Edith Elio Emil Ezra Fay Flora Gideon Greta Hester Hugo Ida Ines Iris Ivo Jana Joel June Kira Leon Lidia Lucien Mabel Marco Matilde Mina Nadia Noa Nora Odile Opal Otto Paloma Pia Quinn Rafe Renata Rosalind Sami Silas Sofia Tessa Theo Tobias Uma Vera Victor Walt Wren Yara Zeno Zora".split()
LAST = "Abernott Alderwick Ashdown Bellweather Birchall Bramwick Castell Corvane Dunmarsh Elderfin Fairlock Fennimore Fontane Garrick Gladwin Haddock Harkwell Hollins Inchbald Jessamy Kestrel Kingsley Larkspur Linden Lockhart Marlow Merriweather Montrel Nettleford Oakhurst Okonjo Orchard Pemberwick Petrov Quill Ravensdale Redfern Rivas Rookwood Selwick Sorel Stanhope Tarrant Thistle Tran Underhay Vandell Wexcombe Whitlow Winterbourne Yarrow".split()
COUNTS = {"PT": 72, "PTA": 116, "OT": 58, "COTA": 61, "ST": 45}
LA, OC, IE = project(-118.24, 34.02), project(-117.9, 33.78), project(-117.35, 34.0)


def weight(z):
    near = [math.dist((z["x"], z["y"]), p) / 1000 for p in (LA, OC, IE)]
    return math.exp(-near[0] * 5) + 0.35 * math.exp(-near[1] * 6) + 0.45 * math.exp(-near[2] * 6) + 0.012


weights = [weight(z) for z in zips]
used, people = set(), []
for code, count in COUNTS.items():
    for _ in range(count):
        while (name := f"{random.choice(FIRST)} {random.choice(LAST)}") in used:
            pass
        used.add(name)
        home = random.choices(zips, weights)[0]
        x = home["x"] + random.randint(-9, 9)
        y = home["y"] + random.randint(-9, 9)
        city = min(cities, key=lambda c: math.dist(c[1:3], (x, y)))[0]
        miles = random.choice([4, 5, 6, 8, 8, 10, 12, 15])
        people.append([name, code, x, y, miles, int(random.random() < 0.3), city])
random.shuffle(people)
out = SRC / "features/staff-map/people.json"
out.write_text(json.dumps(people, separators=(",", ":")), encoding="utf8")
print(WIDTH, HEIGHT, region["mile"], len(zips), len(people), [c[0] for c in cities[:40]])
