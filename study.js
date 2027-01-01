/* Task checklist, event record, timing, and link to Qualtrics.
   Records which study features appeared. Collects no names, photos, measurements, or typed text. */
(() => {
'use strict';
const BUILD='DPP_v02_TEST';
const S=window.STUDY,root=new URL('.',document.currentScript.src).href;
const link=p=>root+window.carryVersion(p);
const TASKS=[
 ['DPP_OPEN','Open the digital passport','passport/index.html'],
 ['PRODUCT_VIEW','Review Product Info','passport/basic-info.html'],
 ['AUTH_VIEW','Review Authentication','passport/authentication.html'],
 ['CARE_VIEW','Review the Care Guide','passport/care.html'],
 ['SUST_VIEW','Review Sustainability','passport/sustainability.html'],
 ['RESALE_VIEW','Open Resale and select your jacket','resale/index.html'],
 ['STYLE_VIEW','Choose an outfit in Brand-Curated Styling','services.html#styling'],
 ['REC_VIEW','Open one item in Same-Brand Recommendations','brand/index.html'],
 ['AI_STYLE_SUCCESS','Generate a look in AI Styling Studio','services.html#studio'],
 ['AI_ASK_SUCCESS','Select a question in Ask AI and read the answer','services.html#ask']
];
const required=TASKS.slice(0,{dpp:5,b:8,a:10}[S.v]||0);
const need=new Set(required.map(t=>t[0]));
const feature={DPP_OPEN:'passport',PRODUCT_VIEW:'product info',AUTH_VIEW:'authentication',CARE_VIEW:'care guide',SUST_VIEW:'sustainability',RESALE_VIEW:'resale',STYLE_VIEW:'same-brand styling',REC_VIEW:'recommendations',AI_STYLE_SUCCESS:'AI styling',AI_ASK_SUCCESS:'Ask AI'};
const css=document.createElement('link');css.rel='stylesheet';css.href=root+'study.css?v=s1';document.head.appendChild(css);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
const embedded=window.parent!==window;

/* ---------- invalid link ---------- */
if(!need.size){
 document.body.innerHTML='';
 const box=el('main','st-invalid');box.append(el('h1','','This link is incomplete'),el('p','','Please go back to the survey and open the website again.'));
 document.body.appendChild(box);
 if(embedded){const o=surveyOrigin();if(o)window.parent.postMessage({type:'MA_STUDY',kind:'route_error',sid:S.sid},o);}
 return;
}

/* ---------- session record ---------- */
const KEY=`ma-study:${BUILD}:${S.sid}:${S.v}`;
const blank=()=>({sid:S.sid,build:BUILD,route:S.v,condition:S.condition,start:0,requiredEnd:0,last:0,returned:0,events:[],done:{},count:{},errors:0,openErrors:{},problem:'',exit:0,fore:0,act30:0,act60:0,wait:0,transfer:embedded?'pending':'local_only',open:null});
let healthy=S.stored,R=null;
try{R=JSON.parse(sessionStorage.getItem(KEY)||'null');}catch{healthy=false;}
if(!R||R.sid!==S.sid||R.route!==S.v)R=blank();
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(R));}catch{healthy=false;}};

function log(name,o={}){
 const t=Date.now();
 if(!R.start)R.start=t;
 R.last=t;
 R.count[name]=(R.count[name]||0)+1;
 R.events.push({id:o.id||uid(),t,name,item:o.item||'',req:o.req||'',status:o.error?'error':'ok',phase:R.requiredEnd?'optional':'required'});
 if(R.events.length>400)R.events.splice(1,R.events.length-400);
 if(o.error){R.errors++;R.openErrors[o.feature||name]=1;}
 let finished=false;
 if(need.has(name)&&!o.error){
  delete R.openErrors[name];
  if(!R.done[name]){R.done[name]=t;if(required.every(x=>R.done[x[0]])&&!R.requiredEnd){R.requiredEnd=t;finished=true;}}
 }
 if(finished){openPanel='1';try{sessionStorage.setItem('ma-panel','1');}catch{}}
 save();draw();send('progress');
}
/* Log a view only when the content is really on the screen. */
const shown=sel=>{const n=typeof sel==='string'?document.querySelector(sel):sel;if(!n)return false;const b=n.getBoundingClientRect();return document.visibilityState==='visible'&&b.width>20&&b.height>20&&getComputedStyle(n).visibility!=='hidden'&&(n.textContent.trim().length>0||!!n.querySelector('img'));};
function whenShown(sel,fn,tries=0){
 if(shown(sel))return fn();
 if(tries>600)return;
 setTimeout(()=>whenShown(sel,fn,tries+1),document.visibilityState==='visible'?100:500);
}
window.studyLog=(name,o={})=>{if(o.visible)whenShown(o.visible,()=>log(name,o));else log(name,o);};
window.studyWait=ms=>{R.wait+=ms;save();};
window.studyShown=shown;

