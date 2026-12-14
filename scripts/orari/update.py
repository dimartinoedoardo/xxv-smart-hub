#!/usr/bin/env python3
"""Aggiorna in automatico gli orari di tutte le classi (public/orari.json).

La scuola pubblica gli orari solo come immagini (Orario Facile) su:
  https://cspace.spaggiari.eu/pub/VELG0005/ORARIO/index1.html
Ogni giorno (GitHub Actions, gratis) questo script:
  1. controlla se qualche immagine è cambiata (ETag / Last-Modified);
  2. per le classi cambiate ricava le caselle dai colori (inizio/fine di ogni lezione);
  3. legge il testo di ogni casella con Tesseract (OCR) e lo confronta con le liste
     ufficiali di materie, docenti e aule (i docenti sono pubblicati come testo);
  4. pubblica la classe solo se TUTTE le caselle sono state riconosciute con sicurezza,
     altrimenti tiene l'orario vecchio e lo segnala in public/orari-status.json.

Variabili d'ambiente:
  FORCE=1   rielabora tutte le classi anche se non sono cambiate
  DRYRUN=1  non tocca public/orari.json: scrive solo il confronto in scripts/orari/report.json
"""
import io, json, os, re, subprocess, sys, tempfile, difflib, datetime, urllib.request, urllib.parse
from PIL import Image, ImageFilter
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


def get(url, head=False):
    req = urllib.request.Request(urllib.parse.quote(url, safe=":/?=&%"), method="HEAD" if head else "GET",
                                 headers={"User-Agent": "XXVHub-orari/1.0 (+https://xxvhub.pages.dev)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return (r.headers, None) if head else (r.headers, r.read())


def norm(s):
    s = s.upper()
    return re.sub(r"[^A-Z0-9/() ]", "", s).strip()


def best(text, options, cut, same=lambda o: o):
    """Opzione più simile al testo letto (o None se non abbastanza simile)."""
    t = norm(text)
    if not t:
        return None, 0
    sc = [(difflib.SequenceMatcher(None, t, norm(o)).ratio(), o) for o in options]
    sc.sort(reverse=True)
    if sc[0][0] < cut:
        return None, sc[0][0]
    # troppo vicino al secondo: ambiguo
    if len(sc) > 1 and sc[0][0] - sc[1][0] < 0.04 and same(sc[0][1]) != same(sc[1][1]):
        return None, sc[0][0]
    return sc[0][1], sc[0][0]


def ocr(img):
    """Testo nero su bianco: si separa il testo dallo sfondo colorato della casella."""
    w, h = img.size
    big = np.asarray(img.resize((w * 4, h * 4), Image.LANCZOS).convert("RGB")).astype(np.int16)
    # colore di sfondo = mediana dei bordi della casella
    edge = np.concatenate([big[2, :, :], big[-3, :, :]])
    bg = np.median(edge, axis=0)
    dist = np.abs(big - bg).sum(axis=2)
    out = Image.fromarray(np.where(dist > 110, 0, 255).astype(np.uint8), "L")
    out = out.filter(ImageFilter.MedianFilter(3))
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
        out.save(f.name)
        name = f.name
    try:
        r = subprocess.run(["tesseract", name, "-", "--psm", "6", "-l", "eng"], capture_output=True, text=True, timeout=60)
    finally:
        os.unlink(name)
    return [l.strip() for l in r.stdout.splitlines() if l.strip()]


def parse_cell(lines, teachers, rooms):
    """Riga 1(+2): materia; poi docente/i; poi eventuale aula."""
    if not lines:
        return None, "casella senza testo"
    subj, sc, used = None, 0, 0
    for k in (1, 2):  # la materia può andare a capo
        cand, s = best(" ".join(lines[:k]), SUBJ.keys(), 0.72, same=lambda o: SUBJ[o])
        if cand and s > sc:
            subj, sc, used = cand, s, k
    if not subj:
        return None, f"materia non riconosciuta: {' / '.join(lines)}"
    rest = lines[used:]
    who, room = [], ""
    for l in rest:
        r, rs = best(l, rooms, 0.8)
        if r:
            room = r
            continue
        parts = [p for p in re.split(r"\s+-\s+|\s*,\s*", l) if p.strip()]
        for p in parts:
            p = re.sub(r"\b\d[A-Za-z]{1,4}\b", "", p).strip()  # es. "3As" accanto all'IRC
            if not p:
                continue
            t, ts = best(p, teachers, 0.72)
            if t:
                who.append(t)
            elif len(norm(p)) > 2:
                return None, f"docente non riconosciuto: {l}"
    if not who and subj not in NO_TEACHER:
        return None, f"docente mancante: {' / '.join(lines)}"
    return {"s": subj, "t": " / ".join(dict.fromkeys(who)), "room": room}, None


def read_class(img, teachers, rooms):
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
        row = []
        for b in blocks:
            x1, x2 = int(X0 + di * DX) + 3, int(X0 + (di + 1) * DX) - 2
            y1, y2 = int(Y0 + b["s"] * DY) + 3, int(Y0 + b["e"] * DY) - 2
            halves = [(x1, (x1 + x2) // 2 - 1), ((x1 + x2) // 2 + 1, x2)] if b["split"] else [(x1, x2)]
            cells = []
            for a, z in halves:
                lines = ocr(img.crop((a, y1, z, y2)))
                cell, err = parse_cell(lines, teachers, rooms)
                if err:
                    raise ValueError(f"{['Lun','Mar','Mer','Gio','Ven','Sab'][di]} {ST[b['s']]}: {err}")
                cells.append(cell)
            names = list(dict.fromkeys(SUBJ[c["s"]] for c in cells))
            who = " / ".join(c["t"] for c in cells if c["t"])
            room = next((c["room"] for c in cells if c["room"]), "")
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
    state = json.load(open(STATE)) if os.path.exists(STATE) else {}
    changed, failed, report = [], [], {}
    for c in classes:
        try:
            h, _ = get(f"{BASE}Classi/{c}.jpg", head=True)
            tag = h.get("ETag") or h.get("Last-Modified") or ""
            if not FORCE and c in data["classes"] and state.get(c) == tag:
                continue
            _, raw = get(f"{BASE}Classi/{c}.jpg")
            days = read_class(Image.open(io.BytesIO(raw)), teachers, rooms)
            old = data["classes"].get(c)
            report[c] = {"same": old == days}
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
