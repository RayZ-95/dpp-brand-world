/* Same-Brand Styling (SERVICE and AI), AI Styling Studio and Ask AI (AI only).
   One product list (36 pieces) is used everywhere: every piece in an AI look is also in Same-Brand
   Recommendations. The AI outputs are prepared in advance: looks are selected from a fixed set, and answers come from the jacket's passport. */
(() => {
'use strict';
const view=document.getElementById('view'),v=window.STUDY.v,fail=window.STUDY.fail;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const log=(n,o)=>window.studyLog&&window.studyLog(n,o);
const uid=()=>'R'+Math.random().toString(36).slice(2,9);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const PEOPLE=['Woman','Man'],OCCASIONS=['City','Trail','Weekend'];
const PIECES={shirt:['Black Camp-Collar Shirt','$1,150'],bermuda:['Navy Cargo Bermuda','$1,280'],vest:['Charcoal Utility Vest','$1,450'],top:['Ivory Zip Top','$980'],shorts:['Graphite Trail Shorts','$890'],trousers:['Stone Convertible Trousers','$1,650'],'w-bootcut':['Graphite Soft-Bootcut Trousers','$1,250'],'w-leggings':['Espresso 7/8 Leggings','$850'],'w-zipneck':['Ivory Cobalt Zip-Neck','$980'],'w-jacket':['Ivory Lilac Training Jacket','$1,850'],'w-skort':['Ivory Technical Skort','$1,080'],'w-vest':['Oxblood Technical Vest','$1,380'],"w-turtleneck":["Cream Rib Turtleneck","$890",'webp'],"w-wide-trousers":["Charcoal Wide-Leg Trousers","$1,390",'webp'],"w-striped-shirt":["Blue Stripe Cotton Shirt","$780",'webp'],"w-midi-skirt":["Navy Slit Midi Skirt","$1,180",'webp'],"w-half-zip":["Cobalt Half-Zip Top","$920",'webp'],"w-run-shorts":["Slate Two-Layer Running Shorts","$790",'webp'],"w-rib-tank":["Ivory Rib Tank","$560",'webp'],"w-wrap-skort":["Olive Wrap Skort","$1,020",'webp'],"w-print-tee":["Ivory Graphic Tee","$490",'webp'],"w-denim-shorts":["Mid-Blue Denim Shorts","$860",'webp'],"w-halter":["Dusty-Rose Halter Top","$590",'webp'],"w-ivory-cargos":["Ivory Drawstring Trousers","$1,120",'webp'],"m-turtleneck":["Burgundy Merino Turtleneck","$920",'webp'],"m-pleated-trousers":["Charcoal Pleated Wool Trousers","$1,480",'webp'],"m-brown-shirt":["Deep-Brown Cotton Shirt","$820",'webp'],"m-brown-trousers":["Deep-Brown Pleated Trousers","$1,450",'webp'],"m-rib-top":["Beige Rib Top","$680",'webp'],"m-cargo-shorts":["Brown Cargo Shorts","$980",'webp'],"m-resort-shirt":["Burgundy Short-Sleeve Shirt","$860",'webp'],"m-pleated-shorts":["Grey Pleated Shorts","$1,040",'webp'],"m-yellow-tee":["Pale-Yellow Tee","$460",'webp'],"m-grey-joggers":["Light-Grey Joggers","$980",'webp'],"m-striped-polo":["Blue Stripe Polo Knit","$940",'webp'],"m-grey-jeans":["Washed-Grey Jeans","$990",'webp']};
const SAME_BRAND=[{
 City:{code:'S-W-CITY',items:['w-zipneck','w-bootcut'],text:'The ivory and cobalt zip-neck picks up the blue inside the jacket, and the graphite bootcut gives a long, clean line below it.'},
 Trail:{code:'S-W-TRAIL',items:['w-vest','w-leggings'],text:'The oxblood vest adds a warm layer under the shell, and the espresso leggings keep the legs free on a climb.'},
 Weekend:{code:'S-W-WEEKEND',items:['w-jacket','w-skort'],text:'The ivory training jacket works as a light mid-layer, and the wrap skort keeps the look bright and easy.'}
},{
 City:{code:'S-M-CITY',items:['shirt','trousers'],text:'The black camp-collar shirt sharpens the sage green, and the stone trousers sit close to the jacket in tone.'},
 Trail:{code:'S-M-TRAIL',items:['top','shorts'],text:'The ivory zip top stays light under the shell, and the graphite shorts repeat its cobalt panels.'},
 Weekend:{code:'S-M-WEEKEND',items:['vest','bermuda'],text:'The charcoal vest layers under the open jacket, and the navy bermudas echo its pockets and piping.'}
}];
const AI_LOOKS=[{"City": [{"code": "A-W-CITY-1", "img": "female-city-1", "items": ["w-turtleneck", "w-wide-trousers"], "text": "The cream turtleneck lifts the sage green, and the wide charcoal trousers balance the volume of the jacket."}, {"code": "A-W-CITY-2", "img": "female-city-3", "items": ["w-striped-shirt", "w-midi-skirt"], "text": "The blue stripe shows at the collar, and the slim navy skirt makes the jacket look sharper for the city."}], "Trail": [{"code": "A-W-TRAIL-1", "img": "female-trail-1", "items": ["w-half-zip", "w-run-shorts"], "text": "The cobalt half-zip stands out against the sage green, and the light running shorts keep the legs free."}, {"code": "A-W-TRAIL-2", "img": "female-trail-2", "items": ["w-rib-tank", "w-wrap-skort"], "text": "The ivory tank keeps things light under the shell, and the olive skort is one shade deeper than the jacket."}], "Weekend": [{"code": "A-W-WEEKEND-1", "img": "female-casual-1", "items": ["w-print-tee", "w-denim-shorts"], "text": "The ivory tee lets the jacket lead, and the denim shorts make it easy for a weekend walk."}, {"code": "A-W-WEEKEND-2", "img": "female-casual-2", "items": ["w-halter", "w-ivory-cargos"], "text": "The dusty rose warms up the sage green, and the loose ivory trousers keep the look relaxed."}]}, {"City": [{"code": "A-M-CITY-1", "img": "male-city-1", "items": ["m-turtleneck", "m-pleated-trousers"], "text": "The burgundy turtleneck warms up the sage green, and the wide charcoal trousers give the look a tailored finish."}, {"code": "A-M-CITY-2", "img": "male-city-3", "items": ["m-brown-shirt", "m-brown-trousers"], "text": "Deep brown from top to bottom is a soft contrast to the sage green, and it takes the jacket to the office."}], "Trail": [{"code": "A-M-TRAIL-1", "img": "male-trail-2", "items": ["m-rib-top", "m-cargo-shorts"], "text": "The beige rib top sits close under the shell, and the cargo pockets match the practical side of the jacket."}, {"code": "A-M-TRAIL-2", "img": "male-trail-3", "items": ["m-resort-shirt", "m-pleated-shorts"], "text": "The burgundy shirt adds colour under the open jacket, and the grey shorts pick up its grey stitching."}], "Weekend": [{"code": "A-M-WEEKEND-1", "img": "male-casual-1", "items": ["m-yellow-tee", "m-grey-joggers"], "text": "The pale-yellow tee brightens the sage green, and the light-grey joggers match the stitching."}, {"code": "A-M-WEEKEND-2", "img": "male-date-1", "items": ["m-striped-polo", "m-grey-jeans"], "text": "The blue stripes wake up the sage green, and the washed-grey jeans keep it easy for the weekend."}]}];
const ANSWERS=[
  {id:'care',q:'How do I wash this jacket?',a:'Gentle machine wash, low heat.\nTumble dry on permanent press, low.\nNo bleach, dry-cleaning, or fabric softener.',src:[['Care Guide','passport/care.html']]},
  {id:'material',q:'What is special about its materials?',a:'Woven shell: 84% nylon / 16% spandex, wind- and water-resistant.\nKnit panels: hemp outside, silk inside, for breathability.',src:[['Product Info','passport/basic-info.html']]},
  {id:'resale',q:'If I resell later, what records can I share?',a:'Share this DPP as one file: authenticity, ownership, materials, care, and sustainability.\nThe jacket is already marked verified.',src:[['Authentication','passport/authentication.html'],['Care Guide','passport/care.html'],['Sustainability','passport/sustainability.html']]},
  {id:'auth',q:'Is this jacket authentic?',a:'Verified authentic. Product ID TJ2024001.\nOriginal purchaser, 0 transfers.',src:[['Authentication','passport/authentication.html']]},
  {id:'origin',q:'Where was it made?',a:'Made in China.\nHemp yarn from the USA, silk yarn from Italy.',src:[['Product Info','passport/basic-info.html'],['Supply Chain','passport/traceability.html']]},
  {id:'carbon',q:'What is the carbon footprint?',a:'30 kg CO2e · 2,200 L water.\nMain woven and knit listed as 100% recycled.',src:[['Sustainability','passport/sustainability.html']]},
  {id:'weather',q:'Can I wear it in the rain?',a:'Listed as waterproof, windproof, and breathable.\nNo storm rating is on file, so I cannot confirm more than that.',src:[['Product Info','passport/basic-info.html']]},
  {id:'price',q:'How much does it weigh, and what did it cost?',a:'$2,400 · 585 g.\nColours: Black, Sage Green. Sizes XS–XL.',src:[['Product Info','passport/basic-info.html']]}
];
const JACKET=['assets/details/front.webp','TECH SHELL JACKET','Your jacket · $2,400','passport/index.html'];
const row=([img,name,price,href])=>`<a class="rowlink" href="${window.carryVersion(href)}"><img src="${img}" alt=""><span><strong>${esc(name)}</strong><small>${esc(price)}</small></span><span aria-hidden="true">→</span></a>`;
const rows=items=>row(JACKET)+items.map(k=>row([`assets/brand/${k}.${PIECES[k][2]||'png'}`,PIECES[k][0],PIECES[k][1],`brand/${k}.html`])).join('');
const chips=(name,list,on)=>`<fieldset class="pick"><legend>${name}</legend><div class="chips">${list.map((x,i)=>`<button type="button" class="chip" data-${name==='Styling for'?'who':'occ'}="${i}" aria-pressed="${i===on}">${x}</button>`).join('')}</div></fieldset>`;
const loaded=box=>Promise.all([...box.querySelectorAll('img')].map(i=>i.complete&&i.naturalWidth?1:new Promise((ok,no)=>{i.onload=ok;i.onerror=()=>no(new Error('image'));})));

/* ---------- Same-Brand Styling ---------- */
function styling(){
 let who=0,occ=-1,turn=0;
 view.innerHTML='<p class="kicker">MAISON AVELUNE</p><h1>Brand-Curated Styling</h1><p>Outfits selected by our styling team to wear with your jacket.</p><div class="panel"><div id="ctl"></div><div id="out" aria-live="polite"></div></div>';
 const ctl=document.getElementById('ctl'),out=document.getElementById('out');
 const draw=()=>{ctl.innerHTML=chips('Styling for',PEOPLE,who)+chips('Occasion',OCCASIONS,occ);if(occ<0)out.innerHTML='<p class="hint">Choose an occasion to see the suggested outfit.</p>';};
 async function open(){
  const mine=++turn,o=SAME_BRAND[who][OCCASIONS[occ]];
  out.innerHTML=`<div class="look"><img class="photo" src="assets/looks/${who?'male':'female'}-${OCCASIONS[occ].toLowerCase()}.webp" alt="${OCCASIONS[occ]} outfit"><div><h2>${OCCASIONS[occ]}</h2><p>${esc(o.text)}</p>${rows(o.items)}</div></div>`;
  try{await loaded(out);if(mine===turn)log('STYLE_VIEW',{item:o.code,visible:'#out .look'});}
  catch{if(mine===turn){out.innerHTML='<p class="err" role="alert">This outfit could not be shown. Please choose it again.</p>';log('STYLE_ERROR',{item:o.code,error:true,feature:'STYLE_VIEW'});}}
 }
 ctl.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.who)who=+b.dataset.who;else occ=+b.dataset.occ;const key=b.dataset.who?`[data-who="${who}"]`:`[data-occ="${occ}"]`;draw();ctl.querySelector(key).focus();if(occ>=0)open();};
 draw();
}

