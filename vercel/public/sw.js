const cacheName='global-auto-86c04c9c463d';
const shell=["/","/register.js?v=86c04c9c463d","/pwa.js?v=86c04c9c463d","/register.css?v=86c04c9c463d","/cloud.js?v=86c04c9c463d","/manifest.webmanifest","/icons/app-180.png","/icons/app-192.png","/icons/app-512.png","/icons/global-auto-logo.png","/payment/fonepay-qr.png?v=86c04c9c463d"];
const versionedAssets=new Set(shell.filter(path=>path!=='/'));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('global-auto-')&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  if(request.mode==='navigate'&&url.pathname==='/'){
    event.respondWith(fetch(request,{cache:'no-cache'}).catch(async()=>await (await caches.open(cacheName)).match('/')||Response.error()));
    return;
  }
  if(versionedAssets.has(url.pathname+url.search)){
    event.respondWith(caches.open(cacheName).then(cache=>cache.match(request)).then(response=>response||fetch(request)));
  }
});
self.addEventListener('push',event=>{
  let payload;
  try{payload=event.data?.json();}catch{return;}
  if(!payload)return;
  const test=/^[-a-f0-9]{36}$/.test(payload.testId||'');
  const alert=['work','payment'].includes(payload.type)&&/^[-a-f0-9]{36}$/.test(payload.id||'')&&Number.isSafeInteger(payload.count)&&payload.count>0;
  if(!test&&!alert)return;
  const staff=typeof payload.staff==='string'?payload.staff.trim().slice(0,40):'';
  const items=Array.isArray(payload.items)?payload.items.slice(0,2):[];
  const money=value=>Number.isFinite(value)?new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value):'';
  const line=item=>{
    if(!item||typeof item!=='object')return '';
    const parts=[];
    if(item.jcn)parts.push('JCN '+String(item.jcn).slice(0,50));
    if(item.customer)parts.push(String(item.customer).slice(0,90));
    if(item.vehicle)parts.push(String(item.vehicle).slice(0,80));
    if(payload.type==='work'){
      if(item.work)parts.push(String(item.work).slice(0,72));
      if(Number.isFinite(item.total))parts.push('NPR '+money(item.total));
      if(Number.isFinite(item.due)&&item.due>0)parts.push('Due '+money(item.due));
    }else{
      if(Number.isFinite(item.amount))parts.push('NPR '+money(item.amount));
      if(item.method)parts.push(String(item.method).slice(0,32));
      if(item.receiver)parts.push('Received by '+String(item.receiver).slice(0,40));
      if(item.at){
        const time=Date.parse(item.at);
        if(Number.isFinite(time))parts.push(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true}).format(time));
      }
    }
    return parts.join(' · ').slice(0,220);
  };
  const details=items.map(line).filter(Boolean).join('\n');
  const remaining=Math.max(0,payload.count-items.length);
  const more=remaining?'\n+ '+remaining+' more':'';
  const title=test?'Global Auto Workshop':payload.type==='work'
    ?staff+' added '+(payload.count===1?'work order':payload.count+' work orders')
    :staff+' recorded '+(payload.count===1?'a payment':payload.count+' payments');
  const body=test?'This is your test notification.':(details|| (payload.type==='work'?'New workshop records are ready.':'Payment records are ready.'))+more;
  const firstItem=items[0]||{};
  const notifData=test?{testId:payload.testId}:{
    rowId:Number.isSafeInteger(firstItem.rowId)?firstItem.rowId:null,
    customerId:typeof firstItem.customerId==='string'?firstItem.customerId:null,
    type:payload.type
  };
  event.waitUntil(self.registration.showNotification(title,{
    body,icon:'/icons/app-192.png',tag:test?'global-auto-push-test':'global-auto-alert-'+payload.id,data:notifData
  }).then(async()=>{
    if(!test)return;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of windows)client.postMessage({type:'workshop-push-test',testId:payload.testId});
  }));
});
self.addEventListener('notificationclick',event=>{
  if(event.notification.tag!=='global-auto-push-test'&&!event.notification.tag.startsWith('global-auto-alert-'))return;
  const data=event.notification.data||{};
  event.notification.close();
  const targetUrl=data.rowId?'/?openRow='+encodeURIComponent(data.rowId):data.customerId?'/?openCustomer='+encodeURIComponent(data.customerId):'/';
  event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async windows=>{
    const active=windows.find(client=>new URL(client.url).origin===self.location.origin);
    if(active){
      await active.focus();
      if(data.rowId||data.customerId)active.postMessage({type:'workshop-open-record',rowId:data.rowId,customerId:data.customerId});
      return;
    }
    return self.clients.openWindow(targetUrl);
  }));
});
