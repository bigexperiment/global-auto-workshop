// Bikram Sambat month data from nepali-date-converter 3.4.0 (MIT).
const calendar=(()=>{
  const lengths=[[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,32,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,32,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,31,29,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,29,30,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,31,32,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,30],[31,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,29,30,29,30,30],[31,32,31,32,31,30,30,30,29,29,30,31],[30,32,31,32,31,30,30,30,29,30,29,31],[31,31,32,31,31,31,30,29,30,29,30,30],[31,31,32,31,31,31,30,30,29,30,30,30],[30,31,32,32,30,31,30,30,29,30,30,30],[30,32,31,32,31,30,30,30,29,30,30,30],[30,32,31,32,31,30,30,30,29,30,30,30]];
  const firstYear=2000;
  const dayMs=86400000;
  const firstDay=Date.UTC(1943,3,14);
  const months=['Baisakh','Jestha','Asar','Shrawan','Bhadra','Ashwin','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra'];
  const toNepali=value=>String(value);
  const digits='०१२३४५६७८९';
  const fromNepali=value=>String(value??'').replace(/[०-९]/g,digit=>String(digits.indexOf(digit)));
  const pad=value=>String(value).padStart(2,'0');
  const parts=value=>{
    const input=fromNepali(value).trim();
    const numeric=input.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if(numeric)return numeric.slice(1).map(Number);
    const readable=input.match(/^(\d{1,2})\s+([a-z]+),?\s+(\d{4})$/i);
    if(!readable)return null;
    const month=months.findIndex(name=>name.toLowerCase()===readable[2].toLowerCase());
    return month<0?null:[Number(readable[3]),month+1,Number(readable[1])];
  };
  const format=(year,month,date)=>year+'-'+pad(month)+'-'+pad(date);
  const offsets=[0];
  for(const year of lengths)for(const count of year)offsets.push(offsets.at(-1)+count);
  function monthLength(year,month){return month>0&&month<=12?lengths[year-firstYear]?.[month-1]:undefined;}
  function toAD(value){
    const parsed=parts(value);
    if(!parsed)return '';
    const [year,month,date]=parsed;
    const count=monthLength(year,month);
    if(!count||date<1||date>count)return '';
    const index=(year-firstYear)*12+month-1;
    return new Date(firstDay+(offsets[index]+date-1)*dayMs).toISOString().slice(0,10);
  }
  function fromAD(value){
    const parsed=parts(value);
    if(!parsed)return '';
    const [year,month,date]=parsed;
    const normalized=format(year,month,date);
    const instant=new Date(normalized+'T00:00:00Z');
    if(!Number.isFinite(+instant)||instant.toISOString().slice(0,10)!==normalized)return '';
    const index=(+instant-firstDay)/dayMs;
    if(index<0||index>=offsets.at(-1))return '';
    let low=0,high=offsets.length-1;
    while(low+1<high){
      const middle=Math.floor((low+high)/2);
      if(offsets[middle]<=index)low=middle;
      else high=middle;
    }
    return format(firstYear+Math.floor(low/12),low%12+1,index-offsets[low]+1);
  }
  function display(value){
    const parsed=parts(fromAD(value));
    if(!parsed)return 'Date unavailable';
    const [year,month,date]=parsed;
    return date+' '+months[month-1]+', '+year;
  }
  function recordDate(value){
    const parsed=parts(value);
    if(!parsed)return '';
    const [year,month,date]=parsed;
    const iso=format(year,month,date);
    // Older workbook imports stored their B.S. service dates as ISO-shaped text.
    if(year>=2070)return toAD(iso);
    return fromAD(iso)?iso:'';
  }
  return {firstYear,lastYear:firstYear+lengths.length-1,months,toNepali,fromNepali,parts,format,monthLength,toAD,fromAD,toADRecord:recordDate,display};
})();
let openNepaliPicker;
let nepaliFieldCount=0;
function nepaliDateField(container,labelText,name,{value='',required=false,id}={}){
  const root=make('div',undefined,'date-field');
  const input=make('input');
  input.type='text';input.autocomplete='off';input.required=required;input.maxLength=24;
  input.id='bs-date-'+(++nepaliFieldCount);
  input.placeholder='e.g. 4 Mangsir, 2083';
  const label=make('label',labelText);
  label.htmlFor=input.id;
  const hidden=make('input');
  hidden.type='hidden';
  if(name)hidden.name=name;
  if(id)hidden.id=id;
  const control=make('div',undefined,'bs-control');
  const toggle=button(undefined,'secondary bs-toggle',()=>panel.hidden?open():close());
  toggle.setAttribute('aria-label',labelText+' open calendar');
  toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/></svg>';
  control.append(input,toggle);
  const panel=make('div',undefined,'bs-panel');
  panel.hidden=true;
  panel.id=input.id+'-calendar';
  panel.setAttribute('role','group');
  panel.setAttribute('aria-label',labelText+' calendar');
  toggle.setAttribute('aria-controls',panel.id);
  const head=make('div',undefined,'bs-head');
  const year=make('select'),month=make('select');
  year.setAttribute('aria-label','Year');month.setAttribute('aria-label','Month');
  const today=()=>calendar.fromAD(nepalInput(new Date()).slice(0,10));
  const current=calendar.parts(today());
  const supportedYears=Array.from({length:calendar.lastYear-calendar.firstYear+1},(_,index)=>calendar.lastYear-index);
  for(const item of supportedYears)year.add(new Option(calendar.toNepali(item),item));
  calendar.months.forEach((item,index)=>month.add(new Option(item,index+1)));
  head.append(month,year);
  const grid=make('div',undefined,'bs-grid');
  const actions=make('div',undefined,'bs-actions');
  actions.append(action('Today',()=>{set(calendar.toAD(today()),true);close(true);}));
  const clear=action('Clear date',()=>{set('',true);close(true);});
  clear.hidden=required;
  actions.append(clear);
  const error=make('p',undefined,'bs-error');
  error.id=input.id+'-error';
  error.hidden=true;
  error.setAttribute('role','status');
  input.setAttribute('aria-describedby',error.id);
  panel.append(head,grid,actions);
  root.append(label,control,hidden,error,panel);
  container.append(root);
  function check(notify){
    const raw=input.value.trim();
    const ad=raw?calendar.toAD(raw):'';
    const message=raw&&!ad?'Enter a valid Nepali date.':'';
    input.setCustomValidity(message);
    input.setAttribute('aria-invalid',String(Boolean(message)));
    error.hidden=!message;
    error.textContent=message;
    if(hidden.value!==ad){
      hidden.value=ad;
      if(notify)hidden.dispatchEvent(new Event('change',{bubbles:true}));
    }
    return ad;
  }
  function set(ad,notify=false){
    const bs=calendar.fromAD(ad);
    input.value=bs?calendar.display(ad):'';
    check(notify);
  }
  function renderDays(){
    const y=Number(year.value),m=Number(month.value);
    const start=calendar.toAD(calendar.format(y,m,1));
    const day=new Date(start+'T00:00:00Z').getUTCDay();
    grid.replaceChildren();
    for(const name of ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'])grid.append(make('span',name,'bs-weekday'));
    for(let i=0;i<day;i++)grid.append(make('span'));
    for(let date=1;date<=calendar.monthLength(y,m);date++){
      const bs=calendar.format(y,m,date);
      const ad=calendar.toAD(bs);
      const choice=button(calendar.toNepali(date),'bs-day',()=>{set(ad,true);close(true);});
      choice.setAttribute('aria-label',calendar.display(ad));
      choice.setAttribute('aria-pressed',String(hidden.value===ad));
      if(bs===today())choice.setAttribute('aria-current','date');
      grid.append(choice);
    }
  }
  function open(){
    openNepaliPicker?.();
    const [y,m]=calendar.parts(calendar.fromAD(hidden.value))||current||[calendar.lastYear,1];
    year.value=y;month.value=m;
    panel.hidden=false;toggle.setAttribute('aria-expanded','true');
    openNepaliPicker=close;
    renderDays();
    month.focus();
  }
  function close(focus=false){
    panel.hidden=true;toggle.setAttribute('aria-expanded','false');
    if(openNepaliPicker===close)openNepaliPicker=undefined;
    if(focus)toggle.focus();
  }
  input.addEventListener('input',()=>check(true));
  input.addEventListener('blur',()=>{const ad=check(true);if(ad)set(ad);});
  for(const select of [year,month])select.addEventListener('change',renderDays);
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!panel.hidden){event.preventDefault();event.stopPropagation();close(true);}
  });
  root.addEventListener('focusout',event=>{
    if(event.relatedTarget&&!root.contains(event.relatedTarget))close();
  });
  set(value);
  return {root,hidden,input,set};
}

