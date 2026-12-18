const cacheName='global-auto-bbe70c16223c';
const shell=["/","/register.js?v=bbe70c16223c","/pwa.js?v=bbe70c16223c","/register.css?v=bbe70c16223c","/cloud.js?v=bbe70c16223c","/manifest.webmanifest","/icons/app-180.png","/icons/app-192.png","/icons/app-512.png","/icons/global-auto-logo.png","/payment/fonepay-qr.png?v=bbe70c16223c"];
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
  const types=['work','payment','party-bill','party-payment'];
  const test=/^[-a-f0-9]{36}$/.test(payload.testId||'');
  const alert=types.includes(payload.type)&&/^[-a-f0-9]{36}$/.test(payload.id||'')&&Number.isSafeInteger(payload.count)&&payload.count>0;
  if(!test&&!alert)return;
  const staff=typeof payload.staff==='string'?payload.staff.trim().slice(0,40):'Staff';
  const items=Array.isArray(payload.items)?payload.items.slice(0,2):[];
  const num=value=>Number.isFinite(value)?new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(value):'';
  const clip=(value,max=60)=>String(value||'').slice(0,max);
  const line=item=>{
    if(!item||typeof item!=='object')return '';
    if(payload.type==='work')return [clip(item.customer),item.jcn&&'JCN '+clip(item.jcn,20),clip(item.vehicle,40)].filter(Boolean).join(' · ');
    if(payload.type==='payment')return 'Received '+num(item.amount)+(item.customer?' from '+clip(item.customer):'')+(item.jcn?' for JCN '+clip(item.jcn,20):'');
    if(payload.type==='party-bill')return clip(item.party)+' · bill '+num(item.amount);
    return 'Paid '+num(item.amount)+' to '+clip(item.party);
  };
  const verbs={
    work:['added a work order','added {n} work orders'],
    payment:['recorded a payment','recorded {n} payments'],
    'party-bill':['added a supplier bill','added {n} supplier bills'],
    'party-payment':['paid a supplier','made {n} supplier payments']
  };
  const verb=test?'':verbs[payload.type][payload.count===1?0:1].replace('{n}',payload.count);
  const title=test?'Global Auto Workshop':staff+' '+verb;
  const remaining=Math.max(0,payload.count-items.length);
  const body=test?'This is your test notification.':items.map(line).filter(Boolean).join('\n')+(remaining?'\n+ '+remaining+' more':'');
  const first=items[0]||{};
  const notifData=test?{testId:payload.testId}:{
    rowId:Number.isSafeInteger(first.rowId)?first.rowId:null,
    customerId:typeof first.customerId==='string'?first.customerId:null,
    partyId:typeof first.partyId==='string'?first.partyId:null,
    type:payload.type
  };
  event.waitUntil(self.registration.showNotification(title,{
    body:body||'Open the app to see details.',icon:'/icons/app-192.png',tag:test?'global-auto-push-test':'global-auto-alert-'+payload.id,data:notifData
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
  const targetUrl=data.rowId?'/?openRow='+encodeURIComponent(data.rowId):data.partyId?'/?openParty='+encodeURIComponent(data.partyId):data.customerId?'/?openCustomer='+encodeURIComponent(data.customerId):'/';
  event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async windows=>{
    const active=windows.find(client=>new URL(client.url).origin===self.location.origin);
    if(active){
      await active.focus();
      if(data.rowId||data.customerId||data.partyId)active.postMessage({type:'workshop-open-record',rowId:data.rowId,customerId:data.customerId,partyId:data.partyId});
      return;
    }
    return self.clients.openWindow(targetUrl);
  }));
});
