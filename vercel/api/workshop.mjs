import { createECDH, createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { get, put, list, del, BlobPreconditionFailedError } from '@vercel/blob';
import { waitUntil } from '@vercel/functions';
import webPush from 'web-push';

const file='workshop-register.json';
const headers={ 'Cache-Control':'private, no-store', 'Vary':'Authorization' };
const result=(error,status)=>Response.json({error},{status,headers});
const digest=value=>createHash('sha256').update(value).digest();
const equal=(a,b)=>timingSafeEqual(digest(a),digest(b));
const signature=(value,password,storageToken)=>createHmac('sha256',storageToken).update(password+'\0'+value).digest('base64url');

function staffSession(request,password,storageToken){
  const token=request.headers.get('Authorization')?.match(/^Bearer ([\w.-]+)$/)?.[1];
  if(!token||token.length>420)return null;
  const [expiry,id,encoded,mac,...extra]=token.split('.');
  if(extra.length||!/^\d+$/.test(expiry)||Number(expiry)<=Date.now()||!id||!encoded||!mac)return null;
  if(!equal(mac,signature([expiry,id,encoded].join('.'),password,storageToken)))return null;
  return {staff:Buffer.from(encoded,'base64url').toString('utf8'),session:id};
}
function pushEndpoint(value){
  if(!value||typeof value.endpoint!=='string'||value.endpoint.length>2048)return null;
  let url;
  try{url=new URL(value.endpoint);}catch{return null;}
  const host=url.hostname;
  const trustedHost=host==='fcm.googleapis.com'||host==='updates.push.services.mozilla.com'||
    host.endsWith('.push.apple.com')||host.endsWith('.notify.windows.com');
  if(url.protocol!=='https:'||url.port||url.username||url.password||url.hash||!trustedHost)return null;
  return url.href;
}
function pushKey(value,length){
  if(typeof value!=='string'||value.length>100||!/^[A-Za-z0-9+/_-]+={0,2}$/.test(value))return null;
  const decoded=Buffer.from(value,'base64url');
  return decoded.length===length?decoded.toString('base64url'):null;
}
function pushSubscription(value){
  const endpoint=pushEndpoint(value);
  if(!endpoint)return null;
  const {p256dh,auth}=value.keys||{};
  const key=pushKey(p256dh,65),secret=pushKey(auth,16);
  if(!key||!secret)return null;
  return {endpoint,keys:{p256dh:key,auth:secret}};
}
function vapidDetails(){
  const privateKey=process.env.WORKSHOP_PUSH_PRIVATE_KEY;
  if(!privateKey)return null;
  const key=createECDH('prime256v1');
  key.setPrivateKey(Buffer.from(privateKey,'base64url'));
  const publicKey=key.getPublicKey().toString('base64url');
  return {subject:'https://global-auto-workshop.vercel.app/',publicKey,privateKey};
}
async function testNotification(request){
  const vapid=vapidDetails();
  if(!vapid)return result('Notification testing is not configured',503);
  if(request.method==='GET')return Response.json({publicKey:vapid.publicKey},{headers});
  if(request.method!=='POST')return result('Method not allowed',405);
  const body=await request.json().catch(()=>null);
  const subscription=pushSubscription(body?.subscription);
  if(!subscription||typeof body?.testId!=='string'||!/^[-a-f0-9]{36}$/.test(body.testId))return result('Invalid browser subscription',400);
  try{
    await webPush.sendNotification(subscription,JSON.stringify({testId:body.testId}),{
      TTL:60,urgency:'high',timeout:8000,
      vapidDetails:vapid
    });
    return new Response(null,{status:202,headers});
  }catch(error){
    if(error.statusCode===404||error.statusCode===410)return result('Notification subscription expired',410);
    console.error('Workshop test notification failed:',error.statusCode||error.name);
    return result('Push service could not accept the test',502);
  }
}
const devicePrefix='notifications/devices/';
function devicePath(subscription){
  return devicePrefix+digest(subscription.endpoint).toString('hex')+'.json';
}
async function registerNotificationDevice(request,token){
  if(request.method!=='POST')return result('Method not allowed',405);
  const body=await request.json().catch(()=>null);
  const endpoint=pushEndpoint(body?.subscription);
  if(!endpoint)return result('This browser’s push provider is unsupported. Open Global Auto in Chrome, Edge, Firefox, or the installed iPhone app.',400);
  const pathname=devicePath({endpoint});
  const subscription=pushSubscription(body.subscription);
  if(!subscription)return result('The browser subscription is missing a valid encryption key.',400);
  await put(pathname,JSON.stringify(subscription),{access:'private',allowOverwrite:true,contentType:'application/json',token});
  return new Response(null,{status:204,headers});
}
function alertEvents(previous,next,staff){
  const oldRows=new Map(previous.rows.map(row=>[row.i,row]));
  const workItems=[],paymentItems=[];
  const clean=(value,max=90)=>typeof value==='string'?value.trim().replace(/\s+/gu,' ').slice(0,max):'';
  const summary=(row)=>({
    jcn:clean(row.v?.[0],50),customer:clean(row.v?.[1]),vehicle:clean(row.v?.[3],80),work:clean(row.v?.[4],72),
    total:Number.isSafeInteger(row.amounts?.total)?row.amounts.total/100:null,
    due:Number.isSafeInteger(row.amounts?.total)&&Number.isSafeInteger(row.amounts?.received)?Math.max(0,row.amounts.total-row.amounts.received)/100:null
  });
  for(const row of next.rows){
    const before=oldRows.get(row.i);
    if(!before)workItems.push(summary(row));
    const received=(row.amounts?.received||0)-(before?.amounts?.received||0);
    if(received>0){
      const latest=row.payments?.[row.payments.length-1]||{};
      paymentItems.push({...summary(row),amount:received/100,method:clean(latest.method,32),receiver:clean(latest.receiver,40),at:clean(latest.at,40)});
    }
  }
  const actor=clean(staff,40)||'Staff';
  return [['work',workItems],['payment',paymentItems]].filter(([,items])=>items.length).map(([type,items])=>({type,count:items.length,items:items.slice(0,2),staff:actor,id:randomUUID()}));
}
async function sendStaffAlerts(events,token){
  const vapid=vapidDetails();
  if(!vapid)return;
  async function deliver(item){
    const blob=await get(item.pathname,{access:'private',useCache:false,token});
    if(blob?.statusCode!==200)return;
    const subscription=pushSubscription(await new Response(blob.stream).json());
    if(!subscription)return;
    for(const event of events){
      try{
        const send=()=>webPush.sendNotification(subscription,JSON.stringify(event),{TTL:86400,urgency:'normal',timeout:5000,vapidDetails:vapid});
        try{await send();}
        catch(error){
          if(error.statusCode&&error.statusCode!==429&&error.statusCode<500)throw error;
          await send();
        }
      }catch(error){
        if(error.statusCode===404||error.statusCode===410){
          await del(item.pathname,{token,ifMatch:blob.blob.etag.replace(/^W\//,'')}).catch(()=>{});
          return;
        }
        console.error('Workshop staff notification failed:',error.statusCode||error.name);
      }
    }
  }
  let cursor;
  do{
    const page=await list({prefix:devicePrefix,limit:100,cursor,token});
    for(let index=0;index<page.blobs.length;index+=15){
      const results=await Promise.allSettled(page.blobs.slice(index,index+15).map(deliver));
      if(results.some(item=>item.status==='rejected'))console.error('Some workshop notification devices could not be reached.');
    }
    cursor=page.hasMore?page.cursor:undefined;
  }while(cursor);
}

function validState(value){
  return value&&Array.isArray(value.rows)&&Array.isArray(value.customers)&&
    value.rows.every(row=>row&&Number.isSafeInteger(row.i)&&typeof row.customerId==='string'&&Array.isArray(row.v)&&row.v.length===8&&row.v.every(cell=>cell===null||typeof cell==='string')&&(row.odometer===undefined||Number.isSafeInteger(row.odometer)&&row.odometer>=0)&&validPayments(row))&&
    value.customers.every(person=>person&&typeof person.id==='string'&&typeof person.name==='string'&&
      (person.email===undefined||typeof person.email==='string'&&person.email.length<=254));
}
const methods=new Set(['Cash','Fonepay / QR','Bank transfer','Cheque','Card','Other']);
function validPayments(row){
  const amounts=row.amounts;
  if(amounts?.gross!==undefined&&(!Number.isSafeInteger(amounts.gross)||!Number.isSafeInteger(amounts.discount)||
    amounts.discount<0||amounts.total!==amounts.gross-amounts.discount||amounts.total<0||
    !(amounts.received===null&&amounts.status==='unverified'||Number.isSafeInteger(amounts.received)&&amounts.received>=0&&amounts.received<=amounts.total)))return false;
  if(row.payments===undefined)return true;
  if(!Array.isArray(row.payments)||!row.payments.every((entry,index)=>entry&&Number.isSafeInteger(entry.amount)&&entry.amount>0&&
    (entry.receiver===undefined||typeof entry.receiver==='string'&&entry.receiver.length<=40&&(entry.receiver.trim()||entry.source==='import'))&&
    typeof entry.note==='string'&&(methods.has(entry.method)&&typeof entry.at==='string'&&Number.isFinite(Date.parse(entry.at))||
      entry.source==='import'&&(entry.method===''||methods.has(entry.method))&&(entry.at===undefined||typeof entry.at==='string'&&Number.isFinite(Date.parse(entry.at)))||
      index===0&&entry.method===''&&entry.at===undefined)))return false;
  const received=row.payments.reduce((total,entry)=>total+entry.amount,0);
  return Number.isSafeInteger(received)&&amounts?.received===received&&Number.isSafeInteger(amounts.total)&&amounts.total>=received&&
    amounts.status===(received===amounts.total?'paid':received?'partial':'unpaid');
}
function preservedPayments(previous,next){
  const nextRows=new Map(next.rows.map(row=>[row.i,row]));
  return previous.rows.every(row=>!nextRows.has(row.i)||!row.payments?.length||row.payments.every((entry,index)=>{
    const nextEntry=nextRows.get(row.i)?.payments?.[index];
    return nextEntry&&entry.amount===nextEntry.amount&&entry.method===nextEntry.method&&entry.at===nextEntry.at&&entry.note===nextEntry.note&&entry.receiver===nextEntry.receiver&&entry.source===nextEntry.source;
  }));
}
function archivedRecords(previous,next,session){
  const nextRows=new Set(next.rows.map(row=>row.i));
  const nextCustomers=new Set(next.customers.map(person=>person.id));
  const rows=previous.rows.filter(row=>!nextRows.has(row.i));
  const customers=previous.customers.filter(person=>!nextCustomers.has(person.id));
  if(!rows.length&&!customers.length)return previous.archive||[];
  return [{at:new Date().toISOString(),staff:session.staff,rows,customers},...(previous.archive||[])];
}
const text=value=>typeof value==='string'?value.trim().replace(/\s+/gu,' ').slice(0,160):'';
const recordActions=new Set(['Opened customer','Opened work order','Opened ledger','Opened invoice','Copied statement','Downloaded statement','Printed invoice','Downloaded invoice']);
function eventFor(session,action,target=''){
  return {at:new Date().toISOString(),staff:session.staff,session:session.session,action,target};
}
async function logAccess(token,event){
  const order=String(9999999999999-Date.parse(event.at)).padStart(13,'0');
  await put('activity/'+order+'-'+randomUUID()+'.json',JSON.stringify(event),{access:'private',contentType:'application/json',token});
}
async function readState(token){
  const blob=await get(file,{access:'private',useCache:false,token});
  if(!blob||blob.statusCode!==200)return null;
  return {data:await new Response(blob.stream).json(),revision:blob.blob.etag.replace(/^W\//,'')};
}
async function activity(url,token){
  const cursor=url.searchParams.get('cursor')||'';
  if(url.searchParams.get('activity')==='changes'){
    const state=await readState(token);
    const offset=Number(cursor);
    if(!Number.isSafeInteger(offset)||offset<0)return result('Invalid activity page',400);
    const items=state?.data.audit||[];
    return Response.json({items:items.slice(offset,offset+25),cursor:offset+25<items.length?String(offset+25):null},{headers});
  }
  const page=await list({prefix:'activity/',limit:25,cursor:cursor||undefined,token});
  const items=await Promise.all(page.blobs.map(async item=>{
    const entry=await get(item.pathname,{access:'private',token});
    return entry?.statusCode===200?new Response(entry.stream).json():null;
  }));
  return Response.json({items:items.filter(Boolean),cursor:page.hasMore?page.cursor:null},{headers});
}
function changes(previous,next,session){
  const entries=[];
  const priorPeople=new Map(previous.customers.map(person=>[person.id,person]));
  const nextPeople=new Map(next.customers.map(person=>[person.id,person]));
  const priorRows=new Map(previous.rows.map(row=>[row.i,row]));
  const nextRows=new Map(next.rows.map(row=>[row.i,row]));
  const customerName=id=>nextPeople.get(id)?.name||priorPeople.get(id)?.name||'';
  const target=row=>[row.v[0]&&'JCN '+row.v[0],customerName(row.customerId)||row.v[1],row.v[3]].filter(Boolean).join(' · ');
  const add=(action,subject)=>entries.push(eventFor(session,action,text(subject)));
  for(const person of next.customers){
    const old=priorPeople.get(person.id);
    if(!old)add('Added customer',person.name);
    else if(old.name!==person.name)add('Renamed customer',old.name+' → '+person.name);
    else if((old.phone||'')!==(person.phone||'')||(old.email||'')!==(person.email||''))add('Updated customer contact',person.name);
    else if(JSON.stringify(old.extraVehicles||[])!==JSON.stringify(person.extraVehicles||[]))add('Updated customer vehicles',person.name);
  }
  for(const person of previous.customers){
    if(nextPeople.has(person.id))continue;
    const changedRow=previous.rows.find(row=>row.customerId===person.id&&nextRows.get(row.i)?.customerId!==person.id);
    const destination=changedRow&&customerName(nextRows.get(changedRow.i)?.customerId);
    add(destination?'Merged customer':'Removed customer profile',destination?person.name+' → '+destination:person.name);
  }
  for(const row of next.rows){
    const old=priorRows.get(row.i);
    if(!old)add('Added work order',target(row));
    else if((row.payments?.length||0)>(old.payments?.length||0)){
      const {method,receiver}=row.payments.at(-1);
      add('Recorded payment',[target(row),method,receiver&&'Received by '+receiver].filter(Boolean).join(' · '));
    }
    else if(old.customerId!==row.customerId||[0,2,3,4,7].some(index=>old.v[index]!==row.v[index]))add('Updated work order',target(row));
    else if(old.odometer!==row.odometer)add('Updated odometer',target(row));
    else if((old.amounts?.discount||0)!==(row.amounts?.discount||0))add('Updated discount',target(row));
    else if(old.amounts?.total!==undefined&&old.amounts.total!==row.amounts?.total&&old.amounts.received===row.amounts?.received)add('Updated price',target(row));
    else if(JSON.stringify(old.amounts)!==JSON.stringify(row.amounts)||old.v[5]!==row.v[5]||old.v[6]!==row.v[6])add('Updated payment',target(row));
  }
  for(const row of previous.rows)if(!nextRows.has(row.i))add('Removed work order',target(row));
  return entries;
}

export default {
  async fetch(request){
    const password=process.env.WORKSHOP_PASSWORD;
    const storageToken=process.env.BLOB_READ_WRITE_TOKEN;
    if(!password||!storageToken)return result('Workshop setup incomplete',503);

    try{
      const url=new URL(request.url);
      if(request.method==='POST'&&!url.searchParams.has('activity')&&!url.searchParams.has('notification')){
        const body=await request.json().catch(()=>null);
        if(typeof body?.password!=='string'||!equal(body.password,password))return result('Invalid password',401);
        const staff=text(body.staff);
        if(!staff||staff.length>40||!/[\p{L}\p{N}]/u.test(staff))return result('Enter a staff name',400);
        const session=randomUUID();
        const value=[Date.now()+30*24*60*60*1000,session,Buffer.from(staff).toString('base64url')].join('.');
        await logAccess(storageToken,eventFor({staff,session},'Signed in'));
        return Response.json({token:value+'.'+signature(value,password,storageToken)},{headers});
      }
      const session=staffSession(request,password,storageToken);
      if(!session)return result('Sign-in required',401);
      const notification=url.searchParams.get('notification');
      if(notification==='test')return await testNotification(request);
      if(notification==='register')return await registerNotificationDevice(request,storageToken);
      if(url.searchParams.has('activity')){
        if(request.method==='GET')return await activity(url,storageToken);
        if(request.method==='POST'){
          const body=await request.json().catch(()=>null);
          if(!recordActions.has(body?.action))return result('Invalid activity',400);
          await logAccess(storageToken,eventFor(session,body.action,text(body.target)));
          return new Response(null,{status:204,headers});
        }
        return result('Method not allowed',405);
      }
      if(request.method==='GET'){
        const state=await readState(storageToken);
        if(!state)return result('Workbook import required',404);
        await logAccess(storageToken,eventFor(session,'Opened register'));
        const {rows,customers}=state.data;
        return Response.json({rows,customers,staff:session.staff},{headers:{...headers,'X-Workshop-Revision':state.revision}});
      }
      if(request.method==='PUT'){
        const ifMatch=request.headers.get('X-Workshop-Revision');
        if(!ifMatch||ifMatch.length>128||ifMatch==='*')return result('Reload the register before saving',428);
        const value=await request.json().catch(()=>null);
        if(!validState(value))return result('Invalid workshop data',400);
        const current=await readState(storageToken);
        if(!current)return result('Workbook import required',404);
        if(current.revision!==ifMatch)return result('The register changed',412);
        const remainingIds=new Set(value.customers.map(customer=>customer.id));
        const removedCount=current.data.customers.filter(customer=>!remainingIds.has(customer.id)).length;
        if(removedCount>1||value.confirmation?.bulkDelete===true){
          const supplied=value.confirmation?.password;
          if(typeof supplied!=='string'||!equal(supplied,password))return result('Workshop password required',403);
        }
        if(!preservedPayments(current.data,value))return result('Recorded payments cannot be overwritten',409);
        const {rows,customers}=value;
        const audit=[...changes(current.data,value,session),...(current.data.audit||[])];
        const archive=archivedRecords(current.data,value,session);
        const blob=await put(file,JSON.stringify({rows,customers,audit,archive}),{access:'private',allowOverwrite:true,ifMatch,contentType:'application/json',token:storageToken});
        const events=alertEvents(current.data,value,session.staff);
        if(events.length)waitUntil(sendStaffAlerts(events,storageToken).catch(error=>console.error('Workshop alert dispatch failed:',error.name)));
        return new Response(null,{status:204,headers:{...headers,'X-Workshop-Revision':blob.etag}});
      }
      return result('Method not allowed',405);
    }catch(error){
      if(error instanceof BlobPreconditionFailedError)return result('The register changed',412);
      console.error('Workshop storage request failed:',error?.name);
      return result('Workshop storage unavailable',503);
    }
  }
};
