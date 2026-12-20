;(()=>{
 'use strict'
 const host='https://trackmania-national-championship.bluishbud128.chatgpt.site'
 const domains={'pacific-trackmania-league.github.io':'west','eastern-trackmania-league.github.io':'east','trackmania-national-championship.github.io':'national','amateur-trackmania-association.github.io':'ata'}
 const app=domains[location.hostname]
 const auth='ata.api.1',proof='ata.proof',destination='ata.return'
 const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
 // A short-lived API session stays in this tab. Only the browser ID is
 // shared in localStorage. Its non-exportable signing key lives in IndexedDB.
 const preference='ata.browser.1',choice='ata.choice',bound='ata.bound'
 const current=()=>{try{return localStorage.getItem(preference)||''}catch{return ''}}
 const enrolled=id=>/^[0-9a-f]{64}$/.test(id)
 const remembered=()=>enrolled(current())
 const setCurrent=id=>{try{localStorage.setItem(preference,id)}catch{throw Error('Allow site storage to stay signed in on this browser.')}}
 const clear=()=>{sessionStorage.removeItem(auth);sessionStorage.removeItem(bound)}
 function use(access){
   sessionStorage.setItem(auth,access)
   sessionStorage.setItem(bound,current())
 }
 function token(){
   const saved=sessionStorage.getItem(bound)
   if((saved||'')!==current())clear()
   return sessionStorage.getItem(auth)
 }
 function browserKey(id,action='get',key){
   return new Promise((resolve,reject)=>{
     const fail=()=>reject(Error('Allow browser storage to keep this site signed in.'))
     const open=indexedDB.open('ata-sign-in',1)
     open.onupgradeneeded=()=>open.result.createObjectStore('keys')
     open.onerror=open.onblocked=fail
     open.onsuccess=()=>{
       const db=open.result
       try{
         const tx=db.transaction('keys',action==='get'?'readonly':'readwrite')
         const keys=tx.objectStore('keys')
         const task=action==='put'?keys.put(key,id):keys[action](id)
         tx.oncomplete=()=>resolve(task.result)
         tx.onabort=fail
       }catch{fail()}finally{db.close()}
     }
   })
 }
 function forgetLocal(id,value='out'){
   if(id===current()){
     try{setCurrent(value)}catch{}
     if(enrolled(id))browserKey(id,'delete').catch(()=>{})
   }
 }
 if(app)window.addEventListener?.('storage',ev=>{
   if((ev.key===preference||ev.key===null)&&ev.newValue!==ev.oldValue){
     clear()
     // Replace stale menus, forms and previews when the account changes.
     location.reload()
   }
 })
 async function setRemember(enabled){
   if(!app)return
   const before=current()
   if(enabled&&enrolled(before))return
   if(!enabled){
     if(enrolled(before))await call('forget',{device:before})
     if(current()!==before)throw Error('Your sign-in changed. Refresh this page.')
     setCurrent('off')
     sessionStorage.setItem(bound,'off')
     if(enrolled(before))await browserKey(before,'delete').catch(()=>{})
     return
   }
   const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify'])
   const key=hex(await crypto.subtle.exportKey('raw',pair.publicKey))
   const {device}=await call('remember',{key})
   try{
     await browserKey(device,'put',pair.privateKey)
     if(current()!==before||!token())throw Error('Your sign-in changed. Refresh this page.')
     setCurrent(device)
     sessionStorage.setItem(bound,device)
   }catch(err){
     await browserKey(device,'delete').catch(()=>{})
     await request('forget',{device}).catch(()=>{})
     throw err
   }
 }
 let renewal
 async function restore(){
   const device=current()
   if(!enrolled(device))return false
   if(renewal)return renewal
   renewal=(async()=>{
     try{
       const key=await browserKey(device)
       if(!key){forgetLocal(device);return false}
       const {nonce}=await request('challenge',{device})
       const message=new TextEncoder().encode(['ATA browser v1',location.origin,device,nonce].join('\n'))
       const signature=hex(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,message))
       const {access}=await request('restore',{device,nonce,signature})
       if(current()!==device)return false
       use(access)
       return true
     }catch(err){
       if(err.status!==401)throw err
       forgetLocal(device)
       return false
     }
   })()
   try{return await renewal}finally{renewal=null}
 }
 async function login(resume=false,remember=false){
   if(!app){top.location.href='/signin-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.search);return}
   if(resume)sessionStorage.removeItem(choice)
   else sessionStorage.setItem(choice,remember?'yes':'no')
   const verifier=hex(crypto.getRandomValues(new Uint8Array(32)))
   const challenge=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)))
   sessionStorage.setItem(proof,verifier)
   sessionStorage.setItem(destination,/^#[a-z]+$/i.test(location.hash)?location.hash:'')
   const path='/connect?app='+app+'&challenge='+challenge
   if(resume){
     // A first-party visit lets Sites recognize an existing sign-in even
     // when the browser blocks third-party cookies between the four hosts.
     location.replace(host+path+'&resume=1')
     return
   }
   const link=document.createElement('a')
   link.href=host+path;link.target='_top';link.referrerPolicy='no-referrer';link.click()
 }
 async function request(path,data,photo=false){
   const binary=data instanceof Blob
   const headers={}
   if(data!==undefined)headers['content-type']=binary?'image/jpeg':'application/json'
   if(app&&path!=='exchange'&&token())headers['x-ata-access']=token()
   const r=await fetch((app?host:'')+'/api/member/'+path,{cache:'no-store',redirect:'error',credentials:app?'omit':'same-origin',headers,
      ...(data!==undefined?{method:'POST',body:binary?data:JSON.stringify(data)}:{})})
   if(photo&&r.ok)return URL.createObjectURL(await r.blob())
   const result=await r.json().catch(()=>({error:'Unexpected response. Refresh and try again.'}))
   if(!r.ok||result.error)throw Object.assign(Error(result.error||'Please try again.'),{status:r.status})
   return result
 }
 async function call(path,data,photo=false){
   const prior=app&&token(),device=app&&current()
   try{return await request(path,data,photo)}
   catch(err){
     // Only an authentication rejection can be retried. Never replay a
     // request after the user switches accounts or on a network failure.
     if(err.status!==401||!prior||device!==current())throw err
     if(token()===prior)clear()
     if(enrolled(device)&&(token()||await restore())&&device===current())return request(path,data,photo)
     throw err
   }
 }
 async function session({resume=false}={}){
   if(!app)return request('me')
   const callback=location.hash.startsWith('#connect=')
   const guest=location.hash==='#guest'
   const cancelled=location.hash==='#cancelled'
   let warning=''
   if(callback||guest||cancelled){
     const code=location.hash.slice(9)
     const verifier=sessionStorage.getItem(proof)
     const dest=sessionStorage.getItem(destination)
     const remember=sessionStorage.getItem(choice)
     for(const k of [proof,destination,choice])sessionStorage.removeItem(k)
     const route=/^#[a-z]+$/i.test(dest||'')&&!['#guest','#cancelled'].includes(dest)?dest:''
     history.replaceState(null,'',location.pathname+route)
     if(guest||cancelled)return {signedIn:false,cancelled:!!cancelled}
     if(!verifier)throw Error('Open sign-in again in this tab.')
     const r=await request('exchange',{code,verifier})
     // Replace any prior remembered identity on an explicit sign-in.
     if(remember!==null){
       forgetLocal(current(),remember==='yes'?'out':'off')
     }
     use(r.access)
     if(remember==='yes'){
       try{await setRemember(true)}
       catch{warning='Signed in for this tab only. Allow site storage and try again in Profile.'}
     }
   }
   if(token()){
     const info=await request('me')
     if(info.signedIn)return {...info,warning}
     clear()
   }
   if(await restore()){
     const info=await request('me')
     if(info.signedIn)return info
     clear()
   }
   // Only an account page may ask Sites to resume a first visit. An opt-out
   // or explicit sign-out must never silently re-connect the next tab.
   if(resume&&!callback&&!current()&&top===window){
     await login(true)
     return {redirecting:true}
   }
   return {signedIn:false}
 }
 async function logout(){
   if(!app){top.location.href='/signout-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.search);return}
   const device=current()
   try{
     const revoked=token()&&(await request('disconnect',{})).revoked
     if(!revoked&&enrolled(device)&&device===current()&&await restore())await request('disconnect',{})
   }finally{
     clear()
     for(const k of [proof,destination,choice])sessionStorage.removeItem(k)
     forgetLocal(device,device==='off'?'off':'out')
   }
   top.location.href=host+'/signout-with-chatgpt?return_to='+encodeURIComponent('/signed-out?app='+app)
 }
 window.ataAccess={login,logout,session,app,call,setRemember,remembered,defaultRemember:()=>current()!=='off',photo:()=>call('avatar',undefined,true)}
})()
