if(window.fhLang==='ar'){
const root=document.documentElement;root.lang='ar';root.dir='rtl'
const demo=!window.__fhRaw
function set(sel,t){const el=document.querySelector(sel);if(el)el.textContent=t}
const m={
'#gate span':'المسي الختم لفتح الدعوة','#hero small:first-child':'بمباركة عائلتينا','main>section:nth-of-type(2) h2':'موعدنا','#place h2':'مكان الحفل','#place a':'الاتجاهات على الخريطة ↖','#agendaTitle':'تفاصيل ليلتنا','#replyTitle':'هل تشاركوننا فرحتنا؟','#reply button':'تأكيد الحضور','#attend option:first-child':'اختاري الرد','#attend option[value=yes]':'بكل فرح، سأحضر','#attend option[value=no]':'أعتذر عن الحضور','#reply small':demo?'تجربة فقط · الرد محفوظ على جهازك':'معاينة فقط','#note button':'احفظي التهنئة','#note small':'تجربة فقط · التهنئة محفوظة على جهازك','footer h2:first-child':'شكرًا من القلب','footer button':'من البداية','#change':'جرّبي صورتك هنا','main>a':'اختاري التصميم ده','#pass small':'مكانك في ليلتنا','#pass h3':'طاولة ٢','main>section:nth-of-type(2) a':'أضيفوا الموعد للتقويم'}
for(const [k,v] of Object.entries(m))set(k,v)
if($('agenda'))$('agenda').parentElement.querySelector('h2').textContent='تفاصيل ليلتنا'
$('reply').parentElement.querySelector('h2').textContent='هل تشاركوننا فرحتنا؟'
$('reply').parentElement.querySelector('p').textContent=demo?'يسعدنا تأكيد حضوركم قبل أول يوليو':'يسعدنا تأكيد حضوركم'
if($('guest'))$('guest').placeholder='الاسم بالكامل';if(document.querySelector('textarea'))document.querySelector('textarea').placeholder='كلمة للعروسين'
if(demo){
document.title='نور وآدم';document.querySelector('h1').innerHTML='نور<em>و</em>آدم';set('footer h2:last-of-type','نور وآدم');set('#hero p','١٧ · ٠٧ · ٢٠٢٧');set('#hero small:last-child','القاهرة، مصر');set('#hero small:nth-of-type(2)','ندعوكم لمشاركتنا ليلة زفافنا');set('#place h3','فندق ماريوت مينا هاوس');set('#place p','٦ طريق الأهرامات، الجيزة');set('main>section:nth-of-type(2) p','في ليلة من ليالي الصيف، نجمع أحبّتنا لنشهد معًا بداية العمر.');set('main>section:nth-of-type(2) h3','يوليو ٢٠٢٧');set('footer p','وحين نحكي حكاية تلك الليلة بعد سنين، ستكونون جزءًا منها.')
$('note').parentElement.querySelector('h2').textContent='كلمة للعروسين';$('note').parentElement.querySelector('p').textContent='اكتبوا لنا ما نقرؤه في أول صباح لنا معًا.'
document.querySelectorAll('article').forEach((a,i)=>{a.lastChild.data=['الاستقبال','عقد القران','العشاء','الرقصة الأولى','تقطيع التورتة'][i];a.firstChild.textContent=a.firstChild.textContent.replace('PM','م')})
}
document.querySelectorAll('#days small').forEach((e,i)=>e.textContent=['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'][i])
tick()
}
