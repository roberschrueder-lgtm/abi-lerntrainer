// Abi 2027 Lerntrainer – App-Logik (Leitner-Wiederholung, Themen, eigene Karten, Backup)
{
const h=s=>{let x=5381;for(const ch of s)x=(x*33+ch.charCodeAt(0))|0;return (x>>>0).toString(36)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CARDS=[];
for(const s of S){T[s.k].forEach((tp,ti)=>{tp.c.trim().split(/\n\s*\n/).forEach(b=>{const L=b.trim().split("\n");CARDS.push({id:s.k+h(L[0]),s:s.k,ti,q:L[0],a:L.slice(1).join("\n")})})})}

let st={c:{},u:[],exam:""};
const LK="abi27";
try{const j=JSON.parse(localStorage.getItem(LK));if(j)st=Object.assign(st,j)}catch(e){}
function save(){try{localStorage.setItem(LK,JSON.stringify(st))}catch(e){toast("Speichern fehlgeschlagen. Bitte Backup exportieren.")}}
function merge(a,b){const o={c:Object.assign({},a.c),u:a.u||[],exam:a.exam||b.exam||""};
 for(const k in b.c){if(!o.c[k]||(b.c[k].t||0)>(o.c[k].t||0))o.c[k]=b.c[k]}
 const ids=new Set(o.u.map(x=>x.id));for(const x of b.u||[])if(!ids.has(x.id))o.u.push(x);return o}

const all=()=>CARDS.concat(st.u.map(x=>({...x,own:1})));
const day=d=>{const x=d||new Date();return x.getFullYear()*10000+(x.getMonth()+1)*100+x.getDate()};
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
const IV=[0,1,2,4,8,16,32,64];
const isDue=c=>{const p=st.c[c.id];return p&&p.d<=day()};
const isNew=c=>!st.c[c.id];
const known=c=>{const p=st.c[c.id];return p&&p.b>=4};
let cur="ek";

function renderSubs(){
 const A=all();
 document.getElementById("subs").innerHTML=S.map(s=>{const cs=A.filter(c=>c.s===s.k),m=cs.filter(known).length,d=cs.filter(isDue).length,nw=cs.filter(isNew).length;
  return `<button class="sub" style="--c:${s.c}" data-k="${s.k}" aria-pressed="${s.k===cur}"><small>${s.l}</small><h3>${s.n}</h3><small>${cs.length} Karten · ${d} fällig · ${nw} neu</small><span class="bar"><i style="width:${cs.length?Math.round(m/cs.length*100):0}%"></i></span><small>${cs.length?Math.round(m/cs.length*100):0} % sicher</small></button>`}).join("");
 const d=A.filter(isDue).length;
 document.getElementById("dueAll").textContent=d?`${d} Karten heute fällig`:"Heute nichts fällig. Starte mit neuen Karten.";
 const ex=document.getElementById("exam");ex.value=st.exam||"";
 if(st.exam){const [y,mo,da]=st.exam.split("-").map(Number);const n=Math.ceil((new Date(y,mo-1,da)-new Date(new Date().toDateString()))/864e5);document.getElementById("cdN").textContent=n>=0?n:"✓";document.getElementById("cdT").textContent=n>=0?"Tage bis zur ersten Prüfung":"Prüfung vorbei"}
 else{document.getElementById("cdN").textContent="–";document.getElementById("cdT").textContent="Prüfungsdatum eintragen"}
}
function renderPanel(){
 const s=S.find(x=>x.k===cur),A=all().filter(c=>c.s===cur);
 const p=document.getElementById("panel");p.style.setProperty("--sc",s.c);
 document.getElementById("pT").textContent=`${s.n} · ${s.l}`;
 document.getElementById("vTopics").innerHTML=T[cur].map((tp,i)=>{const cs=A.filter(c=>c.ti===i),m=cs.filter(known).length,pc=cs.length?Math.round(m/cs.length*100):0;
  return `<div class="topic"><div><h3>${esc(tp.t)}</h3><p>${esc(tp.f)}</p><p>${cs.length} Karten · ${pc} % sicher</p></div><button data-ti="${i}">Lernen</button><span class="m"><i style="width:${pc}%"></i></span></div>`}).join("");
 document.getElementById("vInfo").innerHTML=`<ul>${s.info.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="src">Quelle: <a href="${s.src}">Vorgaben Abitur 2027, NRW</a></p>`;
 document.getElementById("addTopic").innerHTML=T[cur].map((tp,i)=>`<option value="${i}">${esc(tp.t)}</option>`).join("");
 const own=st.u.filter(x=>x.s===cur);
 document.getElementById("ownList").innerHTML=own.length?own.map(x=>`<div class="own"><span>${esc(x.q)}</span><button data-del="${esc(x.id)}">Löschen</button></div>`).join(""):`<p style="color:var(--mut)">Noch keine eigenen Karten.</p>`;
}
function render(){renderSubs();renderPanel()}

document.getElementById("subs").addEventListener("click",e=>{const b=e.target.closest(".sub");if(!b)return;cur=b.dataset.k;render();document.getElementById("panel").scrollIntoView({behavior:"smooth",block:"start"})});
document.getElementById("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 for(const x of document.querySelectorAll("#tabs button"))x.setAttribute("aria-selected",x===b);
 for(const [t,id] of [["topics","vTopics"],["info","vInfo"],["own","vOwn"]])document.getElementById(id).classList.toggle("hide",b.dataset.t!==t)});
document.getElementById("vTopics").addEventListener("click",e=>{const b=e.target.closest("button[data-ti]");if(b)start(c=>c.s===cur&&c.ti===+b.dataset.ti,T[cur][+b.dataset.ti].t,S.find(x=>x.k===cur).c)});
document.getElementById("goAll").addEventListener("click",()=>start(()=>true,"Alle Fächer","#2443d6"));
document.getElementById("exam").addEventListener("change",e=>{st.exam=e.target.value;save();renderSubs()});
document.getElementById("addF").addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("addQ").value.trim(),a=document.getElementById("addA").value.trim();if(!q||!a)return;
 st.u.push({id:"u"+Date.now().toString(36),s:cur,ti:+document.getElementById("addTopic").value,q,a});save();e.target.reset();render()});
