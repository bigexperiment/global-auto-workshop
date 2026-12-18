(() => {
  if('serviceWorker' in navigator&&window.isSecureContext){
    navigator.serviceWorker.register('/sw.js').catch(()=>{});
  }
  let promptEvent;
  const installed=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const dialog=document.createElement('dialog');
  dialog.className='install-dialog';
  dialog.setAttribute('aria-labelledby','install-title');
  dialog.innerHTML='<div class="install-body"><img src="/icons/app-192.png" width="48" height="48" alt=""><h2 id="install-title">Install Global Auto</h2><p id="install-steps"></p><form method="dialog"><button class="secondary">Close</button></form></div>';
  document.body.append(dialog);
  const controls=[];
  for(const target of document.querySelectorAll('.cloud-signin,.readonly')){
    const button=document.createElement('button');
    button.type='button';button.className='secondary install-button';button.textContent='Install app';
    button.hidden=installed();
    target.append(button);controls.push(button);
    button.addEventListener('click',async()=>{
      if(promptEvent){
        const next=promptEvent;promptEvent=null;
        try{await next.prompt();return;}catch{}
      }
      const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
      const mac=!ios&&navigator.userAgent.includes('Macintosh');
      const android=/Android/i.test(navigator.userAgent);
      document.getElementById('install-steps').textContent=ios
        ? 'Open this page in Safari. Tap Share, then Add to Home Screen.'
        : android
          ? 'Open this page in Chrome. Open the browser menu and choose Install app or Add to Home screen.'
          : mac
            ? 'In Safari, choose File → Add to Dock. In Chrome or Edge, use the install option in the address bar or browser menu.'
            : 'In Chrome or Edge, use the install icon in the address bar or choose Install app from the browser menu.';
      if(typeof dialog.showModal==='function')dialog.showModal();
      else dialog.setAttribute('open','');
    });
  }
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;});
  window.addEventListener('appinstalled',()=>{promptEvent=null;for(const control of controls)control.hidden=true;});
  const notice=document.createElement('div');
  notice.className='connection-notice';notice.setAttribute('role','status');
  notice.textContent='You’re offline. Reconnect to open the register or save changes.';
  document.body.prepend(notice);
  const connection=()=>{notice.hidden=navigator.onLine;};
  window.addEventListener('online',connection);window.addEventListener('offline',connection);
  connection();
  const worker=navigator.serviceWorker;
  const supported=Boolean(worker&&'PushManager' in window&&'Notification' in window);
  let registeredEndpoint='';
  async function pushContext(){
    let timeout;
    try{
      const [registration,publicKey]=await Promise.all([
        Promise.race([worker.ready,new Promise((_,reject)=>{
          timeout=setTimeout(()=>reject(new Error('The web app is still loading. Reload and try again.')),8000);
        })]),
        window.workshopCloud.pushKey()
      ]);
      const base=publicKey.replace(/-/g,'+').replace(/_/g,'/');
      const key=Uint8Array.from(atob(base.padEnd(Math.ceil(base.length/4)*4,'=')),char=>char.charCodeAt(0));
      return {registration,key,subscription:await registration.pushManager.getSubscription()};
    }finally{clearTimeout(timeout);}
  }
  async function registerDevice(context){
    if(!context.subscription){
      context.subscription=await context.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:context.key});
    }
    if(registeredEndpoint===context.subscription.endpoint)return context.subscription;
    await window.workshopCloud.registerPushDevice(context.subscription);
    registeredEndpoint=context.subscription.endpoint;
    return context.subscription;
  }
  const reminderStorageKey='global-auto-notification-reminder-date';
  let reminderDialog;
  function reminderDate(){
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(part=>[part.type,part.value]));
    return parts.year+'-'+parts.month+'-'+parts.day;
  }
  function notificationReminder(){
    if(!supported||Notification.permission==='granted'||reminderDialog?.open)return;
    const today=reminderDate();
    try{if(localStorage.getItem(reminderStorageKey)===today)return;}catch{}
    const dialog=document.createElement('dialog');
    dialog.className='notification-reminder';
    dialog.setAttribute('aria-labelledby','notification-reminder-title');
    dialog.innerHTML='<div class="notification-reminder-body"><span class="notification-reminder-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg></span><p class="notification-reminder-eyebrow">GLOBAL AUTO · STAFF ALERTS</p><h2 id="notification-reminder-title">Turn on notifications</h2><p class="notification-reminder-copy">Receive alerts on this device when work orders are added or payments are recorded.</p><p class="notification-reminder-status" role="status"></p><div class="notification-reminder-actions"><button type="button" class="primary notification-enable">Enable notifications</button><button type="button" class="secondary notification-later">Not now</button></div></div>';
    document.body.append(dialog);reminderDialog=dialog;
    const status=dialog.querySelector('.notification-reminder-status');
    const enable=dialog.querySelector('.notification-enable');
    dialog.addEventListener('close',()=>{
      try{localStorage.setItem(reminderStorageKey,today);}catch{}
      dialog.remove();if(reminderDialog===dialog)reminderDialog=null;
    },{once:true});
    dialog.querySelector('.notification-later').addEventListener('click',()=>dialog.close());
    enable.addEventListener('click',async()=>{
      enable.disabled=true;
      try{
        if(Notification.permission==='denied'){
          status.textContent='Notifications are blocked by your browser. Allow them in this site’s settings, then reopen the app.';
          return;
        }
        const permission=await Notification.requestPermission();
        if(permission!=='granted'){
          status.textContent='Notifications are still off. You can enable them here tomorrow.';
          return;
        }
        status.textContent='Registering this device for staff alerts…';
        await registerDevice(await pushContext());
        dialog.close();
      }catch(error){status.textContent=error.message||'Could not enable alerts on this device.';}
      finally{enable.disabled=false;}
    });
    status.textContent=Notification.permission==='denied'
      ?'Notifications are blocked by your browser. Allow them in this site’s settings, then reopen the app.'
      :'Work order and payment alerts are currently off on this device.';
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
  }
  async function registerOnSignIn(){
    if(!supported)return;
    if(Notification.permission==='granted')await registerDevice(await pushContext());
    else notificationReminder();
  }
  window.addEventListener('workshop:ready',()=>{registerOnSignIn().catch(()=>{});});
  window.workshopNotificationTest=()=>{
    const content=make('section',undefined,'editor');
    const status=make('p');
    status.setAttribute('role','status');
    const back=action('Back to activity',showActivity);
    const send=action('Send test notification',sendTest,true);
    const controls=make('div',undefined,'actions');
    controls.append(send,back);
    content.append(make('p','Work-order and payment alerts are sent to staff devices that allow notifications.'),status,controls);
    showDrawer('Workshop','Notifications',content);
    let context,testId,delivered=false,timer;
    function receive(event){
      if(event.data?.type!=='workshop-push-test'||event.data.testId!==testId)return;
      delivered=true;
      clearTimeout(timer);
      status.textContent='Test notification displayed.';
    }
    function cleanup(){
      worker?.removeEventListener('message',receive);
      clearTimeout(timer);
    }
    $('drawer').addEventListener('close',cleanup,{once:true});
    back.addEventListener('click',cleanup,{once:true});
    send.disabled=true;
    if(!supported){
      status.textContent='Push notifications are unavailable in this browser. On iPhone or iPad, open the installed Home Screen app.';
      return;
    }
    worker.addEventListener('message',receive);
    status.textContent='Checking this device…';
    prepare().catch(error=>{status.textContent=error.message;});
    async function prepare(){
      if(Notification.permission==='denied'){
        status.textContent='Notifications are blocked. Allow them in your browser’s site settings, then reopen this screen.';
        return;
      }
      context=await pushContext();
      send.disabled=false;
      if(Notification.permission==='default'){
        status.textContent='When you send a test, your browser will ask to allow notifications.';
        return;
      }
      try{
        await registerDevice(context);
        status.textContent='This device is registered for staff alerts.';
      }catch(error){
        status.textContent=error.message;
      }
    }
    async function sendTest(){
      send.disabled=true;
      try{
        if(Notification.permission==='default'){
          const permission=await Notification.requestPermission();
          if(permission!=='granted'){
            status.textContent='Notification permission wasn’t granted. Check your browser’s site settings.';
            return;
          }
          try{await registerDevice(context);}
          catch(error){
            if(error.name!=='NotAllowedError')throw error;
            status.textContent='Permission granted. Tap Send test notification again.';
            return;
          }
        }
        if(Notification.permission!=='granted'){
          status.textContent='Allow notifications in your browser’s site settings, then try again.';
          return;
        }
        const subscription=await registerDevice(context);
        testId=crypto.randomUUID();delivered=false;clearTimeout(timer);
        status.textContent='Sending the test…';
        await window.workshopCloud.pushTest(subscription,testId);
        if(!delivered){
          status.textContent='Test sent. Check this device’s notifications.';
          timer=setTimeout(()=>{status.textContent='Test sent. Display wasn’t confirmed on this device.';},12000);
        }
      }catch(error){
        if(context?.subscription&&!await context.registration.pushManager.getSubscription().catch(()=>null)){
          registeredEndpoint='';
          context.subscription=null;
        }
        status.textContent=error.message||'Could not send the test notification.';
      }finally{send.disabled=false;}
    }
  };

  // Collapsible mobile menu & reporting period drawer
  const rail=document.querySelector('.rail');
  const brand=rail?.querySelector('.brand');
  if(rail&&brand){
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.className='mobile-menu-toggle';
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Toggle menu');
    toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span>';
    brand.after(toggle);
    const backdrop=document.createElement('div');
    backdrop.className='mobile-menu-backdrop';
    document.body.append(backdrop);
    const setOpen=open=>{
      document.body.classList.toggle('mobile-menu-open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.querySelector('span').textContent=open?'Close':'Menu';
    };
    toggle.addEventListener('click',()=>setOpen(!document.body.classList.contains('mobile-menu-open')));
    backdrop.addEventListener('click',()=>setOpen(false));
    rail.addEventListener('click',e=>{
      if(e.target.closest('.nav button, .rail-end .secondary:not(.backup-btn)'))setOpen(false);
    });
    window.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false);});

    // Minimal daily Excel backup line in sidebar & mobile menu
    const backupBox=document.createElement('div');
    backupBox.className='backup-card';
    backupBox.innerHTML='<span class="backup-dot" aria-hidden="true"></span><span class="backup-meta">Auto-backup daily</span><span class="backup-sep" aria-hidden="true">·</span><button type="button" class="secondary backup-btn backup-dl">Download</button>';
    const railEnd=rail.querySelector('.rail-end');
    if(railEnd)railEnd.prepend(backupBox);else rail.append(backupBox);
    const meta=backupBox.querySelector('.backup-meta');
    const dlBtn=backupBox.querySelector('.backup-dl');
    const fmtAgo=iso=>{
      const ms=Date.now()-Date.parse(iso);
      if(!Number.isFinite(ms)||ms<0)return 'just now';
      const mins=Math.floor(ms/60000);
      if(mins<2)return 'just now';
      if(mins<60)return mins+'m ago';
      const hrs=Math.floor(mins/60);
      if(hrs<24)return hrs+(hrs===1?' hr ago':' hrs ago');
      const days=Math.floor(hrs/24);
      return days+(days===1?' day ago':' days ago');
    };
    const renderBackup=b=>{
      meta.textContent=b?'Backed up '+fmtAgo(b.createdAt):'Auto-backup daily';
    };
    const loadBackup=async()=>{
      if(!window.workshopCloud?.backupStatus)return;
      try{const data=await window.workshopCloud.backupStatus();renderBackup(data.backup);}catch{}
    };
    dlBtn.addEventListener('click',async()=>{
      dlBtn.disabled=true;
      const prev=dlBtn.textContent;
      dlBtn.textContent='Downloading…';
      try{
        const {blob,filename}=await window.workshopCloud.downloadBackup();
        const url=URL.createObjectURL(blob);
        const a=document.createElement('a');
        a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();
        setTimeout(()=>URL.revokeObjectURL(url),4000);
        await loadBackup();
      }catch(e){meta.textContent=e.message||'Download failed';}
      finally{dlBtn.disabled=false;dlBtn.textContent=prev;}
    });
    // Refresh backup status once signed in (observe shell becoming visible)
    const shellEl=document.querySelector('.shell');
    if(shellEl){
      const obs=new MutationObserver(()=>{if(!shellEl.hidden)loadBackup();});
      obs.observe(shellEl,{attributes:true,attributeFilter:['hidden']});
      if(!shellEl.hidden)loadBackup();
    }
  }
  const period=document.getElementById('period-toolbar');
  if(period){
    period.classList.add('period-collapsed');
    const pToggle=document.createElement('button');
    pToggle.type='button';
    pToggle.className='secondary period-collapse-toggle';
    pToggle.setAttribute('aria-expanded','false');
    pToggle.textContent='Filter dates';
    const resetBtn=document.getElementById('period-reset');
    if(resetBtn)resetBtn.before(pToggle);else period.append(pToggle);
    pToggle.addEventListener('click',()=>{
      const open=period.classList.toggle('period-collapsed')===false;
      pToggle.setAttribute('aria-expanded',String(open));
      pToggle.textContent=open?'Hide dates':'Filter dates';
    });
  }

  // Make hero stat pills clickable filters (Work orders / Customer profiles / Vehicles)
  const statPills=document.querySelectorAll('.stats .stat');
  statPills.forEach((pill,index)=>{
    pill.setAttribute('role','button');
    pill.setAttribute('tabindex','0');
    const activate=()=>{
      if(index===0){
        document.getElementById('jobs')?.click();
        document.getElementById('reset')?.click();
      }else if(index===1){
        document.getElementById('people')?.click();
      }else if(index===2){
        document.getElementById('people')?.click();
        const q=document.getElementById('query');
        if(q){q.focus();q.scrollIntoView({behavior:'smooth',block:'center'});}
      }
    };
    pill.addEventListener('click',activate);
    pill.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
  });
  // Pull-to-refresh for mobile / PWA
  const ptr=document.createElement('div');
  ptr.className='ptr-indicator';
  ptr.setAttribute('aria-hidden','true');
  document.body.prepend(ptr);
  let startY=0,pulling=false,refreshing=false;
  window.addEventListener('touchstart',e=>{
    if(refreshing||window.scrollY>2||document.querySelector('dialog[open]')||document.body.classList.contains('mobile-menu-open'))return;
    if(e.touches.length===1){startY=e.touches[0].clientY;pulling=true;}
  },{passive:true});
  window.addEventListener('touchmove',e=>{
    if(!pulling||refreshing)return;
    const dy=e.touches[0].clientY-startY;
    if(dy>16&&window.scrollY<=0){
      const clamped=Math.min(dy,110);
      ptr.style.transform=`translate(-50%, ${clamped-44}px)`;
      ptr.style.opacity=String(Math.min(1,(dy-16)/55));
      ptr.textContent=dy>72?'↻ Release to refresh':'↓ Pull to refresh';
      ptr.classList.add('active');
    }else if(dy<=0){
      pulling=false;ptr.classList.remove('active');ptr.style.opacity='0';
    }
  },{passive:true});
  window.addEventListener('touchend',async e=>{
    if(!pulling||refreshing)return;
    pulling=false;
    const dy=(e.changedTouches[0]?.clientY||startY)-startY;
    if(dy>72&&window.scrollY<=0&&window.workshopCloud?.reload){
      refreshing=true;
      ptr.textContent='↻ Refreshing…';
      ptr.style.transform='translate(-50%, 14px)';
      ptr.style.opacity='1';
      try{await window.workshopCloud.reload();}
      finally{
        refreshing=false;
        ptr.style.opacity='0';
        ptr.style.transform='translate(-50%, -44px)';
        ptr.classList.remove('active');
      }
    }else{
      ptr.style.opacity='0';
      ptr.style.transform='translate(-50%, -44px)';
      ptr.classList.remove('active');
    }
  },{passive:true});
})();
