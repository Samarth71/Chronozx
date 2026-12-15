// Transitions, feedback, passphrase confirmation, auto-lock
function toast(t){const d=document.createElement('div');d.className='toast';d.role='status';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)}
let shown;const draw=render;
render=()=>{draw();app.classList.toggle('enter',shown!==tab);if(shown!==tab)scrollTo(0,0);shown=tab};
const save=add;add=async(k,o)=>{await save(k,o);toast('Saved')};
const lock=lockView;
lockView=async()=>{await lock();if(app.querySelector('h1').textContent.startsWith('Unlock'))return;$('go').textContent='Set passphrase';$('go').insertAdjacentHTML('beforebegin','<input id="pp2" type="password" placeholder="Repeat passphrase"> ');const go=$('go').onclick;$('go').onclick=()=>$('pp').value===$('pp2').value?go():$('msg').textContent='Passphrases do not match.'};
let idle;for(const e of['pointerdown','keydown','scroll'])addEventListener(e,()=>{clearTimeout(idle);if(key)idle=setTimeout(()=>location.reload(),6e5)},{passive:true});
// Resilience: no silent failures, no duplicate saves, one bad record cannot blank the app
addEventListener('unhandledrejection',()=>toast(navigator.onLine?'Something went wrong. Please try again.':'You are offline. Reconnect and try again.'));
addEventListener('offline',()=>toast('You are offline'));
let last,at=0;addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b===last&&Date.now()-at<900){e.stopImmediatePropagation();e.preventDefault()}else if(b){last=b;at=Date.now()}},true);
load=async()=>{const d=must(await sb.from('records').select('*').order('created_at'));const ok=[];let bad=0;for(const r of d)try{ok.push({id:r.id,kind:r.kind,...await dec(r)})}catch(e){bad++}rows=ok;render();if(bad)toast(bad+' entries could not be read')};
