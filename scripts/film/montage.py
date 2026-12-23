"""Montage du film d'accueil et du bandeau des avis.

Matière : uniquement le restaurant (photo du comptoir, photos de plats, reels @phoenicia.lille).
Les photos fixes prennent vie par un travelling 2,5D : une carte de profondeur décale chaque plan
selon sa distance, comme une vraie caméra. Rien n'est généré.

    python scripts/film/montage.py <dossier-matière> <dossier-sortie> [accueil|portrait|avis|avis-tel] [--essai]

Dossier-matière attendu : counter.png/.npy, basket.png/.npy, dish/*.png, f/<séquence>/x2/*.jpg, f/salle/in/*.png
"""
import glob
import os
import subprocess
import sys

import cv2
import numpy as np

FPS = 24
FONDU = 14  # 0,6 s
FILET = 6
CHARBON = np.array([0x0E, 0x12, 0x16], "float32") / 255  # BGR

SRC, OUT = sys.argv[1], sys.argv[2]
QUOI = sys.argv[3] if len(sys.argv) > 3 and not sys.argv[3].startswith("--") else "accueil"
ESSAI = "--essai" in sys.argv


def ease(t):
    """Départ et arrivée doux, vitesse presque constante entre les deux."""
    return 0.65 * t + 0.35 * (t * t * (3 - 2 * t))


def lerp(a, b, t):
    return a + (b - a) * t


# ---------- étalonnage commun : chaud, un peu sombre, noirs profonds ----------
def grade(im, rouge=1.0, vert=1.0, bleu=1.0, expo=1.0, sat=0.92, contraste=0.16, vignette=0.22):
    x = im.astype("float32") / 255 * expo
    x[..., 0] *= 0.93 * bleu
    x[..., 1] *= 0.985 * vert
    x[..., 2] *= 1.035 * rouge
    x = np.clip(x, 0, 1.25)
    x = np.where(x > 0.8, 0.8 + 0.2 * np.tanh((x - 0.8) / 0.2), x)  # hautes lumières retenues
    x = lerp(x, x * x * (3 - 2 * x), contraste)
    y = (x @ np.array([0.114, 0.587, 0.299], "float32"))[..., None]
    x = y + (x - y) * sat
    h, w = x.shape[:2]
    if vignette:
        yy, xx = np.mgrid[0:h, 0:w].astype("float32")
        d = ((xx / w - 0.5) ** 2 + (yy / h - 0.5) ** 2) * 2
        x *= (1 - vignette * np.clip(d, 0, 1))[..., None]
    return x


