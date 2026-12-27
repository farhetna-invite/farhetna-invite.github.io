window.FhDrafts=(()=>{
const key='da3wati2',prefix='fh.wedding.v1.',valid=k=>/^[a-z0-9]{1,32}$/.test(k||'')&&!['bdy','bdn','sbg','sbb','ssg','ssb','rbw','rbm'].includes(k);
function read(k=key){try{const d=JSON.parse(localStorage.getItem(k));return d&&valid(d.tpl)?d:null}catch{return null}}
function useful(d){return d&&[d.groom,d.bride,d.date,d.venue,d.wa,d.photos?.hero,d.photos?.album?.length].some(Boolean)}
const en=()=>document.documentElement.lang==='en'||document.documentElement.classList.contains('lang-en')||new URLSearchParams(location.search).get('lang')==='en';
const t=(a,b)=>en()?b:a;
function el(tag,txt){const n=document.createElement(tag);if(txt)n.textContent=txt;return n}
let pending=false;
function activate(d){
 try{
 const old=read();if(old&&old.tpl!==d.tpl&&useful(old))localStorage.setItem(prefix+old.tpl,JSON.stringify(old));
 localStorage.setItem(key,JSON.stringify(d));localStorage.removeItem(prefix+d.tpl);
 sessionStorage.removeItem('farhetna_preview');sessionStorage.removeItem('farhetna_lead_ph');sessionStorage.setItem('wz_step','s1');
 return true
 }catch{alert(t('تعذّر حفظ المسودة. راجعي مساحة المتصفح.','Could not save. Check browser storage.'));return false}
}
function choose(k,inside=false){
 const old=read();if(!valid(k)||k===old?.tpl)return false;
 const saved=read(prefix+k);
 function go(d){if(!activate(d))return;pending=true;if(inside)location.assign('studio.html?draft='+Date.now()+(en()?'&lang=en':'')+'#t='+k);else location.reload()}
 if(saved?.tpl===k){go(saved);return true}
 if(!useful(old))return false;
 pending=true;
 const box=el('dialog');box.className='fhChoice';box.dir=en()?'ltr':'rtl';box.setAttribute('aria-labelledby','fhQuestion');
 const title=el('h2',t('تحبي تجرّبي التصميم الجديد بنفس بياناتك؟','Use your details in this design?'));title.id='fhQuestion';
 box.append(title,el('p',t('مسودة التصميم الأول هتفضل محفوظة على المتصفح ده.','Your previous design stays saved in this browser.')));
 function option(a,b,fn){const btn=el('button',t(a,b));btn.type='button';btn.onclick=fn;box.append(btn)}
 option('أيوه، بنفس البيانات','Use my details',()=>{const copy={tpl:k};for(const f of 'groom bride kind date time venue addr map wa program notes gift story pBride pGroom brideEn groomEn venueEn dressNote dressEn dressLadies dressGents ipay ipayName ipayLink invLang langAuto photos dress intro closing'.split(' '))if(old[f]!=null)copy[f]=old[f];go(copy)});
 option('ابدأي من جديد','Start fresh',()=>go({tpl:k,groom:'',bride:'',date:'',time:'',venue:'',addr:'',map:'',wa:''}));
 function cancel(){if(inside){pending=false;box.close();box.remove()}else location.replace('/#designs')}
 option('رجوع','Back',cancel);box.oncancel=e=>{e.preventDefault();cancel()};document.body.append(box);box.showModal();return true
}
function render(){
 const root=document.getElementById('fhResume');if(!root)return;
 root.replaceChildren();root.hidden=true;
 const list=new Map(),current=read();
 if(useful(current))list.set(current.tpl,current);
 try{for(const id of Object.keys(localStorage))if(id.startsWith(prefix)){const d=read(id);if(useful(d)&&!list.has(d.tpl))list.set(d.tpl,d)}}catch{}
 const links=Array.from(document.querySelectorAll('a.dc-ord'));
 for(const [k,d] of list){
 const link=links.find(a=>['#t='+k,'#cd='+k].includes(a.hash));if(!link)continue;
 const label=link.dataset.design||k;
 const resume=el('button');resume.type='button';
 const img=link.closest('article')?.querySelector('img'),src=img?.dataset.dsrc||img?.currentSrc||img?.src;
 if(src){const pic=el('img');pic.src=src;pic.alt='';resume.append(pic)}
 resume.onclick=()=>{const latest=read();const next=latest?.tpl===k?latest:read(prefix+k);if(!next){render();return}if(activate(next))location.href='studio.html?v=drafts1'+(en()?'&lang=en':'')};
 if(root.hidden){
 root.hidden=false;resume.className='cta';resume.append(t('كمّلي تصميم دعوتك','Continue designing'));resume.setAttribute('aria-label',resume.textContent+' · '+label);root.append(resume);
 const browse=el('a',t('شوفي تصميمات تانية','Explore other designs'));browse.href='#designs';root.append(browse)
 }else{
 let more=root.querySelector('details');if(!more){more=el('details');more.append(el('summary',t('مسوداتك السابقة','Previous drafts')));root.append(more)}
 resume.append(label);more.append(resume)
 }
 }
 const start=document.getElementById('fhStart');if(start)start.hidden=!root.hidden;
}
if(document.getElementById('fhResume')){render();addEventListener('pageshow',render);addEventListener('storage',render);new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}
return {save(d){const active=read();if(active&&active.tpl!==d.tpl&&valid(d.tpl)&&read(prefix+d.tpl)){localStorage.setItem(prefix+d.tpl,JSON.stringify(d));return}localStorage.setItem(key,JSON.stringify(d))},choose,get pending(){return pending},clear(){const d=read();if(d)localStorage.removeItem(prefix+d.tpl)}}
})();