/* ---------- timing ---------- */
let touch=Date.now(),tick=Date.now();
for(const e of ['pointermove','pointerdown','keydown','wheel','scroll','touchstart'])addEventListener(e,()=>{touch=Date.now();},{passive:true,capture:true});
let wasVisible=document.visibilityState==='visible';
function beat(){
 const n=Date.now(),d=Math.min(n-tick,2000);tick=n;
 if(!wasVisible||R.returned)return;
 R.fore+=d;if(n-touch<30000)R.act30+=d;if(n-touch<60000)R.act60+=d;
 R.last=n;
}
setInterval(beat,1000);
setInterval(save,4000);
addEventListener('pagehide',()=>{beat();save();});
let hidden=false;
document.addEventListener('visibilitychange',()=>{
 beat();wasVisible=document.visibilityState==='visible';tick=Date.now();
 /* Moving between pages also hides a page for a moment. Log only a real change of tab. */
 if(wasVisible){if(hidden){hidden=false;log('TAB_SHOWN');}}
 else setTimeout(()=>{if(document.visibilityState!=='visible'&&!hidden){hidden=true;log('TAB_HIDDEN');}},400);
});

/* ---------- summary ---------- */
const sec=ms=>Math.round(ms/100)/10;
function summary(){
 const has=n=>need.has(n)?(R.done[n]?1:0):'NA';
 const ai=n=>S.v==='a'?(R.count[n]||0):'NA';
 const end=R.returned||R.last||R.start,done=required.filter(x=>R.done[x[0]]).length;
 const o={STUDY_ID:S.sid,CONDITION:S.condition,ROUTE:S.v,BUILD_VERSION:BUILD,LOG_STATUS:healthy?'ok':'unknown',SITE_OPEN:R.count.SITE_OPEN?1:0};
 for(const t of TASKS.slice(0,8))o[t[0]]=has(t[0]);
 o.AI_STYLE_CLICK=ai('AI_STYLE_CLICK');o.AI_STYLE_SUCCESS=has('AI_STYLE_SUCCESS');o.AI_ASK_CLICK=ai('AI_ASK_CLICK');o.AI_ASK_SUCCESS=has('AI_ASK_SUCCESS');
 o.DPP_COMPLETE=required.slice(0,5).every(x=>R.done[x[0]])?1:0;
 o.RESALE_COMPLETE=has('RESALE_VIEW');o.STYLE_COMPLETE=has('STYLE_VIEW');o.REC_COMPLETE=has('REC_VIEW');o.AI_STYLE_COMPLETE=has('AI_STYLE_SUCCESS');o.AI_ASK_COMPLETE=has('AI_ASK_SUCCESS');
 o.TASKS_DONE=done;o.TASKS_REQUIRED=required.length;o.TASK_COMPLETE=healthy?(done===required.length?1:0):'unknown';
 o.TECH_ERROR=R.errors?1:0;o.TECH_ERROR_COUNT=R.errors;o.TECH_UNRESOLVED=Object.keys(R.openErrors).length?1:0;o.PROBLEM_REPORT=R.problem||'none';o.EXIT_STUDY=R.exit;o.RETURN_SURVEY=R.returned?1:0;
 o.TOTAL_TIME=sec(end-R.start);o.FOREGROUND_TIME=sec(R.fore);o.ACTIVE_TIME_30=sec(R.act30);o.ACTIVE_TIME_60=sec(R.act60);o.AI_WAIT_TIME=S.v==='a'?sec(R.wait):'NA';
 o.REQUIRED_TIME=R.requiredEnd?sec(R.requiredEnd-R.start):'NA';o.OPTIONAL_TIME=R.requiredEnd?sec(end-R.requiredEnd):'NA';
 o.OPTIONAL_EVENTS=R.events.filter(e=>e.phase==='optional'&&!/^(TAB|RETURN|SITE)/.test(e.name)).length;
 return o;
}
function eventLog(){
 const rows=R.events.map(e=>[sec(e.t-R.start),e.name,e.item,e.status,e.phase[0],e.id].join('|'));
 let out=rows.join(';');
 if(out.length>14000){out='TRUNCATED;'+out.slice(-14000);}
 return out;
}