const icons={list:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m4 9v-2a4 4 0 0 0-3-4"/>',wrench:'<path d="M21 7a5 5 0 0 1-6.5 4.8L7 19.3a2 2 0 0 1-2.8-2.8l7.5-7.5A5 5 0 0 1 18 3l-3 3 3 3z"/>',car:'<path d="m5 11 2-5h10l2 5m-15 0h16l1 2v4H3v-4zm2 6v2m12-2v2M6 14h2m8 0h2"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',reset:'<path d="M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',truck:'<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',pen:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>'};
document.querySelectorAll('[data-icon]').forEach(node=>{node.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[node.dataset.icon]+'</svg>';});
const $=id=>document.getElementById(id);
const business='GLOBAL AUTO ENGINEERING WORKS PVT LTD';
const fonepayQR='/payment/fonepay-qr.png?v=c86d201656e1';
const fonepayMatrix=["11111110110010000010000100010110000101011101100001001001001111111","10000010110001101010011001010001110011111010110101011100101000001","10111010100111010111110000001001111000100111110011010010101011101","10111010001011100000100100100011100100000010110111000011001011101","10111010011011101011010111101111111001111101110101011100101011101","10000010110010001100010110000110001011111001001100101110001000001","11111110101010101010101010101010101010101010101010101010101111111","00000000100111101101011011110110001000101010001100010011000000000","00111010111101010001011100010111111001000001111011000110111100111","00101000100001101000000000010010011010010100110000000010000111011","10111110110100111011011101101000101110100001101011111111000111010","00110000001111001001100011110001110100010101100101101010000110000","01001010011011110100100010111010000110101000011010110000001111111","11000000000111010000010011100100010110011100010111110011010001001","10011010010100101011100010111000111101010111001110010101111100010","10001101101100000010110111011000010101000001110100001011010100011","11011111000001001110010110011101001000000000000010010010100011110","00100100011001110001101111111001000101111101010000001010000110000","00110111111010111000010000100110111001100110000011110101101110011","11110001100000111011100101001011111110001110110001001011110100010","01000110010000100001000001111101010111001011011110110011110011110","10101000000011011010011100001010000111111000010001000010010010001","11000111110101110000100111010011011001010010001100110101001010010","11011100010001010010011011100100001001100011000101011111011001001","10101011110111111100101000110101011011010110000010100001100110010","01111000100110111111100000111101101011111101000010000010010100101","11110110010010011100100101111001011110100100001011110100010011010","01101100100000100111001001001110111110000111110011001110110101010","00000110111011110000101111111011101110011110011100110111110010010","10100001011110010000110100011111010101100100010000000010010100111","01001111100101001001100111110111111110101000001101110101111111100","00101000101011100010100110100110001010101111100100000000100011001","01011010110001111111010100010010101000001100000011110111101010101","01001000111101000101010101001110001010100100110010000010100010010","00011111101101000110100101110111111101111100001011110101111110000","11110000101111111100011000110111001101100101000001001011001010011","01001011100010111001101100101110101001101111010111110010100101110","00011100111111100000001001101111111010001111110011010110100011011","00100110001001100000110101111000000000111010001000010011110011010","10100101001001001101010001111111110101111001010101011101001010010","11010110100010111010001101000001011101110111011011100100001101101","11000100111101001111110001100010100111010001000001010110001010001","10010111000100111110101101010001101011100011010110001110100000010","11011100010011001011000111001000011011011100000010010011011110010","01010111111010101000110110110101010000011111000111100010010101111","11110001011101110010011101100001011101011001000110011110010011001","10111011100111101111101001001100011010110000010001110010010100110","01000001011101100011011111100101011111111101110010110110101110010","00111011100000111110010011010100011101010100000111100101010001110","11001100010100011100001011011101010101110101010011000011101111101","11011011100011110010001100100110110000010001001100100101110010110","11001001111010010001000010000000111100101001100101001101001001010","00110010010111011100011011101011101110011110011010110000010010110","01010001000110001000000100101000101110111010110110011101110110001","00110110011110101001000111110111101011001000001111110010010000000","10010001111010100101000110111011001100011011110100001011101100000","01101010001111111011011110010111111000111100001011010010111111110","00000000100110110010111100000110001110110100110000001010100011001","11111110001001000111010010010110101011000010001011010101101011110","10000010000101111010100011100010001001111010101100001010100010000","10111010100111001001001010011011111100010111011011010110111111110","10111010100100101110110000100011010110101100001000010011000110010","10111010110011000110101001000110011010101100010011100101010110110","10000010001111100010110001001101000101010001110001101110000111010","11111110011100111001011100011001100010110110000111110100010010000"];
const companyLogo=window.workshopCloud?'/icons/global-auto-logo.png':'';
const brandMark='<path d="M12 2.7 20.1 7.4v9.2L12 21.3l-8.1-4.7V7.4z"/><path d="M7.5 15.5v-4l4.5-2.6 4.5 2.6v4l-2-1.2v-1.8L12 11l-2.5 1.5v1.8z"/><path d="M12 3v3m-8 1.5 2.5 1.4m13.5-1.4-2.5 1.4M4 16.6l2.5-1.4m13.5 1.4-2.5-1.4M12 21v-3"/>';
document.querySelector('.logo').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+brandMark+'</svg>';
if(companyLogo){
  const mark=document.querySelector('.logo');
  mark.classList.add('brand-logo');
  mark.innerHTML='<img src="'+companyLogo+'" alt="">';
}
document.title=business+' · Workshop';
document.querySelector('.brand div').firstChild.textContent='GLOBAL AUTO';
if(!window.workshopCloud)document.querySelector('.readonly').lastChild.textContent=' Session preview';
const heroActions=document.createElement('div');
heroActions.className='hero-actions';
document.querySelector('.hero-art').replaceWith(heroActions);
const searchTitle=document.createElement('span');
searchTitle.id='search-title';
searchTitle.className='search-title';
searchTitle.textContent='Search work orders';
document.querySelector('.searchline').before(searchTitle);
$('query').setAttribute('aria-label','Search work orders');
$('query').placeholder='JCN, customer, vehicle or work';
const normalized=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim();
const compact=value=>normalized(value).replace(/[^\p{L}\p{N}]/gu,'');
const key=value=>normalized(value).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const isDate=value=>/^\d{4}-\d{2}-\d{2}$/.test(value??'');
const isCancelled=value=>/^cancel(?:l?ed|l?ation)?$|^cancle$/i.test(value??'');
const vals=values=>[...new Map(values.filter(Boolean).map(value=>[compact(value),value])).values()];
function indexRow(v,i,customerId,odometer){
  const date=calendar.toADRecord(v[7]);
  const searchable=[...v,date&&calendar.fromAD(date),date&&calendar.display(date),odometer];
  return {v,i,customerId,...(Number.isSafeInteger(odometer)&&odometer>=0?{odometer}:{}),cancel:isCancelled(v[1])||isCancelled(v[4]),date,payment:key(v[6]),search:searchable.map(normalized).join(' '),compact:searchable.map(compact).join(' ')};
}
const rows=JSON.parse($('data').textContent).map((v,i)=>indexRow(v,i,key(v[1])));
const profiles=new Map(JSON.parse($('local-customers').textContent).map(person=>[person.id,{...person,replacedPhones:new Set(person.replacedPhones)}]));
for(const row of rows){
  if(!row.customerId||row.cancel) continue;
  if(!profiles.has(row.customerId)) profiles.set(row.customerId,{id:row.customerId,name:row.v[1],phone:''});
}
const newest=(a,b)=>b.date.localeCompare(a.date)||b.i-a.i;
let customers=[];
const effectiveAmountsMap=new Map();
function customerDirectPayments(person){
  return Array.isArray(person?.payments)?person.payments:[];
}
function customerSummary(person){
  let charged=0,rowReceived=0,review=0,unverified=0;
  for(const row of (person?.rows||[])){
    if(row.cancel)continue;
    const a=rawAmountsFor(row);
    charged+=a.total??0;
    if(a.received===null){review++;unverified+=a.total??0;}
    else rowReceived+=a.received;
  }
  const directReceived=customerDirectPayments(person).reduce((s,p)=>s+(p.amount||0),0);
  const received=rowReceived+directReceived;
  const balance=charged-received;
  return {charged,rowReceived,directReceived,received,balance,review,unverified};
}
function updateDirectory(){
  effectiveAmountsMap.clear();
  for(const person of profiles.values())person.rows=[];
  for(const row of rows){
    row.profile=row.cancel?undefined:profiles.get(row.customerId);
    row.profile?.rows.push(row);
  }
  for(const person of profiles.values()){
    person.rows.sort(newest);
    const historical=[...(person.extraPhones||[]),...person.rows.map(row=>row.v[2])];
    person.phones=vals([person.phone,...historical.filter(phone=>!person.replacedPhones?.has(compact(phone)))]);
    person.vehicles=vals([...(person.extraVehicles||[]),...person.rows.map(row=>row.v[3])]);
    person.search=[person.name,person.email,...person.phones,...person.vehicles].map(compact).join(' ');
    // Virtually allocate customer-level payments FIFO across open work orders for display/status
    let pool=customerDirectPayments(person).reduce((s,p)=>s+(p.amount||0),0);
    const oldest=[...person.rows].sort((a,b)=>(a.date||'').localeCompare(b.date||'')||a.i-b.i);
    for(const row of oldest){
      const a=rawAmountsFor(row);
      if(a.received===null||a.total===null){effectiveAmountsMap.set(row.i,a);continue;}
      const gap=Math.max(0,a.total-a.received);
      const applied=Math.min(pool,gap);
      pool-=applied;
      const received=a.received+applied;
      effectiveAmountsMap.set(row.i,{...a,received,status:paymentStatus(a.total,received)});
    }
  }
  customers=[...profiles.values()].sort((a,b)=>a.name.localeCompare(b.name));
  const paymentNames=new Map();
  for(const row of rows){
    if(row.payment&&!paymentNames.has(row.payment))paymentNames.set(row.payment,row.v[6]);
    for(const entry of row.payments||[])if(entry.method)paymentNames.set(key(entry.method),entry.method);
  }
  const payment=$('payment');
  const selected=payment.value;
  payment.replaceChildren(new Option('Any payment',''));
  [...paymentNames].sort((a,b)=>a[1].localeCompare(b[1])).forEach(([value,name])=>payment.add(new Option(name,value)));
  payment.add(new Option('No payment recorded','__none'));
  payment.value=[...payment.options].some(option=>option.value===selected)?selected:'';
  if($('total'))$('total').textContent=rows.length;
  if($('customer-count'))$('customer-count').textContent=customers.length;
  if($('vehicle-count'))$('vehicle-count').textContent=vals([...rows.map(row=>row.v[3]),...customers.flatMap(person=>person.vehicles)]).length;
  updateTabCounts();
}
function updateTabCounts(){
  const jc=$('tab-jobs-count');if(jc)jc.textContent='('+rows.length+')';
  const pc=$('tab-people-count');if(pc)pc.textContent='('+customers.length+')';
  const ptc=$('tab-parties-count');if(ptc)ptc.textContent='('+parties.length+')';
}
const fmt=new Intl.NumberFormat('en',{maximumFractionDigits:2});
const labels=['JCN','Customer','Phone','Vehicle','Work performed','Amount','Payment','Date'];
const display=(value,index)=>{
  if(!value)return '—';
  if(index===7)return calendar.display(calendar.toADRecord(value));
  if(index===5&&/^-?\d+(\.\d+)?$/.test(value))return fmt.format(Number(value));
  return value;
};
function make(tag,text,cls){
  const node=document.createElement(tag);
  if(text!==undefined)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function button(text,cls,action){
  const node=make('button',text,cls);
  node.type='button';
  node.addEventListener('click',action);
  return node;
}
function showDrawer(label,title,content){
  $('drawer-label').textContent=label;
  $('drawer-title').textContent=title;
  $('drawer-body').replaceChildren(content);
  if(!$('drawer').open)$('drawer').showModal();
  $('drawer').scrollTop=0;
}
function action(text,handler,primary=false,icon=''){
  const control=button(text,primary?'primary':'secondary',handler);
  if(icon){
    const mark=make('span');
    mark.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg>';
    control.prepend(mark);
  }
  return control;
}
const plus='<path d="M12 5v14M5 12h14"/>';
let nextCustomer=1;
function field(form,label,name,{value='',type='text',required=false,options}={}){
  const wrapper=make('label',label);
  const input=make(options?'select':type==='textarea'?'textarea':'input');
  if(options)for(const [id,label] of options)input.add(new Option(label,id));
  else if(type!=='textarea')input.type=type;
  input.name=name;input.required=required;input.value=value;
  wrapper.append(input);form.append(wrapper);
  return input;
}
let toastTimer;
function showToast(text,isError=false){
  const drawerEl=$('drawer');
  const host=drawerEl&&drawerEl.open?drawerEl:document.body;
  let node=document.querySelector('.workshop-toast');
  if(!node){
    node=make('div',undefined,'workshop-toast');
    node.setAttribute('role','status');
    node.setAttribute('aria-live','polite');
    node.setAttribute('popover','manual');
  }
  if(node.parentElement!==host)host.append(node);
  node.classList.toggle('is-error',Boolean(isError));
  node.textContent=(isError?'✕ ':'✓ ')+text;
  try{if(typeof node.showPopover==='function'){node.hidePopover?.();node.showPopover();}}catch{}
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{
    node.classList.remove('show');
    setTimeout(()=>{try{node.hidePopover?.();}catch{}},220);
  },isError?4800:3400);
}
function setButtonLoading(btn,loading,originalText){
  if(!btn)return;
  btn.disabled=loading;
  btn.classList.toggle('is-loading',loading);
  if(loading){
    btn.innerHTML='<span class="btn-spinner" aria-hidden="true"></span> Saving…';
  }else if(originalText!==undefined){
    btn.textContent=originalText;
  }
}
function editor(label,title,submitLabel,build,save,back,options={}){
  const form=make('form',undefined,'editor');
  build(form);
  const error=make('p');
  error.className='editor-error';
  error.setAttribute('role','alert');
  const controls=make('div',undefined,'actions');
  const submit=make('button',submitLabel,'primary');
  submit.type='submit';
  const cancelBtn=action('Cancel',back||(()=>$('drawer').close()));
  controls.append(submit,cancelBtn);
  if(options.extraAction)controls.append(options.extraAction);
  form.append(error,controls);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submit.disabled)return;
    const values=Object.fromEntries([...new FormData(form)].map(([name,value])=>[name,value.trim()]));
    const cloud=window.workshopCloud;
    const previous=cloud?snapshot():null;
    if(options.confirm){
      const prompt=options.confirm(values);
      if(prompt&&!window.confirm(prompt))return;
    }
    setButtonLoading(submit,true);
    cancelBtn.disabled=true;
    if(options.extraAction)options.extraAction.disabled=true;
    error.textContent='';
    try{
      const outcome=save(values);
      if(typeof outcome==='string'&&outcome){
        error.textContent=outcome;
        return;
      }
      if(cloud){
        setCloudBusy(true);
        await cloud.save(snapshot(),options.bulkDelete?{bulkDelete:true,password:form.elements.confirmPassword.value}:undefined);
        cloud.showStatus('All changes saved');
      }
      if(typeof outcome==='function')outcome();
      options.onSaved?.(values);
      const msg=options.toast?(typeof options.toast==='function'?options.toast(values):options.toast):(title+' — saved');
      showToast(msg);
    }catch(failure){
      if(!cloud)throw failure;
      loadSnapshot(previous);
      refresh();
      if(options.bulkDelete&&form.elements.confirmPassword)form.elements.confirmPassword.value='';
      const msg=failure?.message||'Could not save changes. Please try again.';
      error.textContent=msg;
      cloud.showStatus(msg,true);
      showToast(msg,true);
    }finally{
      if(cloud)setCloudBusy(false);
      setButtonLoading(submit,false,submitLabel);
      cancelBtn.disabled=false;
      if(options.extraAction)options.extraAction.disabled=false;
      if(options.bulkDelete&&error.textContent&&form.isConnected)form.elements.confirmPassword?.focus();
    }
  });
  showDrawer(label,title,form);
}
function reassign(row,person){
  const v=[...row.v];
  v[1]=person.name;
  Object.assign(row,indexRow(v,row.i,person.id,row.odometer));
}
function readOdometer(value){
  if(value==='')return null;
  const kilometres=Number(value);
  return /^\d+$/.test(value)&&Number.isSafeInteger(kilometres)?kilometres:undefined;
}
function customerEditor(person,onCreated,back){
  let vehicleSequence=0;
  editor('Customers',person?'Edit customer':'Add customer',person?'Update customer':'Add customer',form=>{
    field(form,'Customer name','name',{value:person?.name,required:true});
    field(form,'Primary phone','phone',{type:'tel',value:person?.phone||person?.phones[0]||''});
    const vehicleGroup=make('fieldset',undefined,'vehicle-editor');
    vehicleGroup.append(make('legend','Vehicles'));
    vehicleGroup.append(make('p','Add one or more vehicle registrations for this customer.'));
    const vehicleList=make('div',undefined,'vehicle-editor-list');
    const addVehicle=value=>{
      const entry=make('div',undefined,'vehicle-editor-row');
      const wrapper=make('label','Vehicle registration');
      const input=make('input');
      input.name='vehicle-'+vehicleSequence++;input.maxLength=80;input.value=value||'';input.placeholder='Registration number';
      wrapper.append(input);
      const remove=action('Remove',()=>entry.remove());
      remove.classList.add('secondary');
      remove.setAttribute('aria-label','Remove vehicle '+(value||'entry'));
      entry.append(wrapper,remove);
      vehicleList.append(entry);
    };
    (person?.vehicles.length?person.vehicles:['']).forEach(addVehicle);
    vehicleGroup.append(vehicleList,action('Add another vehicle',()=>addVehicle('')));
    form.append(vehicleGroup);
    form.append(make('p','Changes apply to this preview session.'));
  },({name,phone,email,...fields})=>{
    if(!key(name))return 'Enter a customer name.';
    const extraVehicles=vals(Object.entries(fields).filter(([field])=>/^vehicle-\d+$/.test(field)).map(([,value])=>value.trim()));
    const duplicate=customers.find(candidate=>candidate!==person&&key(candidate.name)===key(name));
    if(duplicate)return 'A customer with this name already exists. Open that profile or use Merge duplicate.';
    if(person){
      const previous=person.phone||person.phones[0];
      if(previous&&compact(previous)!==compact(phone)){
        person.replacedPhones??=new Set();
        person.replacedPhones.add(compact(previous));
      }
      person.replacedPhones?.delete(compact(phone));
      Object.assign(person,{name,phone,extraVehicles});
      person.rows.forEach(row=>reassign(row,person));
    }else{
      person={id:window.workshopCloud?'customer:'+crypto.randomUUID():'session:'+nextCustomer++,name,phone,extraVehicles};
      profiles.set(person.id,person);
    }
    updateDirectory();refresh();
    return ()=>onCreated?onCreated(person):profile(person);
  },back||(person?()=>profile(person):undefined));
}
function duplicateEditor(keep){
  const options=customers.filter(item=>item!==keep).sort((a,b)=>Number(related(b,keep))-Number(related(a,keep))||a.name.localeCompare(b.name));
  editor('Customer directory','Merge duplicate','Merge into '+keep.name,form=>{
    form.append(make('p','Choose the duplicate profile. Its service history and contact numbers will move to '+keep.name+'.'));
    field(form,'Duplicate profile','source',{required:true,options:[['','Choose a customer'],...options.map(item=>[item.id,item.name+' · '+item.rows.length+' records'+(related(item,keep)?' · possible match':'')])]});
  },({source})=>{
    const duplicate=profiles.get(source);
    if(!duplicate||duplicate===keep)return 'Choose a duplicate customer.';
    keep.phone ||= duplicate.phone;
    keep.email ||= duplicate.email;
    keep.extraPhones=vals([...(keep.extraPhones||[]),...duplicate.phones]);
    keep.extraVehicles=vals([...(keep.extraVehicles||[]),...duplicate.vehicles]);
    keep.payments=[...customerDirectPayments(keep),...customerDirectPayments(duplicate)];
    duplicate.rows.forEach(row=>reassign(row,keep));
    profiles.delete(source);
    updateDirectory();refresh();
    return ()=>profile(keep);
  },()=>profile(keep));
}
function related(a,b){
  const phones=new Set(b.phones.map(compact).filter(value=>value.length>=7));
  const vehicles=new Set(b.vehicles.map(compact).filter(value=>/\d/.test(value)));
  return a.phones.some(value=>phones.has(compact(value)))||a.vehicles.some(value=>vehicles.has(compact(value)));
}
function customerMatches(person,terms){
  return terms.every(term=>person.search.includes(term));
}
function customerPicker(form,initial,onSelect,onCreate){
  const picker=make('div',undefined,'customer-picker');
  const label=make('label','Customer');
  label.htmlFor='work-customer-search';
  const input=make('input');
  input.type='search';input.id=label.htmlFor;input.autocomplete='off';
  input.placeholder='Search by name, phone or vehicle';
  input.enterKeyHint='search';
  const value=make('input');
  value.type='hidden';value.name='customer';value.value=initial?.id||'';
  const status=make('p',undefined,'sub picker-status');
  status.setAttribute('role','status');
  input.setAttribute('aria-describedby','work-customer-status');
  status.id='work-customer-status';
  const results=make('div',undefined,'picker-results');
  results.setAttribute('role','group');
  results.setAttribute('aria-label','Matching customers');
  const selected=make('div',undefined,'picker-selected');
  const selectedName=make('strong',initial?.name||'');
  const change=action('Change customer',()=>{
    showSearch();
    input.focus();
  });
  selected.append(selectedName,change);
  let limit=8;
  let active=initial;
  function select(person,created=false){
    const changed=person.id!==active?.id;
    active=person;
    value.value=person.id;
    selectedName.textContent=person.name;
    showSelection();
    if(changed)onSelect(person,created);
    change.focus();
  }
  function renderChoices(){
    const terms=normalized(input.value).split(/\s+/).map(compact).filter(Boolean);
    const matches=customers.filter(person=>customerMatches(person,terms));
    results.replaceChildren();
    for(const person of matches.slice(0,limit)){
      const choice=button(undefined,'picker-choice',()=>select(person));
      choice.append(make('strong',person.name));
      const detail=[person.phones[0],person.vehicles[0]].filter(Boolean).join(' · ');
      if(detail)choice.append(make('span',detail));
      results.append(choice);
    }
    if(matches.length>limit)results.append(button('Show more customers','picker-more',()=>{
      const oldLimit=limit;
      limit+=8;
      renderChoices();
      results.querySelectorAll('.picker-choice')[oldLimit]?.focus();
    }));
    if(!matches.length)results.append(make('span','No matching customers.','sub picker-missing'));
    status.textContent=matches.length>limit?'Showing '+limit+' of '+matches.length+' customers':matches.length+' '+(matches.length===1?'customer':'customers');
  }
  function showSelection(){
    selected.hidden=false;
    input.hidden=status.hidden=results.hidden=true;
    label.htmlFor='';
  }
  function showSearch(){
    selected.hidden=true;
    input.hidden=status.hidden=results.hidden=false;
    label.htmlFor=input.id;
    value.value='';
    input.value='';limit=8;renderChoices();
  }
  input.addEventListener('input',()=>{limit=8;renderChoices();});
  input.addEventListener('keydown',event=>{
    const first=results.querySelector('.picker-choice');
    if(event.key==='ArrowDown'&&first){event.preventDefault();first.focus();}
    if(event.key==='Enter'){
      event.preventDefault();
      if(first&&results.querySelectorAll('.picker-choice').length===1)first.click();
    }
  });
  picker.append(label,value,input,selected,status,results);
  if(onCreate)picker.append(action('New customer',()=>onCreate(person=>select(person,true)),false,plus));
  form.append(picker);
  if(initial)showSelection();
  else showSearch();
  return input;
}
function workEditor(person){
  let customerSearch;
  editor('Service records','Add work','Add work record',form=>{
    customerSearch=customerPicker(form,person,(selected,created)=>{
      if(!created||!vehicle.value.trim())vehicle.value=selected.vehicles.length===1?selected.vehicles[0]:'';
    },select=>{
      const resume=()=>showDrawer('Service records','Add work',form);
      customerEditor(undefined,created=>{
        resume();
        select(created);
      },resume);
    });
    field(form,'JCN number','jcn');
    const vehicle=field(form,'Vehicle registration','vehicle',{value:person?.vehicles.length===1?person.vehicles[0]:'',required:true});
    const odometer=field(form,'Current odometer (km)','odometer',{type:'number'});odometer.min='0';odometer.step='1';odometer.inputMode='numeric';
    field(form,'Work performed','work',{type:'textarea',required:true});
    paymentFields(form);
    nepaliDateField(form,'Service date','date',{value:nepalInput(new Date()).slice(0,10),required:true});
  },data=>{
    const customer=profiles.get(data.customer);
    if(!customer){customerSearch.focus();return 'Choose a customer from the search results.';}
    if(!data.vehicle||!data.work)return 'Enter a vehicle and work description.';
    const amounts=readPayment(data);
    if(!amounts)return 'Enter a valid total and an amount received between zero and the total.';
    const odometerValue=readOdometer(data.odometer);if(odometerValue===undefined)return 'Enter a valid whole-number odometer reading in kilometres.';
    const at=paymentInstant(paymentInput(data));
    if(amounts.received>0&&(!paymentMethods.includes(data.method)||!data.receiver||!at))return 'Enter the payment method, recipient, and Nepal date and time.';
    const row=indexRow([data.jcn,customer.name,customer.phones[0]||'',data.vehicle,data.work,String(amounts.total/100),data.payment,data.date],nextWorkId(),customer.id,odometerValue);
    row.amounts=amounts;
    if(amounts.received>0)row.payments=[paymentEntry(amounts.received,data.method,data.payment,data.receiver,at)];
    rows.unshift(row);
    updateDirectory();refresh();
    return ()=>record(row);
  },person?()=>profile(person):undefined);
}
function nextWorkId(){
  return rows.reduce((next,row)=>Math.max(next,row.i+1),Date.now());
}
function confirmDelete(subject,description,remove,back,bulkDelete=false){
  const needsPassword=bulkDelete&&Boolean(window.workshopCloud);
  editor('Workshop','Delete '+subject,'Delete '+subject,form=>{
    form.append(make('p',description));
    if(needsPassword){
      const password=field(form,'Workshop password','confirmPassword',{type:'password',required:true});
      password.autocomplete='current-password';
    }
  },()=>{
    remove();
    updateDirectory();refresh();
  },back,{bulkDelete:needsPassword,onSaved:()=>{
    if(bulkDelete){selectedCustomers.clear();selectionMode=false;refresh();}
    $('drawer').close();
  }});
  const submit=$('drawer-body').querySelector('button[type=submit]');
  const cancel=submit.nextElementSibling;
  submit.classList.add('danger');
  submit.before(cancel);
  cancel.focus();
}
function deleteWork(row){
  confirmDelete('work order','Remove '+(recordTarget(row)||'this work order')+' and its payments from the active register?',()=>{
    const position=rows.indexOf(row);
    if(position>=0)rows.splice(position,1);
  },()=>record(row));
}
function deleteCustomer(person){
  const count=rows.filter(row=>row.customerId===person.id).length;
  const linked=count?' This also removes '+count+' linked work '+(count===1?'order':'orders')+' and any payments.':'';
  editor('Delete customer','Confirm deletion','Delete customer',form=>{
    form.append(make('p','Remove '+person.name+' from the customer directory?'+linked));
    const pw=field(form,'Enter workshop password to confirm','confirmPassword',{type:'password',required:true});
    pw.autocomplete='current-password';
  },()=>{
    removeCustomers(new Set([person.id]));
    updateDirectory();refresh();
  },()=>profile(person),{bulkDelete:true,onSaved:()=>$('drawer').close(),toast:'Customer deleted'});
}
function removeCustomers(ids){
  for(let index=rows.length-1;index>=0;index--)if(ids.has(rows[index].customerId))rows.splice(index,1);
  for(const id of ids)profiles.delete(id);
}
function bulkPrompt(person){
  return [
    'I am attaching a picture of the workshop ledger for '+JSON.stringify(person.name)+'. Transcribe each distinct service or work-order charge for this customer.',
    'Return only valid JSON without Markdown. Use this structure:',
    '{"workOrders":[{"jcn":"","date":"YYYY-MM-DD","vehicle":"","work":"","amount":0,"discount":0,"paymentStatus":"unverified","received":null,"paymentMethod":"","receivedBy":"","paidAt":"","paymentNote":""}]}',
    'Date is the service date in the Nepali Bikram Sambat calendar (B.S.), in YYYY-MM-DD format. For example, 2083-08-20. The amount is the original charge before the flat NPR discount. If only the final amount is shown, use it as amount and set discount to 0.',
    'Use paid, partial, unpaid, or unverified for paymentStatus. Use unverified if the image does not clearly say what was paid. For partial, provide the exact amount received.',
    'Use Cash, Fonepay / QR, Bank transfer, Cheque, Card, Other, or an empty paymentMethod. Use paidAt as B.S. YYYY-MM-DDTHH:mm in Nepal time only if the date and time are both shown.',
    'Leave missing JCN, vehicle, method, recipient, payment time, or note blank. Do not invent values. Do not turn totals, opening balances, or standalone payments into work orders. Attach clearly linked payments to their work order.',
    'Output one object per service charge. Do not include phone numbers, emails, or data for other customers.'
  ].join('\n');
}
function bulkFingerprint(record){
  const {v}=record;
  const date=calendar.toADRecord(v[7]);
  const jcn=compact(v[0]);
  return jcn?['jcn',jcn,date].join('|'):['order',date,compact(v[3]),key(v[4]),money(v[5])].join('|');
}
function readBulk(textValue,person){
  let source;
  try{source=JSON.parse(textValue);}catch{throw new Error('Paste valid JSON. Remove any text or code fences around it.');}
  if(!Array.isArray(source?.workOrders)||!source.workOrders.length||source.workOrders.length>100)throw new Error('Include 1 to 100 entries in the workOrders array.');
  const seen=new Set(person.rows.map(bulkFingerprint));
  let duplicates=0;
  const entries=[];
  for(const [index,item] of source.workOrders.entries()){
    const fail=message=>{throw new Error('Line '+(index+1)+'. '+message);};
    if(!item||Array.isArray(item)||typeof item!=='object')fail('Use a JSON object for each work order.');
    const string=(name,max)=>{
      const value=item[name];
      if(value===null||value===undefined)return '';
      if(typeof value!=='string'||value.trim().length>max)fail(name+' must be text with at most '+max+' characters.');
      return value.trim();
    };
    const jcn=item.jcn==null?'':typeof item.jcn==='number'&&Number.isSafeInteger(item.jcn)&&item.jcn>=0?String(item.jcn):string('jcn',50);
    const date=calendar.toAD(string('date',10));
    if(!date)fail('Enter a valid Bikram Sambat service date in YYYY-MM-DD format.');
    const vehicle=string('vehicle',80)|| (person.vehicles.length===1?person.vehicles[0]:'');
    const work=string('work',500);
    if(!work)fail('Enter the work description.');
    const price=priceFor(item.amount,item.discount);
    if(!price)fail('Enter a valid amount and a flat discount no greater than that amount.');
    const status=string('paymentStatus',15).toLowerCase()||'unverified';
    if(!['paid','partial','unpaid','unverified'].includes(status))fail('Use paid, partial, unpaid, or unverified for paymentStatus.');
    const received=status==='unverified'?null:status==='paid'?price.total:status==='unpaid'?0:money(item.received);
    if(status==='partial'&&(received===null||received<=0||received>=price.total))fail('Enter the amount received. It must be greater than zero and less than the final price.');
    const method=string('paymentMethod',32),receiver=string('receivedBy',40),paidAt=string('paidAt',16),note=string('paymentNote',240);
    if(method&&!paymentMethods.includes(method))fail('Use a payment method from the supplied prompt.');
    const local=calendar.fromNepali(paidAt).match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/);
    const at=local?paymentInstant(calendar.toAD(local[1])+'T'+local[2]):undefined;
    if(paidAt&&!at)fail('Enter paidAt as a Bikram Sambat date and Nepal time in YYYY-MM-DDTHH:mm format, or leave it blank.');
    const record={
      v:[jcn,person.name,person.phones[0]||'',vehicle,work,String(price.total/100),note,date],
      amounts:{...price,received,status:received===null?'unverified':paymentStatus(price.total,received)}
    };
    if(received>0)record.payments=[{amount:received,method,note,receiver,at,source:'import'}];
    const fingerprint=bulkFingerprint(record);
    if(seen.has(fingerprint)){duplicates++;continue;}
    seen.add(fingerprint);entries.push(record);
  }
  return {entries,duplicates};
}
function bulkEditor(person){
  let draft,input;
  editor('Customers','Bulk add JCNs','Import work orders',form=>{
    const intro=make('p','Import up to 100 work orders for '+person.name+'. Review the preview before saving.');
    const prompt=make('textarea');
    prompt.readOnly=true;prompt.value=bulkPrompt(person);
    prompt.setAttribute('aria-label','External AI prompt');
    const copy=action('Copy AI prompt',async()=>{
      try{await navigator.clipboard.writeText(prompt.value);copy.textContent='Prompt copied';}
      catch{prompt.focus();prompt.select();copy.textContent='Select and copy the prompt';}
    });
    form.append(intro,copy,prompt);
    input=field(form,'Paste JSON','bulk',{type:'textarea',required:true});
    input.spellcheck=false;
    const summary=make('p',undefined,'sub');
    summary.setAttribute('role','status');
    const preview=make('ol',undefined,'activity-list bulk-preview');
    form.append(action('Preview import',()=>{
      try{
        draft={source:input.value,...readBulk(input.value,person)};
        preview.replaceChildren();
        summary.textContent=draft.entries.length+' ready to import'+(draft.duplicates?' · '+draft.duplicates+' duplicate'+(draft.duplicates===1?'':'s')+' skipped':'');
        for(const {v,amounts} of draft.entries){
          const row=make('li');
          row.append(make('strong',(v[0]?'JCN '+v[0]+' · ':'')+v[4]),make('span',[display(v[7],7),v[3],currency(amounts.total)].filter(Boolean).join(' · ')),statusPill(amounts));
          preview.append(row);
        }
      }catch(error){draft=null;preview.replaceChildren();summary.textContent=error.message;}
    }),summary,preview);
    input.addEventListener('input',()=>{
      draft=null;preview.replaceChildren();summary.textContent='';
    });
  },()=>{
    if(!draft||draft.source!==input.value)return 'Preview the JSON before importing.';
    if(!draft.entries.length)return 'There are no new work orders to import.';
    let id=nextWorkId();
    const imported=draft.entries.map(({v,amounts,payments})=>({...indexRow(v,id++,person.id),amounts,payments}));
    rows.unshift(...imported);
    updateDirectory();refresh();
    return ()=>profile(person);
  },()=>profile(person));
}
function editWork(row){
  const original=row.v;
  const amounts=rawAmountsFor(row);
  const gross=amounts.gross??amounts.total;
  let customerSearch;
  editor('Service records','Edit work','Save changes',form=>{
    customerSearch=customerPicker(form,row.profile,selected=>{
      vehicle.value=selected.vehicles.length===1?selected.vehicles[0]:'';
    });
    field(form,'JCN number','jcn',{value:original[0]||''});
    const vehicle=field(form,'Vehicle registration','vehicle',{value:original[3]||'',required:true});
    const odometer=field(form,'Current odometer (km)','odometer',{type:'number',value:row.odometer??''});odometer.min='0';odometer.step='1';odometer.inputMode='numeric';
    field(form,'Work performed','work',{type:'textarea',value:original[4]||'',required:true});
    nepaliDateField(form,'Service date','date',{value:row.date,required:true});
    if(amounts.received!==null){
      const amount=field(form,'Price before discount (NPR)','amount',{type:'number',required:true,value:gross/100});
      amount.min='0';amount.step='0.01';
      const discount=field(form,'Discount (NPR)','discount',{type:'number',value:amounts.discount?amounts.discount/100:''});
      discount.min='0';discount.step='0.01';
      const preview=make('p',undefined,'wizard-note');
      preview.setAttribute('aria-live','polite');
      const update=()=>{
        const price=priceFor(amount.value,discount.value);
        preview.textContent=price&&price.total>=amounts.received
          ?'Price after discount · '+currency(price.total)+' · Balance due '+currency(price.total-amounts.received)
          :'The price after discount must cover the payments already recorded.';
      };
      for(const input of [amount,discount])input.addEventListener('input',update);
      form.append(preview);
      update();
    }
  },data=>{
    const person=profiles.get(data.customer);
    if(!person){customerSearch.focus();return 'Choose a customer from the search results.';}
    if(!data.vehicle||!data.work)return 'Enter a vehicle and work description.';
    const odometerValue=readOdometer(data.odometer);if(odometerValue===undefined)return 'Enter a valid whole-number odometer reading in kilometres.';
    const price=amounts.received===null?null:priceFor(data.amount,data.discount);
    if(amounts.received!==null&&(!price||price.total<amounts.received))return 'The price after discount must cover the payments already recorded.';
    const phone=row.customerId===person.id?original[2]:person.phones[0]||'';
    const values=[data.jcn,person.name,phone,data.vehicle,data.work,price?String(price.total/100):original[5],original[6],data.date];
    Object.assign(row,indexRow(values,row.i,person.id,odometerValue));
    if(odometerValue===null)delete row.odometer;
    if(price)row.amounts={...price,received:amounts.received,status:paymentStatus(price.total,amounts.received)};
    updateDirectory();refresh();
    return ()=>record(row);
  },()=>record(row));
}
const currencyFormat=new Intl.NumberFormat('en',{minimumFractionDigits:2,maximumFractionDigits:2});
const currency=cents=>'NPR '+currencyFormat.format(cents/100);
const paymentMethods=['Cash','Fonepay / QR','Bank transfer','Cheque','Card','Other'];
const nepalClock=new Intl.DateTimeFormat('en-GB',{
  timeZone:'Asia/Kathmandu',year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
function timeParts(format,date){
  return Object.fromEntries(format.formatToParts(date).map(part=>[part.type,part.value]));
}
function nepalInput(date){
  const {year,month,day,hour,minute}=timeParts(nepalClock,date);
  return year+'-'+month+'-'+day+'T'+hour+':'+minute;
}
function paymentInstant(value){
  if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value||''))return null;
  const instant=new Date(value+':00+05:45');
  return Number.isFinite(+instant)&&nepalInput(instant)===value?instant.toISOString():null;
}
function formatPaymentTime(value){
  if(!value)return 'Date and time unavailable';
  const instant=new Date(value);
  if(!Number.isFinite(+instant))return 'Date and time unavailable';
  const [date,time]=nepalInput(instant).split('T');
  return calendar.display(date)+' · '+calendar.toNepali(time);
}
function paymentDateField(form,initialIso){
  const base=initialIso&&Number.isFinite(Date.parse(initialIso))?new Date(initialIso):new Date();
  const [day,time]=nepalInput(base).split('T');
  const root=make('div',undefined,'payment-datetime');
  const date=nepaliDateField(root,'Payment date','paidDate',{value:day,required:true});
  const clock=field(root,'Payment time (Nepal time)','paidClock',{type:'time',value:time,required:true});
  form.append(root);
  return {root,date,clock};
}
const paymentInput=data=>(data.paidDate||'')+'T'+(data.paidClock||'');
function methodField(form,initialValue=''){
  return field(form,'Payment method','method',{
    required:true,value:initialValue,options:[['','Choose a payment method'],...paymentMethods.map(method=>[method,method])]
  });
}
function receivedByField(form,initialValue){
  const staffApi=window.workshopStaff;
  const list=staffApi?staffApi.orderedStaff():['Prakash','Mohan','Sandip','Ganesh'];
  const preferred=initialValue!==undefined&&initialValue!==''?initialValue:(window.workshopCloud?.staffName()||list[0]||'Prakash');
  const inList=list.includes(preferred);
  const select=field(form,'Received by','receiverSelect',{
    required:true,
    value:inList?preferred:'__other__',
    options:[...list.map(n=>[n,n]),['__other__','Other Staff']]
  });
  const other=field(form,'Other staff name','receiverOther',{value:inList?'':preferred});
  other.maxLength=40;
  const hidden=make('input');
  hidden.type='hidden';hidden.name='receiver';
  form.append(hidden);
  let visible=true;
  const sync=()=>{
    const isOther=select.value==='__other__';
    select.parentElement.hidden=!visible;
    select.required=visible;
    other.parentElement.hidden=!visible||!isOther;
    other.required=visible&&isOther;
    hidden.value=isOther?other.value.trim():select.value;
  };
  select.addEventListener('change',()=>{sync();if(select.value==='__other__')other.focus();});
  other.addEventListener('input',sync);
  sync();
  form.addEventListener('submit',()=>{sync();if(hidden.value)staffApi?.recordStaffUse(hidden.value);});
  return {input:select,options:other.parentElement,setVisible:show=>{visible=Boolean(show);sync();}};
}
function paymentEntry(amount,method,note,receiver,at){
  return {amount,method,note,receiver,at};
}
function paymentHistory(row){
  if(row.payments)return row.payments;
  const amounts=rawAmountsFor(row);
  return amounts.received>0?[{amount:amounts.received,method:'',note:'Previously recorded payment'}]:[];
}
function money(value){
  const text=String(value??'').trim().replace(/,/g,'');
  if(!/^\d+(?:\.\d{1,2})?$/.test(text))return null;
  const cents=Math.round(Number(text)*100);
  return Number.isSafeInteger(cents)?cents:null;
}
function rawAmountsFor(row){
  if(row.amounts)return row.amounts;
  return {total:money(row.v[5]),received:null,status:'unverified'};
}
function amountsFor(row){
  return effectiveAmountsMap.get(row.i)||rawAmountsFor(row);
}
function hasBalance(row){
  const amounts=amountsFor(row);
  return !row.cancel&&amounts.received!==null&&amounts.total>amounts.received;
}
const paymentStatus=(total,received)=>received===total?'paid':received>0?'partial':'unpaid';
function priceFor(amount,discount){
  const gross=money(amount);
  const reduction=discount?money(discount):0;
  if(gross===null||reduction===null||reduction>gross)return null;
  return {gross,discount:reduction,total:gross-reduction};
}
function readPayment(data){
  if(!['paid','unpaid','partial'].includes(data.paid))return null;
  const price=priceFor(data.amount,data.discount);
  if(!price)return null;
  const {total}=price;
  const received=data.paid==='paid'?total:data.paid==='unpaid'?0:money(data.received);
  if(received===null||received>total||(data.paid==='partial'&&(received===0||received===total)))return null;
  return {...price,received,status:paymentStatus(total,received)};
}
function paymentFields(form,row){
  const amounts=row?amountsFor(row):null;
  const gross=amounts?.gross??amounts?.total;
  const total=field(form,'Price before discount (NPR)','amount',{type:'number',required:true,value:gross!=null?gross/100:''});
  total.min='0';total.step='0.01';
  const discount=field(form,'Discount (NPR)','discount',{type:'number',value:amounts?.discount?amounts.discount/100:''});
  discount.min='0';discount.step='0.01';discount.placeholder='0.00';
  const net=make('p',undefined,'wizard-note');
  net.setAttribute('aria-live','polite');
  form.append(net);
  const status=field(form,'Payment status','paid',{required:true,value:amounts?.status!=='unverified'&&amounts?.status||'',options:[['','Choose payment status'],['paid','Paid in full'],['unpaid','Unpaid'],['partial','Partially paid']]});
  const received=field(form,'Amount received (NPR)','received',{type:'number',value:amounts?.received!=null?amounts.received/100:''});
  received.min='0';received.step='0.01';
  const method=methodField(form);
  const receiver=receivedByField(form);
  const paidAt=paymentDateField(form);
  const balance=make('p',undefined,'wizard-note');
  balance.setAttribute('aria-live','polite');
  const update=()=>{
    const partial=status.value==='partial';
    received.parentElement.hidden=!partial;
    received.required=partial;
    discount.max=total.value;
    const price=priceFor(total.value,discount.value);
    received.max=price?String(price.total/100):'';
    net.textContent=price?'Price after discount · '+currency(price.total):'Enter a price and a discount no greater than that price.';
    const hasPayment=partial||(status.value==='paid'&&price?.total!==0);
    method.parentElement.hidden=!hasPayment;
    method.required=hasPayment;
    receiver.setVisible(hasPayment);
    paidAt.root.hidden=!hasPayment;
    paidAt.date.input.disabled=paidAt.clock.disabled=!hasPayment;
    paidAt.date.input.required=paidAt.clock.required=hasPayment;
    const values=readPayment({amount:total.value,discount:discount.value,paid:status.value,received:received.value});
    balance.textContent=values?'Balance due · '+currency(values.total-values.received):'Enter the total and payment status to calculate the balance.';
  };
  for(const control of [total,discount,status,received])control.addEventListener('input',update);
  form.append(balance);
  field(form,'Payment reference or notes','payment',{value:row?.v[6]||''});
  update();
}
function paymentEditor(row){
  editor('Service records','Confirm opening payment','Confirm payment',form=>paymentFields(form,row),data=>{
    const amounts=readPayment(data);
    if(!amounts)return 'Enter a valid total and an amount received between zero and the total.';
    const at=paymentInstant(paymentInput(data));
    if(amounts.received>0&&(!paymentMethods.includes(data.method)||!data.receiver||!at))return 'Enter the payment method, recipient, and Nepal date and time.';
    const values=[...row.v];
    values[5]=String(amounts.total/100);values[6]=data.payment;
    Object.assign(row,indexRow(values,row.i,row.customerId),{amounts});
    if(amounts.received>0)row.payments=[paymentEntry(amounts.received,data.method,data.payment,data.receiver,at)];
    updateDirectory();refresh();
    return ()=>record(row);
  },()=>record(row));
}
function editDiscount(row){
  const amounts=rawAmountsFor(row);
  const gross=amounts.gross??amounts.total;
  editor('Service records','Apply discount','Save discount',form=>{
    form.append(make('p','Price before discount · '+currency(gross),'wizard-note'));
    const input=field(form,'Discount (NPR)','discount',{type:'number',value:(amounts.discount||0)/100});
    input.min='0';input.max=String((gross-amounts.received)/100);input.step='0.01';
    const preview=make('p',undefined,'wizard-note');
    preview.setAttribute('aria-live','polite');
    const update=()=>{
      const price=priceFor(String(gross/100),input.value);
      preview.textContent=price&&price.total>=amounts.received
        ?'Price after discount · '+currency(price.total)+' · Balance due '+currency(price.total-amounts.received)
        :'The price after discount must cover the payments already recorded.';
    };
    input.addEventListener('input',update);
    form.append(preview);
    update();
  },({discount})=>{
    const price=priceFor(String(gross/100),discount);
    if(!price||price.total<amounts.received)return 'The price after discount must cover the payments already recorded.';
    const values=[...row.v];
    values[5]=String(price.total/100);
    const status=paymentStatus(price.total,amounts.received);
    Object.assign(row,indexRow(values,row.i,row.customerId),{amounts:{...price,received:amounts.received,status}});
    updateDirectory();refresh();
    return ()=>record(row);
  },()=>record(row));
}
function recordPayment(row,back=()=>record(row)){
  const amounts=rawAmountsFor(row);
  if(amounts.received===null){paymentEditor(row);return;}
  paymentForm([row],back);
}
function customerPaymentForm(person,back=()=>profile(person)){
  const summary=customerSummary(person);
  const due=Math.max(0,summary.balance);
  editor(person.name,'Record payment','Confirm payment',form=>{
    form.append(make('p',due>0?'Customer balance due · '+currency(due):'Customer balance is settled (you can still record an advance payment)','wizard-note'));
    const amountInput=field(form,'Payment amount (NPR)','amount',{type:'number',required:true,value:due>0?String(due/100):''});
    amountInput.min='0.01';amountInput.step='0.01';
    methodField(form,'Fonepay / QR');
    receivedByField(form);
    paymentDateField(form);
    field(form,'Payment reference or notes','note');
  },data=>{
    const paid=money(data.amount);
    if(paid===null||paid<=0)return 'Enter a valid payment amount greater than zero.';
    const at=paymentInstant(paymentInput(data));
    if(!paymentMethods.includes(data.method)||!data.receiver||!at)return 'Enter the payment method, recipient, and Nepal date and time.';
    person.payments=[...customerDirectPayments(person),{
      id:'cp-'+Date.now()+'-'+Math.random().toString(36).slice(2,6),
      amount:paid,method:data.method,note:data.note||'',receiver:data.receiver,at
    }];
    updateDirectory();refresh();
    return ()=>back();
  },back,{
    confirm:data=>{
      const paid=money(data.amount);
      if(paid===null||paid<=0)return '';
      return 'Confirm payment of '+currency(paid)+' from '+person.name+' via '+(data.method||'selected method')+'?';
    },
    toast:data=>'Payment confirmed · '+currency(money(data.amount)||0)
  });
}
function editCustomerPayment(person,paymentIndex,back=()=>ledger(person)){
  const list=customerDirectPayments(person);
  const target=list[paymentIndex];
  if(!target)return;
  const delBtn=action('Delete payment',async()=>{
    if(!window.confirm('Delete this payment of '+currency(target.amount)+' from '+person.name+'?'))return;
    const cloud=window.workshopCloud;
    const previous=cloud?snapshot():null;
    setButtonLoading(delBtn,true);
    try{
      person.payments=list.filter((_,i)=>i!==paymentIndex);
      updateDirectory();refresh();
      if(cloud){
        setCloudBusy(true);
        await cloud.save(snapshot());
        cloud.showStatus('All changes saved');
      }
      back();
      showToast('Payment deleted');
    }catch(failure){
      if(cloud){loadSnapshot(previous);refresh();cloud.showStatus(failure.message,true);}
      showToast(failure?.message||'Could not delete payment',true);
    }finally{if(cloud)setCloudBusy(false);setButtonLoading(delBtn,false,'Delete payment');}
  });
  delBtn.classList.add('danger-outline');
  editor(person.name,'Edit payment','Save changes',form=>{
    const amountInput=field(form,'Payment amount (NPR)','amount',{type:'number',required:true,value:String(target.amount/100)});
    amountInput.min='0.01';amountInput.step='0.01';
    methodField(form,paymentMethods.includes(target.method)?target.method:'Cash');
    receivedByField(form,target.receiver||'');
    paymentDateField(form,target.at);
    field(form,'Payment reference or notes','note',{value:target.note||''});
  },data=>{
    const paid=money(data.amount);
    if(paid===null||paid<=0)return 'Enter a valid payment amount greater than zero.';
    const at=paymentInstant(paymentInput(data));
    if(!paymentMethods.includes(data.method)||!data.receiver||!at)return 'Enter the payment method, recipient, and Nepal date and time.';
    const updated=[...list];
    updated[paymentIndex]={...target,amount:paid,method:data.method,note:data.note||'',receiver:data.receiver,at};
    person.payments=updated;
    updateDirectory();refresh();
    return ()=>back();
  },back,{
    extraAction:delBtn,
    confirm:data=>{
      const paid=money(data.amount);
      if(paid===null||paid<=0)return '';
      return 'Confirm updating this payment to '+currency(paid)+' via '+data.method+'?';
    },
    toast:data=>'Payment updated · '+currency(money(data.amount)||0)
  });
}
function paymentForm(orders,back,person){
  const balance=orders.reduce((sum,row)=>{
    const amounts=rawAmountsFor(row);
    return sum+Math.max(0,amounts.total-amounts.received);
  },0);
  if(balance<=0){showToast('This JCN is already paid in full.');return;}
  const singleJcn=orders.length===1&&orders[0].v[0]?'JCN '+orders[0].v[0]:'';
  editor(person?.name||singleJcn||'Service records',singleJcn?'Pay '+singleJcn:(person?'Pay across work orders':'Record payment'),'Confirm payment',form=>{
    form.append(make('p',(singleJcn?singleJcn+' balance due · ':'Balance due · ')+currency(balance),'wizard-note'));
    if(person)form.append(make('p',orders.length+' open work orders. A partial payment applies to the oldest orders first.','sub'));
    const amountInput=field(form,'Payment amount (NPR)','amount',{type:'number',required:true,value:String(balance/100)});
    amountInput.min='0.01';amountInput.max=String(balance/100);amountInput.step='0.01';
    methodField(form,'Fonepay / QR');
    receivedByField(form);
    paymentDateField(form);
    field(form,'Payment reference or notes','note');
  },data=>{
    const paid=money(data.amount);
    if(paid===null||paid<=0||paid>balance)return 'Enter a valid amount up to '+currency(balance)+'.';
    const at=paymentInstant(paymentInput(data));
    if(!paymentMethods.includes(data.method)||!data.receiver||!at)return 'Enter the payment method, recipient, and Nepal date and time.';
    let remaining=paid;
    for(const row of orders){
      if(!remaining)break;
      const amounts=rawAmountsFor(row);
      const applied=Math.min(remaining,amounts.total-amounts.received);
      row.payments=[...paymentHistory(row),paymentEntry(applied,data.method,data.note,data.receiver,at)];
      const received=amounts.received+applied;
      row.amounts={...amounts,received,status:paymentStatus(amounts.total,received)};
      remaining-=applied;
    }
    updateDirectory();refresh();
    return ()=>back();
  },back,{
    confirm:data=>{
      const paid=money(data.amount);
      if(paid===null||paid<=0||paid>balance)return '';
      return 'Confirm payment of '+currency(paid)+' via '+(data.method||'selected method')+'?';
    },
    toast:data=>'Payment confirmed · '+currency(money(data.amount)||0)
  });
}
function editPaymentEntry(row,paymentIndex,back=()=>record(row)){
  const history=paymentHistory(row);
  const target=history[paymentIndex];
  if(!target)return;
  const amounts=amountsFor(row);
  const otherReceived=amounts.received-target.amount;
  const maxAllowed=amounts.total-otherReceived;
  const delBtn=action('Delete payment',async()=>{
    if(!window.confirm('Delete this payment of '+currency(target.amount)+'?'))return;
    const cloud=window.workshopCloud;
    const previous=cloud?snapshot():null;
    setButtonLoading(delBtn,true);
    try{
      row.payments=history.filter((_,i)=>i!==paymentIndex);
      row.amounts={...amounts,received:otherReceived,status:paymentStatus(amounts.total,otherReceived)};
      updateDirectory();refresh();
      if(cloud){
        setCloudBusy(true);
        await cloud.save(snapshot());
        cloud.showStatus('All changes saved');
      }
      back();
      showToast('Payment deleted');
    }catch(failure){
      if(cloud){loadSnapshot(previous);refresh();cloud.showStatus(failure.message,true);}
      showToast(failure?.message||'Could not delete payment',true);
    }finally{if(cloud)setCloudBusy(false);setButtonLoading(delBtn,false,'Delete payment');}
  });
  delBtn.classList.add('danger-outline');
  editor(row.v[0]?'JCN '+row.v[0]:'Payment','Edit payment','Save changes',form=>{
    form.append(make('p','Work order total · '+currency(amounts.total)+' · Max for this entry '+currency(maxAllowed),'wizard-note'));
    const amountInput=field(form,'Payment amount (NPR)','amount',{type:'number',required:true,value:String(target.amount/100)});
    amountInput.min='0.01';amountInput.max=String(maxAllowed/100);amountInput.step='0.01';
    methodField(form,paymentMethods.includes(target.method)?target.method:'Cash');
    receivedByField(form,target.receiver||'');
    paymentDateField(form,target.at);
    field(form,'Payment reference or notes','note',{value:target.note||''});
  },data=>{
    const paid=money(data.amount);
    if(paid===null||paid<=0||paid>maxAllowed)return 'Enter a valid amount up to '+currency(maxAllowed)+'.';
    const at=paymentInstant(paymentInput(data));
    if(!paymentMethods.includes(data.method)||!data.receiver||!at)return 'Enter the payment method, recipient, and Nepal date and time.';
    const updated=[...history];
    updated[paymentIndex]=paymentEntry(paid,data.method,data.note,data.receiver,at);
    const newReceived=otherReceived+paid;
    row.payments=updated;
    row.amounts={...amounts,received:newReceived,status:paymentStatus(amounts.total,newReceived)};
    updateDirectory();refresh();
    return ()=>back();
  },back,{
    extraAction:delBtn,
    confirm:data=>{
      const paid=money(data.amount);
      if(paid===null||paid<=0||paid>maxAllowed)return '';
      return 'Confirm updating this payment to '+currency(paid)+' via '+data.method+'?';
    },
    toast:data=>'Payment updated · '+currency(money(data.amount)||0)
  });
}
function customerPayment(person){
  customerPaymentForm(person,()=>profile(person));
}
const penButton=(label,onClick)=>{
  const b=make('button',undefined,'icon-pen-btn');
  b.type='button';
  b.setAttribute('aria-label',label);
  b.title=label;
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons.pen+'</svg>';
  b.onclick=e=>{e.stopPropagation();onClick();};
  return b;
};
function paymentsList(row,includeStaff=true,back=()=>record(row)){
  const section=make('section',undefined,'payment-history');
  const list=make('ol',undefined,'activity-list');
  const indexed=paymentHistory(row).map((payment,index)=>({payment,index}))
    .sort((a,b)=>(b.payment.at||'').localeCompare(a.payment.at||'')||b.index-a.index);
  for(const {payment,index} of indexed){
    const item=make('li');
    const head=make('div',undefined,'payment-item-head');
    head.append(make('strong',currency(payment.amount)+' · '+(payment.method||'Method not recorded')));
    if(includeStaff)head.append(penButton('Edit payment',()=>editPaymentEntry(row,index,back)));
    item.append(head);
    if(includeStaff&&payment.receiver)item.append(make('span','Received by '+payment.receiver));
    if(payment.at)item.append(make('small',formatPaymentTime(payment.at)));
    if(payment.note)item.append(make('span',payment.note));
    list.append(item);
  }
  if(list.childElementCount)section.append(make('h3','Payment history'),list);
  return section;
}
function statusPill(amounts){
  const names={paid:'Paid in full',unpaid:'Unpaid',partial:'Partially paid',unverified:'Payment unverified'};
  const style={paid:' cash',unpaid:' due',partial:' due',unverified:' review'};
  return make('span',names[amounts.status],'pill'+style[amounts.status]);
}
const copyIcon='<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
const downloadIcon='<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>';
function ledgerTotals(entries,person){
  const base=entries.reduce((totals,{amounts})=>{
    totals.charged+=amounts.total??0;
    if(amounts.received===null){
      totals.review++;
      totals.unverified+=amounts.total??0;
    }else{
      totals.received+=amounts.received;
      totals.balance+=amounts.total-amounts.received;
    }
    return totals;
  },{charged:0,review:0,unverified:0,received:0,balance:0});
  if(person){
    const direct=customerDirectPayments(person).reduce((s,p)=>s+(p.amount||0),0);
    base.received+=direct;
    base.balance-=direct;
  }
  return base;
}
function ledgerActivity(entries,person){
  const rowEvents=entries.flatMap(({row,amounts})=>{
    const v=row.v;
    const reference=[v[0]&&'JCN '+v[0],v[3]].filter(Boolean).join(' · ');
    const serviceAt=row.date?Date.parse(row.date+'T00:00:00+05:45'):NaN;
    const order=Number.isFinite(serviceAt)?serviceAt:0;
    const verified=amounts.received!==null;
    const charge={
      row,amounts,order,date:v[7]?display(v[7],7):'Date unavailable',
      description:[reference,v[4]||'Workshop service',row.odometer!==undefined&&'Odometer '+fmt.format(row.odometer)+' km',amounts.discount>0&&'Discount '+currency(amounts.discount),
        !verified&&'Payment unverified'+(amounts.total===null?'':' ('+currency(amounts.total)+')')].filter(Boolean).join(' · '),
      debit:verified?amounts.total:null,credit:null
    };
    if(!verified)return [charge];
    return [charge,...paymentHistory(row).map((payment,paymentIndex)=>({
      row,payment,paymentIndex,date:formatPaymentTime(payment.at),order:payment.at?Date.parse(payment.at):order+0.5,
      description:['Payment',payment.method,reference||v[4]].filter(Boolean).join(' · '),
      debit:null,credit:payment.amount
    }))];
  });
  const directEvents=person?customerDirectPayments(person).map((payment,customerPaymentIndex)=>({
    row:null,person,payment,customerPaymentIndex,
    date:formatPaymentTime(payment.at),
    order:payment.at?Date.parse(payment.at):Date.now(),
    description:['Payment',payment.method,payment.note].filter(Boolean).join(' · '),
    debit:null,credit:payment.amount
  })):[];
  return [...rowEvents,...directEvents].sort((a,b)=>b.order-a.order||Number(Boolean(b.payment))-Number(Boolean(a.payment))||(b.row?.i||0)-(a.row?.i||0));
}
function statementText(person,activity,totals){
  const lines=[business,'CUSTOMER SERVICE STATEMENT',person.name];
  if(person.phones.length)lines.push('Phone: '+person.phones.join(', '));
  if(person.vehicles.length)lines.push('Vehicles: '+person.vehicles.join(', '));
  lines.push('', 'Total charges: '+currency(totals.charged),'Confirmed received: '+currency(totals.received));
  if(totals.review)lines.push('Payment unverified: '+totals.review+' records ('+currency(totals.unverified)+' in known charges). Excluded from the confirmed balance.');
  for(const entry of activity){
    const amounts=[entry.debit===null?'':'Debit '+currency(entry.debit),entry.credit===null?'':'Credit '+currency(entry.credit)].filter(Boolean);
    lines.push('',[entry.date,entry.description,...amounts].join(' · '));
  }
  lines.push('','Balance due: '+currency(totals.balance));
  return lines;
}
async function copyStatement(lines,feedback){
  const text=lines.join('\n');
  try{
    await navigator.clipboard.writeText(text);
    feedback.textContent='Statement copied.';
  }catch{
    const area=make('textarea',undefined,'copy-text');
    area.value=text;area.readOnly=true;area.setAttribute('aria-label','Statement text');
    feedback.textContent='Select and copy the statement below.';
    feedback.after(area);area.select();
  }
}
function statementPages(person,activity,totals,logo){
  const pages=[];
  const width=1190,height=1684,left=78,right=1112;
  const columns=[left,242,752,932,right];
  const headers=['Date','Description','Debit (NPR)','Credit (NPR)'];
  let canvas,ctx,y;
  function text(value,x,baseline,{font='24px sans-serif',align='left'}={}){
    ctx.fillStyle='#1f2933';ctx.font=font;ctx.textAlign=align;
    ctx.fillText(value,x,baseline);
  }
  function rule(x1,y1,x2,y2){
    ctx.strokeStyle='#cbd3da';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function grid(height,fill){
    if(fill){ctx.fillStyle=fill;ctx.fillRect(left,y,right-left,height);}
    for(const x of columns)rule(x,y,x,y+height);
    rule(left,y+height,right,y+height);
  }
  function wrap(value,maxWidth){
    const parts=[];
    let line='';
    for(const word of value.split(/\s+/).filter(Boolean)){
      if(line&&ctx.measureText(line+' '+word).width>maxWidth){parts.push(line);line='';}
      if(line)line+=' ';
      for(const char of word){
        if(line&&ctx.measureText(line+char).width>maxWidth){parts.push(line);line='';}
        line+=char;
      }
    }
    if(line)parts.push(line);
    return parts;
  }
  function newPage(){
    canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);
    const hasLogo=logo?.complete&&logo.naturalWidth;
    if(hasLogo){
      const size=92;
      const height=size*logo.naturalHeight/logo.naturalWidth;
      ctx.drawImage(logo,left,62+(size-height)/2,size,height);
    }
    const titleX=hasLogo?left+112:left;
    text(business,titleX,91,{font:'600 27px sans-serif'});
    text('Customer ledger',titleX,129,{font:'600 26px sans-serif'});
    text(String(pages.length+1),right,129,{align:'right'});
    y=hasLogo?202:179;
    ctx.font='600 24px sans-serif';
    for(const line of wrap(person.name,right-left)){
      text(line,left,y,{font:'600 24px sans-serif'});
      y+=30;
    }
    y+=12;
    rule(left,y,right,y);
    grid(46,'#eef2f5');
    headers.forEach((label,i)=>text(label,i<2?columns[i]+14:columns[i+1]-14,y+30,{font:'600 23px sans-serif',align:i<2?'left':'right'}));
    y+=46;
    pages.push(canvas);
  }
  const amount=value=>value===null?'—':currencyFormat.format(value/100);
  newPage();
  for(const entry of activity){
    ctx.font='24px sans-serif';
    const lines=wrap(entry.description,columns[2]-columns[1]-28);
    ctx.font='21px sans-serif';
    const dateLines=wrap(entry.date,columns[1]-columns[0]-28);
    while(lines.length<dateLines.length)lines.push('');
    let first=true;
    while(lines.length){
      if(y+60>height-110)newPage();
      const fit=Math.max(1,Math.floor((height-110-y-18)/29));
      const section=lines.splice(0,fit);
      const dateSection=dateLines.splice(0,fit);
      const heightNeeded=section.length*29+18;
      grid(heightNeeded);
      section.forEach((line,i)=>text(line,columns[1]+14,y+29+i*29));
      dateSection.forEach((line,i)=>text(line,left+14,y+29+i*29,{font:'21px sans-serif'}));
      if(first){
        text(amount(entry.debit),columns[3]-14,y+29,{align:'right'});
        text(amount(entry.credit),right-14,y+29,{align:'right'});
      }
      y+=heightNeeded;
      first=false;
    }
  }
  const qrSize=212;
  if(y+54+24+qrSize>height-110)newPage();
  ctx.fillStyle='#eef2f5';ctx.fillRect(left,y,right-left,54);
  rule(left,y,right,y);rule(left,y+54,right,y+54);
  text('Balance due',left+14,y+35,{font:'600 26px sans-serif'});
  text(currency(totals.balance),right-14,y+35,{font:'600 26px sans-serif',align:'right'});
  const qr={x:left,y:y+78,size:qrSize};
  const detailsX=left+qrSize+22;
  text('Scan to Pay',detailsX,qr.y+37,{font:'600 26px sans-serif'});
  text('Fonepay · Global Auto Engineering Works',detailsX,qr.y+76,{font:'600 22px sans-serif'});
  text('Siddhartha Bank · Bagar branch',detailsX,qr.y+111,{font:'21px sans-serif'});
  text('Terminal ID: 2222050005643625',detailsX,qr.y+145,{font:'21px sans-serif'});
  text('Scan using your mobile banking app to pay.',detailsX,qr.y+179,{font:'20px sans-serif'});
  return {pages,qr};
}
function statementPdf(person,activity,totals,logo){
  const statementEntries=activity.filter(entry=>!entry.payment);
  const dailyCredits=new Map();
  let datedCredits=0;
  for(const entry of activity){
    if(!entry.payment?.at||!Number.isFinite(Date.parse(entry.payment.at)))continue;
    const day=nepalInput(new Date(entry.payment.at)).slice(0,10);
    dailyCredits.set(day,(dailyCredits.get(day)||0)+entry.credit);
    datedCredits+=entry.credit;
  }
  for(const [day,credit] of dailyCredits){
    statementEntries.push({
      date:calendar.display(day),description:'Payments received',debit:null,credit,
      order:Date.parse(day+'T23:59:59+05:45')
    });
  }
  statementEntries.sort((a,b)=>a.order-b.order);
  const undatedCredit=totals.received-datedCredits;
  if(undatedCredit>0){
    statementEntries.push({date:'Date unavailable',description:'Payments received',debit:null,credit:undatedCredit});
  }
  const {pages,qr}=statementPages(person,statementEntries,totals,logo);
  const encoder=new TextEncoder(),chunks=[],offsets=[0];
  let length=0;
  function append(part){
    const bytes=typeof part==='string'?encoder.encode(part):part;
    chunks.push(bytes);length+=bytes.length;
  }
  function object(id,body,bytes){
    offsets[id]=length;
    append(id+' 0 obj\n'+body);
    if(bytes){append('\nstream\n');append(bytes);append('\nendstream');}
    append('\nendobj\n');
  }
  append('%PDF-1.4\n');
  object(1,'<< /Type /Catalog /Pages 2 0 R >>');
  object(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
  pages.forEach((page,i)=>{
    const id=3+i*3;
    const jpeg=Uint8Array.from(atob(page.toDataURL('image/jpeg',.88).split(',')[1]),char=>char.charCodeAt(0));
    const qrLayer=i===pages.length-1?paymentQrPdf(page.width,page.height,qr.x,qr.y,qr.size):'';
    const draw=encoder.encode('q 595 0 0 842 0 0 cm /Img Do Q\n'+qrLayer);
    object(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Img '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');
    object(id+1,'<< /Type /XObject /Subtype /Image /Width '+page.width+' /Height '+page.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>',jpeg);
    object(id+2,'<< /Length '+draw.length+' >>',draw);
  });
  const xref=length;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1))append(String(offset).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(chunks,{type:'application/pdf'});
}
function downloadStatement(person,entries,totals,feedback,logo){
  const url=URL.createObjectURL(statementPdf(person,entries,totals,logo));
  const link=make('a');
  link.href=url;
  link.download=(person.name.replace(/[^\p{L}\p{N} -]/gu,'').trim().slice(0,60)||'Customer')+' - Service Statement.pdf';
  document.body.append(link);
  link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  feedback.textContent='PDF download started.';
}
function documentBrand(){
  const brand=make('div',undefined,'document-brand');
  if(companyLogo){
    const image=make('img');
    image.src=companyLogo;
    image.alt='';
    brand.append(image);
  }
  brand.append(make('strong',business));
  return brand;
}
function invoicePdf(row,logo){
  const width=1190,height=1684,canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d');
  const ink='#202b33',muted='#53636f',line='#dce5e9',blue='#123b59';
  const v=row.v,amounts=amountsFor(row);
  const qrSize=212,qrX=88,qrY=808;
  ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);
  function text(value,x,y,size=22,color=ink,weight=400,align='left'){
    ctx.fillStyle=color;ctx.font=weight+' '+size+'px "Segoe UI",Arial,sans-serif';ctx.textAlign=align;ctx.fillText(String(value??''),x,y);
  }
  function rule(y,color=line){ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(72,y);ctx.lineTo(width-72,y);ctx.stroke();}
  function wrap(value,maxWidth,size=22,weight=400){
    ctx.font=weight+' '+size+'px "Segoe UI",Arial,sans-serif';
    const lines=[];let current='';
    for(const word of String(value??'').split(/\s+/u).filter(Boolean)){
      if(current&&ctx.measureText(current+' '+word).width>maxWidth){lines.push(current);current='';}
      if(current)current+=' ';
      for(const char of word){
        if(current&&ctx.measureText(current+char).width>maxWidth){lines.push(current);current='';}
        current+=char;
      }
    }
    if(current)lines.push(current);
    return lines;
  }
  const logoLoaded=logo?.complete&&logo.naturalWidth;
  if(logoLoaded){
    const size=82,ratio=logo.naturalHeight/logo.naturalWidth;
    ctx.drawImage(logo,72,50+(size-size*ratio)/2,size,size*ratio);
  }
  text(business,logoLoaded?174:72,86,25,blue,700);
  text('Draft service invoice',72,169,29,ink,700);
  rule(193);
  const fields=[
    ['Customer',row.profile?.name||v[1]],['Vehicle',v[3]],
    ['Phone',row.profile?.phones[0]||v[2]],['Current odometer',row.odometer!==undefined?fmt.format(row.odometer)+' km':'—'],
    ['Service date',v[7]?display(v[7],7):'—'],['JCN',v[0]?'JCN '+v[0]:'—']
  ];
  for(let i=0;i<fields.length;i++){
    const column=i%2,rowIndex=Math.floor(i/2),x=72+column*530,y=229+rowIndex*68;
    text(fields[i][0],x,y,17,muted,500);
    const valueLines=wrap(fields[i][1]||'—',480,20,600);
    valueLines.slice(0,1).forEach((value,j)=>text(value,x,y+27+j*23,20,ink,600));
  }
  const tableTop=448;
  ctx.fillStyle='#f0f4f5';ctx.fillRect(72,tableTop,width-144,44);
  text('Work performed',88,tableTop+29,18,muted,650);
  text('Amount (NPR)',width-88,tableTop+29,18,muted,650,'right');
  const workLines=wrap(v[4]||'Workshop service',width-144-250,21,400);
  const rowHeight=Math.max(58,workLines.length*28+20),rowTop=tableTop+44;
  workLines.forEach((value,i)=>text(value,88,rowTop+32+i*28,21,ink,400));
  const gross=amounts.gross===undefined?money(v[5]):amounts.gross;
  text(gross===null?'—':currencyFormat.format(gross/100),width-88,rowTop+35,21,ink,600,'right');
  rule(rowTop+rowHeight);
  let totalY=rowTop+rowHeight+34;
  if(amounts.discount>0){text('Discount · −'+currency(amounts.discount),width-88,totalY,19,muted,500,'right');totalY+=32;}
  text('Total · '+(amounts.total===null?'Amount unavailable':currency(amounts.total)),width-88,totalY,23,blue,700,'right');
  totalY+=36;
  const status=amounts.status==='paid'?'Paid':amounts.status==='partial'?'Partially paid':amounts.status==='unpaid'?'Unpaid':'Payment unverified';
  text('Payment status',72,totalY,18,muted);text(status,270,totalY,18,ink,600);
  if(amounts.received!==null){
    text('Received',72,totalY+34,18,muted);text(currency(amounts.received),270,totalY+34,18,ink,600);
    text('Balance due',width-400,totalY+34,18,muted);text(currency(amounts.total-amounts.received),width-88,totalY+34,18,ink,700,'right');
  }
  const cardY=790,cardH=250;
  ctx.strokeStyle='#dce5e9';ctx.lineWidth=2;ctx.strokeRect(72,cardY,width-144,cardH);
  ctx.fillStyle='#fff';ctx.fillRect(qrX,qrY,qrSize,qrSize);
  ctx.strokeStyle='#dce5e9';ctx.strokeRect(qrX,qrY,qrSize,qrSize);
  const detailsX=340;
  text('Scan to Pay',detailsX,cardY+44,25,ink,700);
  ctx.fillStyle='#dc382e';ctx.fillRect(detailsX,cardY+59,58,27);
  text('fone',detailsX+5,cardY+79,17,'#fff',700);
  text('pay',detailsX+63,cardY+79,17,ink,700);
  text('Merchant: Global Auto Engineering Works',detailsX,cardY+119,18,ink,550);
  text('Bank: Siddhartha Bank · Branch: Bagar',detailsX,cardY+151,18,ink,500);
  text('Terminal ID: 2222050005643625',detailsX,cardY+183,18,ink,500);
  text('Scan using your mobile banking app to pay.',detailsX,cardY+220,16,muted,500);

  const encoder=new TextEncoder(),chunks=[],offsets=[0];let length=0;
  function append(part){const bytes=typeof part==='string'?encoder.encode(part):part;chunks.push(bytes);length+=bytes.length;}
  function object(id,body,bytes){offsets[id]=length;append(id+' 0 obj\n'+body);if(bytes){append('\nstream\n');append(bytes);append('\nendstream');}append('\nendobj\n');}
  const jpeg=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]),char=>char.charCodeAt(0));
  const draw=encoder.encode('q 595 0 0 842 0 0 cm /Img Do Q\n'+paymentQrPdf(width,height,qrX,qrY,qrSize));
  append('%PDF-1.4\n');
  object(1,'<< /Type /Catalog /Pages 2 0 R >>');
  object(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
  object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Img 4 0 R >> >> /Contents 5 0 R >>');
  object(4,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>',jpeg);
  object(5,'<< /Length '+draw.length+' >>',draw);
  const xref=length;append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1))append(String(offset).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(chunks,{type:'application/pdf'});
}
function paymentQrPdf(width,height,qrX,qrY,qrSize){
  const qrBorder=4;
  const scale=595/width,step=qrSize/(fonepayMatrix.length+qrBorder*2);
  const pdfNumber=value=>Number(value.toFixed(3));
  const qrCommands=['q','1 1 1 rg',pdfNumber(qrX*scale)+' '+pdfNumber((height-qrY-qrSize)*scale)+' '+pdfNumber(qrSize*scale)+' '+pdfNumber(qrSize*scale)+' re f','0 0 0 rg'];
  for(let r=0;r<fonepayMatrix.length;r++){
    const bits=fonepayMatrix[r];let c=0;
    while(c<bits.length){
      while(c<bits.length&&bits[c]!=='1')c++;
      if(c>=bits.length)break;
      const start=c;
      while(c<bits.length&&bits[c]==='1')c++;
      const x=qrX+(start+qrBorder)*step;
      const y=height-qrY-(r+1+qrBorder)*step;
      qrCommands.push(pdfNumber(x*scale)+' '+pdfNumber(y*scale)+' '+pdfNumber((c-start)*step*scale)+' '+pdfNumber(step*scale)+' re f');
    }
  }
  qrCommands.push('Q');
  return qrCommands.join('\n');
}
function ledger(person){
  window.workshopCloud?.track('Opened ledger',person.name);
  const content=document.createDocumentFragment();
  const entries=person.rows.map(row=>({row,amounts:rawAmountsFor(row)}));
  const activity=ledgerActivity(entries,person);
  const totals=ledgerTotals(entries,person);
  const lines=statementText(person,activity,totals);
  const controls=make('div',undefined,'actions');
  const feedback=make('p',undefined,'ledger-feedback');
  feedback.setAttribute('role','status');
  const brand=documentBrand();
  const logo=brand.querySelector('img');
  controls.append(
    action('Record payment',()=>customerPaymentForm(person,()=>ledger(person)),true),
    action('Download PDF',async()=>{
      if(logo&&!logo.complete)await logo.decode().catch(()=>{});
      downloadStatement(person,activity,totals,feedback,logo);
      window.workshopCloud?.track('Downloaded statement',person.name);
    },false,downloadIcon),
    action('Copy statement',async()=>{
      await copyStatement(lines,feedback);
      if(feedback.textContent==='Statement copied.')window.workshopCloud?.track('Copied statement',person.name);
    },false,copyIcon),
    action('Customer profile',()=>profile(person))
  );
  const header=make('div',undefined,'statement-header');
  header.append(brand,make('h3',person.name));
  if(person.phones.length)header.append(make('p',person.phones.join(' · ')));
  if(person.vehicles.length)header.append(make('p',person.vehicles.join(' · ')));
  const metrics=make('div',undefined,'ledger-grid');
  for(const [label,value,style] of [
    ['Total charges',currency(totals.charged),''],
    ['Confirmed received',currency(totals.received),' received'],
    ['Confirmed balance due',currency(totals.balance),' balance'],
    ['Unverified charges',currency(totals.unverified),'']
  ]){
    const stat=make('div',undefined,'ledger-value'+style);
    stat.append(make('span',label),make('strong',value));
    metrics.append(stat);
  }
  content.append(controls,feedback,header,metrics);
  if(totals.review)content.append(make('p',totals.review+' imported '+(totals.review===1?'record has':'records have')+' unverified payment. Confirm payment on the service record to include it in the balance.','ledger-note'));
  const list=make('ol',undefined,'timeline');
  for(const {row,amounts,payment,paymentIndex,customerPaymentIndex,date,description,debit,credit} of activity){
    const v=row?.v,li=make('li'),event=make('article',undefined,'event ledger-entry');
    const left=make('div'),right=make('div',undefined,'entry-money');
    left.append(make('p',date),make('h4',description));
    if(row)left.append(button(v[0]?'JCN '+v[0]:'View record','jcn',()=>record(row)));
    if(payment){
      if(payment.receiver)left.append(make('p','Received by '+payment.receiver));
      const amtRow=make('div',undefined,'ledger-credit-row');
      const onEdit=customerPaymentIndex!==undefined
        ?()=>editCustomerPayment(person,customerPaymentIndex,()=>ledger(person))
        :()=>editPaymentEntry(row,paymentIndex,()=>ledger(person));
      amtRow.append(make('p',currency(credit)),penButton('Edit payment',onEdit));
      right.append(make('span','Credit','pill cash'),amtRow);
    }else{
      const eff=amountsFor(row);
      right.append(statusPill(eff));
      if(debit!==null)right.append(make('p','Debit '+currency(debit)));
    }
    event.append(left,right);li.append(event);list.append(li);
  }
  content.append(make('h3','Ledger activity · '+activity.length),activity.length?list:make('p','No service entries yet.','sub'));
  showDrawer('Customer ledger','Service statement',content);
}
function invoice(row){
  window.workshopCloud?.track('Opened invoice',recordTarget(row));
  const v=row.v;
  const content=document.createDocumentFragment();
  const qr=make('img');
  qr.src=fonepayQR;qr.alt='Fonepay static payment QR code';qr.width=124;qr.height=124;qr.loading='eager';qr.decoding='sync';
  const feedback=make('p',undefined,'ledger-feedback');
  feedback.setAttribute('role','status');
  const toolbar=make('div',undefined,'actions');
  toolbar.append(action('Back to record',()=>record(row)),action('Download PDF',async()=>{
    const logo=paper.querySelector('.document-brand img');
    try{
      if(logo&&!logo.complete)await logo.decode();
    }catch{}
    const url=URL.createObjectURL(invoicePdf(row,logo));
    const link=make('a');
    const jcn=String(v[0]||'').replace(/[\\/:*?"<>|]+/gu,'-');
    link.href=url;link.download=(jcn?'JCN '+jcn+' - Invoice':'Service Invoice')+'.pdf';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    feedback.textContent='Invoice PDF downloaded.';
    window.workshopCloud?.track('Downloaded invoice',recordTarget(row));
  },true,downloadIcon));
  const paper=make('article',undefined,'invoice');
  paper.append(documentBrand(),make('h3','Draft service invoice'));
  const info=make('dl',undefined,'record-fields');
  for(const [label,value] of [['Customer',row.profile?.name||v[1]],['Phone',row.profile?.phones[0]||v[2]],['Vehicle',v[3]],['Current odometer',row.odometer!==undefined?fmt.format(row.odometer)+' km':''],['Service date',v[7]&&display(v[7],7)],['JCN',v[0]],['Payment',v[6]]]){
    if(value)info.append(make('dt',label),make('dd',value));
  }
  const table=make('table');
  const headings=table.createTHead().insertRow();
  headings.append(make('th','Work performed'),make('th','Amount (NPR)'));
  const line=table.createTBody().insertRow();
  const amounts=amountsFor(row);
  line.append(make('td',v[4]||'Workshop service','items'),make('td',amounts.gross===undefined?display(v[5],5):currencyFormat.format(amounts.gross/100)));
  paper.append(info,table);
  if(amounts.discount>0)paper.append(make('p','Discount · −'+currency(amounts.discount),'invoice-price'));
  paper.append(make('p','Total · '+(amounts.total===null?'Amount unavailable':currency(amounts.total)),'invoice-total'));
  paper.append(statusPill(amounts));
  if(amounts.received!==null)paper.append(make('p','Received '+currency(amounts.received)+' · Balance due '+currency(amounts.total-amounts.received)),paymentsList(row,false));
  const pay=make('section',undefined,'invoice-pay');
  const details=make('div',undefined,'invoice-pay-details');
  const heading=make('div',undefined,'invoice-pay-heading');
  heading.append(make('strong','Scan to Pay'));
  const fonepay=make('span',undefined,'fonepay-brand');
  fonepay.append(make('span','fone'),make('span','pay'));
  heading.append(fonepay);
  details.append(heading,make('p','Merchant: Global Auto Engineering Works'),make('p','Bank: Siddhartha Bank · Branch: Bagar'),make('p','Terminal ID: 2222050005643625'),make('p','Scan using your mobile banking app to pay.','invoice-pay-instruction'));
  pay.append(qr,details);
  paper.append(pay);
  content.append(toolbar,feedback,paper);
  showDrawer('Invoices','Invoice preview',content);
}
async function exportAllExcel(btn){
  const cloud=window.workshopCloud;
  if(!cloud?.downloadAllExcel){showToast('Connect to cloud to export Excel',true);return;}
  if(btn)setButtonLoading(btn,true);
  try{
    const {blob,filename}=await cloud.downloadAllExcel();
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download=filename;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    showToast('Excel downloaded');
  }catch(err){
    showToast(err?.message||'Could not export Excel',true);
  }finally{
    if(btn){
      btn.disabled=false;
      btn.classList.remove('is-loading');
      btn.innerHTML='<span><svg viewBox="0 0 24 24" aria-hidden="true">'+downloadIcon+'</svg></span>Export Excel';
    }
  }
}
const exportExcelBtn=action('Export Excel',()=>exportAllExcel(exportExcelBtn),false,downloadIcon);
heroActions.append(exportExcelBtn,action('Add customer',()=>customerEditor(),false,plus),action('Add work',()=>workEditor(),true,plus));
function record(row){
  window.workshopCloud?.track('Opened work order',recordTarget(row));
  const content=document.createDocumentFragment();
  const toolbar=make('div',undefined,'actions');
  if(!row.cancel){
    const raw=rawAmountsFor(row);
    if(raw.received===null||(raw.total!==null&&raw.received<raw.total))toolbar.append(action('Record payment',()=>recordPayment(row),true));
    toolbar.append(action('Edit work',()=>editWork(row)));
    if(raw.received!==null&&raw.total!==null)toolbar.append(action(raw.discount?'Edit discount':'Apply discount',()=>editDiscount(row)));
    toolbar.append(action('Preview invoice',()=>invoice(row),false,icons.list));
  }
  const remove=action('Delete work',()=>deleteWork(row));
  remove.classList.add('danger-outline');
  toolbar.append(remove);
  const fields=make('dl',undefined,'record-fields');
  labels.forEach((label,index)=>{
    const value=make('dd',display(row.v[index],index));
    if(index===1&&row.profile)value.replaceChildren(button(row.profile.name,'name',()=>profile(row.profile)));
    fields.append(make('dt',label),value);
  });
  if(row.odometer!==undefined)fields.append(make('dt','Current odometer'),make('dd',fmt.format(row.odometer)+' km'));
  if(!row.cancel){
    const amounts=amountsFor(row);
    if(amounts.discount>0)fields.append(make('dt','Before discount'),make('dd',currency(amounts.gross)),make('dt','Discount'),make('dd',currency(amounts.discount)));
    const value=make('dd');
    value.append(statusPill(amounts));
    fields.append(make('dt','Payment status'),value,make('dt','Balance due'),make('dd',amounts.received===null?'Unverified':currency(amounts.total-amounts.received)));
  }
  content.append(toolbar,fields,paymentsList(row));
  showDrawer('Service record',row.v[0]?'JCN '+row.v[0]:row.v[3]||'Record details',content);
}
function profile(person){
  window.workshopCloud?.track('Opened customer',person.name);
  const content=document.createDocumentFragment();
  const toolbar=make('div',undefined,'actions');
  const summaryTotals=customerSummary(person);
  if(summaryTotals.balance>0||person.rows.length)toolbar.append(action('Record payment',()=>customerPaymentForm(person,()=>profile(person)),true));
  toolbar.append(action('Add work',()=>workEditor(person),summaryTotals.balance<=0,plus),action('Bulk add JCNs',()=>bulkEditor(person)),
    action('Customer ledger',()=>ledger(person),false,icons.list),action('Edit customer',()=>customerEditor(person)),action('Merge duplicate',()=>duplicateEditor(person)));
  const remove=action('Delete customer',()=>deleteCustomer(person));
  remove.classList.add('danger-outline');
  toolbar.append(remove);
  const summary=make('div',undefined,'profile');
  for(const [title,values] of [['Email',person.email?[person.email]:[]],['Phone numbers',person.phones],['Vehicles',person.vehicles]]){
    const section=make('section');
    section.append(make('h3',title),make('p',values.join(' · ')||'—'));
    summary.append(section);
  }
  if(summaryTotals.balance!==0){
    const balance=make('section');
    balance.append(make('h3',summaryTotals.balance>0?'Balance due':'Advance credit'),make('p',currency(Math.abs(summaryTotals.balance))));
    summary.append(balance);
  }
  const directPayments=customerDirectPayments(person);
  let directSection=null;
  if(directPayments.length){
    directSection=make('section',undefined,'payment-history');
    const pList=make('ol',undefined,'activity-list');
    const sorted=directPayments.map((payment,index)=>({payment,index}))
      .sort((a,b)=>(b.payment.at||'').localeCompare(a.payment.at||'')||b.index-a.index);
    for(const {payment,index} of sorted){
      const item=make('li');
      const head=make('div',undefined,'payment-item-head');
      head.append(make('strong',currency(payment.amount)+' · '+(payment.method||'Method not recorded')),penButton('Edit payment',()=>editCustomerPayment(person,index,()=>profile(person))));
      item.append(head);
      if(payment.receiver)item.append(make('span','Received by '+payment.receiver));
      if(payment.at)item.append(make('small',formatPaymentTime(payment.at)));
      if(payment.note)item.append(make('span',payment.note));
      pList.append(item);
    }
    directSection.append(make('h3','Payments recorded · '+directPayments.length),pList);
  }
  const events=make('ol',undefined,'timeline');
  for(const row of person.rows){
    const li=make('li'),event=make('article',undefined,'event'),line=make('div',undefined,'event-line');
    line.append(make('span',row.v[7]?display(row.v[7],7):'Date unavailable'),button(row.v[0]?'JCN '+row.v[0]:'View record','jcn',()=>record(row)));
    event.append(line,make('h4',row.v[4]||'Service entry'),make('p',[row.v[3],row.odometer!==undefined?'Odometer '+fmt.format(row.odometer)+' km':'',row.v[5]&&'Amount '+display(row.v[5],5),row.v[6]].filter(Boolean).join(' · ')||'—'));
    li.append(event);events.append(li);
  }
  content.append(toolbar,summary);
  if(directSection)content.append(directSection);
  content.append(make('h3','Service timeline · '+person.rows.length),person.rows.length?events:make('p','No work records yet.','sub'));
  showDrawer('Customer profile',person.name,content);
}
function recordTarget(row){
  return [row.v[0]&&'JCN '+row.v[0],row.profile?.name||row.v[1],row.v[3]].filter(Boolean).join(' · ');
}
function showActivity(){
  const content=document.createDocumentFragment();
  const controls=make('div',undefined,'actions');
  const list=make('ol',undefined,'activity-list');
  const message=make('p',undefined,'sub');
  message.setAttribute('role','status');
  let scope='access',cursor=null,requestId=0;
  const more=action('Load older activity',()=>load(false));
  more.hidden=true;
  const access=action('Access',()=>select('access'));
  const changes=action('Changes',()=>select('changes'));
  controls.append(access,changes);
  if(window.workshopNotificationTest)controls.append(action('Notifications',window.workshopNotificationTest));
  function select(target){
    scope=target;cursor=null;
    access.setAttribute('aria-pressed',target==='access');
    changes.setAttribute('aria-pressed',target==='changes');
    list.replaceChildren();
    load(true);
  }
  async function load(first){
    const id=++requestId;
    more.hidden=true;message.textContent='Loading activity…';
    try{
      const page=await window.workshopCloud.activity(scope,cursor);
      if(id!==requestId)return;
      for(const event of page.items){
        const item=make('li');
        item.append(make('strong',event.action),make('span',event.target||'—'),make('small',event.staff+' · '+formatPaymentTime(event.at)));
        list.append(item);
      }
      cursor=page.cursor;
      more.hidden=!cursor;
      message.textContent=first&&!page.items.length?'No activity yet.':'';
    }catch(error){
      if(id===requestId)message.textContent=error.message;
    }
  }
  content.append(controls,message,list,more);
  showDrawer('Workshop','Staff activity',content);
  select('access');
}
let view='jobs',page=0;
const filterIds=['from','to','payment','status'];
const filterDates={
  from:nepaliDateField($('period-dates'),'Start date','from',{id:'from'}),
  to:nepaliDateField($('period-dates'),'End date','to',{id:'to'})
};
$('period-dates').append(filterDates.from.root,filterDates.to.root);
$('period-reset').addEventListener('click',()=>{
  setFilter('from','');
  setFilter('to','');
  refresh();
});
function setFilter(id,value){if(filterDates[id])filterDates[id].set(value);else $(id).value=value;}
const viewState={jobs:{query:'',sort:'new',filters:{}},people:{query:''}};
let selectionMode=false;
let visibleCustomers=[];
const selectedCustomers=new Set();
const selectionBar=make('div',undefined,'customer-selection');
const enterSelection=action('Select customers',()=>{
  selectionMode=true;
  render();
});
const stopSelection=action('Cancel selection',()=>{
  selectionMode=false;
  selectedCustomers.clear();
  render();
});
const selectPage=make('input');
selectPage.type='checkbox';
const pageLabel=make('label','Select page');
pageLabel.prepend(selectPage);
const selectionCount=make('span',undefined,'selection-count');
selectionCount.setAttribute('role','status');
const removeSelected=action('Delete selected',()=>{
  const ids=new Set(selectedCustomers);
  const count=rows.filter(row=>ids.has(row.customerId)).length;
  const linked=count?' This also removes '+count+' linked work '+(count===1?'order':'orders')+' and any payments.':'';
  confirmDelete('selected customers','Remove '+ids.size+' selected '+(ids.size===1?'customer':'customers')+' from the directory?'+linked,()=>{
    removeCustomers(ids);
  },undefined,true);
});
removeSelected.classList.add('danger-outline');
selectionBar.append(enterSelection,pageLabel,selectionCount,removeSelected,stopSelection);
document.querySelector('.toolbar').append(selectionBar);
selectPage.addEventListener('change',()=>{
  for(const person of visibleCustomers){
    if(selectPage.checked)selectedCustomers.add(person.id);
    else selectedCustomers.delete(person.id);
  }
  syncSelection();
});
function syncSelection(){
  selectionBar.hidden=view!=='people';
  enterSelection.hidden=selectionMode;
  pageLabel.hidden=selectionCount.hidden=removeSelected.hidden=stopSelection.hidden=!selectionMode;
  const selectedOnPage=visibleCustomers.filter(person=>selectedCustomers.has(person.id)).length;
  selectPage.disabled=!visibleCustomers.length;
  selectPage.checked=visibleCustomers.length>0&&selectedOnPage===visibleCustomers.length;
  selectPage.indeterminate=selectedOnPage>0&&selectedOnPage<visibleCustomers.length;
  selectionCount.textContent=selectedCustomers.size+' selected';
  removeSelected.disabled=!selectedCustomers.size;
  for(const item of $('cards').querySelectorAll('[data-customer-id]')){
    const checked=selectedCustomers.has(item.dataset.customerId);
    item.dataset.selected=String(checked);
    const cb=item.querySelector('input[type="checkbox"]');
    if(cb)cb.checked=checked;
  }
}
const pageSizeStorage='global-auto-rows-per-page';
let pageSize=100;
try{
  const stored=Number(localStorage.getItem(pageSizeStorage));
  if(Number.isInteger(stored)&&stored>=1&&stored<=500)pageSize=stored;
}catch{}
const footerOptions=make('div',undefined,'page-options');
const range=$('range');
range.before(footerOptions);
const perPage=make('label','Rows per page','page-size');
const pageSizeInput=make('input');
pageSizeInput.type='number';pageSizeInput.min='1';pageSizeInput.max='500';pageSizeInput.step='1';
pageSizeInput.inputMode='numeric';pageSizeInput.value=String(pageSize);
perPage.append(pageSizeInput);
footerOptions.append(perPage,range);
function updatePageSize(){
  const next=pageSizeInput.valueAsNumber;
  if(!Number.isInteger(next)||next<1||next>500){
    pageSizeInput.value=String(pageSize);
    return;
  }
  pageSize=next;
  try{localStorage.setItem(pageSizeStorage,String(pageSize));}catch{}
  refresh();
}
pageSizeInput.addEventListener('change',updatePageSize);
pageSizeInput.addEventListener('keydown',event=>{
  if(event.key==='Enter'){event.preventDefault();updatePageSize();}
});
$('sort').value='new';
const mobile=matchMedia('(max-width: 700px)');
let filtersOpen=false;
const filterToggle=action('Filters',()=>{
  filtersOpen=!filtersOpen;
  syncFilters();
});
filterToggle.classList.add('filter-toggle');
filterToggle.setAttribute('aria-controls','filters');
document.querySelector('.searchline').append(filterToggle);
function syncFilters(){
  const count=['payment','status'].filter(id=>$(id).value).length;
  document.querySelector('.work-overview').hidden=view==='people';
  filterToggle.hidden=view==='people';
  filterToggle.textContent=count?'Filters ('+count+')':'Filters';
  filterToggle.setAttribute('aria-expanded',String(filtersOpen));
  $('filters').hidden=view==='people'||(mobile.matches&&!filtersOpen);
}
mobile.addEventListener('change',()=>refresh());
function criteria(row,words,{from,to,payment,status}){
  if(!words.every(([word,short])=>row.search.includes(word)||(short&&row.compact.includes(short))))return false;
  const statusMatches=!status||(status==='cancelled'?row.cancel:status==='due'?hasBalance(row):!row.cancel&&(status==='active'||amountsFor(row).status===status));
  const methods=row.payments||[];
  const paymentMatches=!payment||(payment==='__none'?!row.payment&&!methods.length:row.payment===payment||methods.some(entry=>key(entry.method)===payment));
  return (!from||row.date&&row.date>=from)&&(!to||row.date&&row.date<=to)&&paymentMatches&&statusMatches;
}
const gridSort={
  jobs:{col:'date',dir:'desc'},
  people:{col:'name',dir:'asc'},
  parties:{col:'balance',dir:'desc'},
  partyDetail:{col:'idx',dir:'asc'}
};
function toggleSort(tableKey,col,defaultDir='asc'){
  const s=gridSort[tableKey];
  if(s.col===col)s.dir=s.dir==='asc'?'desc':'asc';
  else{s.col=col;s.dir=defaultDir;}
}
function sortableTh(label,cls,tableKey,col,onSort,defaultDir='asc'){
  const th=make('th',undefined,(cls?cls+' ':'')+'sortable');
  const s=gridSort[tableKey];
  const active=s.col===col;
  if(active)th.classList.add('sort-'+s.dir);
  th.setAttribute('aria-sort',active?(s.dir==='asc'?'ascending':'descending'):'none');
  const btn=make('button',undefined,'th-sort-btn');
  btn.type='button';
  btn.append(make('span',label),make('span',active?(s.dir==='asc'?'▲':'▼'):'⇅','sort-icon'));
  btn.onclick=()=>{toggleSort(tableKey,col,defaultDir);onSort();};
  th.append(btn);
  return th;
}
function rowDueCents(row){
  if(row.cancel)return -1;
  const eff=amountsFor(row);
  if(eff.received===null||eff.total===null)return -0.5;
  return Math.max(0,eff.total-eff.received);
}
function render(){
  syncFilters();
  const size=pageSize;
  const words=normalized($('query').value).split(/\s+/).filter(Boolean).map(word=>[word,compact(word)]);
  const people=view==='people';
  const customerTerms=words.map(([,term])=>term).filter(Boolean);
  const filters=Object.fromEntries(filterIds.map(id=>[id,$(id).value]));
  const reversed=!people&&filters.from&&filters.to&&filters.from>filters.to;
  if(!people){
    const {from,to}=filters;
    const entries=reversed?[]:rows.filter(row=>!row.cancel&&criteria(row,[],{from,to}))
      .map(row=>({amounts:rawAmountsFor(row)}));
    const totals=ledgerTotals(entries);
    if(!reversed){
      for(const p of customers){
        for(const cp of customerDirectPayments(p)){
          const pDate=typeof cp.at==='string'?cp.at.slice(0,10):'';
          if((!from||pDate>=from)&&(!to||pDate<=to)){
            totals.received+=cp.amount||0;
            totals.balance-=cp.amount||0;
          }
        }
      }
      if(totals.balance<0)totals.balance=0;
    }
    $('kpi-due').textContent=reversed?'—':currency(totals.balance);
    $('kpi-billed').textContent=reversed?'—':currency(totals.charged);
    $('kpi-received').textContent=reversed?'—':currency(totals.received);
    $('kpi-review').textContent=reversed?'—':fmt.format(totals.review);
    $('kpi-review-note').textContent=reversed?'Start date must precede end date':currency(totals.unverified)+' awaiting verification';
  }
  const match=row=>criteria(row,words,filters);
  const filtered=people?customers.filter(person=>customerMatches(person,customerTerms)):reversed?[]:rows.filter(match);
  if(people){
    const {col,dir}=gridSort.people;
    const mul=dir==='asc'?1:-1;
    const sumCache=new Map(filtered.map(p=>[p.id,customerSummary(p)]));
    filtered.sort((a,b)=>{
      const sa=sumCache.get(a.id),sb=sumCache.get(b.id);
      let d=0;
      if(col==='name')d=(a.name||'').localeCompare(b.name||'');
      else if(col==='phone')d=(a.phones[0]||'').localeCompare(b.phones[0]||'');
      else if(col==='vehicles')d=(a.vehicles[0]||'').localeCompare(b.vehicles[0]||'');
      else if(col==='jobs')d=a.rows.length-b.rows.length;
      else if(col==='billed')d=sa.charged-sb.charged;
      else if(col==='balance')d=sa.balance-sb.balance;
      return d!==0?d*mul:(a.name||'').localeCompare(b.name||'');
    });
  }else{
    const {col,dir}=gridSort.jobs;
    const mul=dir==='asc'?1:-1;
    filtered.sort((a,b)=>{
      let d=0;
      if(col==='source')return a.i-b.i;
      if(col==='jcn')d=(a.v[0]||'').localeCompare(b.v[0]||'',undefined,{numeric:true});
      else if(col==='customer')d=(a.v[1]||'\uffff').localeCompare(b.v[1]||'\uffff');
      else if(col==='due')d=rowDueCents(a)-rowDueCents(b);
      else if(col==='vehicle')d=(a.v[3]||'').localeCompare(b.v[3]||'');
      else if(col==='work')d=(a.v[4]||'').localeCompare(b.v[4]||'');
      else if(col==='amount')d=(amountsFor(a).total||0)-(amountsFor(b).total||0);
      else if(col==='payment'){
        const sa=a.cancel?'cancelled':amountsFor(a).status||'';
        const sb=b.cancel?'cancelled':amountsFor(b).status||'';
        d=sa.localeCompare(sb);
      }else{
        d=(a.date||'').localeCompare(b.date||'')||(a.i-b.i);
      }
      return d!==0?d*mul:(b.i-a.i);
    });
  }
  const start=page*size, portion=filtered.slice(start,start+size);
  visibleCustomers=people?portion:[];
  $('rows').replaceChildren();$('cards').replaceChildren();
  if(people){
    if(!portion.length){
      $('cards').append(make('div',words.length?'No matching customers.':'No customers yet.','empty'));
    }else{
      const wrap=make('div',undefined,'ag-grid-wrap');
      const tbl=make('table',undefined,'ag-grid customer-grid');
      const thead=tbl.createTHead().insertRow();
      if(selectionMode)thead.append(make('th','','col-idx'));
      for(const [lbl,cls,col,defDir] of [
        ['Customer','col-cust','name','asc'],
        ['Phone','col-phone','phone','asc'],
        ['Vehicles','col-veh','vehicles','asc'],
        ['Jobs','col-idx','jobs','desc'],
        ['Billed','col-num','billed','desc'],
        ['Balance','col-num','balance','desc']
      ]){
        thead.append(sortableTh(lbl,cls,'people',col,refresh,defDir));
      }
      thead.append(make('th','','col-menu'));
      const tbody=tbl.createTBody();
      for(const person of portion){
        const tr=tbody.insertRow();
        tr.dataset.customerId=person.id;
        const toggle=()=>{
          if(selectedCustomers.has(person.id))selectedCustomers.delete(person.id);
          else selectedCustomers.add(person.id);
          syncSelection();
        };
        if(selectionMode){
          const chkTd=make('td',undefined,'col-idx');
          const choice=make('input');
          choice.type='checkbox';
          choice.checked=selectedCustomers.has(person.id);
          choice.setAttribute('aria-label','Select '+person.name);
          choice.addEventListener('change',toggle);
          chkTd.append(choice);
          tr.append(chkTd);
        }
        const nameTd=make('td',undefined,'col-cust');
        nameTd.append(button(person.name,'name',selectionMode?toggle:()=>profile(person)));
        tr.append(nameTd);

        const phoneTd=make('td',undefined,'col-phone');
        if(person.phones[0]){
          const tel=make('a',person.phones[0],'party-phone');
          tel.href='tel:'+person.phones[0].replace(/\s+/g,'');
          phoneTd.append(tel);
        }else phoneTd.textContent='—';
        tr.append(phoneTd);

        const vehTd=make('td',undefined,'col-veh');
        if(person.vehicles.length){
          const vWrap=make('div',undefined,'veh-list');
          for(const veh of person.vehicles.slice(0,2))vWrap.append(make('span',veh,'customer-vehicle'));
          if(person.vehicles.length>2)vWrap.append(make('span','+'+(person.vehicles.length-2),'sub'));
          vehTd.append(vWrap);
        }else vehTd.textContent='—';
        tr.append(vehTd);

        tr.append(make('td',String(person.rows.length),'col-idx'));
        const sum=customerSummary(person);
        tr.append(make('td',currencyFormat.format(sum.charged/100),'col-num'));
        const balText=sum.balance>0?'Due '+currencyFormat.format(sum.balance/100):sum.balance<0?'Adv '+currencyFormat.format(Math.abs(sum.balance)/100):'Settled';
        const balCls=sum.balance>0?'due':sum.balance<0?'advance':'clear';
        tr.append(make('td',balText,'col-num ag-bal '+balCls));

        const menuTd=make('td',undefined,'col-menu');
        const menuBtn=make('button','⋮','ag-menu-trigger');
        menuBtn.type='button';
        menuBtn.setAttribute('aria-label','Customer actions');
        menuBtn.onclick=e=>{
          e.stopPropagation();
          openFloatingMenu(menuBtn,[
            {label:'Open profile',onClick:()=>profile(person)},
            {label:'Customer ledger / PDF',onClick:()=>ledger(person)},
            {label:'Record payment',onClick:()=>customerPaymentForm(person,()=>profile(person))},
            {label:'Add work',onClick:()=>workEditor(person)},
            {label:'Edit customer',onClick:()=>customerEditor(person)},
            {label:'Delete customer',danger:true,onClick:()=>deleteCustomer(person)}
          ]);
        };
        menuTd.append(menuBtn);
        tr.append(menuTd);
      }
      wrap.append(tbl);
      $('cards').append(wrap);
    }
  }else{
    const jobsHead=$('jobs-head');
    if(jobsHead){
      jobsHead.replaceChildren();
      for(const [lbl,cls,col,defDir] of [
        ['JCN','','jcn','asc'],
        ['Customer','','customer','asc'],
        ['Due','col-num col-due','due','desc'],
        ['Vehicle','','vehicle','asc'],
        ['Work performed','','work','asc'],
        ['Amount','col-num','amount','desc'],
        ['Payment','','payment','asc'],
        ['Date','','date','desc']
      ]){
        jobsHead.append(sortableTh(lbl,cls,'jobs',col,refresh,defDir));
      }
      jobsHead.append(make('th','','col-menu'));
    }
    for(const row of portion){
      const tr=$('rows').insertRow(),v=row.v;
      tr.insertCell().append(button(v[0]?'JCN '+v[0]:'View record','jcn',()=>record(row)));
      const name=tr.insertCell();
      name.append(row.profile?button(v[1],'name',()=>profile(row.profile)):make('span',v[1]||'—'));
      if(v[2])name.append(make('span',v[2],'sub'));
      const eff=amountsFor(row);
      const dueTd=tr.insertCell();
      dueTd.className='col-num col-due';
      if(row.cancel){
        dueTd.textContent='—';
      }else if(eff.received===null||eff.total===null){
        dueTd.textContent='Unverified';
        dueTd.classList.add('due-unverified');
      }else{
        const dueAmt=Math.max(0,eff.total-eff.received);
        dueTd.textContent=dueAmt>0?currencyFormat.format(dueAmt/100):'Settled';
        dueTd.classList.add(dueAmt>0?'due-owed':'due-clear');
      }
      tr.insertCell().textContent=display(v[3],3);
      tr.insertCell().textContent=display(v[4],4);
      const amtTd=tr.insertCell();
      amtTd.className='col-num';
      amtTd.textContent=display(v[5],5);
      const paymentCell=tr.insertCell();
      paymentCell.append(row.cancel?make('span','Cancelled','pill cancel'):row.amounts||eff?statusPill(eff):v[6]?make('span',v[6],'pill'+(row.payment==='cash'?' cash':'')):make('span','—'));
      if(row.payments?.length)paymentCell.append(make('span',vals(row.payments.map(entry=>entry.method)).join(' · '),'sub payment-method'));
      tr.insertCell().textContent=display(v[7],7);
      const menuCell=tr.insertCell();
      menuCell.className='col-menu';
      const mBtn=make('button','⋮','ag-menu-trigger');
      mBtn.type='button';
      mBtn.setAttribute('aria-label','Work order actions');
      mBtn.onclick=e=>{
        e.stopPropagation();
        const items=[{label:'View details',onClick:()=>record(row)}];
        if(!row.cancel){
          const raw=rawAmountsFor(row);
          if(raw.received===null||(raw.total!==null&&raw.received<raw.total))items.push({label:'Record payment',onClick:()=>recordPayment(row,()=>record(row))});
          items.push({label:'Edit work',onClick:()=>editWork(row)});
          items.push({label:'Preview invoice',onClick:()=>invoice(row)});
        }
        items.push({label:'Delete work',danger:true,onClick:()=>deleteWork(row)});
        openFloatingMenu(mBtn,items);
      };
      menuCell.append(mBtn);
      [...tr.cells].forEach((cell,index)=>{cell.dataset.label=['JCN','Customer','Due','Vehicle','Work','Total','Payment','Date',''][index];});
    }
    if(!portion.length){
      const cell=$('rows').insertRow().insertCell();
      cell.colSpan=9;cell.className='empty';
      if(!reversed&&!rows.length){
        const empty=make('div',undefined,'work-empty');
        const mark=make('span',undefined,'empty-mark');
        mark.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons.wrench+'</svg>';
        empty.append(mark,make('h2','No work orders yet'),make('p','Add a job to start a customer’s service history.'));
        empty.append(action('Add work',()=>workEditor(),true,plus));
        cell.append(empty);
      }else cell.textContent=reversed?'Choose an end date on or after the start date.':'No matching records.';
    }
  }
  const noun=people?'customer':'matching record';
  $('results').textContent=fmt.format(filtered.length)+' '+noun+(filtered.length===1?'':'s');
  $('range').textContent=filtered.length?(start+1)+'–'+(start+portion.length)+' of '+filtered.length:'0 results';
  $('prev').disabled=page===0;
  $('next').disabled=start+size>=filtered.length;
  syncSelection();
}
function refresh(){page=0;render();}
function clearFilters(){for(const id of filterIds)setFilter(id,'');$('sort').value='new';$('query').value='';}
function switchView(target){
  if(view===target)return;
  selectionMode=false;
  selectedCustomers.clear();
  const previous=viewState[view];
  if(previous){
    previous.query=$('query').value;
    if(view==='jobs'){
      previous.sort=$('sort').value;
      previous.filters=Object.fromEntries(filterIds.map(id=>[id,$(id).value]));
    }
  }
  view=target;
  const current=viewState[view]||{query:''};
  $('query').value=current.query||'';
  $('sort').value=current.sort||'new';
  for(const id of filterIds)setFilter(id,current.filters?.[id]||'');
  const people=target==='people';
  const isParties=target==='parties';
  $('jobs').setAttribute('aria-selected',target==='jobs');
  $('people').setAttribute('aria-selected',people);
  $('parties').setAttribute('aria-selected',isParties);
  $('heading').textContent=isParties?'Party ledger':people?'Customers':'Service records';
  $('breadcrumb').textContent='Workspace / '+$('heading').textContent;
  $('subtitle').textContent=isParties?'Track parts suppliers, debit/credit bills, payments, and running balances.':people?'Open a customer profile to see vehicles, phone numbers, and service history.':'Find a job, look up a vehicle, or open a customer’s service history.';
  $('query').placeholder=people?'Name, phone or vehicle registration':'JCN, customer, vehicle or work';
  $('query').setAttribute('aria-label',people?'Search customers':'Search work orders');
  $('search-title').textContent=people?'Search customers':'Search work orders';
  $('reset').lastChild.textContent=people?' Clear search':' Clear filters';
  $('sort-wrap').hidden=$('table-wrap').hidden=people||isParties;
  $('cards').hidden=!people;
  document.querySelector('.work-overview').hidden=isParties;
  document.querySelector('.workspace').hidden=isParties;
  const heroEl=document.querySelector('.hero');
  if(heroEl)heroEl.hidden=isParties;
  document.querySelector('.hero-actions').hidden=isParties;
  $('party-view').hidden=!isParties;
  if(isParties)renderParties();
  else refresh();
}
$('jobs').onclick=()=>switchView('jobs');
$('people').onclick=()=>switchView('people');
$('parties').onclick=()=>{if(view==='parties'&&activePartyId){activePartyId='';renderParties();}else switchView('parties');};
$('query').addEventListener('input',refresh);
for(const id of filterIds)$(id).addEventListener('change',refresh);
$('sort').addEventListener('change',()=>{
  const v=$('sort').value;
  if(v==='new')gridSort.jobs={col:'date',dir:'desc'};
  else if(v==='old')gridSort.jobs={col:'date',dir:'asc'};
  else if(v==='customer')gridSort.jobs={col:'customer',dir:'asc'};
  else gridSort.jobs={col:'source',dir:'asc'};
  refresh();
});
$('reset').onclick=()=>{clearFilters();refresh();$('query').focus();};
function movePage(delta){
  page+=delta;render();
  document.querySelector('.workspace').scrollIntoView({block:'start'});
}
$('prev').onclick=()=>movePage(-1);
$('next').onclick=()=>movePage(1);
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!$('drawer').open&&!event.target.matches?.('input,select,textarea,[contenteditable]')){
    event.preventDefault();$('query').focus();
  }
});
let parties=[];
let activePartyId='';
let partySearch='';

