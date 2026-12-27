(()=>{
const sec=document.getElementById('designs'),grid=document.getElementById('dzGrid'),more=document.getElementById('dzMore'),cards=[...grid.children];
const $=id=>document.getElementById(id), en=()=>document.documentElement.classList.contains('lang-en')||document.documentElement.lang==='en',t=(a,b)=>en()?b:a;
cards.forEach((c,i)=>{if(!c.dataset.pick)c.dataset.pick='item-'+i;if(!c.dataset.look)c.dataset.look='';if(!c.dataset.hue)c.dataset.hue='';if(!c.dataset.opening)c.dataset.opening=''});
const id=c=>c.dataset.pick, name=c=>c.querySelector('h3').textContent.trim(), all=cards.map(id);
function read(k){try{return JSON.parse(localStorage.getItem('fh-'+k)||'[]').filter(x=>all.includes(x))}catch{return []}}
function save(k,a){try{localStorage.setItem('fh-'+k,JSON.stringify(a))}catch{}}
let fav=read('fav'),seen=read('seen'),mode='all',expanded=false;
const shared=[...new Set((new URLSearchParams(location.search).get('picks')||'').split(',').filter(x=>all.includes(x)))];
let custom=shared,quiz=false;
const publishedRanking={from:'2026-11-28',to:'2026-12-27',ids:['burgundy-bloom','velvet-letter','palace-gate','royal-lace']},approvedReviews=[];
const best=publishedRanking&&Date.parse(publishedRanking.to)>Date.now()-31*86400000?[...new Set(publishedRanking.ids.filter(v=>all.includes(v)))].slice(0,4):[];
function stories(){
 const picks=$('mostOrdered');picks.hidden=!best.length;
 if(best.length){
 picks.replaceChildren();
 const title=document.createElement('h3'),dates=document.createElement('p'),row=document.createElement('div');
 title.textContent=t('اختيارات عرايس فرحتنا','Farhetna brides’ picks');
 dates.textContent=t('الأكثر طلبًا من ٢٨ نوفمبر إلى ٢٧ ديسمبر ٢٠٢٦','Most ordered from 28 Nov to 27 Dec 2026');
 picks.append(title,dates,row);
 for(const key of best){
 const card=cards.find(c=>id(c)===key),link=card.querySelector('.dc-img').cloneNode(false),img=card.querySelector('.dc-img img').cloneNode();
 link.removeAttribute('class');link.removeAttribute('aria-label');img.src=img.dataset.dsrc||img.src;img.removeAttribute('data-dsrc');
 link.append(img,name(card));link.onclick=()=>save('seen',[key,...seen.filter(x=>x!==key)].slice(0,12));row.append(link)
 }
 }
 const root=$('realStories');root.replaceChildren();
 const entries=[{photo:3,text:'جربت وتحفه تسلم ايدك، دي تحفه هعيط بجد'},{photo:5,text:'حقيقي الانفتيشن جميله وانتم اسلوبكم جميل وحاجه يعني حلوه جداً شكراً جداً'},{photo:2,text:'كتير حلو البيبي يسلم يديكي عنجد بيجننن، شكرا كتير'},{photo:1,text:'يا حبيبتي انتي شكرا كتير يلك عنجد بيجنننن'}].concat(approvedReviews.filter(r=>r.verified&&r.consent&&r.text));
 root.hidden=!entries.length;
 if(entries.length){const heading=document.createElement('h2');heading.textContent=t('فرحتهم مع فرحتنا','Their Farhetna stories');root.append(heading);
 const rail=document.createElement('div');rail.className='reviewRail';rail.tabIndex=0;rail.setAttribute('aria-label',t('رسائل العرايس','Customer messages'));root.append(rail);
 for(const r of entries){
 const q=document.createElement(r.photo?'button':'blockquote');q.className='reviewShot';rail.append(q);
 if(!r.photo){q.textContent=r.text;continue}
 q.type='button';const img=new Image();img.alt=r.text;img.lang='ar';img.loading='lazy';img.src='/stories/review'+r.photo+'.webp';q.append(img);
 const label=document.createElement('span');label.textContent=(r.photo===5?t('إنستجرام','Instagram'):t('واتساب','WhatsApp'))+t(' · كبّري الرسالة',' · Enlarge');q.append(label);
 q.onclick=()=>{const dlg=document.createElement('dialog');dlg.className='reviewZoom';dlg.setAttribute('aria-label',label.textContent);const big=img.cloneNode();big.loading='eager';const close=document.createElement('button');close.type='button';close.textContent=t('إغلاق ×','Close ×');dlg.append(big,close);document.body.append(dlg);dlg.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();dlg.showModal()};
 }}
}
function reviewHref(){
 const consent=$('feedbackConsent').checked;
 const message=t('حابة أشارك تجربتي مع فرحتنا. ','I’d like to review Farhetna. ')+(consent?t('موافقة على نشر نص رأيي بدون اسمي أو صوري.','You may publish my review anonymously without photos.'):t('رأيي للفريق فقط، بدون نشر.','Private feedback only. Do not publish.'));
 $('reviewLink').href='https://wa.me/201004017383?text='+encodeURIComponent(message)
}
$('feedbackConsent').onchange=reviewHref;
const groups=[['all','الكل','All'],['edit','اختياراتنا','Our picks'],['fav','المفضلة','Saved'],['seen','شوفتيها قبل كده','Recently seen']];
if(best.length)groups.splice(1,0,['best','الأكثر طلبًا','Most ordered']);
const styles=['رومانسي','ملكي','دانتيل','ناعم','مختلف','كلاسيك'],stylesEn=['Romantic','Royal','Lace','Soft','Unique','Classic'];
const colors=['وردي','عاجي وذهبي','أخضر','نبيتي','أزرق وموف','دافئ'],colorsEn=['Blush','Ivory & gold','Green','Burgundy','Blue & lilac','Warm'];
const openings=['ظرف أو رسالة','فيونكة','أبواب','مفاجأة'],openEn=['Envelope or letter','Bow','Doors','Surprise'];
const toolbar=$('pickBar'),filter=$('pickStyle'),color=$('pickColor'),note=$('pickNote');
function opts(el,labels,title){const old=el.value;el.replaceChildren(new Option(title,''),...labels.map((v,i)=>new Option(v,i)));el.value=old}
function labels(){stories();reviewHref();
 opts(filter,en()?stylesEn:styles,t('الستايل','Style'));opts(color,en()?colorsEn:colors,t('اللون','Colour'));
 $('pickQuiz').textContent=t('✧ ساعديني أختار','✧ Find my style');$('pickShare').textContent=t('شاركي المفضلة','Share favourites');
 toolbar.replaceChildren();
 for(const [v,a,b] of [...groups,...(custom.length?[['custom',quiz?'ترشيحاتك':'اختيارات مشتركة',quiz?'Matches':'Shared']]:[])]){
 const btn=document.createElement('button');btn.textContent=t(a,b)+(v==='fav'?' · '+fav.length:'');btn.dataset.mode=v;
 btn.onclick=()=>{mode=v;filter.value=color.value='';expanded=false;paint()};toolbar.append(btn)}
 paint()
}
function paint(){
 const list={best,fav,seen,custom,edit:['blush-promise','sage-moon','the-music-box','the-lace-letter']}[mode]||all;
 const show=cards.filter(c=>list.includes(id(c))&&(!filter.value||c.dataset.look.includes(filter.value))&&(!color.value||c.dataset.hue===color.value)).sort((a,b)=>list.indexOf(id(a))-list.indexOf(id(b)));
 cards.forEach(c=>{const n=show.indexOf(c);c.hidden=n<0||(!expanded&&n>=12);c.style.order=n;c.style.setProperty('--i','0');c.classList.add('in');
 const heart=c.querySelector('.saveDesign'),on=fav.includes(id(c));heart.setAttribute('aria-pressed',on);heart.setAttribute('aria-label',(on?t('إزالة من المفضلة','Unsave'):t('إضافة للمفضلة','Save'))+' '+name(c));heart.textContent=on?'♥':'♡'});
 toolbar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 $('pickShare').hidden=!fav.length||mode!=='fav';
 more.hidden=show.length<=12||expanded;more.textContent=t('شوفي كل التصاميم','View all')+' ('+show.length.toLocaleString(en()?'en':'ar-EG')+')';
 note.textContent=show.length?'':mode==='fav'&&!fav.length?t('المسي القلب على أي تصميم عشان تحفظيه هنا.','Tap a heart to save a design.'):mode==='seen'&&!seen.length?t('افتحي أي دعوة وهتلاقيها هنا.','Open a sample to see it here.'):t('جربي لون أو ستايل تاني.','Try another colour or style.');
}
cards.forEach(c=>{const btn=document.createElement('button');btn.type='button';btn.className='saveDesign';c.append(btn);
 btn.onclick=()=>{let x=id(c);fav=fav.includes(x)?fav.filter(y=>x!==y):[x,...fav];save('fav',fav);labels();if(!c.hidden)btn.focus({preventScroll:true})};
 c.addEventListener('click',e=>{if(e.target.closest('a')){seen=[id(c),...seen.filter(v=>v!==id(c))].slice(0,12);save('seen',seen)}},true)
});
filter.onchange=color.onchange=()=>{expanded=false;paint()};
more.onclick=()=>{expanded=true;paint()};
$('pickShare').onclick=async()=>{let u=new URL('/',location.origin);u.searchParams.set('picks',fav.join(','));u.hash='designs';try{if(navigator.share)await navigator.share({url:u.href});else{await navigator.clipboard.writeText(u.href);note.textContent=t('اتنسخ رابط المفضلة','Link copied')}}catch(e){if(e.name!=='AbortError')prompt(t('انسخي الرابط','Copy this link'),u.href)}};
let dialog=$('pickDialog');
$('pickQuiz').onclick=()=>{let answers=[];
 function ask(i){
 let pane=$('pickQuestions');pane.replaceChildren();let h=document.createElement('h3');h.textContent=(i+1)+' / 3 · '+(en()?['Your style','Your colour','Your opening']:['أنهي ستايل بتحبيه؟','إيه لون فرحك؟','تحبي الدعوة تتفتح إزاي؟'])[i];pane.append(h);
 (en()?[stylesEn,colorsEn,openEn]:[styles,colors,openings])[i].forEach((label,n)=>{let b=document.createElement('button'),sample=cards.find(c=>c.dataset[['look','hue','opening'][i]].includes(String(n))&&c.querySelector('img'));if(sample){let img=sample.querySelector('img').cloneNode();img.alt='';img.loading='eager';b.append(img)}b.append(label);pane.append(b);
 b.onclick=()=>{answers[i]=String(n);if(i<2)return ask(i+1);
 const score=c=>4*Number(c.dataset.look.includes(answers[0]))+3*Number(c.dataset.hue===answers[1])+2*Number(c.dataset.opening===answers[2]);
 custom=[...cards].sort((a,b)=>score(b)-score(a)).slice(0,3).map(id);quiz=true;mode='custom';filter.value=color.value='';dialog.close();labels();toolbar.scrollIntoView({block:'center'})}})}
 ask(0);dialog.showModal()};
if(shared.length)mode='custom';
document.querySelectorAll('.fhReel a').forEach(a=>a.addEventListener('click',()=>{const x=a.getAttribute('aria-label');if(all.includes(x))save('seen',[x,...seen.filter(y=>y!==x)].slice(0,12))}));
labels();sec.querySelectorAll('.rv2').forEach(e=>e.classList.add('in'));
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
window.addEventListener('pageshow',()=>{fav=read('fav');seen=read('seen');labels()});
})();