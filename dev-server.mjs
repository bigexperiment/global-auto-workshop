// Local development server. Serves vercel/public and emulates /api/workshop
// with a JSON file on disk instead of Vercel Blob. Not used in production.
//   node build-vercel.mjs && node dev-server.mjs
// Sign in with any name and password: workshop  (override with WORKSHOP_PASSWORD)
import {createServer} from 'node:http';
import {readFile,writeFile,stat} from 'node:fs/promises';
import {createHash,randomUUID} from 'node:crypto';
import {extname} from 'node:path';
import {buildLedgerXlsx,nepalDateStamp} from './cloudflare/src/ledger-xlsx.mjs';

const port=Number(process.env.PORT||5173);
const password=process.env.WORKSHOP_PASSWORD||'workshop';
const root=new URL('./vercel/public/',import.meta.url);
const store=new URL('./.local-data.json',import.meta.url);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'};

function seed(){
  const people=[
    ['c1','Hari Thapa','9851022334'],
    ['c2','Gita Rai','9841277881'],
    ['c3','Ram KC','9803312009'],
    ['c4','Sunita Shah','9860044512'],
    ['c5','Dipak Rana','9813099001'],
    ['c6','Anil Joshi','9849011223'],
    ['c7','Bishal Gurung','9851188420'],
    ['c8','Puja Lama','9841559021'],
    ['c9','Suman Shrestha','9801123498'],
    ['c10','Kiran Adhikari','9851099812'],
    ['c11','Nisha Magar','9843210099'],
    ['c12','Prakash Basnet','9818765432']
  ];
  const jobs=[
    ['c1','BA 2 PA 4521 Toyota Hilux','Engine oil + filter, front brake pads, AC gas',22000,1000,12000,'Cash','2026-12-10'],
    ['c2','BA 14 CHA 889 Suzuki Swift','Clutch plate replacement',18500,0,0,'','2026-12-10'],
    ['c3','BA 5 KHA 3321 Mahindra Scorpio','Front suspension overhaul',26400,400,26000,'Fonepay / QR','2026-12-09'],
    ['c4','BA 9 PA 1180 Hyundai Creta','Full service + wheel alignment',14200,0,10000,'Cash','2026-12-08'],
    ['c5','BA 1 JA 4410 Ford EcoSport','Gearbox repair',35000,0,0,'','2026-12-06'],
    ['c6','GA 1 PA 552 Tata Nexon EV','Diagnostics + software update',4500,0,4500,'Bank transfer','2026-12-05'],
    ['c7','BA 3 CHA 7712 Hyundai i20','Denting & paint — left fender + door',19500,500,19000,'Fonepay / QR','2026-12-04'],
    ['c8','BA 7 KHA 9090 Kia Seltos','Front brake disc skimming & pads',11200,0,8000,'Cash','2026-12-03'],
    ['c9','BA 16 CHA 2201 Suzuki Baleno','Radiator flush + coolant replacement',6800,0,6800,'Fonepay / QR','2026-12-02'],
    ['c10','BA 11 CHA 6543 Toyota Prado','Timing belt + water pump kit',48000,2000,25000,'Bank transfer','2026-12-01'],
    ['c11','BA 8 CHA 3098 Honda WR-V','AC compressor repair + gas refill',16500,500,16000,'Card','2026-11-29'],
    ['c12','BA 21 CHA 4419 Mahindra Bolero','Leaf spring bush + shock absorbers',15400,0,0,'','2026-11-28'],
    ['c1','BA 2 PA 4521 Toyota Hilux','Battery replacement (Amaron 90Ah)',9800,0,9800,'Cash','2026-11-25'],
    ['c4','BA 9 PA 1180 Hyundai Creta','Denting and paint, rear bumper',28000,2000,26000,'Fonepay / QR','2026-11-22'],
    ['c7','BA 3 CHA 7712 Hyundai i20','Periodic 40k km service + spark plugs',12400,400,12000,'Cash','2026-11-19'],
    ['c9','BA 16 CHA 2201 Suzuki Baleno','Alternator bearing + drive belt',8900,0,5000,'Fonepay / QR','2026-11-16'],
    ['c2','BA 14 CHA 889 Suzuki Swift','Wheel balancing + 2 new tyres',17600,600,17000,'Card','2026-11-14'],
    ['c10','BA 11 CHA 6543 Toyota Prado','Headlight assembly + fog lamp wiring',13500,0,13500,'Bank transfer','2026-11-10'],
    ['c6','GA 1 PA 552 Tata Nexon EV','Cabin AC filter + wiper blades',3200,0,3200,'Cash','2026-11-08'],
    ['c12','BA 21 CHA 4419 Mahindra Bolero','Starter motor overhaul + solenoid',9200,200,0,'','2026-11-05']
  ];
  const rows=jobs.map(([cid,vehicle,work,gross,discount,paid,method,date],i)=>{
    const p=people.find(x=>x[0]===cid);const total=(gross-discount)*100,received=paid*100;
    return {i:i+1,customerId:cid,v:[String(1060-i),p[1],p[2],vehicle,work,String(gross-discount),method||null,date],
      amounts:{gross:gross*100,discount:discount*100,total,received,status:received===total?'paid':received?'partial':'unpaid'},
      payments:received?[{amount:received,method,at:date+'T10:00:00.000Z',note:'',receiver:'Ramesh'}]:[]};
  });
  const parties=[
    {id:'p1',name:'Himalayan Auto Parts',phone:'9851044221',entries:[
      {id:'e1',date:'2026-11-18',particulars:'Toyota Hilux brake pads & oil filters',debit:2450000,credit:0},
      {id:'e2',date:'2026-11-24',particulars:'Fonepay payment',debit:0,credit:1500000},
      {id:'e3',date:'2026-12-02',particulars:'Mahindra Scorpio suspension bush kit',debit:1820000,credit:0},
      {id:'e4',date:'2026-12-09',particulars:'Cash paid',debit:0,credit:1000000}
    ]},
    {id:'p2',name:'Pokhara Lubricants & Tyres',phone:'9846011900',entries:[
      {id:'e5',date:'2026-11-20',particulars:'Castrol 5W-30 20L drum (x2)',debit:3200000,credit:0},
      {id:'e6',date:'2026-11-28',particulars:'MRF tyres 205/65 R16 (x4)',debit:4400000,credit:0},
      {id:'e7',date:'2026-12-04',particulars:'Bank transfer — Siddhartha Bank',debit:0,credit:5000000},
      {id:'e8',date:'2026-12-10',particulars:'Coolant & brake fluid box',debit:680000,credit:0}
    ]},
    {id:'p3',name:'Gandaki Battery & Electricals',phone:'9802833112',entries:[
      {id:'e9',date:'2026-11-22',particulars:'Amaron 90Ah battery (x2)',debit:1960000,credit:0},
      {id:'e10',date:'2026-11-25',particulars:'Cash — full settlement',debit:0,credit:1960000}
    ]},
    {id:'p4',name:'Bagar Spares & Bearings',phone:'9846199402',entries:[
      {id:'e11',date:'2026-12-01',particulars:'Wheel bearings, clutch plate & release bearing',debit:1540000,credit:0},
      {id:'e12',date:'2026-12-06',particulars:'Alternator belt & fan belt assorted',debit:420000,credit:0},
      {id:'e13',date:'2026-12-08',particulars:'Fonepay partial',debit:0,credit:1200000}
    ]},
    {id:'p5',name:'Shree Ganesh Denting & Paint House',phone:'9856077815',entries:[
      {id:'e14',date:'2026-11-29',particulars:'2K clear coat, primer & pearl white paint',debit:1150000,credit:0},
      {id:'e15',date:'2026-12-07',particulars:'Body filler putty & sanding discs',debit:380000,credit:0},
      {id:'e16',date:'2026-12-11',particulars:'Cash paid',debit:0,credit:1530000}
    ]}
  ];
  return {rows,customers:people.map(([id,name,phone])=>({id,name,phone})),parties};
}
async function load(){try{return JSON.parse(await readFile(store,'utf8'));}catch{const s=seed();await save(s);return s;}}
const save=s=>writeFile(store,JSON.stringify(s,null,1));
const rev=s=>createHash('sha1').update(JSON.stringify(s)).digest('hex');
const sessions=new Map();
const json=(res,status,body,extra={})=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...extra});res.end(body===undefined?'':JSON.stringify(body));};
const body=req=>new Promise(r=>{let d='';req.on('data',c=>d+=c);req.on('end',()=>{try{r(JSON.parse(d));}catch{r(null);}});});

