// Civil Inspections Tools offline cache
const C='ci-7eda7b29e9';
const FILES=["./", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "templates/concrete.docx", "templates/general.docx", "templates/inspection.docx", "templates/ncr.docx", "templates/pavement.docx", "templates/quu.docx", "templates/register.docx", "templates/services.docx", "vendor/jszip.min.js", "vendor/msal-browser.min.js", "vendor/pdf.min.mjs", "vendor/pdf.worker.min.mjs"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  if(u.pathname.endsWith('/config.js')||e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
    return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
