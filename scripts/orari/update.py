#!/usr/bin/env python3
"""Aggiorna in automatico gli orari di tutte le classi (public/orari.json).

La scuola pubblica gli orari solo come immagini (Orario Facile) su:
  https://cspace.spaggiari.eu/pub/VELG0005/ORARIO/index1.html
Ogni giorno (GitHub Actions, gratis) questo script:
  1. controlla se qualche immagine è cambiata (ETag / Last-Modified);
  2. per le classi cambiate ricava le caselle dai colori (inizio/fine di ogni lezione);
  3. riconosce il testo di ogni casella confrontandone la forma con una libreria di forme
     già note (scripts/orari/refs.json), costruita dalle immagini attuali e dall'orario
     verificato a mano: materie e docenti sono sempre scritti con lo stesso carattere;
  4. pubblica la classe solo se TUTTE le caselle sono state riconosciute con sicurezza,
     altrimenti tiene l'orario vecchio e lo segnala in public/orari-status.json.

Variabili d'ambiente:
  FORCE=1   rielabora tutte le classi anche se non sono cambiate
  DRYRUN=1  non tocca public/orari.json: scrive solo il confronto in scripts/orari/report.json
"""
import io, json, os, re, sys, base64, datetime, urllib.request, urllib.parse
from PIL import Image
import numpy as np

BASE = "https://cspace.spaggiari.eu/pub/VELG0005/ORARIO/"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "public", "orari.json")
STATUS = os.path.join(ROOT, "public", "orari-status.json")
STATE = os.path.join(ROOT, "scripts", "orari", "state.json")
REPORT = os.path.join(ROOT, "scripts", "orari", "report.json")
FORCE = os.environ.get("FORCE") == "1"
DRYRUN = os.environ.get("DRYRUN") == "1"

# Griglia delle immagini di Orario Facile (793x559): 6 giorni x 6 ore.
X0, DX, Y0, DY, NDAY, NROW = 66, 110.9, 98, 55, 6, 6
ST = ["08:05", "09:10", "10:05", "11:15", "12:10", "13:05"]
EN = ["09:10", "10:05", "11:15", "12:10", "13:05", "14:00"]
# Sigle usate nelle immagini -> nome mostrato nell'app.
SUBJ = {"ITALIANO": "Italiano", "INGLESE": "Inglese", "MATEMATICA (sc)": "Matematica", "MATEMATICA (d)": "Matematica",
        "MAT/FISICA": "Matematica/Fisica", "FISICA": "Fisica", "STORIA/FILOSOFIA": "Storia/Filosofia", "SCIENZE": "Scienze",
        "SCIENZE AP1": "Scienze", "SCIENZE AP2": "Scienze", "ITA/LATINO": "Italiano/Latino", "ITA/GEOSTORIA": "Italiano/Geostoria",
        "GEO/STORIA": "Geostoria", "LATINO/GRECO": "Latino/Greco", "LATINO (sc)": "Latino", "LATINO (d)": "Latino", "GRECO": "Greco",
        "DISEGNO": "Disegno", "ARTE": "Arte", "IRC": "IRC", "SCIENZE MOTORIE": "Scienze motorie", "INFORMATICA": "Informatica",
        "TEC": "Tecnologie musicali", "TAC": "Teoria e composizione", "LAB/MUSICALE": "Laboratorio musicale",
        "STORIA MUSICA": "Storia della musica"}
NO_TEACHER = {"LAB/MUSICALE"}
NO_TEACHER_NAMES = {"Laboratorio musicale"}


