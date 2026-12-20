;(()=>{
 'use strict'
 const host='https://trackmania-national-championship.bluishbud128.chatgpt.site'
 const domains={'pacific-trackmania-league.github.io':'west','eastern-trackmania-league.github.io':'east','trackmania-national-championship.github.io':'national','amateur-trackmania-association.github.io':'ata'}
 const app=domains[location.hostname]
 const auth='ata.api.1',proof='ata.proof',destination='ata.return'
 const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
 const token=()=>sessionStorage.getItem(auth)
 async function login(resume=false){
   if(!app){top.location.href='/signin-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.search);return}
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
 async function call(path,data,photo=false){
   const binary=data instanceof Blob
   const headers={}
   if(data!==undefined)headers['content-type']=binary?'image/jpeg':'application/json'
   if(app&&path!=='exchange'&&token())headers['x-ata-access']=token()
   const r=await fetch((app?host:'')+'/api/member/'+path,{cache:'no-store',redirect:'error',credentials:app?'omit':'same-origin',headers,
      ...(data!==undefined?{method:'POST',body:binary?data:JSON.stringify(data)}:{})})
   if(photo&&r.ok)return URL.createObjectURL(await r.blob())
   if(r.status===401&&app)sessionStorage.removeItem(auth)
   const result=await r.json().catch(()=>({error:'Unexpected response. Refresh and try again.'}))
   if(!r.ok||result.error)throw Error(result.error||'Please try again.')
   return result
 }
 async function session({resume=false}={}){
   const callback=app&&location.hash.startsWith('#connect=')
   const guest=app&&location.hash==='#guest'
   const cancelled=app&&location.hash==='#cancelled'
   if(callback||guest||cancelled){
     const code=location.hash.slice(9)
     const verifier=sessionStorage.getItem(proof)
     const dest=sessionStorage.getItem(destination)
     sessionStorage.removeItem(proof);sessionStorage.removeItem(destination)
     const route=/^#[a-z]+$/i.test(dest||'')&&!['#guest','#cancelled'].includes(dest)?dest:''
     history.replaceState(null,'',location.pathname+route)
     if(guest||cancelled)return {signedIn:false,cancelled:!!cancelled}
     if(!verifier)throw Error('Open sign-in again in this tab.')
     const r=await call('exchange',{code,verifier})
     sessionStorage.setItem(auth,r.access)
   }
   const info=app&&!token()?{signedIn:false}:await call('me')
   if(!info.signedIn&&app){
     sessionStorage.removeItem(auth)
     // Only resume from an account page. Never interrupt public standings
     // or retry a callback. An explicit logout invalidates every origin.
     if(resume&&!callback&&top===window){
       await login(true)
       return {redirecting:true}
     }
   }
   return info
 }
 async function logout(){
   if(app){
     try{await call('disconnect',{})}finally{sessionStorage.removeItem(auth)}
     top.location.href=host+'/signout-with-chatgpt?return_to='+encodeURIComponent('/signed-out?app='+app)
   }else top.location.href='/signout-with-chatgpt?return_to='+encodeURIComponent(location.pathname+location.search)
 }
 window.ataAccess={login,logout,session,app,call,photo:()=>call('avatar',undefined,true)}
})()
