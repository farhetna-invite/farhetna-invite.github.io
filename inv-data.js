/* فرحتنا · bridge between the studio and the Signature designs.
   A design page calls farhetnaData("<key>") right after its demo data; it returns the couple's
   real details (from the studio) mapped to that design's fields, or null for the public demo. */
(function(){
"use strict";
var raw=null,mode=null;
try{
  var h=location.hash||"",m=h.match(/[#&]d=([^&]+)/);
  if(m){var b=m[1].replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";
    raw=JSON.parse(decodeURIComponent(escape(atob(b))));mode="live";}
  else if(/[#&]k=preview/.test(h)){raw=JSON.parse(sessionStorage.getItem("farhetna_preview")||"null");mode=raw?"preview":null;}
}catch(e){raw=null;mode=null}
/* «من غير موسيقى»: no design plays its own song, and its music button goes away */
try{if(raw&&raw.music==="none"&&!window.__fhNoMu){window.__fhNoMu=1;var MP=HTMLMediaElement.prototype,pl0=MP.play;
  MP.play=function(){var u=this.currentSrc||this.src||"";if(this.nodeName==="AUDIO"&&/music|song|\.mp3/i.test(u)&&!/sfx|click|seal|pop|chime/i.test(u)){try{this.pause()}catch(e){}return Promise.resolve()}return pl0.apply(this,arguments)};
  var st=document.createElement("style");st.textContent="#mute,#mu,#snd,#musicBtn,.music-btn,button#play[aria-label*=music i]{display:none!important}";(document.head||document.documentElement).appendChild(st)}}catch(e){}
/* a guest switched the language with the AR / EN button: «…#d=…&fl=en» */
try{var fl=(location.hash.match(/[#&]fl=(en|ar)/)||[])[1];if(raw&&fl){raw.__fl=fl;raw.invLang=fl;if(fl==="en"){if(!raw.groomEn)raw.groomEn=raw.groom;if(!raw.brideEn)raw.brideEn=raw.bride}else{raw.__arOnly=1;raw.groomEn="";raw.brideEn="";raw.venueEn=""}}}catch(e){}
window.farhetnaMode=mode;window.__fhRaw=raw;            // "live" (guest link) · "preview" (studio) · null (public demo)

var AD="٠١٢٣٤٥٦٧٨٩";
function toEn(s){return String(s||"").replace(/[٠-٩]/g,function(d){return AD.indexOf(d)})}
function pad(n){return(n<10?"0":"")+n}
/* "7:00 م - استقبال الضيوف" → ["19:00","استقبال الضيوف"] */
function parseProgram(txt){
  return String(txt||"").split(/\n+/).map(function(l){l=toEn(l).trim();if(!l)return null;
    var m=l.match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(صباحًا|صباحا|مساءً|مساء|ص|م|am|pm|AM|PM)?\s*[-–—:|]?\s*(.*)$/);
    if(!m||!m[4])return["",l];
    var h=+m[1],mi=m[2]||"00",ap=(m[3]||"").toLowerCase();
    if(/^(م|مساء|مساءً|pm)$/.test(ap)&&h<12)h+=12;else if(/^(ص|صباحا|صباحًا|am)$/.test(ap)&&h===12)h=0;else if(!ap&&h>=1&&h<=11)h+=12;
    return[pad(h)+":"+mi,m[4].trim()];}).filter(Boolean);
}
function lastPart(a){a=String(a||"").split(/[،,]/);return a.length>1?a[a.length-1].trim():""}
function music(o){if(!o.music||o.music==="design")return null;if(o.music==="none")return"none";
  if(o.music==="custom")return o.songUrl||null;return"../music-"+o.music+".mp3"}
var ENV={ilr:["ivory","sage","powder","blush"],bhy:["powder","sage","blush","ivory"]};

/* the public demo of a design: an AR / EN switch too, so a visitor can see it in her language before ordering.
   Pressing it opens the same design with sample details in that language (nothing is saved anywhere). */
var NOSAMPLE={"blush-promise":1,blp:1,bdy:1,bdn:1,sbg:1,ssg:1,ssb:1,sbb:1};
function demoLang(key){if(NOSAMPLE[key]||window.__fhDemoBtn)return;window.__fhDemoBtn=1;
  function mk(){if(document.getElementById("flLang"))return;
    /* a design with its own language button keeps just that one */
    if([].some.call(document.querySelectorAll("button,a,[role=button]"),function(b){var t=(b.textContent||"").trim();return /^(EN|AR|ع|عربي|English)$/i.test(t)&&b.getBoundingClientRect().width>0}))return;var t=document.body?document.body.innerText||"":"";var ar=(t.match(/[\u0600-\u06FF]/g)||[]).length,la=(t.match(/[A-Za-z]/g)||[]).length,toAr=la>ar;
    var b=document.createElement("button");b.type="button";b.id="flLang";b.className="fl-ui";b.textContent=toAr?"ع":"EN";b.setAttribute("aria-label",toAr?"العربية":"English");
    b.style.cssText="position:fixed;z-index:2147483500;top:calc(12px + env(safe-area-inset-top));right:12px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(255,250,244,.9);color:#5a2a33;font:600 14px/1 Georgia,serif;box-shadow:0 4px 14px -6px rgba(0,0,0,.4);cursor:pointer";
    /* a free corner: not over the design's own buttons */
    try{var hit=[].some.call(document.querySelectorAll("button,a,[role=button]"),function(e){if(e===b)return false;var q=e.getBoundingClientRect();return q.width>3&&q.top<70&&q.right>innerWidth-70});if(hit){b.style.right="auto";b.style.left="12px"}}catch(e){}
    b.onclick=function(e){e.preventDefault();e.stopPropagation();var lg=toAr?"ar":"en";
      var d=new Date();d.setMonth(d.getMonth()+2);var ds=d.toISOString().slice(0,10);
      var o={tpl:key,_demo:1,invLang:lg,groom:"يوسف",bride:"أميرة",groomEn:"Yusuf",brideEn:"Amira",kind:"حفل زفاف",date:ds,time:"19:00",venue:"قاعة روز جاردن",venueEn:"Rose Garden Hall",addr:"التجمع الخامس، القاهرة",music:"design"};
      var j=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
      location.hash="d="+j+"&fl="+lg;location.reload()};
    document.body.appendChild(b)}
  if(document.readyState!=="loading")setTimeout(mk,800);else addEventListener("DOMContentLoaded",function(){setTimeout(mk,1200)})}
/* designs that only ask for their data when a guest link has some (Ivory Calla, Royal Lace…) get the switch too */
if(!raw&&!mode){try{var dk=(location.pathname.split("/").filter(Boolean)[0]||"");if(dk&&!/\.html$/.test(dk))addEventListener("DOMContentLoaded",function(){setTimeout(function(){demoLang(window.__fhKey||dk)},1500)})}catch(e){}}
window.farhetnaData=function(key){
  if(!raw){window.__fhKey=key;try{if(!window.farhetnaMode)demoLang(key)}catch(e){}return null}var o=raw;
  var hasEn=!!(o.groomEn&&o.brideEn),prog=parseProgram(o.program);
  var album=(o.photos&&o.photos.album||[]).filter(function(u){return u&&/^(https?:|data:|blob:)/.test(u)});
  var base={groom:o.groom||"",bride:o.bride||"",date:o.date||"",time:o.time||"19:00",venue:o.venue||"",addr:o.addr||"",
    city:lastPart(o.addr),map:o.map||"",wa:(o.wa||"").replace(/\D/g,""),album:album,program:prog,nofx:(o.hide||[]).indexOf("fx")>=0};
  var mu=music(o);if(mu)base.music=mu;
  if(key==="olg"){
    var oh=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:"";
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,venue:o.venue||"",addr:o.addr||"",map:o.map||"",wa:base.wa,
      intro:o.intro||"",story:o.story||"",pGroom:o.pGroom||"",pBride:o.pBride||"",hide:o.hide||[],witnesses:o.witnesses||"",band:o.band||"",program:prog,notes:o.notes||"",attire:o.dressNote||"",
      hero:oh||"img/ev1.webp",photos:album,music:mu||"",slug:String(o._slug||"").toLowerCase()};}
  if(key==="rbw"||key==="rbm"){ /* milestone birthday: groom = name, bride = age, story = love note, pBride = signature */
    return{name:o.groom||"",age:o.bride||"",story:o.story||"",intro:o.intro||"",from:o.pBride||"",date:o.date||"",time:o.time||"20:00",venue:o.venue||"",addr:o.addr||"",map:o.map||"",wa:base.wa,
      program:prog,dress:o.dressNote||"",notes:o.notes||"",photos:album,surprise:!!o.surprise,music:mu||"",slug:String(o._slug||"").toLowerCase(),lang:o.invLang==="en"?"en":"ar"};}
  if(key==="bdy"||key==="bdn"||key==="sbg"||key==="sbb"||key==="ssg"||key==="ssb"){ /* birthday: groom = name, bride = age · baby welcome (sbg/sbb): groom = baby name, bride = parents line */
    var bh=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:"";
    var sb=key==="sbg"||key==="sbb"||key==="ssg"||key==="ssb";
    return{name:o.groom||"",age:sb?"":(o.bride||""),parents:sb?(o.bride||""):"",intro:o.intro||"",date:o.date||"",time:o.time||"17:00",venue:o.venue||"",addr:o.addr||"",map:o.map||"",wa:base.wa,
      program:prog,dress:o.dressNote||"",gift:o.gift||"",notes:o.notes||"",hero:bh,photos:album,music:mu||"",slug:String(o._slug||"").toLowerCase(),lang:o.invLang==="en"?"en":"ar"};}
  if(key==="bbl"||key==="bgd"){
    var lat=function(x){return /[A-Za-z]/.test(x||"")&&!/[\u0600-\u06FF]/.test(x||"")};
    if(!hasEn&&(o.invLang==="en"||(lat(o.groom)&&lat(o.bride))))hasEn=true; /* names typed in English (or English chosen) → English invitation */
    var qlg=(location.search.match(/[?&]lang=(ar|en)/)||[])[1];if(qlg)hasEn=qlg==="en"; /* the guest pressed ع / EN: names and hall follow that language */
    base.lang=hasEn?"en":"ar";if(hasEn){base.groom=o.groomEn||o.groom;base.bride=o.brideEn||o.bride;if(o.venueEn)base.venue=o.venueEn;}
    if(key==="bbl")base.look={env:"burgundy",seal:"orig"};
    if(!hasEn){base.welcome="يسعدنا ويشرّفنا وجودكم معانا في أجمل أيامنا";base.thanks="شكرًا لأنكم جزء من حكايتنا، ووجودكم معانا هو أجمل هدية. مستنيينكم تنوّروا فرحتنا."}
    if(key==="bgd")base.program=prog.map(function(p,i){return[p[0],p[1],["arrive","rings","couple","dinner","music"][i%5]]});
    if(o.dressEn||o.dressNote)base.attire=hasEn?(o.dressEn||o.dressNote):(o.dressNote||o.dressEn);
    return base;}
  if(key==="ilr"||key==="bhy"){
    base.program=prog.map(function(p){var t=p[0]?(function(){var h=+p[0].split(":")[0];return(h%12||12)+":"+p[0].split(":")[1]})():"";return[t,p[1]]});
    base.look={env:(ENV[key][o.pal||0]||ENV[key][0])};if(key==="bhy"){base.look.seal="orig";base.look.sc="offwhite";base.look.ini=o.mono||""}
    return base;}
  if(key==="pls"){
    var d=new Date((o.date||"2027-01-01")+"T12:00:00"),h=+String(base.time).split(":")[0];
    var ar=function(n){return String(n).replace(/\d/g,function(x){return AD[x]})};
    return{groomAr:o.groom||"",brideAr:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:base.date,time:base.time,
      dayAr:d.toLocaleDateString("ar-EG",{weekday:"long"}),dayNum:String(d.getDate()),monthAr:d.toLocaleDateString("ar-EG",{month:"long"})+" "+ar(d.getFullYear()),
      timeAr:ar(h%12||12)+(String(base.time).split(":")[1]!=="00"?":"+ar(String(base.time).split(":")[1]):"")+(h<12?" صباحًا":" مساءً"),
      venueName:base.venue,venueAddr:base.addr,mapUrl:base.map,wa:base.wa,
      program:prog.map(function(p){var hh=p[0]?+p[0].split(":")[0]:0;return{t:p[0]?((hh%12||12)+":"+p[0].split(":")[1]+(hh<12?" AM":" PM")):"",ar:p[1],en:""}}),
      rsvpBy:"",inviteId:(o.groom||"")+"-"+(o.date||""),music:mu||null};}
  if(key==="uws"){
    var d2=new Date((o.date||"2027-01-01")+"T12:00:00");
    return{bride:hasEn?o.brideEn:o.bride,groom:hasEn?o.groomEn:o.groom,
      date:{weekday:d2.toLocaleDateString("ar-EG",{weekday:"long"}),day:String(d2.getDate()),month:d2.toLocaleDateString("ar-EG",{month:"long"}),year:String(d2.getFullYear())},
      venueName:(hasEn&&o.venueEn)?o.venueEn:(o.venue||""),venueAddress:o.addr||"",mapsUrl:o.map||"",rsvpWhatsApp:base.wa,intro:o.intro||"",gift:o.gift||"",notes:o.notes||"",cdOn:(o.hide||[]).indexOf("cd")<0,iso:o.date||"",tm:o.time||"20:00",
      schedule:prog.map(function(p,i){var hh=p[0]?+p[0].split(":")[0]:0;return{time:p[0]?((hh%12||12)+":"+p[0].split(":")[1]):"",period:hh<12?"صباحًا":"مساءً",label:p[1],icon:["cloche","rings","dinner","fireworks"][Math.min(i,3)]}}),
      music:mu||null};}
  if(key==="gdc"){
    var hp=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:"",ps=(hp?[hp]:[]).concat(album);
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,pGroom:o.pGroom||"",pBride:o.pBride||"",program:prog,
      hero:ps[0]||"",photos:ps.slice(0,8),music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="azl"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,intro:o.intro||"",program:prog,
      dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      couple:album[0]||"",dressLadies:o.dressLadies||"",dressGents:o.dressGents||"",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="tsn"){
    var h2=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:"",pics=(h2?[h2]:[]).concat(album);
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,quote:o.poem||"",
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      gift:o.gift||"",ipay:o.ipay||"",ipayName:o.ipayName||"",ipayLink:/^https?:\/\//.test(o.ipayLink||"")?o.ipayLink:"",wa:base.wa,
      hero:pics[0]||"",p1:pics[1]||"",p2:pics[2]||"",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="ilt"){
    var hero=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:(album[0]||"");
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,
      story:o.story||"",pBride:o.pBride||"",pGroom:o.pGroom||"",witnesses:o.witnesses||"",band:o.band||"",
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,program:prog,
      hero:hero,storyPhoto:album[1]||"",album:album.slice(0,6),music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="sgm"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,program:prog,
      dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      album:album.slice(0,3),story:album[3]||album[0]||"",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="sga"||key==="bsw"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,intro:o.intro||"",program:prog,
      dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      closing:o.closing||"",notes:o.notes||"",album:album.slice(0,8),bism:o.bism!=="off",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="pgt"){
    var vp=(o.photos&&(o.photos.venue||o.photos.hero))||"";
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",addrEn:o.addrEn||"",map:o.map||"",intro:o.intro||"",kind:o.kind||"",
      closing:o.closing||"",thanks:o.notes||"",wa:base.wa,program:prog,rsvpBy:o.rsvpBy||"",venuePhoto:/^(https?:|data:|blob:)/.test(vp)?vp:"",
      dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="snd"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",addrEn:o.addrEn||"",map:o.map||"",intro:o.intro||"",kind:o.kind||"",
      closing:o.closing||"",notes:o.notes||"",wa:base.wa,dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),
      dressNote:o.dressNote||"",dressEn:o.dressEn||"",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="swp"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",addrEn:o.addrEn||"",map:o.map||"",intro:o.intro||"",kind:o.kind||"",
      bism:o.bism!=="off",music:mu||null,slug:String(o._slug||"").toLowerCase()};}
  if(key==="vlt"){
    /* English invitation: chosen in the studio, or both names typed in English */
    var ven=o.invLang==="en"; /* only when chosen, so invitations already sent never change */
    if(ven){var vo={};for(var vk in o)vo[vk]=o[vk];vo.groom=o.groomEn||o.groom;vo.bride=o.brideEn||o.bride;if(o.venueEn)vo.venue=o.venueEn;if(!o.kind)vo.kind="Wedding";if(!String(o.heroLabel||"").trim())vo.heroLabel="Our Wedding Day";
      if(!o.intro&&!o.pGroom&&!o.pBride)vo.intro="We joyfully invite you to celebrate our wedding with us";o=vo}
    /* "الأستاذ محمود والسيدة هالة" → father / mother lines; a new line, "/" or "،" also splits */
    var pp=function(v){var t=String(v||"").trim();if(!t)return["",""];var q=t.split(/\s*[\n\/،,]\s*|\s+و(?=\s*(?:السيد|الأستاذ|الحاج|المهندس|الدكتور|اللواء|المستشار|أ\.|م\.|د\.))/).filter(Boolean);return[q[0]||"",q.slice(1).join(" و")]}; /* Velvet Letter: every section follows what the couple filled; empty ones hide */
    var vh=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:(album[0]||"");
    var kind=o.kind||"حفل زفاف",g=String(o.gift||"").trim(),gu=/^https?:\/\//.test(g)?g:"";
    var lead=o.intro||("يتشرفون بدعوتكم لحضور "+kind+" نجليهما");
    var hl=String(o.heroLabel||"").trim()||(/خطوب/.test(kind)?"الخطوبة":/قران|كتب/.test(kind)?"كتب الكتاب":/حن/.test(kind)?"ليلة الحنة":"يوم الزفاف");
    return{groom:o.groom||"",bride:o.bride||"",kind:kind,heroLabel:hl,date:o.date||"",time:o.time||"",timeEnd:"",
      groomFather:pp(o.pGroom)[0],groomMother:pp(o.pGroom)[1],brideFather:pp(o.pBride)[0],brideMother:pp(o.pBride)[1],
      lead:(o.pGroom||o.pBride)?lead:(o.intro||("يسعدنا دعوتكم لمشاركتنا "+kind)),
      hall:o.venue||"",addr:o.addr||"",map:o.map||"",hallPhoto:"",photo:vh,album:album.length?album:(vh?[vh]:[]),
      lang:ven?"en":"ar",program:prog.map(function(p){return{at:p[0],t:p[1]}}),showProgram:prog.length>0,
      dressNote:o.dressNote||"",dressColors:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),showDress:!!(o.dressNote||(o.dress||[]).length),
      giftNote:gu?"حضوركم هو أجمل هدية لنا، ولمن يحب أن يشاركنا فرحتنا بهدية":g,giftUrl:gu,showGift:!!g,
      music:mu||"",slug:String(o._slug||"").toLowerCase()};}
  if(key==="enp"){base.slug=String(o._slug||"").toLowerCase();base.intro=o.intro||"";if(!mu)delete base.music;return base;}
  if(key==="yqt"){
    var yh=(o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:"";
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",date:o.date||"",time:base.time,venue:o.venue||"",addr:o.addr||"",map:o.map||"",
      wa:base.wa,intro:o.intro||"",program:prog,hero:yh,album:album,music:mu||"",slug:String(o._slug||"").toLowerCase(),lang:"ar"};}
  if(key==="smn"||key==="mbx"||key==="sgp"||key==="rvl"){
    return{groom:o.groom||"",bride:o.bride||"",groomEn:o.groomEn||"",brideEn:o.brideEn||"",mono:o.mono||"",date:o.date||"",time:base.time,
      venue:o.venue||"",venueEn:o.venueEn||"",addr:o.addr||"",map:o.map||"",wa:base.wa,intro:o.intro||"",program:prog,
      dress:(o.dress||[]).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),dressNote:o.dressNote||"",dressEn:o.dressEn||"",
      closing:o.closing||"",notes:o.notes||"",pBride:o.pBride||"",pGroom:o.pGroom||"",music:mu||null,slug:String(o._slug||"").toLowerCase(),hero:(key==="smn"&&o.photos&&/^(https?:|data:|blob:)/.test(o.photos.hero||""))?o.photos.hero:""};}
  return base;
};

/* RSVP from a real invitation goes to the couple's WhatsApp (same as the studio designs) */
window.farhetnaRsvp=function(r){
  if(mode!=="live"||!raw)return false;var wa=(raw.wa||"").replace(/\D/g,"");if(!wa)return false;
  if(/^0/.test(wa))wa="2"+wa;
  var B=raw.bride||raw.brideEn||"",G=raw.groom||raw.groomEn||"";
  var EV=/خطوب/.test(raw.kind||"")?"خطوبة":/كتب|قران/.test(raw.kind||"")?"كتب كتاب":/حن/.test(raw.kind||"")?"حنة":"فرح";
  var msg=r.yes?("السلام عليكم 🤍\nأنا "+r.name+"، وبأكد حضوري "+EV+" "+B+" و"+G+" إن شاء الله"+(r.count?"\nعدد الضيوف: "+r.count:""))
               :("السلام عليكم 🤍\nأنا "+r.name+"، وللأسف مش هقدر أحضر "+EV+" "+B+" و"+G+". ألف مبروك!");
  if(r.msg)msg+="\n"+r.msg;
  setTimeout(function(){location.href="https://wa.me/"+wa+"?text="+encodeURIComponent(msg)},600);return true;
};
/* saves a guest's reply on the site (same add_rsvp as the other designs); the bride sees it in «ردود الحضور» with her edit code */
window.farhetnaSaveRsvp=function(r){
  if(mode!=="live"||!raw||!raw._slug)return Promise.resolve(false);
  var dev="";try{dev=localStorage.getItem("farhetna_dev");if(!dev){dev=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("farhetna_dev",dev)}}catch(e){}
  var K="sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui";
  return fetch("https://fjoyqftndulavcjcxaya.supabase.co/rest/v1/rpc/add_rsvp",{method:"POST",headers:{"Content-Type":"application/json",apikey:K,Authorization:"Bearer "+K},
    body:JSON.stringify({p_slug:String(raw._slug).toLowerCase(),p_name:String(r.name||"").slice(0,60),p_attending:!!r.yes,p_guests:r.yes?(+r.count||1):0,p_note:String(r.msg||"").slice(0,300),p_device:dev})})
    .then(function(x){return x.ok}).catch(function(){return false})};
/* the "demo" ribbon is only for the public demo */
if(mode){document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("#demoFlag,.demo,.demo-flag").forEach(function(e){if(mode==="preview")e.textContent="معاينة";else e.remove()})});}
/* credit for guests: every real invitation ends with a small link back to Farhetna (tracked as "from an invitation") */
(function(){
  if(mode!=="live"&&mode!=="preview")return;   /* the bride sees it in her preview too, exactly as guests will */
  var U="https://farhetnainvite.com/?utm_source=invite&utm_medium=guest";
  function put(){
    var ex=document.querySelectorAll('a[href^="https://farhetna-invite.github.io"],a[href^="https://farhetnainvite.com"]'),n=0;
    for(var i=0;i<ex.length;i++){var h=ex[i].getAttribute("href");if(/^https:\/\/(farhetna-invite\.github\.io|farhetnainvite\.com)\/?$/.test(h)){ex[i].href=U;ex[i].target="_blank";ex[i].rel="noopener";n++;}}
    if(n||document.getElementById("fhCredit"))return;
    var d=document.createElement("div");d.id="fhCredit";
    d.innerHTML='<a href="'+U+'" target="_blank" rel="noopener">💌 صمّمي دعوتك مع فرحتنا</a>';
    /* designs that move screen by screen: the credit sits at the bottom of their last screen */
    var LAST={"blushing-garden":'section.page[data-k="thanks"]',"burgundy-bloom":"#s-thanks","pearl-silk":"#s-thanks","unwritten-story":"#s8"};
    var dir=(location.pathname.match(/\/([a-z-]+)\/(?:index\.html)?$/)||[])[1],sel=LAST[dir],host=sel&&document.querySelector(sel);
    var st=document.createElement("style");st.textContent="#fhCredit{position:relative;z-index:5;text-align:center;padding:14px 12px calc(22px + env(safe-area-inset-bottom));font:500 11.5px/1.6 system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;opacity:.8}#fhCredit a{color:inherit;text-decoration:underline;text-underline-offset:3px}#fhCredit.fh-abs{position:absolute;left:0;right:0;bottom:calc(6px + env(safe-area-inset-bottom));padding:8px 12px}";
    document.head.appendChild(st);
    if(host){d.className="fh-abs";if(getComputedStyle(host).position==="static")host.style.position="relative";host.appendChild(d);}
    else if(LAST[dir])return;
    else (document.querySelector("main")||(/^(velvet-letter|velvet-letter-v2|ahmed-heba|ahmed-heba-v2)$/.test(dir)&&document.getElementById("page"))||document.body).appendChild(d);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",put);else put();
})();
/* back-to-designs button: only on the public demo (not on a guest's real invitation, not inside the studio preview) */
(function(){
  if(mode!==null&&!(raw&&raw._demo))return;
  try{if(window.top!==window)return}catch(e){return}
  /* public demo only: load the site's pixel + ad-source script (never on a guest's real invitation) */
  if(!document.querySelector('script[src$="fa.js"]')){var fs=document.createElement("script");fs.src="../fa.js";fs.defer=true;document.head.appendChild(fs);}
  function add(){
    if(document.getElementById("fhBack"))return;
    var a=document.createElement("a");a.id="fhBack";a.href="../index.html#designs";a.setAttribute("aria-label","رجوع للتصاميم");
    a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg><span>التصاميم</span>';
    var s=document.createElement("style");
    s.textContent='#fhBack{position:fixed;z-index:2147483000;left:14px;bottom:calc(16px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:4px;height:38px;padding:0 14px 0 10px;border-radius:999px;background:rgba(251,246,240,.92);color:#3c4733;font:500 14px "Noto Naskh Arabic",system-ui,sans-serif;text-decoration:none;direction:rtl;box-shadow:0 6px 16px -6px rgba(0,0,0,.35),inset 0 0 0 1px rgba(85,104,74,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:fhIn .6s ease 1s both}'+
      '#fhBack svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
      '#fhBack:active{transform:scale(.95)}@keyframes fhIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
      '@media (prefers-reduced-motion:reduce){#fhBack{animation:none}}';
    var f=(location.pathname.match(/\/([a-z-]+)\/(?:index\.html)?$/)||[])[1]||"";
    var T="top:max(14px,env(safe-area-inset-top));bottom:auto;";
    var P={"azure-lake":"left:66px;","swan-palace":"left:66px;","sunset-doors":"left:66px;","palace-gate":"left:66px;","unwritten-story":"left:auto;right:14px;","burgundy-bloom":T,"ivory-lace-royal":T,"blue-hydrangea":T,"blushing-garden":T,
      "pearl-silk":"top:calc(max(14px,env(safe-area-inset-top)) + 46px);bottom:auto;"};
    if(P[f])s.textContent+="#fhBack{"+P[f]+"}";
    document.head.appendChild(s);document.body.appendChild(a);
    a.addEventListener("click",function(e){
      try{var r=document.referrer?new URL(document.referrer):null;
        if(r&&r.origin===location.origin&&/\/(index\.html)?$/.test(r.pathname)&&history.length>1){e.preventDefault();history.back()}}catch(x){}
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
})();
})();
/* Farhetna chrome (demo badge, back button, credit) follows the invitation's own language */
(function(){
  var T={"تجربة":"Demo","معاينة":"Preview","التصاميم":"Designs","💌 صمّمي دعوتك مع فرحتنا":"💌 Design yours with Farhetna"},R={};
  for(var k in T)R[T[k]]=k;
  function run(){
    var en=document.documentElement.lang==="en",M=en?T:R;
    var els=document.querySelectorAll("#demoFlag,.flag,#fhBack span,#fhCredit a,footer a[href*='farhetnainvite']");
    for(var i=0;i<els.length;i++){var e=els[i];if(e.children.length)continue;var t=e.textContent.trim();if(M[t])e.textContent=M[t]}
    var b=document.getElementById("fhBack");if(b)b.setAttribute("aria-label",en?"Back to designs":"رجوع للتصاميم");
  }
  function go(){run();try{new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]})}catch(e){}setTimeout(run,600);setTimeout(run,2000)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* «اعمل دعوتك مع فرحتنا» — a small, quiet line at the very end of real guest links only
   (not in the studio preview, not in the public demos). It sits on its own little card so it reads on light and dark designs. */
(function(){
  if(window.farhetnaMode!=="live")return;
  try{if(window.top!==window.self)return}catch(e){return}
  var key=(location.pathname.split("/").filter(Boolean)[0]||"invite");
  function el(){
    var en=(document.documentElement.lang||"").slice(0,2)==="en";
    var wa="https://wa.me/201004017383?text="+encodeURIComponent(en?"Hello Farhetna 🤍 I saw one of your invitations and I'd like one like it":"أهلًا فرحتنا 🤍 شفت دعوة من تصميمكم وعايز أعمل دعوة زيها");
    var f=document.createElement("div");f.id="farhetnaMw";f.setAttribute("dir",en?"ltr":"rtl");
    f.innerHTML='<style>#farhetnaMw{position:relative;z-index:1;clear:both;padding:26px 16px calc(34px + env(safe-area-inset-bottom));text-align:center;font-family:inherit}'+
      '#farhetnaMw .c{display:inline-block;padding:14px 18px 12px;border-radius:22px;background:rgba(255,251,245,.9);color:#4a1f29;box-shadow:0 10px 26px -14px rgba(40,10,15,.55),inset 0 0 0 1px rgba(199,154,75,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'+
      '#farhetnaMw p{margin:0 0 8px;font-size:13.5px;opacity:.75}'+
      '#farhetnaMw a{text-decoration:none;color:inherit}'+
      '#farhetnaMw .b{display:inline-block;padding:9px 18px;border-radius:999px;background:linear-gradient(180deg,#7a2a36,#5a1420);color:#fbeedd;font-size:15px}'+
      '#farhetnaMw .b b{font-weight:700}'+
      '#farhetnaMw .w{display:flex;align-items:center;justify-content:center;gap:5px;margin-top:8px;font-size:12.5px;opacity:.8}'+
      '#farhetnaMw svg{width:15px;height:15px}</style>'+
      '<div class="c"><p>'+(en?"Loved this invitation?":"عجبتك الدعوة؟")+'</p>'+
      '<a class="b" href="https://farhetnainvite.com/?utm_source=invite&amp;utm_medium=footer&amp;utm_campaign='+encodeURIComponent(key)+'" target="_blank" rel="noopener">'+(en?"Make yours with <b>Farhetna</b> ✨":"اعمل دعوتك مع <b>فرحتنا</b> ✨")+'</a>'+
      '<a class="w" href="'+wa+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25a35a" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm5.6 13.9c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-1.9-.1a14 14 0 0 1-1.7-.6 13.5 13.5 0 0 1-5.2-4.6c-.4-.5-1.1-1.6-1.1-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>'+(en?"Chat with us on WhatsApp":"كلّمنا واتساب")+'</a></div>';
    return f}
  /* put it at the end of whatever actually scrolls (some designs scroll inside a box, not the page) */
  function host(){
    var best=null,bestA=0,vh=innerHeight;
    document.querySelectorAll("body *").forEach(function(n){
      if(n.id==="farhetnaMw")return;var cs=getComputedStyle(n);
      if(!/(auto|scroll)/.test(cs.overflowY))return;if(n.scrollHeight<=n.clientHeight+40||n.clientHeight<vh*.5)return;
      var a=n.clientWidth*n.clientHeight;if(a>bestA){bestA=a;best=n}});
    return best||document.body}
  /* designs that already end with «صمّمي دعوتك مع فرحتنا» keep their own line; we only add the WhatsApp link under it */
  function waOnly(link){var en=(document.documentElement.lang||"").slice(0,2)==="en";
    var w=document.createElement("a");w.id="farhetnaMw";w.target="_blank";w.rel="noopener";
    w.href="https://wa.me/201004017383?text="+encodeURIComponent(en?"Hello Farhetna 🤍 I saw one of your invitations and I'd like one like it":"أهلًا فرحتنا 🤍 شفت دعوة من تصميمكم وعايز أعمل دعوة زيها");
    w.setAttribute("aria-label",en?"WhatsApp Farhetna":"كلّمنا واتساب");
    w.style.cssText="display:inline-flex;vertical-align:middle;width:22px;height:22px;margin-inline-start:8px;opacity:.9;text-decoration:none";
    w.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#25a35a" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm5.6 13.9c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-1.9-.1a14 14 0 0 1-1.7-.6 13.5 13.5 0 0 1-5.2-4.6c-.4-.5-1.1-1.6-1.1-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>';
    try{var u=new URL(link.href);u.searchParams.set("utm_source","invite");u.searchParams.set("utm_medium","footer");u.searchParams.set("utm_campaign",key);link.href=u.toString()}catch(e){}
    link.parentNode.insertBefore(w,link.nextSibling)}
  function place(){if(document.getElementById("farhetnaMw"))return;
    try{var own=null;document.querySelectorAll('a[href^="https://farhetnainvite.com"]').forEach(function(a){if(!own&&!a.closest(".fhBar,#fhBack"))own=a});
      if(own){waOnly(own);return}
      /* a design that does not scroll (pages that swap in place) has no "end": the card would sit on top of the words, so wait
         until the page scrolls (after the envelope opens) and otherwise leave it out */
      var h=host();if(h===document.body&&document.documentElement.scrollHeight<=innerHeight+40){if((place.n=(place.n||0)+1)<30)setTimeout(place,2000);return}
      h.appendChild(el())}catch(e){}}
  function go(){setTimeout(place,1200)}
  if(document.readyState==="complete")go();else addEventListener("load",go);
})();

/* «شاركي الدعوة» — a small share icon at the very end of the invitation, next to the Farhetna credit
   (never floating over the design) */
(function(){
  try{if(window.top!==window.self)return}catch(e){return}
  function place(){
    if(document.getElementById("fhShare"))return;
    var anchor=document.getElementById("farhetnaMw")||document.querySelector("#fhCredit a");
    if(!anchor){var all=document.querySelectorAll('a[href^="https://farhetnainvite.com"]');for(var i=0;i<all.length;i++){if(!all[i].closest("#fhBack"))anchor=all[i]}}
    if(!anchor)return;
    var en=(document.documentElement.lang||"").slice(0,2)==="en";
    var b=document.createElement("button");b.id="fhShare";b.type="button";b.setAttribute("aria-label",en?"Share the invitation":"شارك الدعوة");
    b.style.cssText="display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;width:24px;height:24px;margin-inline-start:8px;padding:0;border:0;background:none;color:inherit;opacity:.85;cursor:pointer";
    b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M7 11H5.5v9.5h13V11H17"/></svg>';
    anchor.parentNode.insertBefore(b,anchor.nextSibling);
    var st=document.createElement("style");st.textContent="#fhToast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;z-index:2147483001;background:rgba(40,20,25,.9);color:#fff;padding:10px 16px;border-radius:99px;font:14px system-ui,sans-serif;transition:.3s;pointer-events:none}#fhToast.on{opacity:1;transform:translate(-50%,0)}";document.head.appendChild(st);
    b.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();
      var info=window.__fhRaw||{},live=window.farhetnaMode==="live"&&/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/i.test(info._slug||"");
      var names=live&&info.groom&&info.bride&&/^(xuvqh22|bgd|blp)$/.test(info.tpl)?(info.order==="bride"?[info.bride,info.groom]:[info.groom,info.bride]).join(" & "):"";
      var url=live?location.origin+"/"+(/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(info.guestName||"")?info.guestName+"/"+(/^invite-[a-f0-9]{12}$/.test(info._slug)?info._slug.slice(7):"~"+info._slug):info._slug):location.href,t=names||document.title.replace(/\s*[|·].*$/,"")||"دعوة";
      if(navigator.share){navigator.share({title:t,text:(en?"You're invited 🤍":"دعوة ليك 🤍")+(names?"\n"+names:""),url:url}).catch(function(){})}
      else{var done=function(){var x=document.getElementById("fhToast")||document.createElement("div");x.id="fhToast";x.textContent=en?"Link copied ✓":"اتنسخ لينك الدعوة ✓";document.body.appendChild(x);x.classList.add("on");setTimeout(function(){x.classList.remove("on")},1800)};
        if(navigator.clipboard)navigator.clipboard.writeText(url).then(done,function(){prompt("",url)});else prompt("",url)}});
  }
  function go(){setTimeout(place,1800);setTimeout(place,4000)}
  if(document.readyState==="complete")go();else addEventListener("load",go);
})();

/* المحرر المباشر: تعديلات العروسة (كلام/خط/لون/حجم) على الدعوة، والمحرر نفسه في المعاينة */
(function(){
  var raw=window.__fhRaw,mode=window.farhetnaMode;if(!raw)return;
  var inFrame=false;try{inFrame=window.top!==window.self}catch(e){inFrame=true}
  var edit=mode==="preview"&&inFrame,sw=(raw.hide||[]).filter(function(k){return k==="cd"||k==="map"||k==="rsvp"});var AF=["intro","story","poem","dressNote","gift","notes","closing"],fl={};/* studio details get a section of their own only in invites saved from the new studio (edv), or in its preview: older invites stay exactly as they were */if(raw.edv>=1||edit)AF.forEach(function(k){if(typeof raw[k]==="string"&&raw[k].trim())fl[k]=raw[k]});/* always on for guests: the AR / EN switch, the switches above and the hidden parts */
  var look=raw.look&&typeof raw.look==="object"?raw.look:{t:{},s:{}};
  /* the studio switches (countdown / map / RSVP) and the couple's names, used by the shared hiding in live-edit.js */
  try{Object.defineProperty(look,"__hide",{value:sw,enumerable:false,writable:true});Object.defineProperty(look,"__fields",{value:fl,enumerable:false,writable:true});var NATIVE=["mbl","bcs","lqm","vvn","pec","llt","blp","vcl","smn","ivs","rlc","bbl","pls","bgd","yqt","pgt","swp","ghv","rvl","mbx","sgp","sgm","ilt","tsn","gdc","sga","bsw","xqbh1yg"],tpl=raw.tpl||"",nat=NATIVE.indexOf(tpl)>-1||/^x[a-z0-9]{6}$/.test(tpl);
  var lg=raw.__fl||(raw.invLang==="en"?"en":(raw.groomEn&&raw.brideEn&&raw.invLang!=="ar"&&nat?"en":"ar"));if(!raw.__fl&&!raw.langChosen){try{var ss=sessionStorage.getItem("fl_lang");if(ss&&!nat)lg=ss}catch(e){}}
  var nm={};if(raw.groom&&raw.groomEn&&raw.groom!==raw.groomEn)nm[raw.groom.trim()]=raw.groomEn.trim();if(raw.bride&&raw.brideEn&&raw.bride!==raw.brideEn)nm[raw.bride.trim()]=raw.brideEn.trim();if(raw.venue&&raw.venueEn)nm[raw.venue.trim()]=raw.venueEn.trim();
  Object.defineProperty(look,"__lang",{value:lg,enumerable:false,writable:true});Object.defineProperty(look,"__native",{value:nat,enumerable:false,writable:true});Object.defineProperty(look,"__toggle",{value:!edit,enumerable:false,writable:true});Object.defineProperty(look,"__namemap",{value:nm,enumerable:false,writable:true});
  Object.defineProperty(look,"__sep",{value:{n:raw.sepN,s:raw.sepS},enumerable:false,writable:true});Object.defineProperty(look,"__en",{value:raw.invLang==="en"||!!(raw.groomEn&&raw.brideEn&&raw.invLang!=="ar"),enumerable:false,writable:true});Object.defineProperty(look,"__names",{value:[raw.groom,raw.bride,raw.groomEn,raw.brideEn].filter(Boolean),enumerable:false,writable:true})}catch(e){}
  /* a picture saved before its upload finished keeps a local blob: link that only works on the phone that picked it; drop it so the design's own picture shows */
  if(look.b&&!edit){for(var bk in look.b){var bv=look.b[bk];if(!bv||(!bv.u&&!bv.h&&bv.x==null&&bv.y==null)||/^blob:/.test(bv.u||""))delete look.b[bk]}}
  var F=["rsvpNote","groom","bride","groomEn","brideEn","mono","intro","venue","addr","venueEn","closing","poem","bism","notes","dressNote","gift","story","kind"];
  function go(){var L=window.FarhetnaLook;if(!L)return;
    L.watch(document.body,look);
    if(edit){var fields={};F.forEach(function(k){if(typeof raw[k]==="string"&&raw[k].trim())fields[k]=raw[k]});
      var upN=0,upW={};addEventListener("message",function(e){var d=e.data;if(e.origin===location.origin&&d&&d.fl===4&&upW[d.id]){upW[d.id](d);delete upW[d.id]}});
      var upload=function(blob,type){return new Promise(function(res,rej){var id=++upN;upW[id]=function(d){d.url?res(d.url):rej()};
        try{parent.postMessage({fl:3,id:id,blob:blob,type:type},location.origin)}catch(e){rej(e)}setTimeout(function(){if(upW[id]){delete upW[id];rej()}},120000)})};
      /* the save button asks the studio around this preview to save to the server */
      var ask=function(kind,extra){return new Promise(function(res){var id="q"+Math.random().toString(36).slice(2);var done=false;
        addEventListener("message",function h(e){if(e.origin!==location.origin||!e.data||e.data.fl!==9||e.data.id!==id)return;removeEventListener("message",h);done=true;res(e.data)});
        try{parent.postMessage(Object.assign({fl:8,id:id,kind:kind},extra||{}),location.origin)}catch(e){res({})}setTimeout(function(){if(!done)res(kind==="can"?{can:false}:{ok:false,msg:"ماتحفظش، جربي تاني"})},kind==="can"?4000:90000)})};
      L.editor(document.body,look,{fields:fields,upload:upload,onSave:function(){return ask("save")},canSave:function(){return ask("can").then(function(r){return !!r.can})},onMode:function(v){try{parent.postMessage({fl:2,on:v},location.origin)}catch(e){}},onChange:function(l,ch){
        try{raw.look=l;if(ch)raw[ch.field]=ch.value;sessionStorage.setItem("farhetna_preview",JSON.stringify(raw))}catch(e){}
        try{parent.postMessage({fl:1,look:l,change:ch},location.origin)}catch(e){}}})}}
  function load(){if(window.FarhetnaLook){go();return}var sc=document.createElement("script");sc.src="/live-edit.js?v=ed10";sc.onload=go;document.head.appendChild(sc)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",load);else load();
})();
