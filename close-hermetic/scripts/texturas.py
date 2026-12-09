# Genera las texturas de material de la portada. Ejecutar desde close-hermetic: python3 scripts/texturas.py
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(7)
W = H = 1600
yy, xx = np.mgrid[0:H, 0:W] / H

def up(a, size=(W, H)):
    return np.asarray(Image.fromarray(a.astype(np.float32), 'F').resize(size, Image.BICUBIC))

def fbm(base, octaves, gain=0.5):
    out = np.zeros((H, W), np.float32); amp = 1; tot = 0
    for o in range(octaves):
        n = base * 2 ** o
        out += amp * up(rng.standard_normal((n, n))); tot += amp; amp *= gain
    return out / tot

def blur(a, k=1):
    o = a.copy()
    for _ in range(k):
        o = (o * 4 + np.roll(o, 1, 0) + np.roll(o, -1, 0) + np.roll(o, 1, 1) + np.roll(o, -1, 1)) / 8
    return o

def save(v, tint, name):
    rgb = np.clip(np.stack([v * t for t in tint], -1), 0, 1)
    Image.fromarray((rgb * 255).astype(np.uint8)).save(f'public/texturas/{name}.jpg', quality=82, optimize=True, progressive=True)

# --- Aluminio cepillado ---
v = np.full((H, W), 0.74, np.float32)
v += 0.045 * up(rng.standard_normal((H, W // 90)))        # vetas largas del cepillado
v += 0.025 * up(rng.standard_normal((H, W // 18)))        # vetas medias
v += 0.012 * rng.standard_normal((H, W))                  # grano fino
for _ in range(140):                                      # arañazos sueltos
    y = rng.integers(0, H); x0 = rng.integers(-200, W); L = rng.integers(80, 900)
    v[y, max(x0, 0):min(x0 + L, W)] += rng.choice([-1, 1]) * rng.uniform(0.03, 0.08)
v = blur(v)
v += 0.02 * fbm(3, 3)                                     # irregularidad muy suave
# reflejo anisótropo: bandas de luz perpendiculares al cepillado
v += 0.16 * np.exp(-((xx - 0.30 - 0.18 * yy) / 0.17) ** 2)
v += 0.07 * np.exp(-((xx - 0.86 + 0.10 * yy) / 0.10) ** 2)
v -= 0.09 * np.exp(-((xx - 0.62 - 0.05 * yy) / 0.14) ** 2)
v -= 0.05 * yy
save(v, (0.965, 0.985, 1.02), 'aluminio')

# --- Hierro (acero negro forjado) ---
v = np.full((H, W), 0.17, np.float32)
v += 0.035 * fbm(4, 6, 0.6)                               # nubes suaves de la calamina
flake = fbm(10, 5, 0.6)
m = np.clip((flake - 0.25) / 0.6, 0, 1); m = m * m * (3 - 2 * m)
v += 0.03 * m                                             # zonas algo más claras, sin bordes duros
v += 0.008 * up(rng.standard_normal((H // 3, W // 40)))   # marcas de laminado, muy leves
g = rng.standard_normal((H, W)).astype(np.float32)
v += 0.03 * blur(g, 3) + 0.012 * g                        # grano del metal
pits = (rng.random((H, W)) > 0.9985).astype(np.float32)
v -= 0.12 * blur(pits, 2) * 3                             # picaduras de forja
# luz rasante desde arriba a la izquierda
v *= 0.8 + 0.45 * np.exp(-(((xx - 0.15) / 0.95) ** 2 + ((yy - 0.0) / 0.85) ** 2))
rust = np.clip((fbm(12, 4) - 0.6) / 0.3, 0, 1) * 0.02
rgb = np.stack([v * 0.94 + rust, v * 0.975 + rust * 0.45, v * 1.06], -1)
Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save('public/texturas/hierro.jpg', quality=82, optimize=True, progressive=True)