/* ---------- AI Styling Studio ---------- */
function studio(){
 let who=-1,occ=-1,busy=false,current='',set=null,pick=0;
 view.innerHTML='<p class="kicker">MAISON AVELUNE</p><h1>AI Styling Studio</h1><p>Select your styling preferences, choose Generate and review your look.</p><div class="panel"><div id="ctl"></div><button type="button" class="go" id="gen">Generate</button><p class="err" id="need" role="alert"></p><div id="out" aria-live="polite"></div></div>';
 const ctl=document.getElementById('ctl'),out=document.getElementById('out'),gen=document.getElementById('gen'),need=document.getElementById('need');
 const draw=()=>{ctl.innerHTML=chips('Styling for',PEOPLE,who)+chips('Occasion',OCCASIONS,occ);};
 ctl.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;if(b.dataset.who)who=+b.dataset.who;else occ=+b.dataset.occ;need.textContent='';const key=b.dataset.who?`[data-who="${who}"]`:`[data-occ="${occ}"]`;draw();ctl.querySelector(key).focus();
  if(set){set=null;out.innerHTML='<p class="hint">Your options changed. Choose Generate to see new looks.</p>';gen.textContent='Generate';}};
 const photo=l=>`assets/looks/${l.img}.webp`;
 const paint=()=>{
  const l=set[pick],names=l.items.map(k=>PIECES[k][0]).join(' and ');
  out.innerHTML=`<div class="thumbs" role="group" aria-label="Your looks">${set.map((x,i)=>`<button type="button" class="thumb" data-look="${i}" aria-pressed="${i===pick}"><img src="${photo(x)}" alt=""><span>Look ${i+1}</span></button>`).join('')}</div><div class="look"><img class="photo scene" src="${photo(l)}" alt="Model wearing look ${pick+1}: ${esc(names)} with the TECH SHELL JACKET"><div><h2>${OCCASIONS[occ]} · Look ${pick+1}</h2><p>${esc(l.text)}</p>${rows(l.items)}<p class="hint">Shoes, bags and accessories are shown for styling only.</p></div></div>`;
 };
 out.onclick=async e=>{const b=e.target.closest('[data-look]');if(!b||busy||!set)return;pick=+b.dataset.look;paint();out.querySelector(`[data-look="${pick}"]`).focus();log('AI_LOOK_VIEW',{item:set[pick].code});};
 async function run(){
  if(busy)return;
  if(who<0||occ<0){need.textContent='Please choose who the look is for and an occasion.';return;}
  const req=current=uid(),next=AI_LOOKS[who][OCCASIONS[occ]],t=Date.now();
  busy=true;set=null;gen.disabled=true;gen.textContent='Generating…';
  out.innerHTML='<div class="wait"><span class="spin" aria-hidden="true"></span><span>Generating your looks…</span></div>';
  log('AI_STYLE_CLICK',{item:next[0].code,req});
  try{
   await wait(1600);
   if(fail==='style'&&!studio.failed){studio.failed=true;throw new Error('test failure');}
   if(req!==current)return;
   set=next;pick=0;paint();
   await loaded(out);
   window.studyWait&&window.studyWait(Date.now()-t);
   log('AI_STYLE_SUCCESS',{item:set[0].code,req,visible:'#out .look'});
   gen.textContent='Generate again';
  }catch{
   set=null;
   out.innerHTML='<p class="err" role="alert">The look could not be generated. Please choose Retry.</p>';
   gen.textContent='Retry';
   window.studyWait&&window.studyWait(Date.now()-t);
   log('AI_STYLE_ERROR',{item:next[0].code,req,error:true,feature:'AI_STYLE_SUCCESS'});
  }finally{busy=false;gen.disabled=false;}
 }
 gen.onclick=run;draw();
}