/* ---------- Qualtrics link (embedded) ---------- */
function surveyOrigin(){
 let o='';
 try{o=sessionStorage.getItem('ma-origin')||'';}catch{}
 if(!o){
  try{o=location.ancestorOrigins&&location.ancestorOrigins[0]||'';}catch{}
  if(!o)try{o=new URL(document.referrer).origin;}catch{}
 }
 const ok=/^https:\/\/([a-z0-9-]+\.)+qualtrics\.com$/i.test(o)||(S.test&&/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(o));
 if(!ok)return '';
 try{sessionStorage.setItem('ma-origin',o);}catch{}
 return o;
}
const origin=embedded?surveyOrigin():'';
const waiting={};
function send(kind){
 if(!embedded)return Promise.resolve(false);
 if(!origin){R.transfer='no_survey_origin';save();return Promise.resolve(false);}
 const id=uid();
 return new Promise(res=>{
  let n=0;
  const go=()=>{
   if(n++>=4){delete waiting[id];R.transfer='unconfirmed';save();return res(false);}
   window.parent.postMessage({type:'MA_STUDY',kind,id,sid:S.sid,condition:S.condition,build:BUILD,data:summary(),log:eventLog()},origin);
   waiting[id].timer=setTimeout(go,1500);
  };
  waiting[id]={done:()=>{clearTimeout(waiting[id].timer);delete waiting[id];R.transfer='stored';save();res(true);}};
  go();
 });
}
addEventListener('message',e=>{
 if(e.source!==window.parent||e.origin!==origin)return;
 const m=e.data;if(m&&m.type==='MA_ACK'&&m.sid===S.sid&&waiting[m.id])waiting[m.id].done();
});

/* ---------- checklist ---------- */
const wrap=el('aside','st-panel');wrap.setAttribute('aria-label','Your exploration progress');
document.body.appendChild(wrap);
let openPanel;try{openPanel=sessionStorage.getItem('ma-panel');}catch{}
if(openPanel==null)openPanel=innerWidth>=1100?'1':'0';
function draw(){
 const done=required.filter(x=>R.done[x[0]]).length,total=required.length,isOpen=openPanel==='1';
 document.documentElement.classList.toggle('st-open',isOpen);
 wrap.classList.toggle('st-is-open',isOpen);wrap.innerHTML='';
 const head=el('button','st-head');head.type='button';head.setAttribute('aria-expanded',String(isOpen));
 const txt=el('span');txt.append(el('strong','','Your exploration progress'),el('span','st-count',`${done} of ${total} activities completed`));
 head.append(txt,el('span','st-arrow',isOpen?'Hide':'Show'));
 head.onclick=()=>{openPanel=isOpen?'0':'1';try{sessionStorage.setItem('ma-panel',openPanel);}catch{}draw();wrap.querySelector('.st-head').focus();};
 const bar=el('div','st-bar');const fill=el('i');fill.style.width=`${done/total*100}%`;bar.appendChild(fill);
 wrap.append(head,bar);
 if(!isOpen)return;
 const list=el('ol','st-list');
 for(const [k,label,href] of required){
  const li=el('li',R.done[k]?'done':'');
  if(R.done[k]){li.append(el('span','st-mark','✓'),el('span','',label),el('span','st-sr',' (complete)'));}
  else{const a=el('a','',label);a.href=link(href);li.append(el('span','st-mark',''),a);}
  list.appendChild(li);
 }
 const ready=R.requiredEnd?el('div','st-ready'):null;
 if(ready){ready.setAttribute('role','status');ready.append(el('p','','Thank you for exploring your Maison Avelune jacket. You have completed the requested activities. You may continue exploring or return to the survey to answer questions about your experience.'));}
 const back=el('button','st-return','Return to Survey');back.type='button';back.onclick=tryReturn;
 const foot=el('div','st-foot');
 const prob=el('button','','Report a Technical Problem');prob.type='button';prob.onclick=problemDialog;
 const ex=el('button','','Exit Study');ex.type='button';ex.onclick=exitDialog;
 foot.append(prob,ex);
 if(S.test){const t=el('button','','Test record');t.type='button';t.onclick=testDialog;foot.appendChild(t);}
 wrap.append(list);if(ready)wrap.appendChild(ready);wrap.append(back,foot);
}

