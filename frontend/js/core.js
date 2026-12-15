const sb=supabase.createClient('https://wgfmdfkhptgvmkdlcixm.supabase.co','sb_publishable_cFRBKYZpLSt_13YiM9scuQ_3ktn-uDC',{accessToken:async()=>AUTH.token()});
const app=document.getElementById('app'),$=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const b64=u=>{let s='';new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let user,key,rows=[],tab='Today';
async function enc(o,k=key){const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b64(iv),body:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(o))))}}
async function dec(r,k=key){return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(r.iv)},k,un(r.body))))}
async function derive(p){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:new TextEncoder().encode(user.id),iterations:310000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const must=r=>{if(r.error){alert(r.error.message);throw r.error}return r.data};

