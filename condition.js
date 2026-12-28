/* Version switch. a = informational DPP, b = service-enabled DPP (default), dpp = passport-only.
   Open index.html?v=a or index.html#a. The choice is carried to every page and back. */
(() => {
 const ok=x=>x==='a'||x==='b'||x==='dpp'?x:'';
 let kept='';try{kept=sessionStorage.getItem('dpp-version')||'';}catch{}
 const read=()=>ok(new URLSearchParams(location.search).get('v'))||ok(location.hash.slice(1));
 const fromRef=()=>{try{return ok(new URL(document.referrer).searchParams.get('v'));}catch{return '';}};
 let v=read()||fromRef()||ok(kept)||(/\/passport(\/|$)/.test(location.pathname)?'dpp':'b');
 const apply=()=>{try{sessionStorage.setItem('dpp-version',v);}catch{}document.documentElement.dataset.version=v;};
 apply();
 if(v==='dpp'){
  const path=location.pathname;
  const nested=/\/(?:passport|brand|resale|styling)(?:\/|$)/.test(path);
  const home=/(?:^|\/)index\.html$/.test(path)||/\/$/.test(path);
  if(home&&!nested){location.replace(path.replace(/index\.html$/,'')+'passport/index.html?v=dpp');return;}
 }
 addEventListener('hashchange',()=>{const n=ok(location.hash.slice(1));if(n){v=n;apply();stamp();}});
 const carry=href=>{if(!href||/^(#|[a-z]+:|\/\/)/i.test(href))return href;const [path,hash]=href.split('#');return path.split('?')[0]+'?v='+v+(hash?'#'+hash:'');};
 const stamp=()=>document.querySelectorAll('a[href]').forEach(a=>a.setAttribute('href',carry(a.getAttribute('href'))));
 window.carryVersion=carry;
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)a.setAttribute('href',carry(a.getAttribute('href')));},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stamp);else stamp();
})();
