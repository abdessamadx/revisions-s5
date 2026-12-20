/* Révisions S5 offline service worker */
const VERSION = "def495b33e";
const FILES = {"anglais/app3.js": "e67777dfbfee", "anglais/index.html": "a1890e4d0bfd", "anglais/readings.json": "0720072498c8", "arbre-digestive/index.html": "6b58e5d30f96", "banque-tam/index.html": "2963a1f7c098", "bioethique/index.html": "0f465260c6b6", "biosecurite/index.html": "5faaa80ec6ca", "cardio/autre.js": "c9457dfe31f5", "cardio/index.html": "76a0c3837a3d", "cytogenetique/index.html": "b48a664d90c8", "digestive/anim.js": "46f0dbdb0645", "digestive/index.html": "174380a2ee6e", "docs/copie-tam.html": "2f09ab871b0b", "docs/gen-humaine-qcm.html": "f57d3adba480", "docs/hla.html": "edf0e63c4c2a", "docs/into-english-qa.html": "af4dde0117b7", "docs/plan.html": "d312d138a3fe", "endocrino-digestif/index.html": "80173090966e", "genetique-evolutive/index.html": "3fb57f02dcb0", "genetique-humaine/index.html": "4a0730e63a8b", "genetique-quantitative/index.html": "c20e94b3030d", "genetique-s5/an25-chr12.jpg": "1df31eba6661", "genetique-s5/an25-ems.jpg": "bff9edde68e1", "genetique-s5/an25-pcu.jpg": "6078389a0169", "genetique-s5/anx-ped.jpg": "f6331948d288", "genetique-s5/ex15-ped.jpg": "05f12cedb42e", "genetique-s5/ex15-xp.jpg": "07a2c2d6ba45", "genetique-s5/img/amphi-planche.jpg": "3dea336f62e1", "genetique-s5/img/amphi-t714.jpg": "d34f9428857b", "genetique-s5/img/amphi-triploidie.jpg": "a847e43a73ef", "genetique-s5/index.html": "7acdae1cf7d8", "genetique-s5/k21-07a.jpg": "2b9283888ce3", "genetique-s5/k21-07b.jpg": "c80b4c2b5827", "genetique-s5/k21-08a.jpg": "2b1773bed7a3", "genetique-s5/k21-08b.jpg": "b527fa83345f", "genetique-s5/k21-09a.jpg": "75a1b86be895", "genetique-s5/k21-09b.jpg": "0f00f409814b", "genetique-s5/k21-10a.jpg": "822380894eeb", "genetique-s5/k21-10b.jpg": "8d4d9418d750", "genetique-s5/k21-11a.jpg": "a440e3d36741", "genetique-s5/k21-11b.jpg": "cfb3457481c6", "genetique-s5/k21-12a.jpg": "3e98fe76af7c", "genetique-s5/k21-12b.jpg": "08ab4891063b", "genetique-s5/k21-13a.jpg": "98a727422a01", "genetique-s5/k21-13b.jpg": "e6436c4563e6", "genetique-s5/k21-14a.jpg": "d8b9c3f638ae", "genetique-s5/k21-14b.jpg": "1b9101458604", "genetique-s5/k21-15a.jpg": "880ce9eb8d5b", "genetique-s5/k21-15b.jpg": "5e066e98074f", "genetique-s5/k21-16a.jpg": "15c85f3b3b67", "genetique-s5/k21-16b.jpg": "c920edf4a2e8", "genetique-s5/k21-17a.jpg": "d3e13cea051d", "genetique-s5/k21-17b.jpg": "03078106ebc2", "genetique-s5/k21-18a.jpg": "b32085e7b8b4", "genetique-s5/k21-18b.jpg": "13bc2f991a3d", "genetique-s5/k21-19a.jpg": "ecb2c5202f1f", "genetique-s5/k21-19b.jpg": "c06362555e04", "genetique-s5/k21-20a.jpg": "5ebf4924578c", "genetique-s5/k21-20b.jpg": "00e846e5d7aa", "genetique-s5/k21-21a.jpg": "7aac70f8ff40", "genetique-s5/k21-21b.jpg": "7e58c719226b", "genetique-s5/k21-22a.jpg": "376259844b1a", "genetique-s5/k21q-07a.jpg": "c17f99a27a41", "genetique-s5/k21q-07b.jpg": "15147d154cb6", "genetique-s5/k21q-08a.jpg": "5d14e6d44ddc", "genetique-s5/k21q-08b.jpg": "1e478734d910", "genetique-s5/k21q-09a.jpg": "9f8871a57a3e", "genetique-s5/k21q-09b.jpg": "19cc344c6bc5", "genetique-s5/k21q-10a.jpg": "ce73331e4145", "genetique-s5/k21q-10b.jpg": "ef2468265e17", "genetique-s5/k21q-11a.jpg": "2378119dc2c9", "genetique-s5/k21q-11b.jpg": "7f10ccaaf3c5", "genetique-s5/k21q-12a.jpg": "fc2a93299d81", "genetique-s5/k21q-12b.jpg": "87f7bd0a5235", "genetique-s5/k21q-13a.jpg": "e741e12850c3", "genetique-s5/k21q-13b.jpg": "cf1a9c82ff7e", "genetique-s5/k21q-14a.jpg": "13802ec03ba4", "genetique-s5/k21q-15a.jpg": "a2db1b9d9e13", "genetique-s5/ra24-tay.jpg": "dc9132edfa0e", "genetique-s5/ra24-x.jpg": "82efd6ad9d1d", "genetique-s5/ra24b-q7.jpg": "50117e4a0b33", "genetique-s5/tp-k1718.jpg": "884f4177167f", "genetique-s5/tp-k1718v.jpg": "90d9029a0c6e", "genetique-s5/tp-q4.jpg": "8fffdd7f7602", "genetique-s5/tp-q5.jpg": "6aae0d650862", "genetique-s5/tp-q6.jpg": "749cc54f142e", "genetique-s5/tp-q7.jpg": "8a4cb3be3b2f", "genetique-s5/tpn-q11.jpg": "e210b56a5e92", "genetique-s5/tpn-q12.jpg": "9bf9baf90b1d", "genetique-s5/x-align.js": "71d08c5a5a06", "genetique-s5/x-annales.js": "903c4b9dbbd5", "genetique-s5/x-audit.js": "515aeb4ebbee", "genetique-s5/x-bands.js": "47bd20aae534", "genetique-s5/x-bases-data.js": "c5780198b7f7", "genetique-s5/x-cas.js": "25be4311e64f", "genetique-s5/x-cell.js": "032cefebb1f2", "genetique-s5/x-docs.js": "ee3e7fb66cb9", "genetique-s5/x-karyo.js": "1b5c5776dc5c", "genetique-s5/x-nav.js": "c5e56f9cb06b", "genetique-s5/x-pieges.js": "7c21a38b6aeb", "genetique-s5/x-prep-bio.js": "d6fd11274b0d", "genetique-s5/x-prep-cyto.js": "f974a9c5fa2f", "genetique-s5/x-prep-cyto2.js": "d0d064d1122d", "genetique-s5/x-prep-evo.js": "82b20a5a2f3d", "genetique-s5/x-prep-extra.js": "15e56b07c314", "genetique-s5/x-prep-pop.js": "31492d32f419", "genetique-s5/x-prep-quanti.js": "d9f4a71bf1f0", "genetique-s5/x-prep-repar.js": "12a75b07324d", "genetique-s5/x-prep-tp.js": "922516621123", "genetique-s5/x-prep-tpbio.js": "87e1e9239a5a", "genetique-s5/x-prep-tpcyto.js": "29b4e685405a", "genetique-s5/x-prep-tpquanti.js": "497da129c886", "genetique-s5/x-prep-var.js": "5bceeb1c9899", "genetique-s5/x-prep.js": "7f3b0ce6077c", "genetique-s5/x-ra24b.js": "181b9b8cd2f1", "genetique-s5/x-refl.js": "6bec16ded793", "genetique-s5/x-sel.js": "7f50f0540a9e", "genetique-s5/x-tp-core.js": "a6295bb0e3da", "genetique-s5/x-tp-k21.js": "b3fefd61c776", "genetique-s5/x-tp-theo.js": "32d3e2d32ccc", "genetique-s5/x-tp.js": "1363bb43c406", "icons/apple-touch-icon.png": "8b734823bdd6", "icons/icon-192.png": "46a059c037fa", "icons/icon-512.png": "8d585b71313d", "immuno-qr/index.html": "314ce767b082", "immunologie/img/cam.jpg": "36a0645faac2", "immunologie/img/cfd_muqueuse.jpg": "5cf91d2cd7ae", "immunologie/img/ci.jpg": "5b7e8d4e7e46", "immunologie/img/coop_tb.jpg": "da1a734bae1c", "immunologie/img/ganglion.jpg": "99fe525ecc4b", "immunologie/img/hs1.jpg": "422b45347c59", "immunologie/img/inflammation.jpg": "9d9ec6f1f4ef", "immunologie/img/muqueuse.jpg": "355b60013856", "immunologie/img/nourrisson.jpg": "b95fcaafab99", "immunologie/img/phagocytose.jpg": "ecadd3e5f240", "immunologie/img/ti_nne.jpg": "14e44cc919c3", "immunologie/img/tolerance.jpg": "dde2a0025804", "immunologie/img/zones.jpg": "61a3c89a6720", "immunologie/index.html": "116adca1bbab", "index.html": "e38774300d33", "manifest.webmanifest": "0c419e05fc94", "pharmaco/fiches/Fiche_TP1_Alcool_Membranes.pdf": "30535ce77877", "pharmaco/fiches/Fiche_TP2_Aspirine_Formulations.pdf": "4efcc5853e68", "pharmaco/index.html": "69cd8fb0d128", "pop-banque-examen/index.html": "f0d2f55ce375", "pop-banque/index.html": "54bb6b1a7620", "pop-fiche/index.html": "23f5f9e6e47f", "qcm-endocrino-digestif/index.html": "4c93a49a4fc6", "renale/autre.js": "a3698c2c34ea", "renale/index.html": "09a8197eea9a", "reproduction/complements-v2.js": "e046c28c4ff8", "reproduction/index.html": "bef0b3045474", "systeme-175/index.html": "9c1f9113f53e", "tam/final.js": "dd7f53167ae8", "tam/index.html": "05dba9b7310d", "tp-physio/fiche-preparation-tp2-officielle.pdf": "f412f9b5255c", "tp-physio/fiche-preparation-tp2.pdf": "7bc6801744ad", "tp-physio/fiche-preparation-tp3.pdf": "5974f63002cf", "tp-physio/fiche-revision-tp1.pdf": "5ea922deace8", "tp-physio/img/cell-basal.jpg": "538bedf53b76", "tp-physio/img/cell-inter.jpg": "2711bc990073", "tp-physio/img/cell-kera.jpg": "079fbcc7ed07", "tp-physio/img/cell-para.jpg": "80fe42e520a1", "tp-physio/img/cell-placard.jpg": "38393458c197", "tp-physio/img/cell-pnn.jpg": "763067dd8fbb", "tp-physio/img/cell-pyc.jpg": "f1e9d3229980", "tp-physio/img/cell-sup.jpg": "b42d5d7b8b15", "tp-physio/img/di.jpg": "3d3f8d2926f5", "tp-physio/img/he-souris.jpg": "212fbb40f336", "tp-physio/img/histo-epith.jpg": "d308cc6d0efb", "tp-physio/img/histo-paroi.jpg": "3e61b66102da", "tp-physio/img/histo-schema.jpg": "277272d4d3fa", "tp-physio/img/meta-x100.jpg": "c69df73eadbd", "tp-physio/img/meta-x400.jpg": "b5c8815d68d8", "tp-physio/img/obs1-x40-legende.jpg": "6f90b369691c", "tp-physio/img/obs1-x40.jpg": "d9bedfd033fc", "tp-physio/img/obs2-fort-legende.jpg": "9f9fcf00dcd7", "tp-physio/img/obs2-fort.jpg": "a3133020dd43", "tp-physio/img/obs3-x400-legende.jpg": "2bf04cace908", "tp-physio/img/obs3-x400.jpg": "c17671659617", "tp-physio/img/oe-grossissements.jpg": "655f24fa1fae", "tp-physio/img/oe-placard.jpg": "5c83b87dea15", "tp-physio/img/p-alcool.jpg": "ac7198a5f07e", "tp-physio/img/p-etalement.jpg": "f64fcba1700b", "tp-physio/img/p-ether.jpg": "389250b3c620", "tp-physio/img/p-giemsa.jpg": "12361d9ade11", "tp-physio/img/p-prelevement.jpg": "326d3c59d64a", "tp-physio/img/p-rincage.jpg": "3724ded8cf37", "tp-physio/img/p1-pro-legende.jpg": "d653bef8c2f5", "tp-physio/img/p1-pro.jpg": "a2d2999a22dd", "tp-physio/img/p2-oe-legende.jpg": "f6c2fdc50f90", "tp-physio/img/p2-oe.jpg": "81c4ffa45e7d", "tp-physio/img/p3-meta-legende.jpg": "1a7866537eb3", "tp-physio/img/p3-meta.jpg": "0ca37da30b20", "tp-physio/img/p4-di-legende.jpg": "927cb5ff1f7c", "tp-physio/img/p4-di.jpg": "8d5f313d68d0", "tp-physio/img/panel-dg.jpg": "f8c6f504f753", "tp-physio/img/pro-oe.jpg": "083e8152d4e0", "tp-physio/img/pro.jpg": "7e7934c11ae0", "tp-physio/img/q-di1.jpg": "ca770d224d32", "tp-physio/img/q-di2.jpg": "1a5d0ca8a532", "tp-physio/img/q-di3.jpg": "10e79274f55e", "tp-physio/img/q-meta1.jpg": "f7757c678813", "tp-physio/img/q-meta2.jpg": "a8046a45829f", "tp-physio/img/q-oe1.jpg": "ddc51ffc9aaa", "tp-physio/img/q-oe2.jpg": "7002692d0354", "tp-physio/img/q-oe3.jpg": "25f4433fb836", "tp-physio/img/q-oe4.jpg": "d128fbaf8ffa", "tp-physio/img/q-pro1.jpg": "4709089d767f", "tp-physio/img/q-pro2.jpg": "e184413788b3", "tp-physio/img/q-pro3.jpg": "c91135864cbb", "tp-physio/img/schema-x400.png": "2a3f1a7872de", "tp-physio/img/t1-pro-oe-legende.jpg": "8d3dc22caf9f", "tp-physio/img/t1-pro-oe.jpg": "ffdea88ddada", "tp-physio/img/t2-meta-fin-legende.jpg": "d8e83803a956", "tp-physio/img/t2-meta-fin.jpg": "694c9fdf09c5", "tp-physio/img/t3-di-pro-legende.jpg": "f20851eb91dc", "tp-physio/img/t3-di-pro.jpg": "d640991aa471", "tp-physio/img/tp2-extrap.png": "6952e3ef9206", "tp-physio/img/tp2-gamme.png": "d9a33676c6ec", "tp-physio/img/tp3/anesth.jpg": "9573aab97447", "tp-physio/img/tp3/canule-estomac.jpg": "286767ea1448", "tp-physio/img/tp3/cou.jpg": "dff4f3f72f88", "tp-physio/img/tp3/dissection.jpg": "5eabc93a8b8d", "tp-physio/img/tp3/dosage.jpg": "f64f3361cc8a", "tp-physio/img/tp3/estomac-schema.jpg": "819b616260fc", "tp-physio/img/tp3/exemple-graphe.jpg": "cb58f316ef95", "tp-physio/img/tp3/fixe.jpg": "4f918423f6a4", "tp-physio/img/tp3/fundique.jpg": "9271e7ae3434", "tp-physio/img/tp3/glandes.jpg": "928a754602b5", "tp-physio/img/tp3/hemisection.jpg": "2070b66ccbbc", "tp-physio/img/tp3/incision.jpg": "292122d02797", "tp-physio/img/tp3/l1-pose.jpg": "9b2ccdee2de7", "tp-physio/img/tp3/l1-serree.jpg": "6fbbb6c330ef", "tp-physio/img/tp3/l2.jpg": "17e8a43e507d", "tp-physio/img/tp3/localisation.jpg": "aef925148a42", "tp-physio/img/tp3/materiel.jpg": "e30a6c07fbeb", "tp-physio/img/tp3/muscle.jpg": "2f7b47b25a17", "tp-physio/img/tp3/nacl.jpg": "084f04bfbc7b", "tp-physio/img/tp3/pesee.jpg": "fe779ac66aba", "tp-physio/img/tp3/phases.jpg": "3948f12cfd5c", "tp-physio/img/tp3/rincage.jpg": "97a9cb875806", "tp-physio/img/tp3/rose.jpg": "c8949f162f3e", "tp-physio/img/tp3/seringue.jpg": "2e8083ee05d6", "tp-physio/img/tp3/serum.jpg": "38eae4da0e76", "tp-physio/img/tp3/stim-schema.jpg": "3456aca27465", "tp-physio/img/tp3/stimulation.jpg": "e67360ce6039", "tp-physio/img/tp3/trachee-muscle.jpg": "ce6f5ba76b8e", "tp-physio/img/tp3/trachee.jpg": "fb21d04d4915", "tp-physio/img/tp3/vagocarotidien.jpg": "eabe6455cd61", "tp-physio/img/tp3/vague-fil.jpg": "ae6933e98f95", "tp-physio/img/tp3/xipho.jpg": "e29f4cf30fa6", "tp-physio/index.html": "46694fd4ef0b", "tp-tam-elisa/index.html": "a5d9fe97f8df"};            // path -> content hash
const CACHE = "s5-files";           // one stable cache; files refreshed by hash
const META = "s5-meta";
const FONTS = "s5-fonts";
const BASE = new URL("./", self.location).href;

