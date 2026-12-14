/* فرحتنا · الجولة الإرشادية (studio only).
   Points at the next thing to do, step by step, until the order is sent. It never clicks, types or sends anything for her:
   the overlay lets every tap through, and the bubble sits beside the field, never on it.
   Shows by itself once for a new visitor; «✨ ساعديني» starts it again any time. Steps already done, or not in her design, are skipped. */
(function(){"use strict";
var H=location.hash||"";
if(/[#&](s|i|e|code|edit|k)=|[#&]prep\b/.test(H))return;                    /* guests, the bride editing, prepared invites, staff tools */
if(!document.getElementById("wzNext")||!window.farhetnaWzCur)return;
var EN=(window.FarhetnaLang&&FarhetnaLang.get()==="en")||/^en/i.test(document.documentElement.lang||"")||/[?&#]lang=en\b/.test(location.search+H);
var TE={
  tpl:["Choose the design you love","Tap any design, you can change it later"],start:["Tap here to start designing your invite",""],
  kind:["Choose the occasion","Wedding, engagement, katb ketab…"],groom:["Write the groom's name here",""],bride:["Now write the bride's name",""],
  n1:["Your story is done, tap next",""],date:["Pick the date and time",""],venue:["Write the venue name",""],addr:["Write the address","Area and city"],need:["This field is required, write it here",""],map:["Add the venue location","Optional, but easier for your guests"],
  n2:["Tap next",""],photos:["Add your favourite photos","Optional, they appear inside the invite"],music:["Choose the music you love","Or keep the design's music"],n3:["Tap next to see your invite",""],
  cover:["See your full invite before paying","Exactly as your guests will see it"],pay:["Love it? Tap here to continue to payment",""],
  slug:["Choose your invite link name",""],transfer:["Here are the transfer details","Transfer the amount by InstaPay to this number"],
  receipt:["After transferring, upload the receipt here",""],name:["Write your name",""],phone:["Write your mobile number","Only if we need to reach you"],
  send:["Tap send, we'll check the payment and activate your invite",""],
  of:" of ",guide:"Your design guide",next:"Next →",back:"‹ Back",skip:"Skip tour",help:"💬 Need help?",btn:"✨ Help me design",btnS:"✨ Help",
  bye:"You can restart the tour any time from ✨ Help",need:"Still need help? We're here on WhatsApp 🤍",wa:"💬 WhatsApp",ok:"OK",sent:"Your order arrived 🎉 we'll check the transfer and activate your invite",
  waMsg:"Hi Farhetna 🤍 I'm designing my invite and need help:"},TA={
  tpl:["اختاري التصميم اللي عجبك","دوسي على أي تصميم، وتقدري تغيّريه بعدين"],start:["اضغطي هنا عشان تبدأي تصميم دعوتك",""],
  kind:["اختاري نوع المناسبة","فرح، خطوبة، كتب كتاب…"],groom:["اكتبي اسم العريس هنا",""],bride:["دلوقتي اكتبي اسم العروسة",""],
  n1:["كده حكايتكم خلصت، كمّلي",""],date:["اختاري تاريخ وميعاد المناسبة",""],venue:["اكتبي اسم القاعة أو المكان",""],addr:["اكتبي العنوان","المنطقة والمدينة"],need:["الخانة دي مطلوبة، اكتبيها هنا",""],map:["ضيفي لوكيشن القاعة","اختياري، بس بيسهّل على ضيوفك"],
  n2:["تمام، كمّلي",""],photos:["ضيفي صوركم المفضلة","اختياري، بتظهر جوه الدعوة"],music:["اختاري المزيكا اللي بتحبيها","أو سيبي مزيكا التصميم زي ما هي"],n3:["كمّلي عشان تشوفي دعوتك",""],
  cover:["شوفي دعوتك كاملة قبل الدفع","زي ما ضيوفك هيشوفوها بالظبط"],pay:["لو كل حاجة عجبتك، اضغطي هنا لاستكمال الدفع",""],
  slug:["اختاري اسم لينك دعوتك",""],transfer:["هنا هتلاقي بيانات التحويل","حوّلي المبلغ على InstaPay للرقم ده"],
  receipt:["بعد التحويل، ارفعي صورة الإيصال من هنا",""],name:["اكتبي اسمك",""],phone:["اكتبي رقم موبايلك","علشان لو احتجنا نكلمك"],
  send:["اضغطي إرسال الطلب، وهنراجع الدفع ونفعّل دعوتك",""],
  of:" من ",guide:"مساعدتك في التصميم",next:"التالي ←",back:"→ رجوع",skip:"تخطي الجولة",help:"💬 محتاجة مساعدة؟",btn:"✨ ساعديني أصمم دعوتي",btnS:"✨ ساعديني",
  bye:"تقدري ترجعي للجولة في أي وقت من «✨ ساعديني» فوق",need:"لسه محتاجة مساعدة؟ إحنا معاكي على واتساب 🤍",wa:"💬 كلّمينا واتساب",ok:"تمام",sent:"طلبك وصل 🎉 هنراجع التحويل ونفعّل دعوتك",
  waMsg:"أهلاً فرحتنا 🤍 أنا بصمم دعوتي ومحتاجة مساعدة:"};
var T=EN?TE:TA;
var WA="201280067110";
function $(i){return document.getElementById(i)}
function q(s){return document.querySelector(s)}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}}
function stat(i){try{if(window.farhetnaStat)farhetnaStat("tour",{i:i});else(window.__stQ=window.__stQ||[]).push(["tour",{i:i}])}catch(e){}}
function vis(el){if(!el||el.closest("[hidden]"))return false;var r=el.getBoundingClientRect();return r.width>0&&r.height>0}
function val(i){var e=$(i);return !!(e&&String(e.value||"").trim())}
function stage(){var d=$("getDone"),m=$("getMdl");if(d&&!d.hidden&&m&&m.classList.contains("open"))return"done";if(m&&m.classList.contains("open"))return"pay";try{return farhetnaWzCur()}catch(e){return"tpl"}}
var lastIn=0,lastTarget=null,clicked={};
function typed(i){var e=$(i);return val(i)&&!(document.activeElement===e&&Date.now()-lastIn<1500)}
function acc(k){var d=q('details.ac[data-k="'+k+'"]');return d&&!d.hidden?d.querySelector("summary"):null}
function nextOk(){var b=$("wzNext");return b&&!b.classList.contains("dis")}
/* the journey: [id, stage, element, done?, info (has «Next»)] */
var S=[
 ["tpl","tpl",function(){return q('#tpls .tpl[aria-pressed="true"]')||q("#tpls .tpl")},function(){return clicked.tpl},1],
 ["start","tpl",function(){return $("wzNext")},function(){return false}],
 ["kind","s1",function(){return $("kindChips")},function(){return clicked.kind},1],
 ["groom","s1",function(){return $("groom")},function(){return typed("groom")}],
 ["bride","s1",function(){var b=$("bride");return b&&!b.dataset.opt?b:null},function(){return typed("bride")}],
 ["n1","s1",function(){return nextOk()?$("wzNext"):null},function(){return false}],
 ["date","s2",function(){var d=$("date");return d&&(d.closest(".row")||d)},function(){var t=$("time");return val("date")&&(!t||!vis(t)||val("time"))}],
 ["venue","s2",function(){return $("venue")},function(){return typed("venue")}],
 ["addr","s2",function(){return $("addr")},function(){return typed("addr")}],
 ["map","s2",function(){return acc("pin")},function(){return val("map")},1],
 ["n2","s2",function(){return nextOk()?$("wzNext"):null},function(){return false}],
 ["photos","s3",function(){return acc("ph")},function(){return false},1],
 ["music","s3",function(){return acc("mus")},function(){return false},1],
 ["n3","s3",function(){return $("wzNext")},function(){return false}],
 ["cover","s4",function(){return q(".wz-cover")},function(){return clicked.cover},1],
 ["pay","s4",function(){return $("wzNext")},function(){return false}],
 ["slug","pay",function(){var w=$("slugWrap");return w&&vis(w)?w:null},function(){return typed("slugIn")}],
 ["transfer","pay",function(){var n=$("payNum");return n&&vis(n)?n.closest(".paynum"):null},function(){return clicked.transfer},1],
 ["receipt","pay",function(){var l=$("rcptLbl");return l&&vis(l)?l:null},function(){var r=$("rcptIn");return !!(r&&r.files&&r.files.length)||vis($("rcptPrev"))}],
 ["name","pay",function(){var n=$("nameIn");return n&&vis(n)?n:null},function(){return typed("nameIn")}],
 ["phone","pay",function(){var n=$("phoneIn");return n&&vis(n)?n:null},function(){return typed("phoneIn")}],
 ["send","pay",function(){return $("saveBtn")},function(){return false}],
 ["need","*",function(){return needEl()},function(){return false}]
];
/* a required field the steps above don't know (a design with its own fields): point at the first empty one */
function needEl(){var st=stage();if(!/^s[1-4]$/.test(st)||nextOk())return null;var sec=q('.wz-step[data-s="'+st+'"]');if(!sec)return null;
  var ls_=sec.querySelectorAll("label[for]");for(var i=0;i<ls_.length;i++){var m=ls_[i].querySelector("em.rq");if(!m||m.classList.contains("op"))continue;
    var f=$(ls_[i].getAttribute("for"));if(f&&vis(f)&&!String(f.value||"").trim())return f}return null}
var ID=S.map(function(s){return s[0]});
var on=false,R=null,cur=-1,hold=-1,passed={},since=0,tick=null,raf=0,touch=matchMedia("(pointer:coarse)").matches;

var CSS='#fhT{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:inherit}'+
'#fhT .rg{position:fixed;left:0;top:0;border-radius:16px;box-shadow:0 0 0 2px #c9a76a,0 0 0 7px rgba(201,167,106,.22),0 0 0 100vmax rgba(43,12,20,.2);transition:transform .55s cubic-bezier(.22,.8,.24,1),width .55s cubic-bezier(.22,.8,.24,1),height .55s cubic-bezier(.22,.8,.24,1),border-radius .55s;will-change:transform}'+
'#fhT .rg:after{content:"";position:absolute;inset:-2px;border-radius:inherit;box-shadow:0 0 18px 2px rgba(214,178,110,.55);animation:fhGl 2.2s ease-in-out infinite}'+
'@keyframes fhGl{50%{opacity:.35}}'+
'#fhT .pt{position:fixed;left:0;top:0;width:44px;height:54px;transition:transform .8s cubic-bezier(.45,.05,.2,1),opacity .25s;filter:drop-shadow(0 6px 10px rgba(60,15,25,.35))}'+
'#fhT .pt svg{width:100%;height:100%;display:block;transform-origin:30% 6%}'+
'#fhT .pt.tap svg{animation:fhTap 1.9s ease-in-out infinite}'+
'@keyframes fhTap{0%,55%,100%{transform:scale(1)}65%{transform:scale(.86) translateY(2px)}75%{transform:scale(1)}}'+
'#fhT .rpw{position:fixed;left:0;top:0;width:0;height:0}#fhT .rp{position:absolute;left:-8px;top:-8px;width:16px;height:16px;border-radius:50%;border:2px solid #d6b26e;opacity:0}'+
'#fhT .pt.tap+.rpw .rp{animation:fhRp 1.9s ease-out infinite}#fhT.ty .pt,#fhT.ty .rp{opacity:0!important;animation:none}'+
'@keyframes fhRp{0%,60%{transform:scale(.4);opacity:0}66%{opacity:.95}100%{transform:scale(3.2);opacity:0}}'+
'#fhT .bb{position:fixed;left:0;top:0;pointer-events:auto;width:min(330px,calc(100vw - 28px));background:linear-gradient(180deg,#fffaf3,#f8efe3);color:#4a1b26;border-radius:18px;padding:13px 15px 11px;box-shadow:0 14px 40px rgba(60,15,25,.28),inset 0 0 0 1px rgba(194,164,104,.55);transition:transform .5s cubic-bezier(.22,.8,.24,1);font-size:15px;line-height:1.55;text-align:start}'+
'#fhT .tl{position:absolute;width:14px;height:14px;background:#fdf6ec;transform:rotate(45deg)}'+
'#fhT .hd{display:flex;align-items:center;gap:8px;margin-bottom:3px;font-size:12px;color:#9a7444}'+
'#fhT .av{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f2dfb4,#c2a468);display:grid;place-items:center;font-size:12px;color:#5a1f2c;flex:none}'+
'#fhT .x{margin-inline-start:auto;border:0;background:none;color:#9a7444;font-size:20px;line-height:1;padding:2px 6px;cursor:pointer}'+
'#fhT .bb b{display:block;font-size:16px;color:#5a1424;font-weight:800}'+
'#fhT .bb p{margin:2px 0 0;color:#6d4a52;font-size:13.5px}#fhT .bb p:empty{display:none}'+
'#fhT .ft{display:flex;align-items:center;gap:6px;margin-top:9px;flex-wrap:wrap}'+
'#fhT .dots{display:flex;gap:4px;margin-inline-end:auto}#fhT .dots i{width:6px;height:6px;border-radius:3px;background:#e4d3bb;transition:all .3s}#fhT .dots i.on{width:16px;background:#8a2a3c}'+
'#fhT .k{border:0;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer;background:#f1e4d1;color:#5a1424}'+
'#fhT .k.p{background:#6d1f30;color:#fff}#fhT .k.sk{background:none;color:#9a7444;text-decoration:underline;text-underline-offset:3px;padding:7px 4px}'+
'#fhT .hl{display:block;margin-top:8px;font-size:13px;color:#1e7a3b;text-decoration:none}#fhT [hidden]{display:none!important}'+
'#fhT .bb.in{animation:fhFade .45s cubic-bezier(.22,.8,.24,1)}@keyframes fhFade{from{opacity:0}}@keyframes fhIn{from{opacity:0;transform:translateY(6px) scale(.98)}}'+
'#fhT .ok{position:fixed;left:0;top:0;font-size:13px;background:#5a1424;color:#fff;border-radius:999px;padding:6px 12px;opacity:0;transition:opacity .3s;white-space:nowrap}'+
'#fhT.pz .rg,#fhT.pz .pt,#fhT.pz .rp,#fhT.pz .bb,#fhT.nb .bb{visibility:hidden}'+
'.fhTB{border:0;border-radius:999px;padding:8px 12px;font:inherit;font-size:13px;background:linear-gradient(180deg,#fffaf3,#f3e6d2);color:#5a1424;box-shadow:inset 0 0 0 1px rgba(194,164,104,.6);cursor:pointer;white-space:nowrap}'+
'.fhTG{display:flex;align-items:center;gap:6px}'+
'#fhTn{position:fixed;z-index:2147483000;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));max-width:420px;margin:0 auto;background:linear-gradient(180deg,#fffaf3,#f8efe3);color:#4a1b26;border-radius:18px;padding:13px 15px;box-shadow:0 14px 40px rgba(60,15,25,.28),inset 0 0 0 1px rgba(194,164,104,.55);font-size:14.5px;line-height:1.6;animation:fhIn .45s;white-space:pre-line}#fhTn .r{white-space:normal}'+
'#fhTn .r{display:flex;gap:8px;margin-top:9px;justify-content:flex-end}#fhTn a,#fhTn button{border:0;border-radius:999px;padding:8px 14px;font:inherit;font-size:13.5px;text-decoration:none;cursor:pointer;background:#f1e4d1;color:#5a1424}#fhTn a{background:#1e7a3b;color:#fff}';
var HAND='<svg viewBox="0 0 44 54" aria-hidden="true"><path d="M13 3.5c2.6 0 4.3 1.8 4.3 4.4v14.3l1.1-.3c.3-2.2 2-3.4 4-3.4s3.6 1.3 3.9 3.3c.7-1.5 2.1-2.3 3.8-2.3 2.3 0 3.9 1.6 4 3.9.7-1 1.8-1.5 3.1-1.5 2.2 0 3.7 1.6 3.7 4v10.8c0 8.6-5.6 14.3-13.6 14.3h-2.3c-5.1 0-8.4-2-11.1-6L4.4 34.4c-1.4-2-1-4.4.8-5.6 1.7-1.1 3.9-.7 5.3 1l1.8 2.3V7.9c0-2.6-.3-4.4.7-4.4z" fill="#fffaf3" stroke="#6d1f30" stroke-width="2" stroke-linejoin="round"/><path d="M22.4 22v7M30.1 23v6M37 24.5v5" stroke="#c2a468" stroke-width="1.6" stroke-linecap="round"/></svg>';
var ARROW='<svg viewBox="0 0 44 54" aria-hidden="true"><path d="M6 4l26 22.5-11.6 1.2 7 14.3-5.2 2.5-6.9-14.4L6 38.5z" fill="#6d1f30" stroke="#f2dfb4" stroke-width="2" stroke-linejoin="round"/></svg>';
var styled=false;function style(){if(styled)return;styled=true;var s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s)}

function waLink(){var t=T.waMsg,d=window.farhetnaDraftTok&&farhetnaDraftTok();if(d)t+="\n"+location.origin+location.pathname+"#d="+d;return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
function helped(){try{window.farhetnaStat&&farhetnaStat("help",{})}catch(e){}}
function build(){style();R=document.createElement("div");R.id="fhT";R.dir=EN?"ltr":"rtl";
  R.innerHTML='<div class="rg"></div><div class="pt">'+(touch?HAND:ARROW)+'</div><div class="rpw"><div class="rp"></div></div>'+
   '<div class="bb" role="dialog" aria-live="polite" aria-label="الجولة الإرشادية"><div class="tl"></div><div class="hd"><span class="av">✦</span><span class="cn"></span><button type="button" class="x" aria-label="×">×</button></div>'+
   '<b></b><p></p><div class="ft"><span class="dots"></span><button type="button" class="k sk"></button><button type="button" class="k bk"></button><button type="button" class="k p nx"></button></div><a class="hl" target="_blank" rel="noopener" hidden></a></div><div class="ok"></div>';
  document.body.appendChild(R);
  var bb=R.querySelector(".bb");bb.querySelector(".sk").textContent=T.skip;bb.querySelector(".bk").textContent=T.back;bb.querySelector(".nx").textContent=T.next;
  var hl=bb.querySelector(".hl");hl.textContent=T.help;hl.onclick=function(){hl.href=waLink();helped()};hl.href=waLink();
  bb.querySelector(".x").onclick=function(){stop("skip")};bb.querySelector(".sk").onclick=function(){stop("skip")};
  bb.querySelector(".nx").onclick=function(){if(cur>=0){passed[ID[cur]]=1;hold=-1;step(true)}};
  bb.querySelector(".bk").onclick=back;}

/* which step is she on now? the first one in her current stage that isn't done, missing or already passed */
function pick(){var st=stage(),i,s;
  if(hold>=0&&S[hold][1]===st&&S[hold][2]())return hold;hold=-1;
  var c=[];for(i=0;i<S.length;i++){s=S[i];if(s[1]!==st&&s[1]!=="*")continue;var el=s[2]();if(!el||!vis(el))continue;if(passed[s[0]]||s[3]())continue;
    if(st!=="pay")return i;c.push([i,s[0]==="send"?1e9:el.getBoundingClientRect().top+(window.scrollY||0)])}
  /* the payment window: in the order she sees it, sending last */
  c.sort(function(a,b){return a[1]-b[1]});return c.length?c[0][0]:-1}
function step(force){if(!on)return;var st=stage();
  if(st==="done"){toast(T.sent);stat("done:sent");end(false);return}
  if(document.getElementById("fhA")||document.getElementById("fhL")||document.getElementById("draftSh")){R.classList.add("pz");return}R.classList.remove("pz");
  var i=pick();if(i<0){R.classList.add("pz");return}
  if(i!==cur){var was=cur;cur=i;since=Date.now();if(was>=0&&S[was][1]===S[i][1]&&i>was&&!passed[ID[was]])ok();show(true);stat("st:"+ID[i]);if(ID[i]==="send")stat("done:end")}
  else place()}
function show(scroll){var s=S[cur],el=s[2](),bb=R.querySelector(".bb"),t=T[s[0]];
  bb.querySelector("b").textContent=t[0];bb.querySelector("p").textContent=t[1];
  var list=S.filter(function(x){return x===s||!!x[2]()}),n=list.indexOf(s)+1;
  bb.querySelector(".cn").textContent=T.guide+" · "+n+T.of+list.length;
  var stg=["tpl","s1","s2","s3","s4","pay"].indexOf(s[1]);bb.querySelector(".dots").innerHTML=[0,1,2,3,4,5].map(function(k){return'<i class="'+(k===stg?"on":"")+'"></i>'}).join("");
  bb.querySelector(".nx").hidden=!s[4];bb.querySelector(".bk").hidden=!prevOf(cur);bb.querySelector(".hl").hidden=true;
  bb.classList.remove("in");void bb.offsetWidth;bb.classList.add("in");
  var pt=R.querySelector(".pt");pt.classList.remove("tap");setTimeout(function(){pt.classList.add("tap")},850);
  if(scroll)into(el);place()}
function into(el){var r=el.getBoundingClientRect(),vh=vv().h,bot=botH();
  if(r.top<70||r.bottom>vh-bot-170){var ae=document.activeElement;if(touch&&ae&&/INPUT|TEXTAREA/.test(ae.tagName)&&ae!==el&&r.top>60&&r.bottom<vh-60)return;
    try{el.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){el.scrollIntoView()}}}
function vv(){var v=window.visualViewport;return v?{h:v.height,t:v.offsetTop,w:v.width}:{h:innerHeight,t:0,w:innerWidth}}
function botH(){var b=q(".wz-bot");if(!b||stage()==="pay")return 0;var r=b.getBoundingClientRect();return r.top<innerHeight?Math.max(0,innerHeight-r.top):0}
function place(){if(!on||cur<0)return;var s=S[cur],el=s[2]();if(!el||!vis(el)){step();return}
  var r=el.getBoundingClientRect(),v=vv(),pad=6,isNext=el.id==="wzNext"||el.id==="saveBtn",rad=isNext?40:16;
  var rg=R.querySelector(".rg"),pt=R.querySelector(".pt"),rpw=R.querySelector(".rpw"),bb=R.querySelector(".bb"),tl=bb.querySelector(".tl");
  /* moved with transform (not top/left): smoother, and the page does not count it as a layout shift */
  rg.style.transform="translate("+(r.left-pad)+"px,"+(r.top-pad)+"px)";rg.style.width=(r.width+pad*2)+"px";rg.style.height=(r.height+pad*2)+"px";rg.style.borderRadius=rad+"px";
  var tx=r.left+r.width*(s[0]==="kind"?.75:.5),ty=r.top+r.height*.6;
  pt.style.transform="translate("+(tx-(touch?13:6))+"px,"+(ty-(touch?3:4))+"px)";rpw.style.transform="translate("+tx+"px,"+ty+"px)";
  var ae=document.activeElement,typing=ae===el||(ae&&el.contains&&el.contains(ae)&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName));R.classList.toggle("ty",!!typing);
  var bw=bb.offsetWidth,bh=bb.offsetHeight,g=14,top0=v.t+8,bottom=v.t+v.h-(typing?8:botH())-8,below=r.bottom+pad+g+(touch?30:24),above=r.top-pad-g-bh,dn;
  if(isNext||(typing&&touch))dn=false;else dn=below+bh<=bottom||above<top0;
  var top=dn?below:above;top=Math.max(top0,Math.min(bottom-bh,top));
  if(top<r.bottom+pad&&top+bh>r.top-pad){top=dn?Math.max(top,r.bottom+pad+6):Math.min(top,r.top-pad-bh-6)}   /* never on the field */
  if(typing&&(top<top0||top+bh>v.t+v.h)&&r.bottom+pad+6+bh<=v.t+v.h){dn=true;top=r.bottom+pad+6}
  R.classList.toggle("nb",top<top0-2||top+bh>v.t+v.h+2);                               /* no room (keyboard open): the ring alone stays */
  var left=Math.min(v.w-bw-14,Math.max(14,tx-bw/2));bb.style.transform="translate("+left+"px,"+top+"px)";
  var tlx=Math.min(bw-28,Math.max(14,tx-left-7));tl.style.left=tlx+"px";tl.style.top=dn?"-7px":"";tl.style.bottom=dn?"":"-7px";
  tl.style.boxShadow=dn?"inset 1px 1px 0 rgba(194,164,104,.55)":"inset -1px -1px 0 rgba(194,164,104,.55)";
  var hl=bb.querySelector(".hl");if(hl.hidden&&Date.now()-since>60e3){hl.hidden=false;hl.href=waLink()}}
function prevOf(i){if(S[i][1]==="*")return 0;for(var j=i-1;j>=0;j--){if(S[j][1]!==S[i][1])break;var e=S[j][2]();if(e&&vis(e))return j+1}
  var w=["s1","s2","s3","s4"].indexOf(S[i][1]);return w>=0?-1:0}
function back(){var p=prevOf(cur);stat("back:"+ID[cur]);
  if(p>0){hold=p-1;delete passed[ID[hold]];step(true);return}
  if(p===-1){var st=["tpl","s1","s2","s3","s4"],k=st.indexOf(stage());try{window.scrollTo(0,0);farhetnaWzGo(st[k-1])}catch(e){}
    for(var j=S.length-1;j>=0;j--)if(S[j][1]===st[k-1]){var e=S[j][2]();if(e){hold=j;break}}cur=-1;setTimeout(step,350)}}
function ok(){var o=R.querySelector(".ok"),r=R.querySelector(".rg").getBoundingClientRect();o.textContent=EN?"Done ✓":"تمام ✓";
  o.style.transform="translate("+Math.max(10,r.left+r.width/2-30)+"px,"+Math.max(10,r.top-34)+"px)";o.style.opacity=1;setTimeout(function(){o.style.opacity=0},900)}
function toast(t,btns){var n=$("fhTn");if(n)n.remove();style();n=document.createElement("div");n.id="fhTn";n.dir=EN?"ltr":"rtl";n.setAttribute("role","status");
  var d=document.createElement("div");d.textContent=t;n.appendChild(d);var r=document.createElement("div");r.className="r";
  (btns||[]).forEach(function(b){var e=document.createElement(b.href?"a":"button");e.textContent=b.t;if(b.href){e.href=b.href;e.target="_blank";e.rel="noopener"}
    e.onclick=function(){b.fn&&b.fn();setTimeout(function(){n.remove()},200)};r.appendChild(e)});
  if(btns&&btns.length)n.appendChild(r);document.body.appendChild(n);setTimeout(function(){if(n.parentNode)n.remove()},btns&&btns.length?12e3:3500)}
/* one help offer after the tour, counted with the help cards so she never gets both */
function offerHelp(){var n=+(ss("fh_assist_n")||0),seen={};try{seen=JSON.parse(ss("fh_assist_seen")||"{}")}catch(e){}
  if(n>=2||seen.tour||+ls("fh_assist_off")>Date.now()||stage()==="done"){toast(T.bye);return}
  seen.tour=1;ss("fh_assist_seen",JSON.stringify(seen));ss("fh_assist_n",String(n+1));
  toast(T.need+"\n"+T.bye,[{t:T.wa,href:waLink(),fn:helped},{t:T.ok}])}
function start(how){if(on)return;if(!R)build();on=true;window.__fhTourOn=true;R.hidden=false;cur=-1;hold=-1;passed={};ls("fh_tour","1");
  var a=$("fhA");if(a)a.remove();stat("start:"+how);step();clearInterval(tick);tick=setInterval(step,400)}
function end(help){on=false;window.__fhTourOn=false;clearInterval(tick);if(R)R.hidden=true;cur=-1;if(help)offerHelp()}
function stop(why){if(!on)return;stat("skip:"+(cur>=0?ID[cur]:"x"));end(true)}
document.addEventListener("farhetna:lang",function(e){EN=e.detail==="en";T=EN?TE:TA;
  var b=q(".fhTB");if(b){b.textContent=innerWidth<520?T.btnS:T.btn;b.setAttribute("aria-label",T.btn)}
  if(R){R.dir=EN?"ltr":"rtl";var bb=R.querySelector(".bb");bb.querySelector(".sk").textContent=T.skip;bb.querySelector(".bk").textContent=T.back;bb.querySelector(".nx").textContent=T.next;bb.querySelector(".hl").textContent=T.help;if(on&&cur>=0)show(false)}});
window.farhetnaTour={start:function(){start("manual")},stop:function(){stop("skip")},on:function(){return on}};

/* what she does on the page */
document.addEventListener("input",function(){lastIn=Date.now();if(hold>=0)hold=-1},true);
document.addEventListener("change",function(){if(hold>=0)hold=-1},true);
document.addEventListener("click",function(e){var t=e.target;if(!t||!t.closest||(R&&R.contains(t)))return;
  if(t.closest("#kindChips"))clicked.kind=1;if(t.closest("#tpls .tpl"))clicked.tpl=1;if(t.closest(".wz-cover"))clicked.cover=1;if(t.closest("#copyNum")||t.closest(".paynum"))clicked.transfer=1;if(hold>=0)hold=-1},true);
document.addEventListener("keydown",function(e){if(on&&e.key==="Escape")stop("skip")});
function soon(){if(!on||raf)return;raf=requestAnimationFrame(function(){raf=0;place()})}
addEventListener("scroll",soon,{passive:true,capture:true});addEventListener("resize",soon);if(window.visualViewport){visualViewport.addEventListener("resize",soon);visualViewport.addEventListener("scroll",soon)}

/* «✨ ساعديني» in the top bar */
function button(){var h=q(".wz-top .wz-help");if(!h||q(".fhTB"))return;style();var g=document.createElement("span");g.className="fhTG";h.parentNode.insertBefore(g,h);
  var b=document.createElement("button");b.type="button";b.className="fhTB";b.textContent=innerWidth<520?T.btnS:T.btn;b.setAttribute("aria-label",T.btn);
  b.onclick=function(){if(on){stop("skip");return}start("manual")};g.appendChild(b);g.appendChild(h)}
/* by itself: once, for a new visitor, at the start of designing (not for a saved draft, not for the owner) */
function auto(){button();var staff=false;try{staff=!!(sessionStorage.getItem("fp")||localStorage.getItem("farhetna_staff")==="1")}catch(e){}
  if(ls("fh_tour")||staff||/[#&]d=/.test(H)||/[?&](qa|notour)=/.test(location.search))return;
  var st=stage();if(st!=="tpl"&&st!=="s1")return;if(document.querySelector(".mdl.open"))return;start("auto")}
var go=function(){setTimeout(auto,1500)};if(document.readyState==="complete")go();else addEventListener("load",go);
})();
