// Журнал отделён от статистики прежней версии. Один id обозначает один результат.
const Sync = (() => {
 const base='https://wkksrxzdvzremftrproe.supabase.co';
 const apiKey='sb_publishable_wgNwgjRaRxNGkDemtVwvkw_0lYoxARe';
 const sessionKey='mi-espanol.auth.v2';
 const guest='local';
 const batchSize=100;
 let database,account=guest,segment=null,ready=false,busy=false,retryTimer;
 let lastRun=0,lastSync=0,message='',needsLogin=false,work=Promise.resolve();
 const uuid=()=>crypto.randomUUID();
 const session=()=>JSON.parse(localStorage.getItem(sessionKey)||'null');
 const identity=()=>session()?.user.id||guest;
 function serialize(fn){
  const next=work.then(fn);
  work=next.catch(()=>{});
  return next;
 }
 const result=req=>new Promise((resolve,reject)=>{
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error);
 });
 async function transaction(mode,fn){
  const tx=database.transaction(['events','meta'],mode);
  const done=new Promise((resolve,reject)=>{
   tx.oncomplete=resolve;
   tx.onabort=()=>reject(tx.error||new Error('Запись прервана'));
  });
  const events=tx.objectStore('events'),meta=tx.objectStore('meta');
  try{const value=await fn(events,meta);await done;return value}
  catch(error){try{tx.abort()}catch{} await done.catch(()=>{});throw error}
 }
 function open(){
  const req=indexedDB.open('mi-espanol-journal-v2',1);
  req.onupgradeneeded=()=>{
   const events=req.result.createObjectStore('events',{keyPath:['owner','id']});
   events.createIndex('owner','owner');
   events.createIndex('stage',['owner','stage']);
   req.result.createObjectStore('meta');
  };
  return result(req);
 }
 function status(){
  const el=document.querySelector('#sync-state');if(!el)return;
  el.textContent=message||(!ready?'Открываем журнал…':account===guest?'На устройстве · Войти':needsLogin?'Требуется повторный вход':!navigator.onLine?'Без сети · сохранено':busy?'Синхронизация…':lastSync?'Синхронизировано · '+new Date(lastSync).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}):'Ожидает синхронизации');
 }
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('mi-espanol-progress-v2'):null;
 function storageError(){message='Не удалось сохранить результат. Проверьте свободное место.';status()}
 async function rebuild(){
  const rows=await transaction('readonly',events=>result(events.index('owner').getAll(account)));
  rows.sort((a,b)=>a.at_ms-b.at_ms||(a.id<b.id?-1:1));
  db={days:{},errors:{}};
  for(const row of rows)applyStudyEvent(row);
  if(page==='home')home();
  if(page==='stats')stats();
  const score=document.querySelector('#ticket-score');
  if(score)score.textContent='Верных ответов в билетах: '+(db.tickets?.correct||0)+' из '+(db.tickets?.attempts||0);
 }
 function row(seconds,question=null,correct=null){
  return {owner:account,id:uuid(),at_ms:Date.now(),study_day:day(),seconds,question,correct,stage:seconds?'open':'pending'};
 }
 function pendingStatus(){
  if(account!==guest&&!needsLogin){message=navigator.onLine?'Сохранено · ожидает отправки':'Без сети · сохранено';status()}
 }
 async function answer(question,ok){
  const event=row(0,question.slice(),ok);
  try{
   await serialize(async()=>{
    await transaction('readwrite',events=>result(events.add(event)));
    if(account===event.owner)applyStudyEvent(event);
   });
   pendingStatus();channel?.postMessage(event.owner);schedule();return true;
  }catch{storageError();return false}
 }
 async function time(delta){
  const event=row(delta);
  try{
   await serialize(async()=>{
    await transaction('readwrite',async events=>{
     const prior=segment&&await result(events.get([event.owner,segment]));
     if(prior?.stage==='open'&&prior.study_day===event.study_day&&prior.seconds+delta<=60){
      prior.seconds+=delta;await result(events.put(prior));
     }else{
      if(prior?.stage==='open'){prior.stage='pending';await result(events.put(prior))}
      await result(events.add(event));segment=event.id;
     }
    });
    if(event.owner===account)applyStudyEvent(event);
   });
   if(!busy&&!needsLogin)pendingStatus();
  }catch{storageError()}
 }
 async function request(path,options={}){
  const {token,...init}=options;
  const response=await fetch(base+path,{...init,cache:'no-store',signal:AbortSignal.timeout(20000),headers:{
   apikey:apiKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...init.headers
  }});
  if(!response.ok){const error=new Error('Supabase '+response.status);error.status=response.status;throw error}
  const text=await response.text();return text?JSON.parse(text):null;
 }
 function locked(name,fn){return navigator.locks?navigator.locks.request(name,fn):fn()}
 async function token(owner,force=false){
  return locked('mi-es-auth-v2',async()=>{
   let s=session();if(!s||s.user.id!==owner)throw new Error('Смена пользователя');
   if(force||s.expires_at<Date.now()/1000+60){
    const fresh=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:s.refresh_token})});
    if(identity()!==owner)throw new Error('Смена пользователя');
    storeSession(fresh);s=fresh;
   }
   return s.access_token;
  });
 }
 function storeSession(s){
  localStorage.setItem(sessionKey,JSON.stringify({user:{id:s.user.id,email:s.user.email},access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Date.now()/1000+s.expires_in}));
 }
 async function authorized(owner,path,options){
  let access=await token(owner);
  try{return await request(path,{...options,token:access})}
  catch(e){if(e.status!==401)throw e;access=await token(owner,true);return request(path,{...options,token:access})}
 }
 function schedule(){
  if(account===guest||needsLogin||!ready||!navigator.onLine||retryTimer)return;
  retryTimer=setTimeout(()=>{retryTimer=null;sync()},Math.max(1500,15000-(Date.now()-lastRun)));
 }
 async function runSync(owner){
  if(identity()!==owner)return;
  // Заморозить только уже накопленные отрезки. Новые секунды попадут в новый id.
  await transaction('readwrite',async events=>{
   for(const e of await result(events.index('stage').getAll([owner,'open']))){
    e.stage='pending';await result(events.put(e));
   }
  });
  const table='/rest/v1/mi_events';
  while(identity()===owner){
   const rows=await transaction('readonly',events=>result(events.index('stage').getAll([owner,'pending'],batchSize)));
   if(!rows.length)break;
   const body=rows.map(({owner:user_id,id,at_ms,study_day,seconds,question,correct})=>({user_id,id,at_ms,study_day,seconds,question,correct}));
   await authorized(owner,table+'?on_conflict=user_id,id',{method:'POST',headers:{Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify(body)});
   await transaction('readwrite',async events=>{for(const r of rows){r.stage='synced';await result(events.put(r))}});
  }
  let changed=false;
  while(identity()===owner){
   const cursor=await transaction('readonly',(_,meta)=>result(meta.get(owner)))||0;
   const rows=await authorized(owner,table+'?select=id,rev,at_ms,study_day,seconds,question,correct&user_id=eq.'+owner+'&rev=gt.'+cursor+'&order=rev.asc&limit='+batchSize);
   if(!rows.length)break;
   await transaction('readwrite',async(events,meta)=>{
    for(const row of rows){await result(events.put({...row,owner,stage:'synced'}))}
    await result(meta.put(Math.max((await result(meta.get(owner)))||0,rows.at(-1).rev),owner));
   });
   changed=true;
   if(rows.length<batchSize)break;
  }
  if(changed&&account===owner){await serialize(rebuild);channel?.postMessage(owner)}
 }
 async function sync(){
  if(!ready||busy||account===guest||!navigator.onLine||needsLogin){status();return}
  const owner=account;busy=true;message='';lastRun=Date.now();status();
  try{
   await locked('mi-es-sync-'+owner,()=>runSync(owner));
   if(identity()===owner){
    const waiting=await transaction('readonly',async events=>{
     const index=events.index('stage');
     return (await result(index.count([owner,'open'])))+(await result(index.count([owner,'pending'])));
    });
    lastSync=Date.now();message=waiting?'Сохранено · ожидает отправки':'';
   }
  }catch(e){
   if(identity()===owner){
    if(e.status===400||e.status===401){needsLogin=true;message='Проверьте вход или настройки базы'}
    else message=e.status===403||e.status===404?'Проверьте настройку базы Supabase':'Сохранено · повторим синхронизацию';
   }
  }finally{busy=false;status()}
 }
 function showAccount(){
  const dialog=document.querySelector('#account-dialog'),s=session(),logged=!!s;
  dialog.querySelector('#account-email').textContent=logged?s.user.email:'Новые занятия на этом устройстве будут привязаны к аккаунту при входе.';
  dialog.querySelector('form').hidden=logged&&!needsLogin;
  dialog.querySelector('#signout').hidden=!logged;
  dialog.querySelector('#sync-now').hidden=!logged;
  dialog.querySelector('#account-info').textContent='';
  dialog.showModal();
 }
 async function signIn(e){
  e.preventDefault();const form=e.currentTarget,info=document.querySelector('#account-info');
  const signup=e.submitter?.value==='signup';const buttons=form.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
  try{
   const data=await request(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:form.email.value.trim(),password:form.password.value})});
   form.password.value='';
   if(!data.access_token){info.textContent='Проверьте почту, подтвердите адрес и войдите.';return}
   await locked('mi-es-auth-v2',async()=>{
    await serialize(async()=>{
     await transaction('readwrite',async events=>{
      for(const row of await result(events.index('owner').getAll(guest))){
       await result(events.delete([guest,row.id]));row.owner=data.user.id;row.stage='pending';await result(events.put(row));
      }
     });
     storeSession(data);
    });
   });
   location.reload();
  }catch(e){info.textContent=e.status===429?'Слишком много попыток. Попробуйте позже.':signup?'Регистрация не удалась. Проверьте адрес, пароль и настройки почты.':'Вход не удался. Проверьте интернет, адрес, подтверждение почты и пароль.'}
  finally{buttons.forEach(b=>b.disabled=false)}
 }
 async function signOut(){
  const owner=account;
  await locked('mi-es-auth-v2',async()=>{
   const s=session();if(s?.user.id!==owner)return;
   if(navigator.onLine)try{await request('/auth/v1/logout?scope=local',{method:'POST',token:s.access_token})}catch{}
   localStorage.removeItem(sessionKey);
  });
  await work;location.reload();
 }
 async function init(){
  document.querySelector('#account-open').onclick=showAccount;
  document.querySelector('#account-close').onclick=()=>document.querySelector('#account-dialog').close();
  document.querySelector('#account-form').onsubmit=signIn;
  document.querySelector('#signout').onclick=signOut;
  document.querySelector('#sync-now').onclick=sync;
  try{
   database=await open();account=identity();await serialize(rebuild);ready=true;
   render();status();sync();
  }catch{storageError();document.querySelector('#view').textContent='Для занятий разрешите браузеру сохранять данные на устройстве.'}
 }
 addEventListener('storage',e=>{if(e.key===sessionKey&&identity()!==account)location.reload()});
 if(channel)channel.onmessage=e=>{if(ready&&e.data===account)serialize(rebuild).catch(storageError)};
 addEventListener('online',sync);addEventListener('offline',()=>{message='';status()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(ready)serialize(rebuild).catch(storageError);sync()}});
 setInterval(()=>{if(!document.hidden)sync()},45000);
 return {init,answer,time};
})();