async function storedHashes() {
  const m = await caches.open(META);
  const r = await m.match("hashes");
  return r ? r.json() : {};
}
async function saveHashes(h) {
  const m = await caches.open(META);
  await m.put("hashes", new Response(JSON.stringify(h), { headers: { "content-type": "application/json" } }));
}
let syncing = null;
async function post(msg) {
  const cs = await self.clients.matchAll({ includeUncontrolled: true });
  cs.forEach(c => c.postMessage(msg));
}
// Download every file whose hash changed (or is missing). Tolerates failures.
function syncAll() {
  if (syncing) return syncing;
  syncing = (async () => {
    const cache = await caches.open(CACHE);
    const have = await storedHashes();
    const paths = Object.keys(FILES);
    let done = 0, failed = 0;
    const todo = [];
    for (const p of paths) {
      if (have[p] === FILES[p] && await cache.match(BASE + p)) done++;
      else todo.push(p);
    }
    await post({ type: "progress", done, total: paths.length, failed });
    let i = 0;
    async function worker() {
      while (i < todo.length) {
        const p = todo[i++];
        try {
          const r = await fetch(BASE + p, { cache: "reload" });
          if (!r.ok) throw new Error(r.status);
          await cache.put(BASE + p, r);
          have[p] = FILES[p];
          done++;
        } catch (e) { failed++; }
        if ((done + failed) % 10 === 0) await post({ type: "progress", done, total: paths.length, failed });
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    // forget files no longer in the app
    for (const p of Object.keys(have)) if (!(p in FILES)) { delete have[p]; await cache.delete(BASE + p); }
    await saveHashes(have);
    await post({ type: "progress", done, total: paths.length, failed, finished: true });
    syncing = null;
    return { done, failed };
  })();
  return syncing;
}

self.addEventListener("install", e => {
  // Cache the menu first so the app opens offline even if the big download is interrupted.
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const p of ["index.html", "manifest.webmanifest", "icons/apple-touch-icon.png"]) {
      try { const r = await fetch(BASE + p, { cache: "reload" }); if (r.ok) await cache.put(BASE + p, r); } catch (_) {}
    }
    self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keep = [CACHE, META, FONTS];
    for (const k of await caches.keys()) if (!keep.includes(k)) await caches.delete(k);
    await self.clients.claim();
    syncAll();
  })());
});
self.addEventListener("message", e => {
  if (e.data === "sync") e.waitUntil(syncAll());
  if (e.data === "version") e.source && e.source.postMessage({ type: "version", version: VERSION });
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin && req.url.startsWith(BASE)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      let key = url.origin + url.pathname;
      if (key.endsWith("/")) key += "index.html";
      const hit = await cache.match(key);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        const rel = key.slice(BASE.length);
        if (r.ok && rel in FILES) cache.put(key, r.clone());
        return r;
      } catch (err) {
        if (req.mode === "navigate") {
          const menu = await cache.match(BASE + "index.html");
          if (menu) return menu;
        }
        throw err;
      }
    })());
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith((async () => {
      const cache = await caches.open(FONTS);
      const hit = await cache.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") cache.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await net) || new Response("", { status: 503 });
    })());
  }
});