/* ---------- Ask AI ---------- */
function ask(){
 let busy=false;
 view.innerHTML='<p class="kicker">MAISON AVELUNE</p><h1>Ask AI</h1><p>Choose a question below to receive product assistance.</p><div class="panel"><div class="qs" id="qs">'+ANSWERS.map((t,i)=>`<button type="button" data-q="${i}">${esc(t.q)}</button>`).join('')+'</div><div id="out" aria-live="polite"></div></div>';
 const qs=document.getElementById('qs'),out=document.getElementById('out');
 const lock=on=>{busy=on;qs.querySelectorAll('button').forEach(b=>b.disabled=on);};
 async function answer(i){
  if(busy)return;
  const t=ANSWERS[i],req=uid(),t0=Date.now();
  lock(true);
  out.innerHTML=`<div class="answer"><p class="q">${esc(t.q)}</p><p class="a"><span class="spin" style="display:inline-block" aria-hidden="true"></span></p></div>`;
  const a=out.querySelector('.a');
  log('AI_ASK_CLICK',{item:t.id,req});
  try{
   await wait(700);
   if(fail==='ask'&&!ask.failed){ask.failed=true;throw new Error('test failure');}
   if(!t.a)throw new Error('empty');
   window.studyWait&&window.studyWait(Date.now()-t0);
   a.textContent='';
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)a.textContent=t.a;
   else for(const w of t.a.split(/(\s+)/)){a.textContent+=w;await wait(w.trim()?26:6);}
   const box=document.createElement('div');
   box.innerHTML=t.src.map(([l,h])=>`<a href="${window.carryVersion(h)}">See ${esc(l)}</a>`).join('');
   a.after(box);
   if(a.textContent!==t.a)throw new Error('incomplete');
   log('AI_ASK_SUCCESS',{item:t.id,req,visible:'#out .a'});
  }catch{
   out.innerHTML=`<p class="err" role="alert">The answer could not be shown.</p><button type="button" class="go" id="again" style="margin-top:12px">Retry</button>`;
   document.getElementById('again').onclick=()=>answer(i);
   log('AI_ASK_ERROR',{item:t.id,req,error:true,feature:'AI_ASK_SUCCESS'});
  }finally{lock(false);}
 }
 qs.onclick=e=>{const b=e.target.closest('[data-q]');if(b)answer(+b.dataset.q);};
}

const pages={styling,studio,ask};
function render(){
 const name=location.hash.slice(1);
 const allowed=v==='a'?['styling','studio','ask']:v==='b'?['styling']:[];
 if(!allowed.includes(name)){location.replace(window.carryVersion('passport/index.html'));return;}
 pages[name]();scrollTo(0,0);
}
addEventListener('hashchange',render);
render();
})();
