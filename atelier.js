(() => {
'use strict';
const $=id=>document.getElementById(id);
const key='my-brand-world-service-v1';
const people=['Woman','Man'];
const poses=['Front','Side','Back'];
const looks=[
 {name:'Everyday walk',pieces:'White layer · jeans',reason:'A white layer lifts mint green; jeans ease the jacket. Good for a walk or a weekend out.'},
 {name:'Gallery afternoon',pieces:'Cream layer · wide-leg trousers',reason:'Cream keeps the palette soft; wide-leg trousers answer the jacket volume. For a gallery or a daytime gathering.'},
 {name:'Night contrast',pieces:['Dark layer · black skirt','Dark layer · black trousers'],reason:'Dark bottoms hold the mint jacket and keep colour count low so the jacket stays the focus.'}
];
const validAvatar=n=>Number.isInteger(n)&&n>=0&&n<people.length;
const validLook=n=>Number.isInteger(n)&&n>=0&&n<looks.length;
const validPose=n=>Number.isInteger(n)&&n>=0&&n<poses.length;
const photoKey='my-brand-world-service-photo-v1';
const measures=[{id:'bustInput',key:'bust',label:'Bust',min:50,max:160,unit:'cm'},{id:'waistInput',key:'waist',label:'Waist',min:45,max:150,unit:'cm'},{id:'hipInput',key:'hip',label:'Hip',min:60,max:170,unit:'cm'},{id:'heightInput',key:'height',label:'Height',min:120,max:230,unit:'cm'},{id:'weightInput',key:'weight',label:'Weight',min:30,max:200,unit:'kg'}];
let raw={};try{raw=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
const cleanBody=b=>{const out={};for(const m of measures){const n=Number(b&&b[m.key]);out[m.key]=Number.isFinite(n)&&n>=m.min&&n<=m.max?String(Math.round(n*10)/10):'';}return out;};
let storedPhoto='';try{storedPhoto=localStorage.getItem(photoKey)||'';}catch{}
const state={avatar:validAvatar(raw.avatar)?raw.avatar:0,styleGender:validAvatar(raw.styleGender)?raw.styleGender:(validAvatar(raw.avatar)?raw.avatar:0),look:validLook(raw.look)?raw.look:0,pose:validPose(raw.pose)?raw.pose:0,usePhoto:raw.usePhoto===true&&!!storedPhoto,photo:storedPhoto,query:typeof raw.query==='string'?raw.query.slice(0,80):'',pick:Number.isInteger(raw.pick)?raw.pick:0,name:typeof raw.name==='string'?raw.name.slice(0,24):'',body:cleanBody(raw.body),saved:Array.isArray(raw.saved)?raw.saved.filter(x=>x&&typeof x.title==='string').slice(0,15):[],community:Array.isArray(raw.community)?raw.community.filter(x=>x&&typeof x.note==='string').slice(0,15):[]};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art=(a,l,p)=>`assets/avatar-${a}-${l}-${p}.webp`;
const infoOnly=document.documentElement.dataset.version==='dpp';
const ownPhoto=()=>!infoOnly&&state.usePhoto&&!!state.photo;
const piecesOf=i=>Array.isArray(looks[i].pieces)?looks[i].pieces[state.avatar]:looks[i].pieces;
const ownedJacket={name:'TECH SHELL JACKET',kind:'own',kindLabel:'Owned',image:'assets/details/front.webp',buy:'Owned · Sage Green · retail $2,400',href:'passport/index.html',hrefLabel:'Open digital passport'};
function pieceVisual(item){return item.image?`<img src="${item.image}" alt="">`:`<span class="swatch">${esc(item.name)}</span>`;}


/* Fixed looks, the same for every visitor: nothing is generated or personalised. */
const presetLooks=[
 [
  {title:'City',summary:'The ivory and cobalt zip-neck picks up the blue inside the jacket, and the graphite bootcut gives a long, clean line below it.',items:['w-zipneck','w-bootcut']},
  {title:'Trail',summary:'The oxblood vest adds a warm layer under the shell, and the espresso leggings keep the legs free on a climb.',items:['w-vest','w-leggings']},
  {title:'Weekend',summary:'The ivory training jacket works as a light mid-layer, and the wrap skort keeps the look bright and easy.',items:['w-jacket','w-skort']}
 ],[
  {title:'City',summary:'The black camp-collar shirt sharpens the sage green, and the stone trousers sit close to the jacket in tone.',items:['shirt','trousers']},
  {title:'Trail',summary:'The ivory zip top stays light under the shell, and the graphite shorts repeat its cobalt panels.',items:['top','shorts']},
  {title:'Weekend',summary:'The charcoal vest layers under the open jacket, and the navy bermudas echo its pockets and piping.',items:['vest','bermuda']}
 ]
];
const brandPieces={shirt:['Black Camp-Collar Shirt','$1,150'],bermuda:['Navy Cargo Bermuda','$1,280'],vest:['Charcoal Utility Vest','$1,450'],top:['Ivory Zip Top','$980'],shorts:['Graphite Trail Shorts','$890'],trousers:['Stone Convertible Trousers','$1,650'],'w-bootcut':['Graphite Soft-Bootcut Trousers','$1,250'],'w-leggings':['Espresso 7/8 Leggings','$850'],'w-zipneck':['Ivory Cobalt Zip-Neck','$980'],'w-jacket':['Ivory Lilac Training Jacket','$1,850'],'w-skort':['Ivory Technical Skort','$1,080'],'w-vest':['Oxblood Technical Vest','$1,380']};
const lookPhoto=l=>`<img class="look-photo" src="assets/looks/${state.styleGender===0?'female':'male'}-${l.title.toLowerCase()}.webp" alt="${esc(l.title)} look">`;
function currentSet(){return {theme:'Same brand',avatar:state.styleGender,looks:presetLooks[state.styleGender]};}
function currentOutfit(){const set=currentSet();if(!set)return null;return set.looks[validPick(state.pick,set)?state.pick:0];}
function validPick(n,set){return Number.isInteger(n)&&n>=0&&set&&n<set.looks.length;}
function persist(){const {photo,...rest}=state;try{localStorage.setItem(key,JSON.stringify(rest));}catch{toast('This browser cannot save. Changes may be lost when you leave.');}}
function savePhoto(data){try{if(data)localStorage.setItem(photoKey,data);else localStorage.removeItem(photoKey);return true;}catch{toast('The photo is too large for this browser to store.');return false;}}
function measureLine(){const b=state.body;const parts=[];if(b.height)parts.push(`Height ${b.height} cm`);if(b.weight)parts.push(`Weight ${b.weight} kg`);if(b.bust||b.waist||b.hip)parts.push(`Bust / waist / hip ${[b.bust,b.waist,b.hip].map(v=>v||'—').join(' / ')}`);return parts.join(' · ');}
let toastTimer;function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2800);}
function syncAvatar(){
 const img=$('avatarArt');
 const own=ownPhoto();
 const femalePoses=['assets/avatar-female.png','assets/avatar-female-side.png','assets/avatar-female-back.png'];
 const malePoses=['assets/avatar-male.png','assets/avatar-male-side.png','assets/avatar-male-back.png'];
 const src=infoOnly?femalePoses[0]:(own?state.photo:(state.avatar===0?femalePoses[state.pose]:malePoses[state.pose]));
 img.style.transform='';
 if(img.getAttribute('src')!==src)img.src=src;
 img.alt=own?'Uploaded photo':`${infoOnly||state.avatar===0?'Woman':'Man'} avatar, ${infoOnly?'front':poses[state.pose].toLowerCase()}, wearing the TECH SHELL JACKET`;
 $('poseChoices').hidden=own;$('poseDivider').hidden=own;
 document.querySelectorAll('[data-pose]').forEach(btn=>{const on=Number(btn.dataset.pose)===state.pose;btn.classList.toggle('selected',on);btn.setAttribute('aria-pressed',String(on));});
 document.querySelectorAll('[data-look]').forEach(btn=>{const on=Number(btn.dataset.look)===state.look;btn.classList.toggle('selected',on);btn.setAttribute('aria-pressed',String(on));const thumb=btn.querySelector('img');const s=art(state.avatar,Number(btn.dataset.look),0);if(thumb&&thumb.getAttribute('src')!==s)thumb.src=s;});
 const line=infoOnly?'':measureLine();const chip=$('measureChip');chip.hidden=!line;chip.textContent=line;
}
function render(){
 const face=ownPhoto()?state.photo:(state.avatar===0?'assets/avatar-face-female.png':'assets/avatar-face-male.png');$('profileFace').src=face;$('profileFace').classList.toggle('own-face',ownPhoto());
 const set=currentSet();const outfit=currentOutfit();
 if($('savedCount'))$('savedCount').textContent=`${state.saved.length} saved`;
 if($('styleGender'))$('styleGender').innerHTML=[['Woman',0],['Man',1]].map(([label,i])=>`<button type="button" data-style-gender="${i}" class="theme-chip ${i===state.styleGender?'selected':''}" aria-pressed="${i===state.styleGender}">${label}</button>`).join('');
 const cur=validPick(state.pick,set)?state.pick:0,lk=set.looks[cur];
 const brandRow=(img,name,price,href)=>`<a class="info-row" href="${href}"><img src="${img}" alt=""><span><strong>${name}</strong><small>${price}</small></span><em aria-hidden="true">→</em></a>`;
 if($('outfitThumbs'))$('outfitThumbs').innerHTML=`<button type="button" class="feature-photo" data-pick="${cur}" aria-label="Enlarge the ${esc(lk.title)} look">${lookPhoto(lk)}</button><div class="feature-info"><div class="theme-chips" role="group" aria-label="Choose a look">${set.looks.map((l,i)=>`<button type="button" class="theme-chip ${i===cur?'selected':''}" data-show="${i}" aria-pressed="${i===cur}">${esc(l.title)}</button>`).join('')}</div><p>${esc(lk.summary)}</p>${brandRow('assets/details/front.webp','TECH SHELL JACKET','$2,400','passport/index.html')}${lk.items.map(k=>brandRow(`assets/brand/${k}.png`,brandPieces[k][0],brandPieces[k][1],`brand/${k}.html`)).join('')}</div>`;
 const mine=state.photo?`<button data-avatar="mine" class="quick-avatar ${ownPhoto()?'selected':''}" aria-pressed="${ownPhoto()}" aria-label="My photo"><img class="own-face" src="${state.photo}" alt=""></button>`:'';$('avatarQuickChoices').innerHTML=people.map((p,i)=>`<button data-avatar="${i}" class="quick-avatar ${!ownPhoto()&&i===state.avatar?'selected':''}" aria-pressed="${!ownPhoto()&&i===state.avatar}" aria-label="${p}"><img src="${i===0?'assets/avatar-face-female.png':'assets/avatar-face-male.png'}" alt=""></button>`).join('')+mine;
 $('poseChoices').innerHTML=poses.map((p,i)=>`<button type="button" data-pose="${i}" class="pose-option ${i===state.pose?'selected':''}" aria-pressed="${i===state.pose}">${p}</button>`).join('');
 $('avatarChoices').innerHTML=people.map((p,i)=>`<button data-avatar="${i}" class="quick-avatar ${i===state.avatar?'selected':''}" aria-pressed="${i===state.avatar}"><img src="${i===0?'assets/avatar-female.png':'assets/avatar-male.png'}" alt=""><span>${p}</span></button>`).join('');
 syncAvatar();
}
function saveLook(title,index){const set=currentSet();const i=validPick(index,set)?index:(validPick(state.pick,set)?state.pick:0);const look=set.looks[i];const text=String(title||look.title).trim().slice(0,36);if(!text){toast('Give this look a name first.');return;}state.saved.unshift({title:text,look:look.title,theme:set.theme,query:set.query||state.query,avatar:people[state.styleGender],avatarId:state.styleGender,image:'',pieces:look.items.map(k=>brandPieces[k][0]).join(' · ')});state.saved=state.saved.slice(0,15);persist();render();toast(`Saved “${look.title}” to your lookbook`);}
const headings={passport:'PRODUCT PASSPORT / 001',style:'SAME-BRAND STYLING',archive:'DESIGN DETAILS',create:'SAME BRAND',future:'NEXT CHAPTER',about:'ABOUT THIS EXPERIENCE'};
function openFeature(which){
 if(which==='passport'){location.href=window.carryVersion('passport/index.html');return;}
 if(which==='future'){location.href=window.carryVersion('resale/index.html');return;}
 let html='';$('featureDialog').classList.remove('style-view');
 if(which==='archive')html=`<h2>Design details.</h2><p class="muted">Four views of this TECH SHELL JACKET.</p><div class="gallery detail-gallery">${[['front.webp','Front'],['side-left.webp','Left'],['side-right.webp','Right'],['back.webp','Back']].map(([file,label])=>`<figure><img src="assets/details/${file}" alt="Jacket ${label}"><figcaption>${label}</figcaption></figure>`).join('')}</div>`;
 if(which==='style'){
  const set=currentSet(),i=validPick(state.pick,set)?state.pick:0,look=set.looks[i],n=set.looks.length;
  const row=(img,name,sub,href)=>`<a class="brow" href="${href}"><img src="${img}" alt=""><span><strong>${name}</strong><small>${sub}</small></span><em>View passport →</em></a>`;
  html=`<div class="style-layout"><figure class="look-hero">${lookPhoto(look)}</figure><div class="style-side"><h2>${esc(look.title)} · Look ${i+1} / ${n}</h2><p class="muted">${esc(look.summary)}</p>${row('assets/details/front.webp','TECH SHELL JACKET','Your jacket · $2,400','passport/index.html')}${look.items.map(k=>row(`assets/brand/${k}.png`,brandPieces[k][0],brandPieces[k][1],`brand/${k}.html`)).join('')}<div class="ai-actions"><button type="button" class="solid-button" data-save-index="${i}">Save this look</button><button type="button" class="text-button" data-pick="${(i+n-1)%n}">← Previous</button><button type="button" class="text-button" data-pick="${(i+1)%n}">Next →</button></div><p class="fine">Selected by the Maison Avelune styling team. Clothing by Maison Avelune.</p></div></div>`;$('featureDialog').classList.add('style-view');
 }
 if(which==='create')html=`<h2>My lookbook</h2><p class="muted">Keep the wears you like for next time.</p>${state.saved.length?state.saved.map((s,i)=>`<article class="saved-card"><img src="${esc(s.image||'assets/details/front.webp')}" alt="Saved look"><div><h3>${esc(s.title)}</h3><p>${s.theme?`${esc(s.theme)} · `:''}${esc(s.pieces||s.look||'')} · ${esc(people[validAvatar(s.avatarId)?s.avatarId:0])}</p></div><button class="text-button" data-restore="${i}">Wear this ↗</button></article>`).join(''):'<p>Nothing saved yet. Choose a look, then tap Save this look.</p>'}<p class="fine">The last 15 looks stay in this browser.</p>`;
 if(which==='about')html=`<h2>One jacket, more ways to wear it.</h2><p>This is an interaction study built around your TECH SHELL JACKET. In the centre you can switch the woman or man preset, or use a photo you upload. The windows lead to product notes, styling, design details, same-brand pieces, and the passport record.</p><p>The jacket film is from your upload. Styling images are photographic previews and may differ from the original piece.</p><p class="fine">Open digital passport goes to the full Digital Product Passport site, with details on their own pages. Ask AI cites those records with source links, and says when something is not on file. Photos, measurements, and saved looks stay in this browser.</p>`;
 if(!html)return;$('dialogMeta').textContent=headings[which];$('featureContent').innerHTML=html;if(!$('featureDialog').open)$('featureDialog').showModal();
}
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-open]');if(open)openFeature(open.dataset.open);
 const choice=e.target.closest('[data-look]');if(choice){state.look=Number(choice.dataset.look);$('styleFeedback').textContent='';persist();render();}
 const avatar=e.target.closest('[data-avatar]');if(avatar&&!infoOnly){if(avatar.dataset.avatar==='mine')state.usePhoto=true;else{state.usePhoto=false;state.avatar=Number(avatar.dataset.avatar);}persist();render();}
 const pose=e.target.closest('[data-pose]');if(pose&&!infoOnly){state.pose=Number(pose.dataset.pose);persist();render();}
 const saveIdx=e.target.closest('[data-save-index]');if(saveIdx)saveLook(undefined,Number(saveIdx.dataset.saveIndex));
 const styleGender=e.target.closest('[data-style-gender]');if(styleGender){state.styleGender=Number(styleGender.dataset.styleGender);state.pick=0;persist();render();if($('featureDialog').open)openFeature('style');}
 const show=e.target.closest('[data-show]');if(show){state.pick=Number(show.dataset.show);persist();render();document.querySelector(`[data-show="${state.pick}"]`).focus();}
 const pick=e.target.closest('[data-pick]');if(pick){const inDialog=!!pick.closest('#featureDialog');state.pick=Number(pick.dataset.pick);persist();render();openFeature('style');const card=$(`lookCard${state.pick}`);if(card&&inDialog)card.scrollIntoView({block:'start'});else $('featureContent').scrollTop=0;}
 const saved=e.target.closest('[data-restore]');if(saved){const entry=state.saved[Number(saved.dataset.restore)];if(entry){if(validAvatar(entry.avatarId))state.styleGender=entry.avatarId;if(typeof entry.query==='string')state.query=entry.query.slice(0,80);state.pick=Math.max(0,currentSet().looks.findIndex(l=>l.title===entry.look));persist();render();$('featureDialog').close();toast('This look is back on');}}
});
if($('saveLookBtn'))$('saveLookBtn').onclick=()=>saveLook();
let pendingPhoto;
function showPreview(src){const preview=$('photoPreview');preview.hidden=!src;preview.src=src||'';$('clearPhoto').hidden=!src;}
function editAvatar(){pendingPhoto=undefined;for(const m of measures)$(m.id).value=state.body[m.key]||'';showPreview(state.photo);$('avatarDialog').showModal();}
function readPhoto(file){return new Promise((resolve,reject)=>{const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{const max=900;const scale=Math.min(1,max/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);resolve(canvas.toDataURL('image/jpeg',0.82));};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('read'));};img.src=url;});}
if(!infoOnly){$('profileBtn').onclick=editAvatar;$('editAvatarBtn').onclick=editAvatar;}
$('photoInput').addEventListener('change',async()=>{const file=$('photoInput').files&&$('photoInput').files[0];$('photoInput').value='';if(!file)return;if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type)){toast('Please upload a JPG, PNG, WEBP, or GIF.');return;}if(file.size>12*1024*1024){toast('Please keep the image under 12 MB.');return;}try{pendingPhoto=await readPhoto(file);showPreview(pendingPhoto);}catch{toast('This image could not be read.');}});
$('clearPhoto').onclick=()=>{pendingPhoto=null;showPreview('');};
$('confirmAvatar').onclick=()=>{const body={};for(const m of measures){const text=$(m.id).value.trim();if(!text){body[m.key]='';continue;}const n=Number(text);if(!Number.isFinite(n)||n<m.min||n>m.max){toast(`${m.label} should be ${m.min}–${m.max} ${m.unit}.`);$(m.id).focus();return;}body[m.key]=String(Math.round(n*10)/10);}if(pendingPhoto===null){if(!savePhoto(''))return;state.photo='';state.usePhoto=false;}else if(typeof pendingPhoto==='string'){if(!savePhoto(pendingPhoto))return;state.photo=pendingPhoto;state.usePhoto=true;}state.body=body;pendingPhoto=undefined;persist();render();$('avatarDialog').close();toast('Avatar saved');};
$('closeAvatar').onclick=()=>$('avatarDialog').close();$('closeFeature').onclick=()=>$('featureDialog').close();
for(const id of ['featureDialog','avatarDialog'])$(id).addEventListener('click',e=>{if(e.target===$(id))$(id).close();});
const video=$('jacketVideo');$('videoToggle').onclick=()=>{if(video.paused)video.play().catch(()=>toast('Tap the video to play again'));else video.pause();};
function videoLabel(){$('videoToggle').textContent=video.paused?'▶':'Ⅱ';$('videoToggle').setAttribute('aria-label',video.paused?'Play item video':'Pause item video');}
video.addEventListener('play',videoLabel);video.addEventListener('pause',videoLabel);
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)video.pause();
render();
})();