let localBackup=null;
async function makeLocalBackup(){
  const state=await load();
  const bytes=Buffer.from(buildLedgerXlsx(state));
  const now=new Date();
  localBackup={filename:`global-auto-backup-${nepalDateStamp(now)}.xlsx`,createdAt:now.toISOString(),rowCount:state.rows.length,customerCount:state.customers.length,sizeBytes:bytes.byteLength,bytes};
  return localBackup;
}

async function api(req,res,url){
  if(req.method==='POST'&&!url.searchParams.has('activity')&&!url.searchParams.has('notification')&&!url.searchParams.has('backup')){
    const b=await body(req);
    if(b?.password!==password)return json(res,401,{error:'Invalid password'});
    const staff=String(b.staff||'').trim();if(!staff)return json(res,400,{error:'Enter a staff name'});
    const token=Date.now()+30*864e5+'.'+randomUUID()+'.'+Buffer.from(staff).toString('base64url')+'.local';
    sessions.set(token,staff);return json(res,200,{token});
  }
  const token=req.headers.authorization?.replace(/^Bearer /,'');
  const staff=sessions.get(token)||(token?.endsWith('.local')&&Buffer.from(token.split('.')[2]||'','base64url').toString());
  if(!staff)return json(res,401,{error:'Sign-in required'});
  if(url.searchParams.has('notification'))return json(res,503,{error:'Notifications are not available locally'});
  const backupMode=url.searchParams.get('backup');
  if(backupMode==='status'){const b=localBackup||await makeLocalBackup();const {bytes,...meta}=b;return json(res,200,{backup:meta});}
  if(backupMode==='run'&&req.method==='POST'){const b=await makeLocalBackup();const {bytes,...meta}=b;return json(res,200,{backup:meta});}
  if(backupMode==='download'){const b=localBackup||await makeLocalBackup();res.writeHead(200,{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Content-Disposition':`attachment; filename="${b.filename}"`,'Cache-Control':'no-store'});return res.end(b.bytes);}
  if(url.searchParams.has('activity'))return req.method==='GET'?json(res,200,{items:[],cursor:null}):json(res,204);
  const state=await load();
  if(req.method==='GET')return json(res,200,{...state,staff},{'X-Workshop-Revision':rev(state)});
  if(req.method==='PUT'){
    if(req.headers['x-workshop-revision']!==rev(state))return json(res,412,{error:'The register changed'});
    const b=await body(req);if(!b||!Array.isArray(b.rows)||!Array.isArray(b.customers))return json(res,400,{error:'Invalid workshop data'});
    const next={rows:b.rows,customers:b.customers,parties:Array.isArray(b.parties)?b.parties:(state.parties||[])};await save(next);
    return json(res,204,undefined,{'X-Workshop-Revision':rev(next)});
  }
  json(res,405,{error:'Method not allowed'});
}

createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/api/workshop')return api(req,res,url).catch(e=>{console.error(e);json(res,503,{error:'Local storage error'});});
  let path=decodeURIComponent(url.pathname);if(path.endsWith('/'))path+='index.html';
  const file=new URL('.'+path,root);
  try{await stat(file);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(await readFile(file));}
  catch{res.writeHead(404);res.end('Not found');}
}).listen(port,()=>console.log(`Global Auto Workshop (local) → http://localhost:${port}  ·  password: ${password}`));
