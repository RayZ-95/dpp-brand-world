/* INFO shows nothing here. SERVICE shows three services. AI shows the same three plus two AI features. */
(() => {
 const v=window.STUDY.v,host=document.getElementById('services');
 const pic=(...src)=>`<span class="pics">${src.map(s=>`<img src="../assets/${s}" alt="">`).join('')}</span>`;
 const card=(href,label,text,visual)=>`<a href="${href}" class="nav-btn">${visual}<strong>${label}</strong><small>${text}</small></a>`;
 const ico=d=>`<span class="ico big"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span>`;
 let html='';
 if(v==='b'||v==='a')html+=`<section class="glass"><h2>My Product Services</h2><p>Explore additional resources designed to help you use, maintain and manage your Maison Avelune jacket.</p><nav class="main-nav" aria-label="Product services">${card('../resale/index.html','Resale','Review options for reselling your jacket',pic('details/front.webp','resale/watch.png','resale/bag.png'))}${card('../services.html#styling','Brand-Curated Styling','Outfits selected by our styling team',pic('details/front.webp','brand/w-zipneck.png','brand/w-bootcut.png'))}${card('../brand/index.html','Same-Brand Recommendations','Complementary products for your jacket',pic('brand/vest.png','brand/w-jacket.png','brand/shorts.png'))}</nav></section>`;
 if(v==='a')html+=`<section class="glass"><h2>Additional Assistance</h2><p>Select your styling options and view a look, or choose a question about your jacket.</p><nav class="main-nav two" aria-label="Additional assistance">${card('../services.html#studio','AI Styling Studio','Choose your options and generate a look',ico('<path d="M12 4l1.800 5.200L19 11l-5.200 1.800L12 18l-1.800-5.200L5 11l5.200-1.800z"/><path d="M19 3v4M17 5h4M5 17v3M3.500 18.500h3"/>'))}${card('../services.html#ask','Ask AI','Choose a question and read the answer',ico('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'))}</nav></section>`;
 host.innerHTML=html;
})();
