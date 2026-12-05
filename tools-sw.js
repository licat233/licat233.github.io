const CACHE='licat-tools-v1';
const isTool=path=>/^\/(?:en\/)?tools\/(?:[^/]+\/)?$/.test(path);
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('licat-tools-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 const navigation=request.mode==='navigate'&&isTool(url.pathname);
 const asset=/^\/_astro\//.test(url.pathname)||(/^\/assets\//.test(url.pathname)&&/\.(?:css|js|svg|woff2?|webp|png|jpg|jpeg)$/i.test(url.pathname));
 if(!navigation&&!asset)return;
 event.respondWith((async()=>{
  const client=event.clientId?await self.clients.get(event.clientId):null;
  if(!navigation&&(!client||!isTool(new URL(client.url).pathname)))return fetch(request);
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(request);
   if(response.ok&&response.type==='basic')await cache.put(request,response.clone()).catch(()=>{});
   return response;
  }catch(error){
   const saved=await cache.match(request);
   if(saved)return saved;
   if(navigation)return new Response('Offline / 离线：请联网打开此工具一次后再试。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   throw error;
  }
 })());
});