/* ---------- dialogs ---------- */
const dlg=el('dialog','st-dialog');dlg.setAttribute('aria-labelledby','stTitle');document.body.appendChild(dlg);
function show(title,text,buttons,body){
 dlg.innerHTML='';
 const h=el('h2','',title);h.id='stTitle';dlg.appendChild(h);
 if(text)dlg.appendChild(el('p','',text));
 if(body)dlg.appendChild(body);
 const row=el('div','st-buttons');
 for(const [label,fn,main] of buttons){const b=el('button',main?'main':'',label);b.type='button';b.onclick=fn;row.appendChild(b);}
 dlg.appendChild(row);
 if(!dlg.open)dlg.showModal();
}
const close=()=>dlg.close();
function tryReturn(){
 const left=required.filter(x=>!R.done[x[0]]);
 if(!left.length)return finish();
 log('EARLY_RETURN',{item:String(left.length)});
 const ul=el('ul','st-left');for(const [k,label,href] of left){const li=el('li');const a=el('a','',label);a.href=link(href);a.addEventListener('click',()=>setTimeout(close,0));li.appendChild(a);ul.appendChild(li);}
 show('A few activities remain','Please complete:',[['Report a Technical Problem',problemDialog],['Exit Study',exitDialog],['Continue Exploring',close,true]],ul);
}
function problemDialog(){
 const lab=el('label','st-field','Which activity did not work?');const sel=el('select');
 for(const [k,label] of [...required,['OTHER','Something else']]){const o=el('option','',label);o.value=k;sel.appendChild(o);}
 lab.appendChild(sel);
 show('Report a technical problem','You can try again, or return to the survey now. Returning will not affect your participation.',[['Try Again',()=>{log('PROBLEM_NOTED',{item:sel.value,error:true,feature:sel.value});const t=TASKS.find(x=>x[0]===sel.value);close();if(t){location.href=link(t[2]);if(new URL(link(t[2])).pathname===location.pathname)location.reload();}}],['Return to Survey',()=>{R.problem=sel.value;log('PROBLEM_REPORT',{item:sel.value,error:true,feature:sel.value});finish();},true]],lab);
}
function exitDialog(){
 show('Leave the study?','You can stop at any time. Your place will not be saved.',[['Exit Study',()=>{R.exit=1;log('EXIT_STUDY');leave('exit');}],['Continue Exploring',close,true]]);
}
function finish(){beat();R.returned=Date.now();log('RETURN_SURVEY');leave('return');}
function code(){const s=S.sid+S.v+required.filter(x=>R.done[x[0]]).length;let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return `MA-${S.condition}${String(required.filter(x=>R.done[x[0]]).length).padStart(2,'0')}-${h.toString(36).slice(-5).toUpperCase()}`;}
async function leave(kind){
 if(embedded){
  show('Returning to the survey…','',[]);
  if(await send(kind))return;
  show('We could not reach the survey','Please wait a moment and choose Try Again.',[['Try Again',()=>leave(kind),true]]);
  return;
 }
 show('Please return to the survey tab',`You can close this page and continue in the original survey tab. Your code is ${code()}.`,[['Close',close,true]]);
}
function testDialog(){
 const s=summary(),t=el('table','st-table');
 for(const k in s){const r=el('tr');r.append(el('th','',k),el('td','',String(s[k])));t.appendChild(r);}
 const box=el('div','st-scroll');box.appendChild(t);
 const save=(name,text)=>{const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download=name;a.click();};
 const q=x=>`"${String(x).replace(/"/g,'""')}"`;
 show('Test record','Shown for test IDs only. Participants never see this.',[
  ['Download summary',()=>save(`${S.sid}_summary.csv`,Object.keys(s).join(',')+'\n'+Object.values(s).map(q).join(','))],
  ['Download events',()=>save(`${S.sid}_events.csv`,'EVENT_ID,STUDY_ID,CONDITION,BUILD_VERSION,TIME,EVENT,ITEM,REQUEST_ID,STATUS,PHASE\n'+R.events.map(e=>[e.id,S.sid,S.condition,BUILD,new Date(e.t).toISOString(),e.name,e.item,e.req,e.status,e.phase].map(q).join(',')).join('\n'))],
  ['Close',close,true]],box);
}

/* ---------- start ---------- */
draw();
if(!R.count.SITE_OPEN)log('SITE_OPEN');else{send('progress');}
const view=document.body.dataset.view;
if(view)whenShown(document.body.dataset.content,()=>log(view));
/* A recommendation counts only when it was selected from the recommendation list. */
if(document.body.dataset.page==='recs')document.addEventListener('click',e=>{const a=e.target.closest('a.piece');if(!a)return;const id=a.getAttribute('href').split('/').pop().split('.')[0];try{sessionStorage.setItem('ma-rec',id);}catch{}log('REC_CLICK',{item:id});},true);
if(document.body.dataset.page==='piece'){
 const id=location.pathname.split('/').pop().split('.')[0];let from='';try{from=sessionStorage.getItem('ma-rec')||'';sessionStorage.removeItem('ma-rec');}catch{}
 whenShown('.detail',()=>log(from===id?'REC_VIEW':'PIECE_VIEW',{item:id}));
}
window.studyReady=true;
dispatchEvent(new Event('study-ready'));
})();
