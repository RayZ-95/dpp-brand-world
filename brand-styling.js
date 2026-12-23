/* Same-brand styling panel for version a. Version b uses atelier.js for the same panel. */
(() => {
'use strict';
const root=document.getElementById('brandOutfit');if(!root)return;
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
let avatar=0,pick=0;
const lookPhoto=l=>`<img class="look-photo" src="assets/looks/${avatar===0?'female':'male'}-${l.title.toLowerCase()}.webp" alt="${esc(l.title)} look">`;
function render(){
 const looks=presetLooks[avatar],lk=looks[pick];
 $('brandGender').innerHTML=['Woman','Man'].map((label,i)=>`<button type="button" data-brand-gender="${i}" class="theme-chip ${i===avatar?'selected':''}" aria-pressed="${i===avatar}">${label}</button>`).join('');
 const brandRow=(img,name,price,href)=>`<a class="info-row" href="${href}"><img src="${img}" alt=""><span><strong>${name}</strong><small>${price}</small></span><em aria-hidden="true">→</em></a>`;
 root.innerHTML=`<button type="button" class="feature-photo" data-brand-enlarge aria-label="Enlarge the ${esc(lk.title)} look">${lookPhoto(lk)}</button><div class="feature-info"><div class="theme-chips" role="group" aria-label="Choose a look">${looks.map((l,i)=>`<button type="button" class="theme-chip ${i===pick?'selected':''}" data-brand-show="${i}" aria-pressed="${i===pick}">${esc(l.title)}</button>`).join('')}</div><p>${esc(lk.summary)}</p>${brandRow('assets/details/front.webp','TECH SHELL JACKET','$2,400','passport/index.html')}${lk.items.map(k=>brandRow(`assets/brand/${k}.png`,brandPieces[k][0],brandPieces[k][1],`brand/${k}.html`)).join('')}</div>`;
}
function enlarge(){
 const lk=presetLooks[avatar][pick];
 const row=(img,name,sub,href)=>`<a class="brow" href="${href}"><img src="${img}" alt=""><span><strong>${name}</strong><small>${sub}</small></span><em>View passport →</em></a>`;
 $('featureDialog').classList.add('style-view');
 $('dialogMeta').textContent='SAME-BRAND STYLING';
 $('featureContent').innerHTML=`<div class="style-layout"><figure class="look-hero">${lookPhoto(lk)}</figure><div class="style-side"><h2>${esc(lk.title)} · Look ${pick+1} / 3</h2><p class="muted">${esc(lk.summary)}</p>${row('assets/details/front.webp','TECH SHELL JACKET','Your jacket · $2,400','passport/index.html')}${lk.items.map(k=>row(`assets/brand/${k}.png`,brandPieces[k][0],brandPieces[k][1],`brand/${k}.html`)).join('')}<p class="fine">Clothing by Maison Avelune.</p></div></div>`;
 if(!$('featureDialog').open)$('featureDialog').showModal();
}
document.addEventListener('click',e=>{
 const g=e.target.closest('[data-brand-gender]');if(g){avatar=Number(g.dataset.brandGender);pick=0;render();return;}
 const s=e.target.closest('[data-brand-show]');if(s){pick=Number(s.dataset.brandShow);render();root.querySelector(`[data-brand-show="${pick}"]`).focus();return;}
 if(e.target.closest('[data-brand-enlarge]'))enlarge();
});
render();
})();
