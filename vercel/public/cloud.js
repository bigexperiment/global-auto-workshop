(() => {
  const storageKey='global-auto-session';
  const staffKey='global-auto-recent-staff';
  const usageKey='global-auto-staff-usage';
  const defaultStaff=['Prakash','Mohan','Sandip','Ganesh'];
  function staffUsage(){
    try{const v=JSON.parse(localStorage.getItem(usageKey)||'{}');return v&&typeof v==='object'?v:{};}catch{return {};}
  }
  function recordStaffUse(name){
    const clean=String(name||'').trim();
    if(!clean)return;
    const map=staffUsage();
    map[clean]=(Number(map[clean])||0)+1;
    try{localStorage.setItem(usageKey,JSON.stringify(map));}catch{}
  }
  function orderedStaff(){
    const map=staffUsage();
    const extras=Object.keys(map).filter(n=>!defaultStaff.includes(n));
    return [...defaultStaff,...extras].sort((a,b)=>(Number(map[b])||0)-(Number(map[a])||0));
  }
  window.workshopStaff={orderedStaff,recordStaffUse,defaultStaff};

  let token=null, etag=null, reset;
  try{token=localStorage.getItem(storageKey);}catch{}
  const shell=document.querySelector('.shell');
  shell.hidden=true;
  const panel=document.createElement('main');
  panel.className='cloud-login';
  panel.innerHTML='<div class="cloud-signin"><div class="signin-brand"><img class="cloud-mark" src="/icons/global-auto-logo.png" alt=""><div><h1>GLOBAL AUTO</h1><p>Workshop register</p></div></div><h2>Sign in</h2><form><label>Staff<select name="staffSelect" required></select></label><label class="other-staff-wrap" hidden>Other staff name<input name="otherStaff" type="text" autocomplete="username" placeholder="Enter staff name" maxlength="40"></label><label>Password<input name="password" type="password" autocomplete="current-password" placeholder="Workshop password" required></label><label class="remember"><input name="remember" type="checkbox" checked> Remember this device</label><button class="primary">Sign in</button></form><p role="status"></p><div class="signin-qr"><img src="/icons/app-qr.svg" width="82" height="82" alt="QR code to open Global Auto"><div><strong>Open on another phone</strong><span>Scan to open app.globalauto.workers.dev</span></div></div></div>';
  shell.before(panel);
  const loader=document.getElementById('workshop-loader');
  function showLoading(loading){
    if(!loader)return;
    loader.hidden=!loading;
    panel.inert=loading;
  }
  const form=panel.querySelector('form');
  const staffSelect=form.elements.staffSelect;
  const otherWrap=form.querySelector('.other-staff-wrap');
  const otherInput=form.elements.otherStaff;
  const message=panel.querySelector('[role=status]');
  const retry=document.createElement('button');
  retry.type='button';
  retry.className='secondary';
  retry.textContent='Retry opening register';
  retry.hidden=true;
  message.after(retry);
  function populateStaffSelect(selected){
    const list=orderedStaff();
    staffSelect.replaceChildren();
    for(const name of list)staffSelect.add(new Option(name,name));
    staffSelect.add(new Option('Other Staff','__other__'));
    if(selected&&list.includes(selected))staffSelect.value=selected;
    else staffSelect.value=list[0]||'Prakash';
    syncOther();
  }
  function syncOther(){
    const isOther=staffSelect.value==='__other__';
    otherWrap.hidden=!isOther;
    otherInput.required=isOther;
    if(isOther)otherInput.focus();
  }
  staffSelect.addEventListener('change',syncOther);
  populateStaffSelect();
  const indicator=document.querySelector('.readonly');
  indicator.replaceChildren();
  const label=document.createElement('span');
  label.setAttribute('role','status');
  const signOut=document.createElement('button');
  signOut.className='secondary';signOut.type='button';signOut.textContent='Sign out';
  const refreshBtn=document.createElement('button');
  refreshBtn.className='secondary refresh-btn';refreshBtn.type='button';refreshBtn.textContent='↻ Refresh';
  refreshBtn.title='Refresh latest data';
  const identity=document.createElement('span');
  identity.className='staff-identity';
  const switchStaff=document.createElement('button');
  switchStaff.className='secondary';switchStaff.type='button';switchStaff.textContent='Switch staff';
  indicator.append(identity,label,switchStaff,refreshBtn,signOut);
  function showStatus(text,error=false){
    label.textContent=text;
    label.classList.toggle('save-error',error);
    label.setAttribute('role',error?'alert':'status');
  }
  function clearSession(){
    token=null;etag=null;
    try{localStorage.removeItem(storageKey);}catch{}
  }
  function returnToSignIn(switching){
    clearSession();reset?.();form.reset();panel.hidden=false;
    panel.querySelector('h2').textContent=switching?'Switch staff':'Sign in';
    message.textContent=switching?'Select a staff member to continue.':'Signed out.';
    populateStaffSelect();
    if(switching)staffSelect.focus();
  }
  signOut.onclick=()=>returnToSignIn(false);
  switchStaff.onclick=()=>returnToSignIn(true);
  let reloadHandler=null;
  refreshBtn.onclick=async()=>{
    if(!reloadHandler||refreshBtn.disabled)return;
    refreshBtn.disabled=true;
    const prev=refreshBtn.textContent;
    refreshBtn.textContent='↻ …';
    try{await reloadHandler();}
    finally{refreshBtn.disabled=false;refreshBtn.textContent=prev;}
  };
  async function request(method='GET',body,headers={},query=''){
    if(navigator.onLine===false)throw new Error('Reconnect to the internet to access the register.');
    try{return await fetch('/api/workshop'+query,{
      method,cache:'no-store',
      signal:AbortSignal.timeout(20000),
      headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},
      ...(body?{body:JSON.stringify(body)}:{})
    });}catch(error){
      if(error.name==='TimeoutError')throw new Error('The workshop took too long to respond. Refresh before retrying a save.');
      throw new Error('Could not reach the workshop. Check your connection and try again.');
    }
  }
  window.workshopCloud={
    showStatus,
    staffName:()=>identity.textContent,
    async reload(){
      if(reloadHandler)await reloadHandler();
    },
    async pushKey(){
      const response=await request('GET',undefined,{},'?notification=test');
      if(!response.ok)throw new Error('Could not prepare the notification test.');
      return (await response.json()).publicKey;
    },
    async pushTest(subscription,testId){
      const response=await request('POST',{subscription:subscription.toJSON(),testId},{},'?notification=test');
      if(response.status===410){
        await subscription.unsubscribe().catch(()=>{});
        throw new Error('The device subscription expired. Tap again to create a new one.');
      }
      if(!response.ok)throw new Error('The push service could not accept the test. Try again.');
    },
    async registerPushDevice(subscription){
      const response=await request('POST',{subscription:subscription.toJSON()},{},'?notification=register');
      if(!response.ok){
        const data=await response.json().catch(()=>null);
        throw new Error(response.status===400&&data?.error?data.error:'Could not register this device for staff alerts. Try again.');
      }
    },
    mount(onLoad,onReset){
      reset=onReset;
      async function load(interactive=false){
        const response=await request();
        if(response.status===401){clearSession();throw new Error('Enter the workshop password to continue.');}
        if(response.status===404)throw new Error('The workbook is still being connected to private storage.');
        if(!response.ok)throw new Error('The workshop data store is unavailable. Try again shortly or contact the workshop administrator.');
        etag=response.headers.get('X-Workshop-Revision');
        const state=await response.json();
        identity.textContent=state.staff;
        onLoad(state);
        panel.hidden=true;form.reset();message.textContent='';showStatus('Connected');
        window.dispatchEvent(new CustomEvent('workshop:ready',{detail:{interactive}}));
      }
      async function resumeSession(){
        if(!token)return;
        retry.hidden=true;
        showLoading(true);
        message.textContent='Opening workshop…';
        try{await load();}
        catch(error){message.textContent=error.message;retry.hidden=!token;}
        finally{showLoading(false);}
      }
      retry.addEventListener('click',resumeSession);
      reloadHandler=async()=>{
        if(!token)return;
        showStatus('Refreshing…');
        try{
          await load(false);
          showStatus('Up to date');
        }catch(e){showStatus(e.message||'Could not refresh',true);}
      };
      if(token)void resumeSession();
      else showLoading(false);
      form.addEventListener('submit',async event=>{
        event.preventDefault();
        const submit=form.querySelector('button');
        submit.disabled=true;message.textContent='Opening workshop…';
        showLoading(true);
        try{
          const data=new FormData(form);
          const chosenStaff=data.get('staffSelect')==='__other__'?String(data.get('otherStaff')||'').trim():String(data.get('staffSelect')||'').trim();
          const response=await request('POST',{staff:chosenStaff,password:data.get('password')});
          form.elements.password.value='';
          if(response.status===401)throw new Error('Check the workshop password.');
          if(response.status===400)throw new Error('Enter your staff name.');
          if(!response.ok)throw new Error('The workshop could not complete sign-in. If this persists, ask the administrator to check the data store.');
          token=(await response.json()).token;
          recordStaffUse(chosenStaff);
          try{
            if(data.has('remember'))localStorage.setItem(storageKey,token);
            else localStorage.removeItem(storageKey);
          }catch{}
          await load(true);
        }catch(error){message.textContent=error.message;retry.hidden=!token;}
        finally{
          showLoading(false);
          submit.disabled=false;
          if(!panel.hidden)form.elements.password.focus();
        }
      });
    },
    async track(action,target){
      try{
        const response=await request('POST',{action,target},{},'?activity=access');
        if(!response.ok)throw new Error();
      }catch{showStatus('Could not record this activity.',true);}
    },
    async activity(scope,cursor){
      const query=new URLSearchParams({activity:scope});
      if(cursor)query.set('cursor',cursor);
      const response=await request('GET',undefined,{},'?'+query);
      if(!response.ok)throw new Error(response.status===401?'Sign in again to see activity.':'Could not load activity.');
      return response.json();
    },
    async save(data,confirmation){
      const response=await request('PUT',confirmation?{...data,confirmation}:data,{'X-Workshop-Revision':etag});
      if(response.status===401)throw new Error('Your session expired. Sign out and open the register again.');
      if(response.status===403)throw new Error('Enter the correct workshop password to delete the selected customers.');
      if(response.status===412)throw new Error('Another staff member changed the register. Refresh before retrying.');
      if(response.status===409)throw new Error('This change conflicts with recorded payments. Refresh before retrying.');
      if(!response.ok)throw new Error('Could not confirm the save. Refresh to check the latest records.');
      etag=response.headers.get('X-Workshop-Revision');
    },
    async backupStatus(){
      const response=await request('GET',undefined,{},'?backup=status');
      if(!response.ok)throw new Error('Could not load backup status.');
      return response.json();
    },
    async runBackup(){
      const response=await request('POST',undefined,{},'?backup=run');
      if(!response.ok)throw new Error('Could not create backup.');
      return response.json();
    },
    async downloadBackup(){
      const response=await request('GET',undefined,{},'?backup=download');
      if(!response.ok)throw new Error('Could not download backup.');
      const header=response.headers.get('Content-Disposition')||'';
      const match=header.match(/filename="([^"]+)"/);
      const filename=match?match[1]:'global-auto-ledger.csv';
      const blob=await response.blob();
      return {blob,filename};
    }
  };
})();