def get(url, head=False):
    req = urllib.request.Request(urllib.parse.quote(url, safe=":/?=&%"), method="HEAD" if head else "GET",
                                 headers={"User-Agent": "XXVHub-orari/1.0 (+https://xxvhub.pages.dev)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return (r.headers, None) if head else (r.headers, r.read())


REFS = os.path.join(ROOT, "scripts", "orari", "refs.json")


def mask_of(img):
    """Forma del testo della casella (True = inchiostro), ritagliata al minimo rettangolo."""
    a = np.asarray(img.convert("RGB")).astype(np.int16)
    edge = np.concatenate([a[1, :, :], a[-2, :, :], a[:, 1, :], a[:, -2, :]])
    bg = np.median(edge, axis=0)
    m = np.abs(a - bg).sum(axis=2) > 120
    m[:2, :] = m[-2:, :] = False
    m[:, :2] = m[:, -2:] = False
    ys, xs = np.where(m)
    if len(xs) < 15:
        return None
    return m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def pack(m):
    return {"w": int(m.shape[1]), "h": int(m.shape[0]), "b": base64.b64encode(np.packbits(m.flatten()).tobytes()).decode()}


def unpack(r):
    bits = np.unpackbits(np.frombuffer(base64.b64decode(r["b"]), dtype=np.uint8))[: r["w"] * r["h"]]
    return bits.reshape(r["h"], r["w"]).astype(bool)


def _dil(x):
    y = x.copy()
    y[1:, :] |= x[:-1, :]; y[:-1, :] |= x[1:, :]; y[:, 1:] |= x[:, :-1]; y[:, :-1] |= x[:, 1:]
    return y


def iou(a, b):
    """Somiglianza tra due forme di testo, tollerante a spostamenti di 1 pixel e
    all'antialiasing: ogni tratto di una deve cadere vicino a un tratto dell'altra."""
    h, w = max(a.shape[0], b.shape[0]) + 2, max(a.shape[1], b.shape[1]) + 2
    A = np.zeros((h, w), bool)
    A[1:1 + a.shape[0], 1:1 + a.shape[1]] = a
    dA, na, best = _dil(A), A.sum(), 0.0
    for dy in (0, 1, 2):
        for dx in (0, 1, 2):
            if dy + b.shape[0] > h or dx + b.shape[1] > w:
                continue
            B = np.zeros((h, w), bool)
            B[dy:dy + b.shape[0], dx:dx + b.shape[1]] = b
            nb = B.sum()
            if not na or not nb:
                continue
            p = (A & _dil(B)).sum() / na
            r = (B & dA).sum() / nb
            if p + r:
                best = max(best, 2 * p * r / (p + r))
    return best


LINE_H = []  # altezze delle righe viste (diagnostica)


def lines_of(m):
    """Divide la forma della casella in righe di testo. Le righe vicine possono toccarsi
    per l'antialiasing: una riga quasi vuota conta come separatore, e un blocco troppo
    alto viene tagliato nel punto più vuoto."""
    proj = m.sum(axis=1)
    segs, start = [], None
    for y, v in enumerate(list(proj) + [0]):
        if v > 0 and start is None:
            start = y
        elif v == 0 and start is not None:
            segs.append([start, y])
            start = None
    # pezzetti (puntini, accenti, parti staccate) uniti alla riga più vicina
    merged = True
    while merged and len(segs) > 1:
        merged = False
        for i, (a, b) in enumerate(segs):
            if b - a < 6:
                j = i + 1 if i == 0 else i - 1 if i == len(segs) - 1 else (i - 1 if a - segs[i - 1][1] <= segs[i + 1][0] - b else i + 1)
                lo, hi = min(i, j), max(i, j)
                segs[lo:hi + 1] = [[segs[lo][0], segs[hi][1]]]
                merged = True
                break
    segs = [tuple(x) for x in segs if x[1] - x[0] >= 3]
    out = []
    while segs:
        a, b = segs.pop(0)
        if b - a > 15:  # due righe attaccate: taglia nel punto con meno inchiostro
            mid = a + 6 + int(np.argmin(proj[a + 6:b - 5]))
            segs[:0] = [(a, mid), (mid + 1, b)]
            continue
        seg = m[a:b]
        xs = np.where(seg.any(axis=0))[0]
        LINE_H.append(b - a)
        out.append(seg[:, xs.min():xs.max() + 1])
    return out


def match_line(m, shapes, skip=None):
    """Testo della riga più simile tra le forme conosciute di una categoria."""
    best = {}
    for r in shapes:
        if skip and r.get("c") == skip:
            continue
        if abs(r["w"] - m.shape[1]) > 6 or abs(r["h"] - m.shape[0]) > 3:
            continue
        sc = iou(m, r["m"])
        if sc > best.get(r["k"], 0):
            best[r["k"]] = sc
    ranked = sorted(best.items(), key=lambda x: -x[1])
    if not ranked:
        return None, 0, []
    second = ranked[1][1] if len(ranked) > 1 else 0
    top = ranked[0][1]
    ok = (top >= 0.95 and top - second >= 0.02) or (top >= 0.85 and top - second >= 0.05)
    return (ranked[0][0] if ok else None), ranked[0][1], [(k, round(v, 2)) for k, v in ranked[:2]]


def read_cell(m, lib, skip=None):
    L = lines_of(m)
    if not L:
        raise ValueError("casella senza testo")
    subj, sc, cand = match_line(L[0], lib["s"], skip)
    if not subj:
        raise ValueError(f"materia non riconosciuta ({sc:.2f} {cand})")
    teach, room = "", ""
    rest = L[1:]
    if rest:
        t, sc, cand = match_line(rest[0], lib["t"], skip)
        if t:
            teach, rest = t, rest[1:]
        elif subj not in NO_TEACHER_NAMES:
            raise ValueError(f"docente non riconosciuto per {subj} ({sc:.2f} {cand})")
    for l in rest:
        r, sc, cand = match_line(l, lib["r"], skip)
        if r:
            room = r
            continue
        x, sc2, _ = match_line(l, lib["x"], skip)
        if not x:
            raise ValueError(f"riga in più non riconosciuta per {subj} ({max(sc, sc2):.2f} {cand})")
    if not teach and subj not in NO_TEACHER_NAMES:
        raise ValueError(f"docente mancante per {subj}")
    return [subj, teach, room]


def blocks_of(img):
    """Caselle di ogni giorno ricavate dai colori: [{s,e,split,cells:[maschere]}]."""
    if img.size != (793, 559):
        raise ValueError(f"dimensioni immagine inattese {img.size}: il modello dell'orario è cambiato")
    img = img.convert("RGB")
    P = img.load()
    d = lambda a, b: sum(abs(a[i] - b[i]) for i in range(3))
    white = (255, 255, 255)
    days = []
    for di in range(NDAY):
        xl, xr = int(X0 + di * DX + 5), int(X0 + (di + 1) * DX - 5)
        blocks, cur = [], None
        for r in range(NROW):
            yc = int(Y0 + r * DY + 6)
            cl, cr = P[xl, yc], P[xr, yc]
            if cur and r > 0:
                yb = int(Y0 + r * DY)
                pts = [P[xl, yb], P[xr, yb], P[xl, yb + 1], P[xl, yb - 1]]
                if all(d(p, cur["c"]) < 40 for p in pts) and d(cl, cur["c"]) < 40 and not cur["split"]:
                    cur["e"] = r + 1
                    continue
            if cur:
                blocks.append(cur)
                cur = None
            if d(cl, white) < 20 and d(cr, white) < 20:
                continue
            split = d(cl, cr) > 60 and d(cl, white) >= 20 and d(cr, white) >= 20
            cur = {"s": r, "e": r + 1, "c": cl, "split": split}
        if cur:
            blocks.append(cur)
        for b in blocks:
            x1, x2 = int(X0 + di * DX) + 3, int(X0 + (di + 1) * DX) - 2
            y1, y2 = int(Y0 + b["s"] * DY) + 3, int(Y0 + b["e"] * DY) - 2
            halves = [(x1, (x1 + x2) // 2 - 1), ((x1 + x2) // 2 + 1, x2)] if b["split"] else [(x1, x2)]
            b["cells"] = [mask_of(img.crop((a, y1, z, y2))) for a, z in halves]
        days.append(blocks)
    return days


def labels_from(entry, n):
    """Dall'orario già verificato: etichetta di ogni metà della casella [materia, docente, aula]."""
    name, who = entry[2], entry[3]
    who, room = (who.split(" · ", 1) + [""])[:2]
    names, teach = name.split(" / "), who.split(" / ")
    if n == 1:
        return [[name, who, room]]
    names = names if len(names) == n else names * n
    teach = teach if len(teach) == n else teach * n
    return [[names[i], teach[i], room] for i in range(n)]


def build_refs(classes, data):
    """Libreria delle forme di ogni riga (materia, docente, aula, righe extra) dalle immagini
    attuali e dall'orario verificato a mano."""
    lib = {"s": {}, "t": {}, "r": {}, "x": {}}
    bad = []

    def add(cat, key, m, c):
        lst = lib[cat].setdefault(key, [])
        if len(lst) < (80 if cat == "x" else 10) and all(abs(x["w"] - m.shape[1]) > 1 or abs(x["h"] - m.shape[0]) > 1 or iou(m, unpack(x)) < 0.97 for x in lst):
            lst.append({**pack(m), "c": c})

    for c in classes:
        if c not in data["classes"]:
            continue
        _, raw = get(f"{BASE}Classi/{c}.jpg")
        days = blocks_of(Image.open(io.BytesIO(raw)))
        for di, blocks in enumerate(days):
            truth = data["classes"][c][di]
            if len(truth) != len(blocks):
                bad.append(f"{c} giorno {di}: {len(blocks)} caselle, {len(truth)} nell'orario")
                continue
            for b, t in zip(blocks, truth):
                for m, (name, who, room) in zip(b["cells"], labels_from(t, len(b["cells"]))):
                    if m is None:
                        continue
                    L = lines_of(m)
                    want = 1 + (1 if who else 0) + (1 if room else 0)
                    if len(L) < want:
                        bad.append(f"{c} giorno {di} {name}: {len(L)} righe, attese {want}")
                        continue
                    add("s", name, L[0], c)
                    k = 1
                    if who:
                        add("t", who, L[k], c); k += 1
                    if room:
                        add("r", room, L[-1], c)
                        extra = L[k:-1]
                    else:
                        extra = L[k:]
                    for e in extra:
                        add("x", "extra", e, c)
    out = {cat: [{"k": k, **r} for k, lst in d.items() for r in lst] for cat, d in lib.items()}
    json.dump(out, open(REFS, "w"), ensure_ascii=False, separators=(",", ":"))
    import collections
    bad.append("altezze righe: " + str(sorted(collections.Counter(LINE_H).items())))
    return sum(len(d) for d in lib.values()), sum(len(v) for v in out.values()), bad


def read_class(img, lib, skip=None):
    days = []
    for di, blocks in enumerate(blocks_of(img)):
        row = []
        for b in blocks:
            parts = []
            for m in b["cells"]:
                try:
                    if m is None:
                        raise ValueError("casella senza testo")
                    parts.append(read_cell(m, lib, skip))
                except ValueError as e:
                    raise ValueError(f"{['Lun','Mar','Mer','Gio','Ven','Sab'][di]} {ST[b['s']]}: {e}")
            names = list(dict.fromkeys(p[0] for p in parts))
            who = " / ".join(dict.fromkeys(p[1] for p in parts if p[1]))
            room = next((p[2] for p in parts if p[2]), "")
            row.append([ST[b["s"]], EN[b["e"] - 1], " / ".join(names), (who + (" · " + room if room else "")).strip()])
        days.append(row)
    if sum(len(r) for r in days) < 15:
        raise ValueError("troppe poche lezioni lette")
    return days


def main():
    _, html = get(BASE + "index1.html")
    html = html.decode("latin-1")
    links = re.findall(r'href\s*=\s*["\']?(Classi|Docenti|Aule)/([^"\'>]+?)\.html?', html, re.I)
    links = [(k.capitalize(), urllib.parse.unquote(n)) for k, n in links]
    classes = [n for k, n in links if k == "Classi"]
    teachers = [n for k, n in links if k == "Docenti"]
    rooms = [n for k, n in links if k == "Aule"]
    if len(classes) < 10 or len(teachers) < 10:
        sys.exit("Pagina degli orari non riconosciuta: nessuna modifica. Inizio pagina: " + re.sub(r"\s+", " ", html[:600]))
    data = json.load(open(OUT, encoding="utf-8"))
    if os.environ.get("BUILD") == "1" or not os.path.exists(REFS):
        nk, nr, bad = build_refs(classes, data)
        print(f"libreria: {nk} testi diversi, {nr} forme; problemi: {bad}")
        json.dump({"built": nk, "shapes": nr, "problems": bad}, open(REPORT + ".build", "w"), ensure_ascii=False, indent=1)
    refs = json.load(open(REFS))
    for cat in refs.values():
        for r in cat:
            r["m"] = unpack(r)
    state = json.load(open(STATE)) if os.path.exists(STATE) else {}
    changed, failed, report = [], [], {}
    for c in classes:
        try:
            h, _ = get(f"{BASE}Classi/{c}.jpg", head=True)
            tag = h.get("ETag") or h.get("Last-Modified") or ""
            if not FORCE and c in data["classes"] and state.get(c) == tag:
                continue
            _, raw = get(f"{BASE}Classi/{c}.jpg")
            img = Image.open(io.BytesIO(raw))
            days = read_class(img, refs)
            old = data["classes"].get(c)
            report[c] = {"same": old == days}
            if DRYRUN:  # prova di robustezza: senza le forme prese da questa stessa classe
                try:
                    loo = read_class(img, refs, skip=c)
                    report[c]["loo"] = "ok" if loo == old else "diverso"
                except Exception as e:
                    report[c]["loo"] = str(e)[:160]
            if old != days:
                report[c]["diff"] = [[i, o, n] for i in range(6) for o, n in [(old[i] if old else None, days[i])] if o != n]
                changed.append(c)
                if not DRYRUN:
                    data["classes"][c] = days
            if not DRYRUN:
                state[c] = tag
        except Exception as e:  # la classe resta com'era
            failed.append({"class": c, "reason": str(e)[:200]})
            report[c] = {"error": str(e)[:200]}
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    if changed and not DRYRUN:
        data["updated"] = now[:10]
        json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    if not DRYRUN:
        json.dump(state, open(STATE, "w"), indent=0, sort_keys=True)
        prev = json.load(open(STATUS)) if os.path.exists(STATUS) else {}
        json.dump({"checked": now, "lastChange": now if changed else prev.get("lastChange"), "changed": changed or prev.get("changedLast", []),
                   "failed": failed, "classes": len(classes)}, open(STATUS, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump({"at": now, "force": FORCE, "dryrun": DRYRUN, "changed": changed, "failed": failed, "classes": report},
              open(REPORT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"classi: {len(classes)}  cambiate: {changed}  non lette: {[f['class'] for f in failed]}")


if __name__ == "__main__":
    try:
        main()
    except SystemExit as e:
        json.dump({"fatal": str(e)}, open(REPORT, "w"), ensure_ascii=False)
        print("ERRORE:", e)
    except Exception as e:  # errore generale: nessun orario toccato, ma resta traccia
        import traceback
        json.dump({"fatal": repr(e), "trace": traceback.format_exc()[-1500:]}, open(REPORT, "w"), ensure_ascii=False)
        print("ERRORE:", repr(e))
