/* INFO shows nothing here. SERVICE shows three services. AI shows the same three plus two AI features. */
(() => {
 const v=window.STUDY.v,host=document.getElementById('services');
 const link=(href,label)=>`<a href="${href}" class="nav-btn">${label}</a>`;
 let html='';
 if(v==='b'||v==='a')html+=`<h2 class="section-title">My Product Services</h2><p class="section-text">Explore additional resources designed to help you use, maintain and manage your Maison Avelune jacket.</p><nav class="main-nav" aria-label="Product services">${link('../resale/index.html','Resale')}${link('../services.html#styling','Same-Brand Styling')}${link('../brand/index.html','Same-Brand Recommendations')}</nav>`;
 if(v==='a')html+=`<h2 class="section-title">Additional Assistance</h2><p class="section-text">Select your styling options and view a look, or choose a question about your jacket.</p><nav class="main-nav" aria-label="Additional assistance">${link('../services.html#studio','AI Styling Studio')}${link('../services.html#ask','Ask AI')}</nav>`;
 host.innerHTML=html;
})();
