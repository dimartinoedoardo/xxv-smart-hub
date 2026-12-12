// smarthub-cv-bridge — ponte dati di XXV Hub (Cloudflare Worker + KV "CVKV").
//
// Sicurezza (dic. 2026):
// - Tutto ciò che è personale è cifrato in KV con AES-256-GCM: credenziali
//   ClasseViva, dati scolastici sincronizzati, dati dell'account (agenda,
//   compiti, profilo). La chiave non è salvata da nessuna parte: viene
//   derivata (HKDF-SHA256) dal secret HUB_KEY del Worker, quindi chi legge
//   il KV dalla dashboard vede solo testo cifrato.
// - L'indice "nome utente -> account" usa un HMAC del nome utente, non il nome
//   in chiaro.
// - Ogni lettura/scrittura dei dati di un account richiede il suo id segreto
//   nell'header x-hub-key (mai solo nell'URL). La scrittura dei dati
//   ClasseViva è riservata al worker di sync (HUB_KEY).
// - Admin: email + password (PBKDF2), sessione a scadenza; la password si
//   imposta/reimposta solo verificando l'identità con Google. Le email
//   autorizzate non compaiono nel codice: ci sono solo i loro hash.
// - Limiti di frequenza su registrazione e accesso admin.
//
// ATTENZIONE: se HUB_KEY viene cambiata, i dati cifrati non sono più leggibili
// (gli utenti dovranno rifare l'accesso).

const OWNER_ID = "fd8fcc42-31d7-4ed6-b3cc-b5c217850a4d";
const APP_ORIGIN = "https://xxvhub.edoardodimartinomusic.workers.dev";
const GOOGLE_CLIENT_ID = "402310944919-ie9nv4r8sharn4t1lh29shqdle4j57om.apps.googleusercontent.com";
// sha256("xxv-admin|" + email in minuscolo) — valori inseriti solo nella versione pubblicata
const ADMIN_EMAIL_HASHES = [/*__ADMIN_HASHES__*/];
// quelle che sono account Google (servono per verificare l'identità)
const GOOGLE_ADMIN_HASHES = ADMIN_EMAIL_HASHES.slice(0, 2);
const CV_HEAD = { "Content-Type": "application/json", "User-Agent": "CVVS/std/4.2.3 Android/12", "Z-Dev-Apikey": "Tg1NWEwNGIgIC0K" };

const te = new TextEncoder(), td = new TextDecoder();
const b64 = (u8) => { let s = ""; for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => hex(await crypto.subtle.digest("SHA-256", te.encode(s)));
const emailHash = (e) => sha256("xxv-admin|" + String(e || "").trim().toLowerCase());
const safeEq = (a, b) => { a = String(a || ""); b = String(b || ""); if (a.length !== b.length || !a) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };

let KEYS = null, KEYS_FOR = null;
async function keys(env) {
  if (KEYS && KEYS_FOR === env.HUB_KEY) return KEYS;
  if (!env.HUB_KEY) throw new Error("HUB_KEY mancante");
  const base = await crypto.subtle.importKey("raw", te.encode(env.HUB_KEY), "HKDF", false, ["deriveKey"]);
  const salt = te.encode("xxv-hub/v1");
  const aes = await crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt, info: te.encode("aes-gcm") }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const mac = await crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt, info: te.encode("hmac-index") }, base, { name: "HMAC", hash: "SHA-256", length: 256 }, false, ["sign"]);
  KEYS = { aes, mac }; KEYS_FOR = env.HUB_KEY;
  return KEYS;
}
async function enc(env, text) {
  const { aes } = await keys(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, te.encode(text)));
  return "v1:" + b64(iv) + ":" + b64(ct);
}
async function dec(env, s) {
  if (typeof s !== "string" || !s.startsWith("v1:")) return s; // dato vecchio, ancora in chiaro
  const [, iv, ct] = s.split(":");
  const { aes } = await keys(env);
  return td.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, aes, unb64(ct)));
}
async function uidIndex(env, cvUid) {
  const { mac } = await keys(env);
  return "uidh:" + hex(await crypto.subtle.sign("HMAC", mac, te.encode(String(cvUid).trim().toLowerCase())));
}

