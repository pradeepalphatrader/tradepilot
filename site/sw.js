const version="a6c1a3dd6e39a85b0f06",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-DXC0kUtd.js","assets/Studio-CHNzyYJG.css","assets/Studio-DWSxPs9j.js","assets/index-C_5ZKEWZ.css","assets/index-DJ5Br47H.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-B9x4tpcf.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