async function savePartiesToCloud(toastText){
  const cloud=window.workshopCloud;
  if(!cloud){renderParties();if(toastText)showToast(toastText);return;}
  try{
    setCloudBusy(true);
    await cloud.save(snapshot());
    cloud.showStatus('All changes saved');
    renderParties();
    if(toastText)showToast(toastText);
  }catch(failure){
    cloud.showStatus(failure.message,true);
  }finally{setCloudBusy(false);}
}

function partyTotals(party){
  let debit=0,credit=0;
  for(const e of party.entries||[]){debit+=e.debit||0;credit+=e.credit||0;}
  return {debit,credit,balance:debit-credit};
}

function openPartyEditor(existing){
  editor('Party ledger',existing?'Edit supplier':'Add supplier',existing?'Save supplier':'Add supplier',form=>{
    field(form,'Supplier / Party name','name',{required:true,value:existing?.name||''});
    field(form,'Contact number','phone',{type:'tel',value:existing?.phone||''});
    field(form,'PAN number (optional)','pan',{value:existing?.pan||''});
  },data=>{
    if(!data.name)return 'Enter the supplier name.';
    if(existing){
      existing.name=data.name;
      existing.phone=data.phone||'';
      existing.pan=data.pan||'';
    }else{
      const created={id:'p-'+Date.now()+'-'+Math.random().toString(36).slice(2,6),name:data.name,phone:data.phone||'',pan:data.pan||'',entries:[]};
      parties.push(created);
      activePartyId=created.id;
    }
    renderParties();
    return ()=>$('drawer').close();
  },()=>$('drawer').close(),{
    toast:existing?'Supplier updated':'Supplier added'
  });
}