// Credenziali: { e: "v1:...", created }. Formato vecchio { cvUid, cvPass } migrato al volo.
async function readCreds(env, id) {
  const raw = await env.CVKV.get("creds:" + id);
  if (!raw) return null;
  let o; try { o = JSON.parse(raw); } catch (e) { return null; }
  if (o && o.e) { try { return { ...JSON.parse(await dec(env, o.e)), created: o.created || null }; } catch (e) { return null; } }
  if (o && o.cvUid) { await writeCreds(env, id, o.cvUid, o.cvPass, o.created || null); return { cvUid: o.cvUid, cvPass: o.cvPass, created: o.created || null }; }
  return null;
}
async function writeCreds(env, id, cvUid, cvPass, created) {
  await env.CVKV.put("creds:" + id, JSON.stringify({ e: await enc(env, JSON.stringify({ cvUid, cvPass })), created: created || Date.now() }));
  await env.CVKV.put(await uidIndex(env, cvUid), id);
  await env.CVKV.delete("uid:" + String(cvUid).trim().toLowerCase()); // vecchio indice in chiaro
}
async function eachKey(env, prefix, fn) {
  let cur;
  for (;;) {
    const l = await env.CVKV.list({ prefix, cursor: cur });
    for (const k of l.keys) if ((await fn(k.name)) === false) return;
    if (l.list_complete) return;
    cur = l.cursor;
  }
}
// Dati cifrati generici (cv-data, ud)
async function getSealed(env, key) {
  const raw = await env.CVKV.get(key);
  if (raw == null) return null;
  if (raw.startsWith("v1:")) { try { return await dec(env, raw); } catch (e) { return null; } }
  await env.CVKV.put(key, await enc(env, raw)); // migra il vecchio dato in chiaro
  return raw;
}
const putSealed = async (env, key, text) => env.CVKV.put(key, await enc(env, text));

// Limite di frequenza semplice su KV (finestra fissa).
async function limited(env, key, max, windowSec) {
  const k = "rl:" + key, now = Date.now();
  let o = null; try { o = JSON.parse(await env.CVKV.get(k) || "null"); } catch (e) {}
  if (!o || o.reset < now) o = { n: 0, reset: now + windowSec * 1000 };
  o.n++;
  await env.CVKV.put(k, JSON.stringify(o), { expirationTtl: Math.max(60, windowSec) });
  return o.n > max ? o.reset : 0;
}

async function pwHash(pw, salt) {
  const k = await crypto.subtle.importKey("raw", te.encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: te.encode(salt), iterations: 100000 }, k, 256));
}

async function verifyGoogle(idToken, nonce) {
  if (!idToken || idToken.length > 4096 || !nonce || nonce.length < 16) return false;
  const r = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken));
  if (r.status !== 200) return false;
  const t = await r.json().catch(() => null);
  if (!t) return false;
  return t.aud === GOOGLE_CLIENT_ID && (t.iss === "https://accounts.google.com" || t.iss === "accounts.google.com") &&
    (t.email_verified === true || t.email_verified === "true") && +t.exp * 1000 > Date.now() && t.nonce === nonce &&
    GOOGLE_ADMIN_HASHES.includes(await emailHash(t.email));
}

