// Bikram Sambat month data from nepali-date-converter 3.4.0 (MIT).
const calendar=(()=>{
  const lengths=__BS_MONTH_LENGTHS__;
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
