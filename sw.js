// আগে নেটওয়ার্ক, না পেলে ক্যাশ: আপডেট সঙ্গে সঙ্গে পাওয়া যায়, অফলাইনেও চলে
const CACHE = "okkhor-v2";
const FILES = ["./", "index.html", "fontconverter.js", "about.html", "about", "offline.html", "manifest.json",
  "favicon.ico", "logo-192.png", "logo-512.png", "developer.png", "SutonnyMJ/SUTOM___.TTF"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(FILES.map((f) => c.add(f)))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((k) => Promise.all(k.filter((n) => n.startsWith("okkhor-") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(r, copy)));
        }
        return res;
      })
      .catch(async () => (await caches.match(r)) || (r.mode === "navigate" ? caches.match("offline.html") : Response.error())),
  );
});
