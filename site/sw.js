const version="3f177ada3c45ccd563d7",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-DIOlPbo7.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-a_IG0qNU.js","assets/index-D7lFzNNg.css","assets/index-VhwXDy7F.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-D_f4WVVf.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
