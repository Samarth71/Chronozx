async function load(){const d=must(await sb.from('records').select('*').order('created_at'));rows=[];for(const r of d)rows.push({id:r.id,kind:r.kind,...await dec(r)});render()}
async function add(kind,o){must(await sb.from('records').insert({kind,...await enc(o)}));await load()}
async function del(id){if(!confirm('Delete this entry?'))return;const r=rows.find(x=>x.id===id);if(r.path)must(await sb.storage.from('vault').remove([r.path]));must(await sb.from('records').delete().eq('id',id));await load()}
const of=k=>rows.filter(r=>r.kind===k);
const X=r=>`<button class="q" onclick="del('${r.id}')" aria-label="Delete">✕</button>`;

function authView(){app.innerHTML=`<h1>ChronosZX</h1><p class="dim">Your health record, encrypted on your device.</p><div class="card"><input id="em" type="email" placeholder="Email"> <input id="pw" type="password" placeholder="Password (8+ characters)"><br><button onclick="auth(0)">Log in</button> <button onclick="auth(1)">Create account</button><p id="msg" class="warn"></p></div>`}
async function auth(isNew){const c={email:$('em').value,password:$('pw').value};const r=isNew?await sb.auth.signUp({...c,options:{emailRedirectTo:location.href.split('#')[0]}}):await sb.auth.signInWithPassword(c);if(r.error)return $('msg').textContent=r.error.message;if(!r.data.session)return $('msg').textContent='Check your email to confirm, then log in.';boot()}
async function lockView(){const d=must(await sb.from('records').select('*').eq('kind','check'));app.innerHTML=`<h1>${d.length?'Unlock vault':'Set vault passphrase'}</h1><p class="dim">This is separate from your password. It never leaves your device. If you forget it, your data cannot be recovered.</p><input id="pp" type="password" placeholder="Passphrase (10+ characters)"> <button id="go">Unlock</button> <button class="q" onclick="out()">Log out</button><p id="msg" class="bad"></p>`;
$('go').onclick=async()=>{const p=$('pp').value;if(p.length<10)return $('msg').textContent='Use at least 10 characters.';key=await derive(p);try{if(d.length)await dec(d[0]);else must(await sb.from('records').insert({kind:'check',...await enc({ok:1})}));await load()}catch(e){$('msg').textContent='Wrong passphrase.'}}}
async function out(){await AUTH.signOut();location.reload()}

