const iso=d=>d.toLocaleDateString('en-CA');
let sel=iso(new Date()),metric='rhr',span=7;
const day=n=>{const d=new Date(sel+'T12:00');d.setDate(d.getDate()+n);return d};
const logged=d=>of('vital').some(v=>v.date===d)||of('lab').some(v=>v.date===d);
function pick(d){sel=d;render()}
function month(n){const d=new Date(sel+'T12:00');d.setDate(1);d.setMonth(d.getMonth()+n);pick(iso(d))}
function setChart(m,s){metric=m;span=s;render()}
const chip=(on,label,m,s)=>`<button class="${on?'on':''}" onclick="setChart('${m}',${s})">${label}</button>`;
const base=V.Today;
V.Today=()=>{const who=esc((user.email||'there').split('@')[0]),v=of('vital').filter(x=>x.date===sel).pop(),d=new Date(sel+'T12:00'),first=(new Date(d.getFullYear(),d.getMonth(),1).getDay()+6)%7,len=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
const from=span?iso(new Date(Date.now()-(span-1)*864e5)):'',data=of('vital').filter(x=>x[metric]>0&&x.date>=from).sort((a,b)=>a.date.localeCompare(b.date)),max=Math.max(...data.map(x=>x[metric]),1);
return`<div class="top"><div class="av">${who[0].toUpperCase()}</div><div>Hi, ${who}<br><b>Get ready</b></div></div><div class="big">Dashboard</div>
<div class="strip">${[-3,-2,-1,0,1,2,3].map(n=>{const x=day(n);return`<button class="${n?'':'on'}" onclick="pick('${iso(x)}')">${x.toLocaleDateString('en',{weekday:'short'})}<br><b>${x.getDate()}</b></button>`}).join('')}</div>
<div class="tiles"><div class="card">Resting heart rate<b>${v?.rhr||'–'}</b>bpm</div><div class="card">HRV<b>${v?.hrv||'–'}</b>ms</div></div>
<div class="card dark"><h3>Statistic overview</h3><div class="chips">${chip(metric==='rhr','Heart rate','rhr',span)}${chip(metric==='hrv','HRV','hrv',span)}<br>${[[7,'1W'],[30,'1M'],[90,'3M'],[0,'All']].map(([s,l])=>chip(span===s,l,metric,s)).join('')}</div><div class="bars">${data.map(x=>`<i style="height:${x[metric]/max*100}%" title="${x.date}: ${x[metric]}"></i>`).join('')||'<p>No vitals in this range yet.</p>'}</div></div>
<div class="card dark"><h3>${d.toLocaleDateString('en',{month:'long',year:'numeric'})} <button class="q" onclick="month(-1)" aria-label="Previous month">‹</button><button class="q" onclick="month(1)" aria-label="Next month">›</button></h3><div class="cal">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}${'<span></span>'.repeat(first)}${Array.from({length:len},(_,i)=>{const k=sel.slice(0,8)+String(i+1).padStart(2,'0');return`<button class="${k===sel?'on':''} ${logged(k)?'has':''}" onclick="pick('${k}')">${i+1}</button>`}).join('')}</div></div>${base()}`};