# ---------- travelling 2,5D ----------
class Plan2D5:
    def __init__(self, image, profondeur, W, H, a, b, para=(0, 0), dolly=0.0, foyer=0.45, rot=0.0, **g):
        """a, b = (cx, cy, largeur) du cadre au début et à la fin, en pixels de l'image."""
        self.im = cv2.imread(image)
        h, w = self.im.shape[:2]
        if profondeur:
            d = cv2.resize(np.load(profondeur), (w, h), interpolation=cv2.INTER_LINEAR)
            k = max(3, int(w / 260) | 1)
            d = cv2.dilate(d, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
            self.d = cv2.GaussianBlur(d, (0, 0), w / 700) - foyer
        else:
            self.d = None
        self.W, self.H, self.a, self.b, self.para, self.dolly, self.rot, self.g = W, H, a, b, para, dolly, rot, g

    def __call__(self, t):
        W, H = self.W, self.H
        e = ease(t)
        cx, cy, lw = (lerp(self.a[i], self.b[i], e) for i in range(3))
        k = lw / W
        u, v = np.meshgrid(np.arange(W, dtype="float32") - (W - 1) / 2, np.arange(H, dtype="float32") - (H - 1) / 2)
        if self.rot:
            r = np.deg2rad(self.rot * (e - 0.5))
            u, v = u * np.cos(r) - v * np.sin(r), u * np.sin(r) + v * np.cos(r)
        X, Y = (cx + u * k).astype("float32"), (cy + v * k).astype("float32")
        if self.d is not None:
            s = e - 0.5
            px, py, dz = self.para[0] * s, self.para[1] * s, self.dolly * s
            x, y = X.copy(), Y.copy()
            for _ in range(5):
                D = cv2.remap(self.d, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
                q = 1 / (1 + dz * D)
                x = (cx + (X - px * D - cx) * q).astype("float32")
                y = (cy + (Y - py * D - cy) * q).astype("float32")
            X, Y = x, y
        src = self.im
        if k > 1.35:  # réduction : on filtre d'abord pour éviter le scintillement
            if not hasattr(self, "_fl"):
                self._fl = cv2.GaussianBlur(src, (0, 0), 0.42 * min(self.a[2], self.b[2]) / W)
            src = self._fl
        return grade(cv2.remap(src, X, Y, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101), **self.g)


# ---------- séquences filmées ----------
class Sequence:
    def __init__(self, motif, W, H, boite, debut=0, n=None, va_et_vient=False, glisse=0, **g):
        """boite = (x, y, largeur) du cadre dans l'image source ; hauteur déduite du format W:H."""
        self.f = sorted(glob.glob(motif))[debut:]
        if n:
            self.f = self.f[:n]
        assert self.f, motif
        if va_et_vient:
            self.f = self.f + self.f[-2:0:-1]
        self.W, self.H, self.boite, self.g, self.glisse = W, H, boite, g, glisse

    def __len__(self):
        return len(self.f)

    def at(self, i):
        im = cv2.imread(self.f[i % len(self.f)])
        x, y, w = self.boite
        h = w * self.H / self.W
        y = y + self.glisse * i / len(self.f)
        k = w / self.W
        M = np.float32([[k, 0, x], [0, k, y]])
        if k > 1.35:
            im = cv2.GaussianBlur(im, (0, 0), 0.42 * k)
        o = cv2.warpAffine(im, M, (self.W, self.H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
        flou = cv2.GaussianBlur(o, (0, 0), 1.4)
        return grade(cv2.addWeighted(o, 1.35, flou, -0.35, 0), **self.g)

    def __call__(self, t, n=None):
        return self.at(int(round(t * ((n or len(self.f)) - 1))))


def cote_a_cote(*vues):
    H = vues[0].shape[0]
    f = np.ones((H, FILET, 3), "float32") * CHARBON
    out = [vues[0]]
    for v in vues[1:]:
        out += [f, v]
    return np.concatenate(out, 1)


# ---------- écriture ----------
class Ecran:
    def __init__(self, nom, W, H):
        self.nom, self.i = nom, 0
        os.makedirs(OUT, exist_ok=True)
        self.p = subprocess.Popen(
            ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
             "-an", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "11",
             "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", f"{OUT}/{nom}.mp4"],
            stdin=subprocess.PIPE)

    def __call__(self, x):
        im = (np.clip(x, 0, 1) * 255 + np.random.default_rng(self.i).random(x.shape[:2] + (1,), "float32")).astype("uint8")
        if self.i == 0:
            cv2.imwrite(f"{OUT}/{self.nom}-affiche.png", im)
        self.p.stdin.write(im.tobytes())
        self.i += 1

    def fin(self):
        self.p.stdin.close()
        assert self.p.wait() == 0
        print(self.nom, self.i, "images", round(self.i / FPS, 2), "s", flush=True)


def film(nom, W, H, plans):
    """plans = [(fonction(t)->image, durée en images)]. Fondus enchaînés, boucle comprise."""
    if ESSAI:
        cases = [f(t) for f, _ in plans for t in (0.0, 0.5, 1.0)]
        k = 640 / W
        cases = [cv2.resize(np.clip(c, 0, 1), None, fx=k, fy=k, interpolation=cv2.INTER_AREA) for c in cases]
        lignes = [np.concatenate(cases[i:i + 3], 1) for i in range(0, len(cases), 3)]
        os.makedirs(OUT, exist_ok=True)
        cv2.imwrite(f"{OUT}/{nom}-essai.jpg", (np.concatenate(lignes, 0) * 255).astype("uint8"), [cv2.IMWRITE_JPEG_QUALITY, 88])
        print(nom, "essai", len(plans), "plans")
        return
    e = Ecran(nom, W, H)
    N = len(plans)
    for j, (f, n) in enumerate(plans):
        g, m = plans[(j + 1) % N]
        for i in range(FONDU, n):
            x = f(i / (n - 1))
            r = i - (n - FONDU)
            if r >= 0:
                a = (r + 1) / (FONDU + 1)
                x = lerp(x, g(r / (m - 1)), a * a * (3 - 2 * a))
            e(x)
    e.fin()


def accueil():
    W, H, L = 1920, 1080, 957
    comptoir = Plan2D5(f"{SRC}/counter.png", f"{SRC}/counter.npy", W, H, (1490, 2600, 2900), (1590, 2570, 2560), para=(-64, -20), dolly=0.05, foyer=0.5, expo=0.96, bleu=0.95)
    mains = Sequence(f"{SRC}/f/mains/x2/*.jpg", L, H, (52, 10, 957), debut=16, n=66, expo=0.93, rouge=1.02, bleu=0.93)
    mixte = Sequence(f"{SRC}/f/mixte/x2/*.jpg", L, H, (34, 436, 957), debut=9, n=66, expo=0.95, bleu=0.96)
    panier = Plan2D5(f"{SRC}/basket.png", f"{SRC}/basket.npy", W, H, (1450, 1010, 2820), (1400, 1140, 2380), para=(50, -44), dolly=0.07, foyer=0.45, expo=0.93)
    p = 636
    a = Plan2D5(f"{SRC}/dish/feuilles-de-vignes.png", None, p, H, (900, 960, 960), (960, 900, 860), rot=-5, expo=0.94)
    b = Plan2D5(f"{SRC}/dish/caviar-de-betteraves.png", None, p, H, (1010, 850, 830), (1010, 900, 960), rot=6, expo=0.96)
    c = Plan2D5(f"{SRC}/dish/houmous.png", None, p, H, (1040, 900, 980), (1060, 860, 850), rot=-5, expo=0.93)
    salle = Sequence(f"{SRC}/f/salle-haute/in/*.png", L, H, (61, 40, 957), n=61, expo=0.9, bleu=1.02, contraste=0.3)
    ampoules = Plan2D5(f"{SRC}/counter.png", f"{SRC}/counter.npy", L, H, (1690, 870, 1500), (1680, 830, 1400), para=(40, -18), dolly=0.05, foyer=0.35, expo=0.86, bleu=0.93)
    film("accueil", W, H, [
        (comptoir, 108),
        (lambda t: cote_a_cote(mains(t), mixte(t)), 66),
        (panier, 68),
        (lambda t: cote_a_cote(a(t), b(t), c(t)), 68),
        (lambda t: cote_a_cote(salle(t), ampoules(t)), 61),
    ])


def portrait():
    W, H = 720, 1280
    comptoir = Plan2D5(f"{SRC}/counter.png", f"{SRC}/counter.npy", W, H, (1640, 1880, 1930), (1580, 2080, 1700), para=(-40, -46), dolly=0.05, foyer=0.5, expo=0.96, bleu=0.95)
    mains = Sequence(f"{SRC}/f/mains/x2/*.jpg", W, H, (60, 0, 855), debut=12, n=70, expo=0.93, rouge=1.02, bleu=0.93)
    mixte = Sequence(f"{SRC}/f/mixte/x2/*.jpg", W, H, (110, 0, 855), debut=9, n=66, expo=0.95, bleu=0.96)
    panier = Plan2D5(f"{SRC}/basket.png", f"{SRC}/basket.npy", W, H, (1270, 1130, 1230), (1330, 1180, 1040), para=(36, -36), dolly=0.07, foyer=0.45, expo=0.93)
    salle = Sequence(f"{SRC}/f/salle-haute/in/*.png", W, H, (300, 0, 647), n=61, expo=0.9, bleu=1.02, contraste=0.3)
    film("portrait", W, H, [(comptoir, 104), (mains, 70), (mixte, 66), (panier, 62), (salle, 61)])


def _boucle(seq, n):
    """Séquence de n images qui se referme par un fondu sur sa propre suite."""
    def f(i):
        x = seq.at(i + FONDU)
        r = i - (n - FONDU)
        if r >= 0:
            a = (r + 1) / (FONDU + 1)
            x = lerp(x, seq.at(r), a * a * (3 - 2 * a))
        return x
    return f


def avis():
    L, H, n = 556, 720, 96
    mains = Sequence(f"{SRC}/f/mains/x2/*.jpg", L, H, (0, 90, 880), expo=0.93, rouge=1.02, bleu=0.93, vignette=0.12)
    broch = Sequence(f"{SRC}/f/broch/x2/*.jpg", L, H, (225, 690, 640), n=49, va_et_vient=True, expo=0.95, bleu=0.96, vignette=0.12)
    fatt = Sequence(f"{SRC}/f/fatt/x2/*.jpg", L, H, (300, 610, 700), n=49, va_et_vient=True, expo=0.95, bleu=0.96, vignette=0.12)
    m = _boucle(mains, n)
    e = Ecran("avis", 1680, H)
    for i in range(n):
        e(cote_a_cote(broch.at(i), m(i), fatt.at(i)))
    e.fin()


def avis_tel():
    n = 96
    m = _boucle(Sequence(f"{SRC}/f/mains/x2/*.jpg", 960, 720, (0, 60, 1024), expo=0.93, rouge=1.02, bleu=0.93, vignette=0.12), n)
    e = Ecran("avis-tel", 960, 720)
    for i in range(n):
        e(m(i))
    e.fin()


{"accueil": accueil, "portrait": portrait, "avis": avis, "avis-tel": avis_tel}[QUOI]()
