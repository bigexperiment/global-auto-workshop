(() => {
  const storageKey='global-auto-session';
  const staffKey='global-auto-recent-staff';
  let token=null, etag=null, reset;
  try{token=localStorage.getItem(storageKey);}catch{}
  const shell=document.querySelector('.shell');
  shell.hidden=true;
  const panel=document.createElement('main');
  panel.className='cloud-login';
  panel.innerHTML='<div class="cloud-intro"><img class="cloud-mark" src="/icons/global-auto-logo.png" alt=""><p>GLOBAL AUTO ENGINEERING WORKS PVT LTD</p><h1>Workshop register</h1><p>Service records, customer histories and statements.</p></div><div class="cloud-signin"><h2>Staff access</h2><form><label>Staff name<input name="staff" type="text" autocomplete="username" placeholder="e.g. Mohan" maxlength="40" required></label><label>Workshop password<input name="password" type="password" autocomplete="current-password" required></label><label class="remember"><input name="remember" type="checkbox" checked> Remember this device</label><button class="primary">Open register</button></form><p role="status"></p></div>';
  shell.before(panel);
  const loader=document.getElementById('workshop-loader');
  function showLoading(loading){
    if(!loader)return;
    loader.hidden=!loading;
    panel.inert=loading;
  }
  const form=panel.querySelector('form');
  const message=panel.querySelector('[role=status]');
  const retry=document.createElement('button');
  retry.type='button';
  retry.className='secondary';
  retry.textContent='Retry opening register';
  retry.hidden=true;
  message.after(retry);
  const recent=document.createElement('div');
  recent.className='recent-staff';
  recent.setAttribute('aria-label','Recent staff on this device');
  form.before(recent);
  function rememberedStaff(){
    try{
      const names=JSON.parse(localStorage.getItem(staffKey)||'[]');
      return Array.isArray(names)?names.filter(name=>typeof name==='string').slice(0,5):[];
    }catch{return [];}
  }
  function showRecent(){
    recent.replaceChildren();
    for(const name of rememberedStaff()){
      const choice=document.createElement('button');
      choice.className='secondary';choice.type='button';choice.textContent=name;
      choice.onclick=()=>{form.elements.staff.value=name;form.elements.password.focus();};
      recent.append(choice);
    }
  }
  showRecent();
  const indicator=document.querySelector('.readonly');
  indicator.replaceChildren();
  const label=document.createElement('span');
  label.setAttribute('role','status');
  const signOut=document.createElement('button');
  signOut.className='secondary';signOut.type='button';signOut.textContent='Sign out';
  const identity=document.createElement('span');
  identity.className='staff-identity';
  const switchStaff=document.createElement('button');
  switchStaff.className='secondary';switchStaff.type='button';switchStaff.textContent='Switch staff';
  indicator.append(identity,label,switchStaff,signOut);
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
    panel.querySelector('h2').textContent=switching?'Switch staff':'Staff access';
    message.textContent=switching?'Choose a recent name or enter another staff name.':'Signed out.';
    showRecent();
    if(switching)form.elements.staff.focus();
  }
  signOut.onclick=()=>returnToSignIn(false);
  switchStaff.onclick=()=>returnToSignIn(true);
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
      if(token)void resumeSession();
      else showLoading(false);
      form.addEventListener('submit',async event=>{
        event.preventDefault();
        const submit=form.querySelector('button');
        submit.disabled=true;message.textContent='Opening workshop…';
        showLoading(true);
        try{
          const data=new FormData(form);
          const response=await request('POST',{staff:data.get('staff'),password:data.get('password')});
          form.elements.password.value='';
          if(response.status===401)throw new Error('Check the workshop password.');
          if(response.status===400)throw new Error('Enter your staff name.');
          if(!response.ok)throw new Error('The workshop could not complete sign-in. If this persists, ask the administrator to check the data store.');
          token=(await response.json()).token;
          try{
            if(data.has('remember'))localStorage.setItem(storageKey,token);
            else localStorage.removeItem(storageKey);
          }catch{}
          await load(true);
          if(data.has('remember')){
            const name=identity.textContent;
            try{localStorage.setItem(staffKey,JSON.stringify([name,...rememberedStaff().filter(item=>item!==name)].slice(0,5)));}catch{}
          }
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
