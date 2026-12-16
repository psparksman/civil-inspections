// Civil Inspections Tools offline cache. The name below changes whenever any app file changes.
const C='ci-48e7b9a6a8';
const FILES=["./", "fonts/inter-400.woff2", "fonts/inter-600.woff2", "fonts/inter-700.woff2", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "templates/concrete.docx", "templates/general.docx", "templates/inspection.docx", "templates/ncr.docx", "templates/pavement.docx", "templates/quu.docx", "templates/register.docx", "templates/services.docx", "vendor/jszip.min.js", "vendor/msal-browser.min.js", "vendor/pdf.min.mjs", "vendor/pdf.worker.min.mjs"];
// Install: fetch every file fresh (not from the browser's own cache) so a new version is never built from old files.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.concat(['config.js']).map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(!r.ok) throw new Error(f+' '+r.status);return c.put(f,r);})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ci-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const nav=e.request.mode==='navigate';
  if(nav||u.pathname.endsWith('/config.js')){
    // Answer from the saved copy straight away (the app must open on a weak signal), and refresh the copy in the background.
    const key=nav?'./':'config.js';
    e.respondWith(caches.open(C).then(async c=>{
      const hit=await c.match(key);
      const net=fetch(nav?new Request('./',{cache:'no-cache'}):new Request('config.js',{cache:'no-cache'})).then(r=>{if(r.ok) c.put(key,r.clone());return r;});
      if(hit){e.waitUntil(net.catch(()=>{}));return hit;}
      return net;
    }));
    return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
