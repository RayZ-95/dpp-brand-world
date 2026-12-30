/* Study route. dpp = INFO, b = SERVICE, a = AI.
   The version (?v=) and the study ID (?sid=) are read once and carried to every page. */
(() => {
 const okV=x=>x==='a'||x==='b'||x==='dpp'?x:'';
 const okS=x=>/^[A-Za-z0-9_-]{4,40}$/.test(x||'')?x:'';
 const get=k=>{try{return sessionStorage.getItem(k)||'';}catch{return '';}};
 const put=(k,x)=>{try{sessionStorage.setItem(k,x);return true;}catch{return false;}};
 const q=new URLSearchParams(location.search);
 const askedV=q.get('v');
 const v=askedV!==null?okV(askedV):okV(get('ma-v'));
 let sid=okS(q.get('sid'));
 /* A link with ?v= but no ID starts a new test session, unless this tab already has one for the same version. */
 if(!sid)sid=(get('ma-v')===v&&okS(get('ma-sid')))||'TEST-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const fail=/^TEST/.test(sid)?(q.get('fail')??get('ma-fail')):'';
 const stored=put('ma-v',v)&&put('ma-sid',sid)&&put('ma-fail',fail||'');
 document.documentElement.dataset.version=v||'none';
 window.STUDY={v,sid,fail:fail||'',stored,condition:{dpp:1,b:2,a:3}[v]||0,test:/^TEST/.test(sid)};
 const carry=href=>{
  if(!href||/^(#|[a-z]+:|\/\/)/i.test(href))return href;
  const [path,hash]=href.split('#');
  return path.split('?')[0]+'?v='+v+'&sid='+encodeURIComponent(sid)+(hash?'#'+hash:'');
 };
 window.carryVersion=carry;
 const stamp=()=>document.querySelectorAll('a[href]').forEach(a=>a.setAttribute('href',carry(a.getAttribute('href'))));
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)a.setAttribute('href',carry(a.getAttribute('href')));},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stamp);else stamp();
})();