function openPartyRowEditor(party,existingIndex,insertAfterIndex){
  const existing=existingIndex!==undefined?party.entries[existingIndex]:null;
  const todayAd=nepalInput(new Date()).split('T')[0];
  editor(party.name,existing?'Edit ledger row':'Add ledger row',existing?'Save row':'Add row',form=>{
    nepaliDateField(form,'Date (BS)','date',{value:existing?.date||todayAd,required:true});
    field(form,'Particulars','particulars',{required:true,value:existing?.particulars||''});
    const dr=field(form,'Debit — Goods/Bill (NPR)','debit',{type:'number',value:existing&&existing.debit?String(existing.debit/100):''});
    dr.min='0';dr.step='0.01';
    const cr=field(form,'Credit — Paid (NPR)','credit',{type:'number',value:existing&&existing.credit?String(existing.credit/100):''});
    cr.min='0';cr.step='0.01';
  },data=>{
    if(!data.particulars)return 'Enter particulars.';
    const debit=data.debit?money(data.debit):0;
    const credit=data.credit?money(data.credit):0;
    if(debit===null||credit===null||debit<0||credit<0||(debit===0&&credit===0))return 'Enter a debit or credit amount.';
    const entry={
      id:existing?.id||('e-'+Date.now()+'-'+Math.random().toString(36).slice(2,6)),
      date:data.date||todayAd,
      particulars:data.particulars,
      debit,credit
    };
    if(existing){
      party.entries[existingIndex]=entry;
    }else if(insertAfterIndex!==undefined){
      party.entries.splice(insertAfterIndex+1,0,entry);
    }else{
      party.entries.push(entry);
    }
    renderParties();
    return ()=>$('drawer').close();
  },()=>$('drawer').close(),{
    confirm:data=>{
      const d=data.debit?money(data.debit):0,c=data.credit?money(data.credit):0;
      if(d===null||c===null||(d===0&&c===0))return '';
      return (existing?'Confirm saving changes to ':'Confirm adding ')+'"'+data.particulars+'"'+(d?' · Dr '+currency(d):'')+(c?' · Cr '+currency(c):'')+'?';
    },
    toast:existing?'Ledger row updated':'Ledger row added'
  });
}

