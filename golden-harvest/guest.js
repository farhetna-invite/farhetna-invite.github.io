(()=>{
const ar=window.fhLang==="ar",d=window.__fhRaw,q=s=>document.querySelector(s),hide=k=>(d.hide||[]).includes(k)
if(!d){
const toggle=document.createElement('button');toggle.textContent=ar?'EN':'عربي';toggle.style='position:fixed;z-index:6;top:18px;left:max(15px,50vw - 27.5svh);padding:9px 12px;background:#fff9edee';toggle.onclick=()=>{const url=new URL(location.href);url.searchParams.set('lang',ar?'en':'ar');location.assign(url)};document.body.append(toggle);
const back=document.createElement('a');back.href='../studio.html?v=22gh#t=ghv';back.textContent='Choose this design';back.style='margin:20px auto 95px;display:block;width:fit-content';main.append(back);return
}
const data=farhetnaData('rvl'),names=[(!ar&&d.brideEn)||d.bride||d.brideEn,(!ar&&d.groomEn)||d.groom||d.groomEn].filter(Boolean),title=names.join(ar?' و ':' & ')
document.title=title
$('change').remove();$('photo').remove()
let photo=u=>/^(https:\/\/|data:image\/(png|jpeg|webp);base64,|blob:)/i.test(u)
const src=d.photos?.hero
if(photo(src)){$('portrait').src=src;$('portrait').alt=title;$('portrait').onerror=()=>$('portrait').remove()}else $('portrait').remove()
const h=q('h1');h.replaceChildren();for(const n of names){if(h.childNodes.length){const e=document.createElement('em');e.textContent=ar?'و':'&';h.append(e)}h.append(document.createTextNode(n))}
h.style.cssText='font-size:clamp(36px, min(8svh,'+Math.min(17,150/Math.max(1,...names.map(n=>n.length)))+'vw),88px);line-height:1.22;padding:0 6%;overflow-wrap:anywhere'
q('footer h2:last-of-type').textContent=title
q('#hero small:last-child').textContent=(!ar&&d.venueEn)||d.venue||d.venueEn||''
q('#hero small:nth-of-type(2)').textContent=ar?(/خطوب/.test(d.kind)?'ندعوكم لمشاركتنا فرحة خطوبتنا':'ندعوكم لمشاركتنا ليلة زفافنا'):/خطوب/.test(d.kind)?'invite you to our engagement':'invite you to our wedding'
const date=new Date(d.date+'T12:00:00'),time=data.time,ev=new Date(d.date+'T'+time),cal=$('days').parentElement
if(isNaN(date)||isNaN(ev)){cal.hidden=true;q('#hero p').textContent=''}else{
const fmt=o=>date.toLocaleDateString(ar?'ar-EG':'en-GB',o),month=fmt({month:'long',year:'numeric'})
q('#hero p').textContent=fmt({day:'numeric',month:'short',year:'numeric'})+' · '+ev.toLocaleTimeString(ar?'ar-EG':'en-US',{hour:'numeric',minute:'2-digit'})
q('#days').innerHTML='<small>'+[...'SMTWTFS'].join('</small><small>')+'</small>'+'<span></span>'.repeat(new Date(date.getFullYear(),date.getMonth(),1).getDay())+Array.from({length:new Date(date.getFullYear(),date.getMonth()+1,0).getDate()},(_,i)=>i+1===date.getDate()?'<b>'+(i+1)+'</b>':'<span>'+(i+1)+'</span>').join('')
cal.querySelector('h3').textContent=month
const stamp=t=>d.date.replaceAll('-','')+'T'+t.replace(':','').slice(0,4)+'00'
cal.querySelector('a').href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,dates:stamp(time)+"/"+(new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate(),ev.getHours()+3,ev.getMinutes())).toISOString().replace(/[-:]/g,"").slice(0,15)),location:[d.venue,d.addr].filter(Boolean).join(', ')})
}
cal.querySelector('p').textContent=ar?'نعدّ الأيام حتى نلقاكم في أولى ليالينا معًا.':'Counting the days until we can celebrate with you.';if(d.intro)cal.querySelector('p').textContent=d.intro
$('clock').hidden=hide('cd');if(hide('cd'))$('clock').style.display='none'
q('#place h3').textContent=(!ar&&d.venueEn)||d.venue||d.venueEn||'';q('#place p').textContent=d.addr||''
if(/^https?:\/\//i.test(d.map||'')&&!hide('map'))q('#place a').href=d.map;else q('#place a').remove()
if(!(d.venue||d.venueEn||d.addr||d.map))$('place').hidden=true
const ag=$('agenda'),icons=Array.from(ag.querySelectorAll('svg'));ag.replaceChildren()
for(const [t,name] of data.program){const a=document.createElement('article'),l=document.createElement('small');l.textContent=t;a.append(l,icons[ag.childElementCount%5].cloneNode(true),document.createTextNode(name));ag.append(a)}
if(!ag.children.length)ag.parentElement.hidden=true
if(!hide('extra'))for(const u of d.photos?.album||[])if(photo(u)){const img=new Image();img.src=u;img.style='width:92%;margin:12px auto;display:block';ag.parentElement.before(img)}
if(data.music==='none'){$('sound').remove();song.removeAttribute('src');song.load()}else if(data.music&&/^(https:|\.\.\/music-|data:audio)/.test(data.music))song.src=data.music
q('footer p').textContent=d.closing||(ar?'حين نحكي حكاية تلك الليلة، ستكونون جزءًا منها.':q('footer p').textContent)
for(const str of [(!ar&&d.dressEn)||d.dressNote,d.notes,d.gift])if(str){const p=document.createElement('p');p.textContent=str;q('#reply').parentElement.before(p)}
const form=$('reply'),section=form.parentElement
section.querySelector('p').textContent='Will you join us on the dance floor?'
$('pass').remove();$('note').parentElement.remove()
$('guest').value='';$('attend').value='';$('answer').textContent=''
if(hide('rsvp')){section.hidden=true;return}
const msg=$('words')||document.createElement('textarea');msg.placeholder='A note for the couple (optional)';msg.maxLength=300;form.querySelector('button').before(msg)
const live=farhetnaMode==='live'&&d._slug
if(live)form.querySelector('small').remove();else form.querySelector('small').textContent='Preview only'
form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('button'),yes=$('attend').value==='yes';btn.disabled=true
try{const ok=!live||await farhetnaSaveRsvp({name:$('guest').value.trim(),yes,count:1,msg:msg.value})
$('answer').textContent=ok?(ar?(yes?'ننتظرك يا ':'هنفتقدك يا '):(yes?'See you there, ':'We’ll miss you, '))+$('guest').value+'!':ar?'تعذّر حفظ الرد، حاول مرة أخرى':'Could not save your reply. Please try again.'}finally{btn.disabled=false}}
})()