document.getElementById("ownList").addEventListener("click",e=>{const b=e.target.closest("button[data-del]");if(!b)return;st.u=st.u.filter(x=>x.id!==b.dataset.del);delete st.c[b.dataset.del];save();render()});

// Lernmodus
let Q=[],qi=0,total=0,flipped=false;
const L=document.getElementById("learn"),FC=document.getElementById("fc"),R=document.getElementById("rate");
function start(filter,title,color){
 const A=all().filter(filter);
 const due=A.filter(isDue).sort((a,b)=>st.c[a.id].d-st.c[b.id].d);
 const nw=A.filter(isNew).slice(0,Math.max(0,20-due.length));
 Q=due.concat(nw);total=Q.length;qi=0;
 L.style.setProperty("--sc",color);document.getElementById("lTitle").textContent=title;
 L.classList.remove("hide");document.body.style.overflow="hidden";show()}
function show(){
 document.getElementById("lProg").style.width=total?Math.round(qi/total*100)+"%":"100%";
 R.classList.add("hide");flipped=false;
 if(qi>=Q.length){FC.innerHTML=`<div class="done"><h2>Geschafft.</h2><p>${total?total+" Karten wiederholt. Morgen kommen die nächsten fälligen.":"Hier ist gerade nichts fällig. Wähle ein anderes Thema oder komm morgen wieder."}</p></div>`;FC.disabled=true;return}
 FC.disabled=false;const c=Q[qi],tp=T[c.s][c.ti];
 FC.innerHTML=`<span class="tp">${esc(S.find(x=>x.k===c.s).n)} · ${esc(tp?tp.t:"")}${c.own?" · eigene Karte":""} · ${qi+1}/${total}</span><span class="q">${esc(c.q)}</span><span class="hint">Erst selbst antworten, dann tippen zum Aufdecken</span>`}
FC.addEventListener("click",()=>{if(flipped||qi>=Q.length)return;flipped=true;const c=Q[qi];
 FC.querySelector(".hint").remove();FC.insertAdjacentHTML("beforeend",`<div class="a">${esc(c.a)}</div>`);R.classList.remove("hide")});
R.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;rate(+b.dataset.r)});
function rate(r){const c=Q[qi],p=st.c[c.id]||{b:0};
 let nb=r===0?1:Math.min(IV.length-1,(p.b||0)+(r===1?1:2));
 st.c[c.id]={b:nb,d:r===0?day():addDays(IV[nb]),t:Date.now()};
 if(r===0){Q.push(c);total++}
 qi++;save();show()}
document.getElementById("lClose").addEventListener("click",()=>{L.classList.add("hide");document.body.style.overflow="";render()});
document.addEventListener("keydown",e=>{if(L.classList.contains("hide"))return;
 if(e.key===" "&&!flipped){e.preventDefault();FC.click()}else if(flipped&&["1","2","3"].includes(e.key))rate(+e.key-1);else if(e.key==="Escape")document.getElementById("lClose").click()});

render();

// Backup: Export/Import, da Daten nur auf diesem Gerät liegen
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),3500)}
document.getElementById("exp").addEventListener("click",()=>{
 const blob=new Blob([JSON.stringify(st)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="abi2027-backup-"+day()+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast("Backup gespeichert")});
document.getElementById("imp").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;
 try{const j=JSON.parse(await f.text());if(!j||typeof j.c!=="object")throw 0;st=merge(j,st);save();render();toast("Backup importiert")}
 catch(err){toast("Datei ist kein gültiges Backup")}e.target.value=""});

// Offline-Fähigkeit und dauerhafter Speicher
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
}