export default {
  async fetch(req, env) {
    const CORS = {
      "access-control-allow-origin": APP_ORIGIN,
      "access-control-allow-methods": "GET,PUT,POST,OPTIONS",
      "access-control-allow-headers": "x-hub-key, content-type",
      "access-control-max-age": "86400",
      "vary": "origin",
      "x-content-type-options": "nosniff",
      "cache-control": "no-store",
    };
    const J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { ...CORS, "content-type": "application/json; charset=utf-8" } });
    const RAW = (body) => new Response(body, { headers: { ...CORS, "content-type": "application/json; charset=utf-8" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (!env.HUB_KEY) return J({ error: "server_misconfigured" }, 500);

    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const ip = req.headers.get("cf-connecting-ip") || "unknown";
    const auth = req.headers.get("x-hub-key") || "";
    const isHub = safeEq(auth, env.HUB_KEY);
    const readJson = async (max) => { const t = await req.text(); if (t.length > max) throw new Error("too_big"); return JSON.parse(t || "{}"); };

    try {
      // ---------- registrazione / accesso con ClasseViva ----------
      if (path === "/register" && req.method === "POST") {
        const until = await limited(env, "reg:" + ip, 10, 3600);
        if (until) return J({ error: "rate_limited", until }, 429);
        const p = await readJson(2000);
        const cvUid = String(p.cvUid || "").trim(), cvPass = String(p.cvPass || "");
        if (!cvUid || !cvPass || cvUid.length > 80 || cvPass.length > 200) return J({ error: "missing" }, 400);
        const lr = await fetch("https://web.spaggiari.eu/rest/v1/auth/login", { method: "POST", headers: CV_HEAD, body: JSON.stringify({ ident: null, pass: cvPass, uid: cvUid }) });
        const lj = await lr.json().catch(() => null);
        if (!(lr.ok && lj && (lj.token || (Array.isArray(lj.choices) && lj.choices.length)))) return J({ error: "bad_credentials" }, 401);
        let id = (await env.CVKV.get(await uidIndex(env, cvUid))) || (await env.CVKV.get("uid:" + cvUid.toLowerCase()));
        if (id && !(await env.CVKV.get("creds:" + id))) id = null;
        if (!id) await eachKey(env, "creds:", async (k) => { const cid = k.slice(6); const c = await readCreds(env, cid); if (c && String(c.cvUid).toLowerCase() === cvUid.toLowerCase()) { id = cid; return false; } });
        let created = Date.now();
        if (id) { const c = await readCreds(env, id); if (c && c.created) created = c.created; } else id = crypto.randomUUID();
        await writeCreds(env, id, cvUid, cvPass, created);
        return J({ userId: id });
      }

      // ---------- dati scolastici sincronizzati ----------
      if (path === "/cv") {
        const userId = url.searchParams.get("user") || "";
        if (!userId || userId.length > 64) return J({ error: "user" }, 400);
        const isOwner = userId === OWNER_ID;
        const kvKey = isOwner ? "cv-data" : "cv-data:" + userId;
        if (req.method === "PUT") {
          if (!isHub) return J({ error: "unauthorized" }, 401); // scrive solo il worker di sync
          const body = await req.text();
          if (body.length > 3000000) return J({ error: "too_big" }, 413);
          await putSealed(env, kvKey, body);
          return J({ ok: true });
        }
        if (req.method === "GET") {
          const craw = isOwner ? null : await env.CVKV.get("creds:" + userId);
          const okUser = isOwner ? isHub : (safeEq(auth, userId) && !!craw);
          if (!okUser) return J({ error: "unauthorized" }, 401);
          if (craw && !craw.includes('"e":')) await readCreds(env, userId); // cifra le credenziali vecchie
          if (!isOwner) { const s = +(await env.CVKV.get("seen:" + userId)) || 0; if (Date.now() - s > 6 * 3600 * 1000) await env.CVKV.put("seen:" + userId, String(Date.now())); }
          return RAW((await getSealed(env, kvKey)) || "null");
        }
        return J({ error: "method" }, 405);
      }

      // ---------- dati dell'account (agenda, compiti, profilo...) ----------
      if (path === "/ud") {
        const uid = url.searchParams.get("user") || "";
        if (!uid || uid === OWNER_ID || uid.length > 64) return J({ error: "user" }, 400);
        if (!safeEq(auth, uid) || !(await env.CVKV.get("creds:" + uid))) return J({ error: "unauthorized" }, 401);
        if (req.method === "GET") return RAW((await getSealed(env, "ud:" + uid)) || "null");
        if (req.method === "PUT") {
          const b = await req.text();
          if (b.length > 300000) return J({ error: "too_big" }, 413);
          try { JSON.parse(b); } catch (e) { return J({ error: "bad_json" }, 400); }
          await putSealed(env, "ud:" + uid, b);
          return J({ ok: true });
        }
        if (req.method === "POST" && url.searchParams.get("del") === "1") {
          const c = await readCreds(env, uid);
          if (c && c.cvUid) { await env.CVKV.delete(await uidIndex(env, c.cvUid)); await env.CVKV.delete("uid:" + String(c.cvUid).toLowerCase()); }
          for (const k of ["creds:", "cv-data:", "ud:", "seen:", "rl:sync:"]) await env.CVKV.delete(k + uid);
          return J({ ok: true });
        }
        return J({ error: "method" }, 405);
      }

      // ---------- amministrazione ----------
      if (path === "/admin/status" && req.method === "GET") return J({ set: !!(await env.CVKV.get("admin:cred")) });

      if (path === "/admin/setpw" && req.method === "POST") {
        const until = await limited(env, "admset:" + ip, 10, 3600);
        if (until) return J({ error: "rate_limited", until }, 429);
        const p = await readJson(8000);
        const idToken = String(p.idToken || "");
        if (!(await verifyGoogle(idToken, String(p.nonce || "")))) return J({ error: "google_failed" }, 401);
        const used = "gidt:" + (await sha256(idToken));
        if (await env.CVKV.get(used)) return J({ error: "google_failed" }, 401);
        await env.CVKV.put(used, "1", { expirationTtl: 7200 });
        const em = String(p.email || "").trim().toLowerCase(), pw = String(p.password || "");
        if (!ADMIN_EMAIL_HASHES.includes(await emailHash(em))) return J({ error: "bad_email" }, 400);
        if (pw.length < 10 || pw.length > 200) return J({ error: "weak" }, 400);
        const salt = crypto.randomUUID();
        await env.CVKV.put("admin:cred", JSON.stringify({ eh: await emailHash(em), salt, hash: await pwHash(pw, salt), set: Date.now() }));
        await eachKey(env, "admsess:", (k) => env.CVKV.delete(k)); // chiude le sessioni aperte
        return J({ ok: true });
      }

      if (path === "/admin/login" && req.method === "POST") {
        const ipUntil = await limited(env, "admlogin:" + ip, 8, 900);
        if (ipUntil) return J({ error: "rate_limited", until: ipUntil }, 429);
        const p = await readJson(2000);
        const em = String(p.email || ""), pw = String(p.password || "").slice(0, 200);
        let c = null; try { c = JSON.parse(await env.CVKV.get("admin:cred") || "null"); } catch (e) {}
        if (!c || !c.eh) return J({ error: "not_set" }, 409);
        const ok = safeEq(await emailHash(em), c.eh) & safeEq(await pwHash(pw, c.salt), c.hash);
        if (!ok) {
          const gUntil = await limited(env, "admfail", 30, 3600);
          return gUntil ? J({ error: "rate_limited", until: gUntil }, 429) : J({ error: "bad_login" }, 401);
        }
        const tok = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[+/=]/g, "");
        await env.CVKV.put("admsess:" + (await sha256(tok)), String(Date.now()), { expirationTtl: 43200 });
        return J({ token: tok });
      }

      const admSession = async () => auth.startsWith("adm:") && auth.length > 30 && !!(await env.CVKV.get("admsess:" + (await sha256(auth.slice(4)))));

      if (path === "/admin/logout" && req.method === "POST") {
        if (auth.startsWith("adm:")) await env.CVKV.delete("admsess:" + (await sha256(auth.slice(4))));
        return J({ ok: true });
      }

      if (path === "/admin" && req.method === "GET") {
        if (!(isHub || (await admSession()))) return J({ error: "unauthorized" }, 401);
        const lastUpd = async (k) => { try { const d = JSON.parse((await getSealed(env, k)) || "null"); return (d && d.updated) || null; } catch (e) { return null; } };
        const users = [];
        const ownerUpd = await lastUpd("cv-data");
        if (ownerUpd) users.push({ id: "owner", cvUid: "Account principale (vecchio)", created: null, seen: null, updated: ownerUpd });
        await eachKey(env, "creds:", async (k) => {
          const cid = k.slice(6);
          const c = await readCreds(env, cid); // migra anche le credenziali vecchie in chiaro
          users.push({ id: cid.slice(0, 8), cvUid: (c && c.cvUid) || "—", created: (c && c.created) || null, seen: +(await env.CVKV.get("seen:" + cid)) || null, updated: await lastUpd("cv-data:" + cid) });
        });
        await eachKey(env, "uid:", (k) => env.CVKV.delete(k)); // vecchi indici in chiaro
        return J({ users });
      }

      return J({ error: "not_found" }, 404);
    } catch (e) {
      const big = e && e.message === "too_big";
      return J({ error: big ? "too_big" : "bad_request" }, big ? 413 : 400);
    }
  },
};
