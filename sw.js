const CACHE='rapport-v1796512499';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-round-192.png','./icon-round-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // Netz zuerst, damit Updates ankommen; offline aus dem Cache
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname.endsWith('firebasedatabase.app')){return
  }else if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='cdnjs.cloudflare.com'){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})));
  }
});
