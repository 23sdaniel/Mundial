/* Mundial 2026 · service worker — offline app shell + runtime cache */
const CACHE = "mundial2026-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./flags/ar.svg",
  "./flags/at.svg",
  "./flags/au.svg",
  "./flags/ba.svg",
  "./flags/be.svg",
  "./flags/br.svg",
  "./flags/ca.svg",
  "./flags/cd.svg",
  "./flags/ch.svg",
  "./flags/ci.svg",
  "./flags/co.svg",
  "./flags/cv.svg",
  "./flags/cw.svg",
  "./flags/cz.svg",
  "./flags/de.svg",
  "./flags/dz.svg",
  "./flags/ec.svg",
  "./flags/eg.svg",
  "./flags/es.svg",
  "./flags/fr.svg",
  "./flags/gb-eng.svg",
  "./flags/gb-sct.svg",
  "./flags/gh.svg",
  "./flags/hr.svg",
  "./flags/ht.svg",
  "./flags/iq.svg",
  "./flags/ir.svg",
  "./flags/jo.svg",
  "./flags/jp.svg",
  "./flags/kr.svg",
  "./flags/ma.svg",
  "./flags/mx.svg",
  "./flags/nl.svg",
  "./flags/no.svg",
  "./flags/nz.svg",
  "./flags/pa.svg",
  "./flags/pt.svg",
  "./flags/py.svg",
  "./flags/qa.svg",
  "./flags/sa.svg",
  "./flags/se.svg",
  "./flags/sn.svg",
  "./flags/tn.svg",
  "./flags/tr.svg",
  "./flags/us.svg",
  "./flags/uy.svg",
  "./flags/uz.svg",
  "./flags/za.svg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(() => caches.match("./index.html")));
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => { try { c.put(req, copy); } catch (_) {} });
        return res;
      }).catch(() => cached);
    })
  );
});