function partyPdf(party,logo){
  const entries=party.entries||[];
  const width=1190,height=1684,left=78,right=1112;
  const columns=[left,272,626,788,950,right];
  const headers=['Date','Particulars','Debit (NPR)','Credit (NPR)','Balance (NPR)'];
  const pages=[];
  let canvas,ctx,y;
  const text=(value,x,baseline,{font='23px sans-serif',align='left'}={})=>{ctx.fillStyle='#1f2933';ctx.font=font;ctx.textAlign=align;ctx.fillText(value,x,baseline);};
  const rule=(x1,y1,x2,y2)=>{ctx.strokeStyle='#cbd3da';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
  const grid=(h,fill)=>{
    if(fill){ctx.fillStyle=fill;ctx.fillRect(left,y,right-left,h);}
    for(const x of columns)rule(x,y,x,y+h);
    rule(left,y+h,right,y+h);
  };
  const wrap=(value,maxWidth)=>{
    const parts=[];let line='';
    for(const word of String(value||'').split(/\s+/).filter(Boolean)){
      if(line&&ctx.measureText(line+' '+word).width>maxWidth){parts.push(line);line='';}
      if(line)line+=' ';
      for(const char of word){
        if(line&&ctx.measureText(line+char).width>maxWidth){parts.push(line);line='';}
        line+=char;
      }
    }
    if(line)parts.push(line);
    return parts.length?parts:[''];
  };
  const money2=value=>value?currencyFormat.format(value/100):'—';
  function newPage(){
    canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);
    const hasLogo=logo?.complete&&logo.naturalWidth;
    if(hasLogo){
      const size=92,h=size*logo.naturalHeight/logo.naturalWidth;
      ctx.drawImage(logo,left,62+(size-h)/2,size,h);
    }
    const titleX=hasLogo?left+112:left;
    text(business,titleX,91,{font:'600 27px sans-serif'});
    text('Supplier ledger',titleX,129,{font:'600 26px sans-serif'});
    text(String(pages.length+1),right,129,{align:'right'});
    y=hasLogo?202:179;
    ctx.font='600 24px sans-serif';
    for(const line of wrap(party.name,right-left)){text(line,left,y,{font:'600 24px sans-serif'});y+=32;}
    const subInfo=[party.phone&&'Contact: '+party.phone,party.pan&&'PAN: '+party.pan].filter(Boolean).join('  ·  ');
    if(subInfo){text(subInfo,left,y,{font:'21px sans-serif'});y+=30;}
    y+=24;
    rule(left,y,right,y);
    grid(46,'#eef2f5');
    headers.forEach((label,i)=>text(label,i<2?columns[i]+14:columns[i+1]-14,y+30,{font:'600 19px sans-serif',align:i<2?'left':'right'}));
    y+=46;
    pages.push(canvas);
  }
  newPage();
  let running=0,totalDr=0,totalCr=0;
  for(const entry of entries){
    const dr=entry.debit||0,cr=entry.credit||0;
    running+=dr-cr;totalDr+=dr;totalCr+=cr;
    ctx.font='23px sans-serif';
    const lines=wrap(entry.particulars,columns[2]-columns[1]-28);
    ctx.font='20px sans-serif';
    const dateLines=wrap(entry.date?display(entry.date,7):'—',columns[1]-columns[0]-28);
    const rowLines=Math.max(lines.length,dateLines.length);
    const need=rowLines*29+18;
    if(y+need>height-110)newPage();
    grid(need);
    dateLines.forEach((line,i)=>text(line,left+14,y+29+i*29,{font:'20px sans-serif'}));
    lines.forEach((line,i)=>text(line,columns[1]+14,y+29+i*29,{font:'23px sans-serif'}));
    text(money2(dr),columns[3]-14,y+29,{align:'right'});
    text(money2(cr),columns[4]-14,y+29,{align:'right'});
    text(currencyFormat.format(running/100),right-14,y+29,{align:'right'});
    y+=need;
  }
  if(y+110>height-60)newPage();
  ctx.fillStyle='#eef2f5';ctx.fillRect(left,y,right-left,54);
  rule(left,y,right,y);rule(left,y+54,right,y+54);
  text('Total',left+14,y+36,{font:'600 24px sans-serif'});
  text(currencyFormat.format(totalDr/100),columns[3]-14,y+36,{font:'600 23px sans-serif',align:'right'});
  text(currencyFormat.format(totalCr/100),columns[4]-14,y+36,{font:'600 23px sans-serif',align:'right'});
  text(currencyFormat.format((totalDr-totalCr)/100),right-14,y+36,{font:'600 23px sans-serif',align:'right'});
  y+=84;
  text('Balance payable: '+currency(totalDr-totalCr),left,y,{font:'600 26px sans-serif'});

  const encoder=new TextEncoder(),chunks=[],offsets=[0];
  let length=0;
  const append=part=>{const bytes=typeof part==='string'?encoder.encode(part):part;chunks.push(bytes);length+=bytes.length;};
  const object=(id,body,bytes)=>{
    offsets[id]=length;
    append(id+' 0 obj\n'+body);
    if(bytes){append('\nstream\n');append(bytes);append('\nendstream');}
    append('\nendobj\n');
  };
  append('%PDF-1.4\n');
  object(1,'<< /Type /Catalog /Pages 2 0 R >>');
  object(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
  pages.forEach((page,i)=>{
    const id=3+i*3;
    const jpeg=Uint8Array.from(atob(page.toDataURL('image/jpeg',.88).split(',')[1]),char=>char.charCodeAt(0));
    const draw=encoder.encode('q 595 0 0 842 0 0 cm /Img Do Q\n');
    object(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Img '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');
    object(id+1,'<< /Type /XObject /Subtype /Image /Width '+page.width+' /Height '+page.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>',jpeg);
    object(id+2,'<< /Length '+draw.length+' >>',draw);
  });
  const xref=length;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1))append(String(offset).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(chunks,{type:'application/pdf'});
}
async function downloadPartyPdf(party){
  let logo=null;
  if(companyLogo){
    logo=new Image();
    logo.src=companyLogo;
    try{await logo.decode();}catch{logo=null;}
  }
  const url=URL.createObjectURL(partyPdf(party,logo));
  const link=make('a');
  link.href=url;
  link.download=(party.name.replace(/[^\p{L}\p{N} -]/gu,'').trim().slice(0,60)||'Supplier')+' - Supplier Ledger.pdf';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  showToast('PDF download started');
}

function partyStatement(party){
  const entries=party.entries||[];
  const totals=partyTotals(party);
  const content=document.createDocumentFragment();
  const controls=make('div',undefined,'actions');
  const feedback=make('p',undefined,'ledger-feedback');
  feedback.setAttribute('role','status');
  const brand=documentBrand();
  const lines=[
    business,'SUPPLIER LEDGER STATEMENT',party.name,
    ...[party.phone&&'Contact: '+party.phone,party.pan&&'PAN: '+party.pan].filter(Boolean),
    '','Total billed (Dr): '+currency(totals.debit),'Total paid (Cr): '+currency(totals.credit),'Balance payable: '+currency(totals.balance),''
  ];
  let running=0;
  for(const e of entries){
    running+=(e.debit||0)-(e.credit||0);
    const parts=[e.date?display(e.date,7):'Date unavailable',e.particulars];
    if(e.debit)parts.push('Dr '+currency(e.debit));
    if(e.credit)parts.push('Cr '+currency(e.credit));
    parts.push('Bal '+currency(running));
    lines.push(parts.join(' · '));
  }
  controls.append(
    action('Download PDF',()=>downloadPartyPdf(party),true,downloadIcon),
    action('Copy statement',()=>copyStatement(lines,feedback),false,copyIcon)
  );
  const header=make('div',undefined,'statement-header');
  header.append(brand,make('h3',party.name));
  const meta=[party.phone&&'Contact: '+party.phone,party.pan&&'PAN: '+party.pan].filter(Boolean).join(' · ');
  if(meta)header.append(make('p',meta));
  const metrics=make('div',undefined,'ledger-grid');
  for(const [label,value,style] of [
    ['Total billed (Dr)',currency(totals.debit),''],
    ['Total paid (Cr)',currency(totals.credit),' received'],
    ['Balance payable',currency(totals.balance),' balance']
  ]){
    const stat=make('div',undefined,'ledger-value'+style);
    stat.append(make('span',label),make('strong',value));
    metrics.append(stat);
  }
  content.append(controls,feedback,header,metrics);
  const list=make('ol',undefined,'timeline');
  let run=0;
  const ordered=entries.map((e,idx)=>{run+=(e.debit||0)-(e.credit||0);return {...e,running:run,idx};}).reverse();
  for(const e of ordered){
    const li=make('li'),ev=make('article',undefined,'event ledger-entry');
    const left=make('div'),right=make('div',undefined,'entry-money');
    left.append(make('p',e.date?display(e.date,7):'Date unavailable'),make('h4',e.particulars));
    if(e.debit)right.append(make('span','Debit','pill due'),make('p',currency(e.debit)));
    if(e.credit)right.append(make('span','Credit','pill cash'),make('p',currency(e.credit)));
    right.append(make('p','Bal '+currency(e.running)));
    ev.append(left,right);li.append(ev);list.append(li);
  }
  content.append(make('h3','Ledger activity · '+entries.length),entries.length?list:make('p','No entries yet.','sub'));
  showDrawer('Party ledger','Supplier statement',content);
}

function closeAgMenu(){
  document.querySelector('.ag-floating-menu')?.remove();
}
function openFloatingMenu(triggerBtn,items){
  closeAgMenu();
  const pop=make('div',undefined,'ag-menu-pop ag-floating-menu');
  for(const item of items){
    const btn=make('button',item.label,item.danger?'danger':undefined);
    btn.type='button';
    btn.onclick=()=>{closeAgMenu();item.onClick();};
    pop.append(btn);
  }
  document.body.append(pop);
  const rect=triggerBtn.getBoundingClientRect();
  const menuW=180,menuH=pop.offsetHeight||140;
  const left=Math.max(8,Math.min(window.innerWidth-menuW-8,rect.right-menuW));
  const top=rect.bottom+menuH+8>window.innerHeight?Math.max(8,rect.top-menuH-4):rect.bottom+4;
  pop.style.left=left+'px';
  pop.style.top=top+'px';
  const onDoc=e=>{if(!pop.contains(e.target)&&e.target!==triggerBtn){closeAgMenu();cleanup();}};
  const onKey=e=>{if(e.key==='Escape'){closeAgMenu();cleanup();}};
  const onScroll=()=>{closeAgMenu();cleanup();};
  const cleanup=()=>{
    document.removeEventListener('mousedown',onDoc,true);
    window.removeEventListener('keydown',onKey);
    window.removeEventListener('scroll',onScroll,true);
  };
  setTimeout(()=>{
    document.addEventListener('mousedown',onDoc,true);
    window.addEventListener('keydown',onKey);
    window.addEventListener('scroll',onScroll,true);
  },0);
}
function openAgRowMenu(triggerBtn,activeParty,entry,idx){
  openFloatingMenu(triggerBtn,[
    {label:'Edit row',onClick:()=>openPartyRowEditor(activeParty,idx)},
    {label:'Insert row below',onClick:()=>openPartyRowEditor(activeParty,undefined,idx)},
    {label:'Delete row',danger:true,onClick:()=>{
      editor('Delete row','Confirm deletion','Confirm password',form=>{
        form.append(make('p','Delete row "'+entry.particulars+'" from '+activeParty.name+'?'));
        const pw=field(form,'Enter workshop password to confirm','confirmPassword',{type:'password',required:true});
        pw.autocomplete='current-password';
      },()=>{
        activeParty.entries.splice(idx,1);
      },()=>$('drawer').close(),{bulkDelete:true,onSaved:()=>{$('drawer').close();renderParties();},toast:'Row deleted'});
    }}
  ]);
}

function deletePartyConfirm(targetParty){
  const entryCount=targetParty.entries?.length||0;
  const linked=entryCount?' This also removes '+entryCount+' ledger '+(entryCount===1?'row':'rows')+'.':'';
  editor('Delete party','Confirm deletion','Confirm password',form=>{
    form.append(make('p','Delete supplier "'+targetParty.name+'"?'+linked));
    const pw=field(form,'Enter workshop password to confirm','confirmPassword',{type:'password',required:true});
    pw.autocomplete='current-password';
  },()=>{
    parties=parties.filter(p=>p.id!==targetParty.id);
    if(activePartyId===targetParty.id)activePartyId='';
  },()=>$('drawer').close(),{bulkDelete:true,onSaved:()=>{$('drawer').close();renderParties();},toast:'Supplier deleted'});
}

function renderParties(){
  updateTabCounts();
  const root=$('party-view');
  if(!root)return;
  root.replaceChildren();

  let allDr=0,allCr=0;
  for(const p of parties){const t=partyTotals(p);allDr+=t.debit;allCr+=t.credit;}
  const kpiBar=make('div',undefined,'party-kpis');
  for(const [lbl,val,cls] of [
    ['Total Payable',currency(allDr-allCr),'due'],
    ['Total Billed (Dr)',currency(allDr),'charged'],
    ['Total Paid (Cr)',currency(allCr),'received'],
    ['Suppliers',String(parties.length),'']
  ]){
    const card=make('div',undefined,'party-kpi '+cls);
    card.append(make('span',lbl),make('strong',val));
    kpiBar.append(card);
  }
  root.append(kpiBar);

  if(activePartyId&&!parties.some(p=>p.id===activePartyId))activePartyId='';
  const activeParty=activePartyId?parties.find(p=>p.id===activePartyId):null;

  if(!activeParty){
    const panel=make('div',undefined,'party-grid-panel');
    const bar=make('div',undefined,'party-main-toolbar');
    const searchInp=make('input');
    searchInp.type='search';
    searchInp.placeholder='Search supplier, phone or PAN…';
    searchInp.value=partySearch;
    searchInp.oninput=()=>{partySearch=searchInp.value;renderParties();};
    const addPartyBtn=action('Add party',()=>openPartyEditor(),true,plus);
    const partyExportBtn=action('Export Excel',()=>exportAllExcel(partyExportBtn),false,downloadIcon);
    bar.append(searchInp,partyExportBtn,addPartyBtn);
    panel.append(bar);

    const q=partySearch.trim().toLowerCase();
    const visibleParties=parties.filter(p=>!q||(p.name||'').toLowerCase().includes(q)||(p.phone||'').toLowerCase().includes(q)||(p.pan||'').toLowerCase().includes(q));
    const totalsMap=new Map(visibleParties.map(p=>[p.id,partyTotals(p)]));
    const {col,dir}=gridSort.parties;
    const mul=dir==='asc'?1:-1;
    visibleParties.sort((a,b)=>{
      const ta=totalsMap.get(a.id),tb=totalsMap.get(b.id);
      let d=0;
      if(col==='name')d=(a.name||'').localeCompare(b.name||'');
      else if(col==='phone')d=(a.phone||'').localeCompare(b.phone||'');
      else if(col==='pan')d=(a.pan||'').localeCompare(b.pan||'');
      else if(col==='entries')d=(a.entries?.length||0)-(b.entries?.length||0);
      else if(col==='debit')d=ta.debit-tb.debit;
      else if(col==='credit')d=ta.credit-tb.credit;
      else d=ta.balance-tb.balance;
      return d!==0?d*mul:(a.name||'').localeCompare(b.name||'');
    });

    if(!visibleParties.length){
      const empty=make('div',undefined,'party-grid-empty');
      empty.append(
        make('h3',parties.length?'No matching suppliers':'No suppliers yet'),
        make('p',parties.length?'Try a different name, phone number, or PAN.':'Track parts suppliers, debit/credit bills, payments, and running balances.','sub'),
        ...(parties.length?[]:[action('Add first supplier',()=>openPartyEditor(),true,plus)])
      );
      panel.append(empty);
    }else{
      const wrap=make('div',undefined,'ag-grid-wrap');
      const tbl=make('table',undefined,'ag-grid party-list-grid');
      const hrow=tbl.createTHead().insertRow();
      for(const [lbl,cls,sortCol,defDir] of [
        ['Supplier / Party','col-cust','name','asc'],
        ['Phone','col-phone','phone','asc'],
        ['PAN','col-pan','pan','asc'],
        ['Rows','col-idx','entries','desc'],
        ['Debit (Dr)','col-num','debit','desc'],
        ['Credit (Cr)','col-num','credit','desc'],
        ['Balance','col-num','balance','desc']
      ]){
        hrow.append(sortableTh(lbl,cls,'parties',sortCol,renderParties,defDir));
      }
      hrow.append(make('th','','col-menu'));

      const tbody=tbl.createTBody();
      for(const p of visibleParties){
        const t=totalsMap.get(p.id);
        const tr=tbody.insertRow();
        const nameTd=make('td',undefined,'col-cust');
        nameTd.append(button(p.name,'name',()=>{activePartyId=p.id;gridSort.partyDetail={col:'idx',dir:'asc'};renderParties();}));
        tr.append(nameTd);

        const phoneTd=make('td',undefined,'col-phone');
        if(p.phone){
          const tel=make('a',p.phone,'party-phone');
          tel.href='tel:'+p.phone.replace(/\s+/g,'');
          phoneTd.append(tel);
        }else phoneTd.textContent='—';
        tr.append(phoneTd);

        tr.append(make('td',p.pan||'—','col-pan'));
        tr.append(make('td',String(p.entries?.length||0),'col-idx'));
        tr.append(make('td',t.debit?currencyFormat.format(t.debit/100):'—','col-num ag-dr'));
        tr.append(make('td',t.credit?currencyFormat.format(t.credit/100):'—','col-num ag-cr'));

        const balText=t.balance>0
          ?'To pay '+currencyFormat.format(t.balance/100)
          :t.balance<0
            ?'Adv '+currencyFormat.format(Math.abs(t.balance)/100)
            :'Settled';
        const balCls=t.balance>0?'due':t.balance<0?'advance':'clear';
        tr.append(make('td',balText,'col-num ag-bal '+balCls));

        const menuTd=make('td',undefined,'col-menu');
        const menuBtn=make('button','⋮','ag-menu-trigger');
        menuBtn.type='button';
        menuBtn.setAttribute('aria-label','Supplier actions');
        menuBtn.onclick=e=>{
          e.stopPropagation();
          openFloatingMenu(menuBtn,[
            {label:'Open ledger',onClick:()=>{activePartyId=p.id;gridSort.partyDetail={col:'idx',dir:'asc'};renderParties();}},
            {label:'Add row',onClick:()=>{activePartyId=p.id;openPartyRowEditor(p);}},
            {label:'Statement / PDF',onClick:()=>partyStatement(p)},
            {label:'Edit supplier',onClick:()=>openPartyEditor(p)},
            {label:'Delete party',danger:true,onClick:()=>deletePartyConfirm(p)}
          ]);
        };
        menuTd.append(menuBtn);
        tr.append(menuTd);
      }

      const tfoot=tbl.createTFoot().insertRow();
      const visDr=visibleParties.reduce((s,p)=>s+totalsMap.get(p.id).debit,0);
      const visCr=visibleParties.reduce((s,p)=>s+totalsMap.get(p.id).credit,0);
      const visBal=visDr-visCr;
      tfoot.append(
        make('td','TOTAL · '+visibleParties.length+' supplier'+(visibleParties.length===1?'':'s'),'col-cust'),
        make('td','','col-phone'),
        make('td','','col-pan'),
        make('td',String(visibleParties.reduce((s,p)=>s+(p.entries?.length||0),0)),'col-idx'),
        make('td',currencyFormat.format(visDr/100),'col-num ag-dr'),
        make('td',currencyFormat.format(visCr/100),'col-num ag-cr'),
        make('td',visBal>0?'To pay '+currencyFormat.format(visBal/100):visBal<0?'Adv '+currencyFormat.format(Math.abs(visBal)/100):'Settled','col-num ag-bal '+(visBal>0?'due':visBal<0?'advance':'clear')),
        make('td','','col-menu')
      );

      wrap.append(tbl);
      panel.append(wrap);
    }
    root.append(panel);
    return;
  }

  const gridPanel=make('div',undefined,'party-grid-panel');
  const totals=partyTotals(activeParty);
  const hdr=make('div',undefined,'party-grid-header');
  const titleBox=make('div',undefined,'party-title-box');
  const backBtn=action('← All suppliers',()=>{activePartyId='';renderParties();});
  backBtn.classList.add('party-back-btn');
  const nameRow=make('div',undefined,'party-name-row');
  nameRow.append(backBtn,make('h2',activeParty.name),penButton('Edit supplier',()=>openPartyEditor(activeParty)));
  titleBox.append(nameRow);
  if(activeParty.phone||activeParty.pan){
    const metaRow=make('div',undefined,'party-meta-row');
    if(activeParty.phone){
      const tel=make('a',activeParty.phone,'party-phone');
      tel.href='tel:'+activeParty.phone.replace(/\s+/g,'');
      metaRow.append(tel);
    }
    if(activeParty.pan){
      metaRow.append(make('span',(activeParty.phone?' · ':'')+'PAN: '+activeParty.pan,'sub'));
    }
    titleBox.append(metaRow);
  }
  const hdrActions=make('div',undefined,'actions');
  const addRowBtn=action('Add row',()=>openPartyRowEditor(activeParty),true,plus);
  const delPartyBtn=action('Delete party',()=>deletePartyConfirm(activeParty));
  delPartyBtn.classList.add('danger-outline');
  hdrActions.append(addRowBtn,action('Statement / PDF',()=>partyStatement(activeParty),false,downloadIcon),delPartyBtn);
  hdr.append(titleBox,hdrActions);
  gridPanel.append(hdr);

  const gridWrap=make('div',undefined,'ag-grid-wrap');
  const table=make('table',undefined,'ag-grid');
  const hrow=table.createTHead().insertRow();
  for(const [text,cls,sortCol,defDir] of [
    ['#','col-idx','idx','asc'],
    ['Date (BS)','col-date','date','desc'],
    ['Particulars','col-part','particulars','asc'],
    ['Debit (Dr)','col-num','debit','desc'],
    ['Credit (Cr)','col-num','credit','desc'],
    ['Balance','col-num','balance','desc']
  ]){
    hrow.append(sortableTh(text,cls,'partyDetail',sortCol,renderParties,defDir));
  }
  hrow.append(make('th','','col-menu'));

  const tbody=table.createTBody();
  const entries=activeParty.entries||[];
  let running=0;
  const rowsWithBal=entries.map((entry,idx)=>{
    running+=(entry.debit||0)-(entry.credit||0);
    return {entry,idx,running};
  });
  const {col:dCol,dir:dDir}=gridSort.partyDetail;
  const dMul=dDir==='asc'?1:-1;
  rowsWithBal.sort((a,b)=>{
    let d=0;
    if(dCol==='date')d=(a.entry.date||'').localeCompare(b.entry.date||'');
    else if(dCol==='particulars')d=(a.entry.particulars||'').localeCompare(b.entry.particulars||'');
    else if(dCol==='debit')d=(a.entry.debit||0)-(b.entry.debit||0);
    else if(dCol==='credit')d=(a.entry.credit||0)-(b.entry.credit||0);
    else if(dCol==='balance')d=a.running-b.running;
    else d=a.idx-b.idx;
    return d!==0?d*dMul:(a.idx-b.idx);
  });

  if(!rowsWithBal.length){
    const tr=tbody.insertRow();
    const td=make('td','No entries yet. Click "+ Add row" to record a bill or payment.','ag-empty');
    td.colSpan=7;
    tr.append(td);
  }else{
    for(const {entry,idx,running:rowBal} of rowsWithBal){
      const tr=tbody.insertRow();
      tr.append(make('td',String(idx+1),'col-idx'));
      tr.append(make('td',entry.date?display(entry.date,7):'—','col-date'));
      tr.append(make('td',entry.particulars||'','col-part'));
      tr.append(make('td',entry.debit?currencyFormat.format(entry.debit/100):'—','col-num ag-dr'));
      tr.append(make('td',entry.credit?currencyFormat.format(entry.credit/100):'—','col-num ag-cr'));
      tr.append(make('td',currencyFormat.format(rowBal/100),'col-num ag-bal '+(rowBal>0?'due':rowBal<0?'advance':'clear')));

      const menuTd=make('td',undefined,'col-menu');
      const menuBtn=make('button','⋮','ag-menu-trigger');
      menuBtn.type='button';
      menuBtn.setAttribute('aria-label','Row actions');
      menuBtn.onclick=e=>{e.stopPropagation();openAgRowMenu(menuBtn,activeParty,entry,idx);};
      menuTd.append(menuBtn);
      tr.append(menuTd);
    }
  }

  const tfoot=table.createTFoot();
  const frow=tfoot.insertRow();
  frow.append(
    make('td','','col-idx'),
    make('td','TOTAL','col-date'),
    make('td',entries.length+' row'+(entries.length===1?'':'s'),'col-part'),
    make('td',currencyFormat.format(totals.debit/100),'col-num ag-dr'),
    make('td',currencyFormat.format(totals.credit/100),'col-num ag-cr'),
    make('td',currency(totals.balance),'col-num ag-bal '+(totals.balance>0?'due':totals.balance<0?'advance':'clear')),
    make('td','','col-menu')
  );

  gridWrap.append(table);
  gridPanel.append(gridWrap);

  const footerBar=make('div',undefined,'party-grid-foot');
  footerBar.append(make('span','Use ⋮ on the right of any row to edit, insert, or delete.','sub'),action('Add row',()=>openPartyRowEditor(activeParty),false,plus));
  gridPanel.append(footerBar);
  root.append(gridPanel);
}

function openFromNotification(target){
  if(!target)return;
  if(target.partyId&&parties.some(p=>p.id===target.partyId)){
    activePartyId=target.partyId;
    if(view!=='parties')switchView('parties');
    else renderParties();
    return;
  }
  if(target.rowId!==undefined&&target.rowId!==null){
    const found=rows.find(r=>String(r.i)===String(target.rowId));
    if(found){
      if(view!=='jobs')switchView('jobs');
      record(found);
      return;
    }
  }
  if(target.customerId){
    const person=profiles.get(target.customerId);
    if(person){
      if(view!=='people')switchView('people');
      profile(person);
    }
  }
}

function snapshot(){
  return {
    rows:rows.map(({v,i,customerId,amounts,payments,odometer})=>({v,i,customerId,amounts,payments,odometer})),
    customers:[...profiles.values()].map(({id,name,email,phone,extraPhones,extraVehicles,replacedPhones,payments})=>({id,name,email,phone,extraPhones,extraVehicles,replacedPhones:[...(replacedPhones||[])],...(payments?.length?{payments}:{})})),
    parties:parties.map(({id,name,phone,pan,entries})=>({id,name,phone:phone||'',pan:pan||'',entries:(entries||[]).map(({id:eid,date,particulars,debit,credit})=>({id:eid,date:date||'',particulars:particulars||'',debit:debit||0,credit:credit||0}))}))
  };
}
function loadSnapshot(state){
  profiles.clear();
  rows.length=0;
  parties=Array.isArray(state.parties)?state.parties.map(p=>({...p,entries:Array.isArray(p.entries)?p.entries.map(e=>({...e})):[]})):[];
  for(const saved of state.customers)profiles.set(saved.id,{...saved,replacedPhones:new Set(saved.replacedPhones)});
  for(const saved of state.rows)rows.push({...indexRow(saved.v,saved.i,saved.customerId,saved.odometer),amounts:saved.amounts,payments:saved.payments});
  updateDirectory();
  if(view==='parties')renderParties();
}
function setCloudBusy(busy){
  document.querySelector('.shell').inert=busy;
  $('drawer').inert=busy;
  if(busy)window.workshopCloud.showStatus('Saving changes…');
}
const cloud=window.workshopCloud;
if(cloud){
  const activity=action('Staff activity',showActivity,false,icons.list);
  activity.classList.add('activity-button');
  const navigation=make('nav',undefined,'workspace-navigation');
  navigation.setAttribute('aria-label','Workshop navigation');
  const tabs=document.querySelector('.nav');
  tabs.before(navigation);
  navigation.append(tabs,activity);
  document.querySelector('.stat').lastElementChild.lastElementChild.textContent='Work orders';
  document.querySelector('.shell').hidden=true;
  cloud.mount(state=>{
    loadSnapshot(state);
    refresh();
    document.querySelector('.shell').hidden=false;
    const params=new URLSearchParams(location.search);
    const openRow=params.get('openRow'),openCustomer=params.get('openCustomer'),openParty=params.get('openParty');
    if(openRow||openCustomer||openParty){
      history.replaceState(null,'','/');
      openFromNotification({rowId:openRow,customerId:openCustomer,partyId:openParty});
    }
  },()=>{
    $('drawer').close();
    document.querySelector('.shell').hidden=true;
    loadSnapshot({rows:[],customers:[],parties:[]});
    selectionMode=false;
    selectedCustomers.clear();
    filtersOpen=false;
    clearFilters();
    viewState.jobs={query:'',sort:'new',filters:{}};
    viewState.people={query:''};
    if(view!=='jobs')switchView('jobs');
    else refresh();
  });
  navigator.serviceWorker?.addEventListener('message',event=>{
    if(event.data?.type==='workshop-open-record')openFromNotification(event.data);
  });
}
updateDirectory();
const statusFilter=$('status');
for(const [label,value] of [['Balance due','due'],['Paid in full','paid'],['Unpaid','unpaid'],['Partially paid','partial'],['Payment unverified','unverified']])statusFilter.add(new Option(label,value));

/* === UX Flow Redesign: Unified Header, Quick Filter Tabs, Clickable KPIs, Compact Filters === */
(function initRedesignedFlow(){
  // 1. Move staff/status controls into the unified top navigation bar on desktop
  const rail=document.querySelector('.rail');
  const readonly=document.querySelector('.readonly');
  if(rail&&readonly){
    const railEnd=make('div',undefined,'rail-end');
    railEnd.append(readonly);
    rail.append(railEnd);
  }
  // 2. Keep .stats hidden; counts live on the nav tabs
  const statsEl=document.querySelector('.stats');
  if(statsEl)statsEl.hidden=true;
  // 3. Add one-click status filter tabs in the workspace toolbar
  const toolbar=document.querySelector('.toolbar');
  const searchline=document.querySelector('.searchline');
  const quickTabs=make('div',undefined,'quick-tabs');
  quickTabs.setAttribute('role','group');
  quickTabs.setAttribute('aria-label','Quick status filter');
  const tabDefs=[['All',''],['Balance due','due'],['Paid','paid'],['Unverified','unverified'],['Cancelled','cancelled']];
  const tabButtons=tabDefs.map(([label,val])=>{
    const btn=make('button',label,'quick-tab');
    btn.type='button';
    btn.dataset.status=val;
    btn.setAttribute('aria-pressed',statusFilter.value===val?'true':'false');
    btn.onclick=()=>{
      if(view!=='jobs')switchView('jobs');
      statusFilter.value=val;
      syncQuickState();
      refresh();
    };
    quickTabs.append(btn);
    return btn;
  });
  if(toolbar&&searchline)toolbar.insertBefore(quickTabs,searchline);

  // 4. Add a desktop-friendly "More filters" toggle so the dropdown row stays tucked away until needed
  const filtersEl=$('filters');
  const advToggle=make('button','Filters','secondary adv-filter-toggle');
  advToggle.type='button';
  advToggle.setAttribute('aria-expanded','false');
  if(filtersEl){
    filtersEl.classList.add('filters-collapsed');
    advToggle.onclick=()=>{
      const open=filtersEl.classList.toggle('filters-collapsed')===false;
      advToggle.setAttribute('aria-expanded',String(open));
      advToggle.classList.toggle('active',open);
    };
    if(searchline)searchline.insertBefore(advToggle,$('reset'));
  }

  // 5. Make Finance KPI cards interactive filters
  const kpiActions=[
    ['.finance-card.due','due','Filter by balance due'],
    ['.finance-card.charged','','Show all work orders'],
    ['.finance-card.received','paid','Filter by paid in full'],
    ['.finance-card.review','unverified','Filter by unverified payments']
  ];
  const kpiCards=[];
  for(const [sel,val,tip] of kpiActions){
    const card=document.querySelector(sel);
    if(!card)continue;
    card.classList.add('kpi-interactive');
    card.setAttribute('role','button');
    card.setAttribute('tabindex','0');
    card.title=tip;
    const activate=()=>{
      if(view!=='jobs')switchView('jobs');
      statusFilter.value=(statusFilter.value===val&&val!=='')?'':val;
      syncQuickState();
      refresh();
      document.querySelector('.workspace')?.scrollIntoView({behavior:'smooth',block:'nearest'});
    };
    card.onclick=activate;
    card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}};
    kpiCards.push([card,val]);
  }

  function syncQuickState(){
    const isPeople=view==='people';
    quickTabs.hidden=isPeople;
    advToggle.hidden=isPeople;
    const cur=statusFilter.value;
    for(const btn of tabButtons)btn.setAttribute('aria-pressed',String(btn.dataset.status===cur));
    for(const [card,val] of kpiCards)card.classList.toggle('kpi-active',!isPeople&&val!==''&&cur===val);
  }
  statusFilter.addEventListener('change',syncQuickState);
  $('reset').addEventListener('click',()=>setTimeout(syncQuickState,0));
  $('jobs').addEventListener('click',()=>setTimeout(syncQuickState,0));
  $('people').addEventListener('click',()=>setTimeout(syncQuickState,0));
  syncQuickState();
})();
render();
