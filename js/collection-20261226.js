(()=>{
if(!document.getElementById('blush-cosmos'))document.getElementById('dzGrid').insertAdjacentHTML('afterbegin',"<article data-pick=\"blush-cosmos\" data-look=\"5\" data-hue=\"4\" data-opening=\"0\" id=\"blush-cosmos\" class=\"dc\" data-tier=\"350\" style=\"--i:0\">\n      <a class=\"dc-img bp-pair\" href=\"blush-cosmos/\" data-track=\"ViewContent\" data-design=\"Blush Cosmos\" aria-label=\"جربي دعوة Blush Cosmos\"><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"blush-cosmos/b578.webp\" style=\"object-fit:cover;height:100%;width:100%;background:#f3d3d6\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"blush-cosmos/9f1c.webp\" style=\"object-fit:cover;height:100%;width:100%;background:#f3d3d6\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"pv8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10 8.5v7l6-3.5z\"/></svg>شاهدي التصميم</span><span class=\"dc-new\">جديد</span></a>\n      <div class=\"dc-b\"><h3 dir=\"ltr\">Blush Cosmos</h3><p>ظرف بينك وختم شمع عاجي بورد الكوزموس والسيج</p><div class=\"dc-p\" data-fg><b>٣٥٠</b> جنيه</div><div class=\"dc-btns\"><a class=\"dc-try\" href=\"blush-cosmos/\" data-track=\"ViewContent\" data-design=\"Blush Cosmos\">جربي</a><a class=\"dc-ord\" href=\"try.html#t=bcs\" data-design=\"Blush Cosmos\" data-price=\"350\">اختاري التصميم ده</a></div></div>\n    </article>");
if(!document.getElementById('midnight-blush'))document.getElementById('dzGrid').insertAdjacentHTML('afterbegin',"<article data-pick=\"midnight-blush\" data-look=\"5\" data-hue=\"4\" data-opening=\"0\" id=\"midnight-blush\" class=\"dc\" data-tier=\"350\" style=\"--i:0\">\n      <a class=\"dc-img bp-pair\" href=\"midnight-blush/\" data-track=\"ViewContent\" data-design=\"Midnight Blush\" aria-label=\"جربي دعوة Midnight Blush\"><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"midnight-blush/b578.webp\" style=\"object-fit:cover;height:100%;width:100%;background:#2a0b14\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"midnight-blush/9f1c.webp\" style=\"object-fit:cover;height:100%;width:100%;background:#2a0b14\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"pv8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10 8.5v7l6-3.5z\"/></svg>شاهدي التصميم</span><span class=\"dc-new\">جديد</span></a>\n      <div class=\"dc-b\"><h3 dir=\"ltr\">Midnight Blush</h3><p>ظرف كحلي وختم شمع عاجي بورد اللافندر والروز</p><div class=\"dc-p\" data-fg><b>٣٥٠</b> جنيه</div><div class=\"dc-btns\"><a class=\"dc-try\" href=\"midnight-blush/\" data-track=\"ViewContent\" data-design=\"Midnight Blush\">جربي</a><a class=\"dc-ord\" href=\"try.html#t=mbl\" data-design=\"Midnight Blush\" data-price=\"350\">اختاري التصميم ده</a></div></div>\n    </article>");
if(!document.getElementById('maram-omar'))document.getElementById('dzGrid').insertAdjacentHTML('afterbegin',"<article data-pick=\"maram-omar\" data-look=\"5\" data-hue=\"4\" data-opening=\"0\" id=\"maram-omar\" class=\"dc\" data-tier=\"350\" style=\"--i:0\">\n      <a class=\"dc-img bp-pair\" href=\"maram-omar/?v=pnflow5\" data-track=\"ViewContent\" data-design=\"Pearl Noir\" aria-label=\"جربي دعوة Pearl Noir\"><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"maram-omar/ivory.webp\" style=\"object-fit:cover;height:100%;width:100%;background:#2a0b14\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"bp-device\" aria-hidden=\"true\"><img loading=\"lazy\" decoding=\"async\" src=\"maram-omar/folio.webp\" style=\"object-position:left;object-fit:cover;height:100%;width:100%;background:#2a0b14\" alt=\"\" width=\"650\" height=\"1154\"></span><span class=\"pv8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M10 8.5v7l6-3.5z\"/></svg>شاهدي التصميم</span><span class=\"dc-new\">جديد</span></a>\n      <div class=\"dc-b\"><h3 dir=\"ltr\">Pearl Noir</h3><p>ظرف دانتيل ولؤلؤ وصور بالأبيض والأسود ومفاجأة سكراتش</p><div class=\"dc-p\" data-fg><b>٣٥٠</b> جنيه</div><div class=\"dc-btns\"><a class=\"dc-try\" href=\"maram-omar/?v=pnflow5\" data-track=\"ViewContent\" data-design=\"Pearl Noir\">جربي</a><a class=\"dc-ord\" href=\"studio.html?v=pnflow5#t=pno\" data-design=\"Pearl Noir\" data-price=\"350\">اختاري التصميم ده</a></div></div>\n    </article>");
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
 for(const c of cards){
 if(!best.includes(id(c)))continue;
 let badge=c.querySelector('.topOrder');
 if(!badge){badge=document.createElement('span');badge.className='topOrder';c.classList.add('hasOrder');c.append(badge)}
 badge.textContent=t('الأكثر طلبًا','Most ordered')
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
const groups=[['all','الكل','All'],['fav','المفضلة','Saved'],['seen','شوفتيها قبل كده','Recently seen']];
if(best.length)groups.splice(1,0,['best','الأكثر طلبًا','Most ordered']);
const styles=['رومانسي','ملكي','دانتيل','ناعم','مختلف','كلاسيك'],stylesEn=['Romantic','Royal','Lace','Soft','Unique','Classic'];
const colors=['وردي','عاجي وذهبي','أخضر','نبيتي','أزرق وموف','دافئ'],colorsEn=['Blush','Ivory & gold','Green','Burgundy','Blue & lilac','Warm'];
const openings=['ظرف أو رسالة','فيونكة','أبواب','مفاجأة'],openEn=['Envelope or letter','Bow','Doors','Surprise'];
const toolbar=$('pickBar'),filter=$('pickStyle'),color=$('pickColor'),note=$('pickNote');
function opts(el,labels,title){const old=el.value;el.replaceChildren(new Option(title,''),...labels.map((v,i)=>new Option(v,i)));el.value=old}
function labels(){stories();reviewHref();
 opts(filter,en()?stylesEn:styles,t('الستايل','Style'));opts(color,en()?colorsEn:colors,t('اللون','Colour'));
 $('clearStyle').textContent=t('مسح','Clear');$('pickShare').textContent=t('شاركي المفضلة','Share favourites');
 toolbar.replaceChildren();
 for(const [v,a,b] of [...groups,...(custom.length?[['custom',quiz?'ترشيحاتك':'اختيارات مشتركة',quiz?'Matches':'Shared']]:[])]){
 const btn=document.createElement('button');btn.textContent=t(a,b)+(v==='fav'?' · '+fav.length:'');btn.dataset.mode=v;
 btn.onclick=()=>{mode=v;filter.value=color.value='';expanded=false;paint()};toolbar.append(btn)}
 paint()
}
const panel=$('filtersPanel'),refine=$('refine');
refine.onclick=()=>{panel.hidden=!panel.hidden;refine.setAttribute('aria-expanded',String(!panel.hidden))};
$('clearStyle').onclick=()=>{filter.value=color.value='';expanded=false;paint()};
function paint(){
 const n=Number(!!filter.value)+Number(!!color.value);
 refine.classList.toggle('active',!!n);
 refine.querySelector('span').textContent=t('فلترة','Filter')+(n?' · '+n.toLocaleString(en()?'en':'ar-EG'):'');
 $('clearStyle').disabled=!n;

 const list={best,fav,seen,custom}[mode]||all;
 const show=cards.filter(c=>list.includes(id(c))&&(!filter.value||c.dataset.look.includes(filter.value))&&(!color.value||c.dataset.hue===color.value)).sort((a,b)=>list.indexOf(id(a))-list.indexOf(id(b)));
 cards.forEach(c=>{const n=show.indexOf(c);c.hidden=n<0||(!expanded&&n>=12);c.style.order=n;c.style.setProperty('--i','0');c.classList.add('in');
 const heart=c.querySelector('.saveDesign'),on=fav.includes(id(c));heart.setAttribute('aria-pressed',on);heart.setAttribute('aria-label',(on?t('إزالة من المفضلة','Unsave'):t('إضافة للمفضلة','Save'))+' '+name(c));heart.textContent=on?'♥':'♡'});
 toolbar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 const selected=toolbar.querySelector('[aria-pressed=true]');
 if(selected){const box=toolbar.getBoundingClientRect(),b=selected.getBoundingClientRect();if(b.left<box.left-1||b.right>box.right+1)toolbar.scrollLeft+=b.left+b.width/2-box.left-box.width/2}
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
const pane=$('pickQuestions'),fields=['look','hue','opening'];
const pool=cards.filter(c=>c.querySelector('a.dc-ord[href^="studio.html"],a.dc-ord[href^="try.html"]')&&c.querySelector('img')&&fields.every(f=>/^\d$/.test(c.dataset[f])));
const examples=[['blush-promise','palace-gate','the-lace-letter','sage-moon','the-music-box','velvet-letter'],['rose-veil','ivory-sonata','sage-moon','burgundy-bloom','lavender-vows','terracotta-sunset'],['sage-moon','blush-promise','palace-gate','the-music-box']];
const words=()=>en()?[stylesEn,colorsEn,openEn]:[styles,colors,openings];
let answers=[],point=0;
function make(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
function action(txt,fn,cls){const b=make('button',txt,cls);b.type='button';b.onclick=fn;return b}
function photo(c){const pic=make('img'),src=c.querySelector('img');pic.alt='';pic.src=src.currentSrc||src.src;return pic}
function begin(i){
 point=i;pane.replaceChildren();dialog.dir=en()?'ltr':'rtl';dialog.setAttribute('aria-labelledby','dreamQ');
 const progress=make('div','','dreamSteps');for(let n=0;n<3;n++)progress.append(make('i','',n<=i?'done':''));
 pane.append(progress);
 let title=make('h3',i===3?t('دي أقرب ٣ دعوات لذوقك','Your three closest matches'):(en()?['Which style feels like you?','Which palette do you love?','How should it open?']:['أنهي ستايل شبهك؟','إيه اللون الأقرب لقلبك؟','تحبي الدعوة تتفتح إزاي؟'])[i]);title.id='dreamQ';title.tabIndex=-1;pane.append(title);
 if(i<3){
 words()[i].forEach((label,n)=>{
 const c=pool.find(x=>id(x)===examples[i][n])||pool.find(x=>x.dataset[fields[i]]===String(n));
 const b=action('',()=>{answers[i]=String(n);begin(i+1)},'dreamOpt');b.setAttribute('aria-pressed',String(answers[i]===String(n)));b.append(photo(c),make('span',label));pane.append(b)
 });
 if(i)pane.append(action(t('السؤال السابق','Back'),()=>begin(i-1),'dreamWide'))
 }else{
 const matches=c=>fields.map((f,n)=>c.dataset[f]===answers[n]);
 const score=c=>matches(c).reduce((s,v,n)=>s+(v?[4,3,2][n]:0),0);
 const ranked=pool.slice().sort((a,b)=>score(b)-score(a));
 const picks=[ranked[0]];
 while(picks.length<3){
 const rest=ranked.filter(c=>!picks.includes(c));
 const extra=c=>matches(c).reduce((s,v,n)=>s+(v&&!picks.some(x=>matches(x)[n])?3:0),0);
 picks.push(rest.sort((a,b)=>score(b)+extra(b)-score(a)-extra(a))[0])
 }
 custom=picks.map(id);quiz=true;mode='custom';filter.value=color.value='';labels();
 let draft;try{draft=JSON.parse(localStorage.getItem('da3wati2'))}catch{}
 const existing=draft&&(draft.groom||draft.bride||draft.date||draft.venue);
 const hasSaved=c=>{try{const k=c.querySelector('a.dc-ord').hash.split('=')[1];return !!((existing&&draft.tpl===k)||localStorage.getItem('fh.wedding.v1.'+k))}catch{return false}};
 const names=make('div','','dreamNames');
 const inputs=['groom','bride'].map((f,n)=>{const x=make('input');x.maxLength=45;x.placeholder=n?t('اسم العروسة','Bride’s name'):t('اسم العريس','Groom’s name');x.setAttribute('aria-label',x.placeholder);x.autocomplete='off';x.dir='auto';names.append(x);return x});
 pane.append(make('p',existing?t('مسودتك محفوظة. تقدري تجرّبي تصميم جديد بنفس البيانات.','Your draft is safe. Try another design with your details.'):t('الأسامي اختيارية للتصميمات الجديدة. مسوداتك هتفتح زي ما حفظتيها.','Optional names apply to new designs. Saved drafts open as they are.'),'dreamWide'));
 if(!existing&&picks.some(c=>!hasSaved(c)))pane.append(names);
 for(const c of picks){
 const row=make('div','','dreamRow'),body=make('div'),why=matches(c).map((ok,n)=>ok?words()[n][answers[n]]:'').filter(Boolean);
 const link=c.querySelector('a.dc-ord'),u=new URL(link.href);if(en())u.searchParams.set('lang','en');
 const a=make('a',hasSaved(c)?t('كمّلي مسودتك','Resume draft'):t('جرّبي التصميم','Try design'));u.searchParams.set('v','quiz2');a.href=u.href;
 a.onclick=()=>{try{sessionStorage.removeItem('fhQuizNames');const [groom,bride]=inputs.map(x=>x.value.trim());if(!existing&&!hasSaved(c)&&(groom||bride))sessionStorage.setItem('fhQuizNames',JSON.stringify({groom,bride,target:u.hash,until:Date.now()+60000}));if(groom||bride){const o=JSON.parse(localStorage.getItem('fh_try')||'{}');if(groom)o.g=groom;if(bride)o.b=bride;localStorage.setItem('fh_try',JSON.stringify(o))}history.replaceState({...history.state,fhAnswers:answers},'',location.href)}catch{}};
 body.append(make('strong',name(c)),make('small',why.join(' · ')),a);row.append(photo(c),body);pane.append(row)
 }
 pane.append(action(t('غيّري إجاباتك','Edit answers'),()=>begin(0)),action(t('شوفي الترشيحات','View matches'),()=>{dialog.close();toolbar.scrollIntoView({block:'center'})}))
 }
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;title.focus({preventScroll:true})
}
function launch(){answers=[];begin(0)}

$('dreamLaunch').onclick=launch;
function restoreDream(){try{const a=history.state?.fhAnswers;if(!shared.length&&Array.isArray(a)&&a.length===3&&a.every((v,i)=>words()[i][v])){answers=a;begin(3);return}}catch{}if(location.hash==='#dream'&&!dialog.open)launch()}
addEventListener('pageshow',restoreDream);
addEventListener('hashchange',()=>{if(location.hash==='#dream')launch()});
dialog.addEventListener('close',()=>{if(location.hash==='#dream'||history.state?.fhAnswers)history.replaceState({...history.state,fhAnswers:null},'',location.pathname+location.search+'#designs')});
if(shared.length)mode='custom';
labels();sec.querySelectorAll('.rv2').forEach(e=>e.classList.add('in'));
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
window.addEventListener('pageshow',()=>{fav=read('fav');seen=read('seen');labels()});
})();