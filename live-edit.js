/* فرحتنا · المحرر المباشر (Live editor)
   - FarhetnaLook.apply(root, look): يطبّق تعديلات العروسة (كلام / خط / لون / حجم) على أي دعوة.
   - FarhetnaLook.editor(root, look, opts): في المعاينة بس — العروسة تدوس على أي كلام في الدعوة وتعدّله.
   look = { t:{ "<الكلام الأصلي>":"<الكلام الجديد>" }, s:{ "<الكلام>":{f:"<خط>",c:"#لون",z:1.2} } } */
(function(){
"use strict";
if(window.FarhetnaLook)return;

var FONTS=[
  {n:"الأصلي",f:""},
  {n:"رقعة",f:"Aref Ruqaa"},{n:"أميري",f:"Amiri"},{n:"المسيري",f:"El Messiri"},{n:"ريم كوفي",f:"Reem Kufi"},
  {n:"مرهي",f:"Marhey"},{n:"القاهرة",f:"Cairo"},{n:"لاله زار",f:"Lalezar"},
  {n:"Great Vibes",f:"Great Vibes"},{n:"Pinyon",f:"Pinyon Script"},{n:"Playfair",f:"Playfair Display"},
  {n:"Cormorant",f:"Cormorant Garamond"},{n:"Dancing",f:"Dancing Script"}
];
var COLORS=["","#c9a24a","#e8cf8f","#ffffff","#f4e6c8","#6d1f2f","#a3263a","#c77d8a","#7d8f6a","#22385a","#2b2b2b","#000000"];
var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,SVG:1,svg:1,TITLE:1};
var ORIG=new WeakMap(),BASE=new WeakMap(),STY=new WeakMap();
/* the element that carries the style of these words: its own parent when the words are alone there,
   otherwise a small <span> around just these words (so «يوسف & مريم» can have two different looks) */
function hostOf(n,doc){var p=n.parentNode;if(p.classList&&p.classList.contains("fl-w"))return p;
  for(var c=p.firstChild;c;c=c.nextSibling)if(c!==n&&(c.nodeType===1||(c.nodeType===3&&trim(c.nodeValue)))){
    var w=doc.createElement("span");w.className="fl-w";p.insertBefore(w,n);w.appendChild(n);return w}
  return p}
function trim(s){return String(s||"").replace(/\s+/g," ").trim()}
function ui(n){return n&&n.closest&&n.closest(".fl-ui,#farhetnaMw,#fhShare,#fhToast")}

var loaded={};
function loadFont(doc,f){if(!f||loaded[f])return;loaded[f]=1;
  try{var l=doc.createElement("link");l.rel="stylesheet";
    l.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(f).replace(/%20/g,"+")+":wght@400;700&display=swap";
    doc.head.appendChild(l)}catch(e){}}

function texts(root,cb){
  var doc=root.ownerDocument||root,w=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentNode;if(!p||SKIP[p.nodeName]||ui(p))return NodeFilter.FILTER_REJECT;
    return trim(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n,all=[];
  while((n=w.nextNode()))all.push(n);all.forEach(cb)}
function keyOf(n){return ORIG.has(n)?ORIG.get(n):trim(n.nodeValue)}

/* ---------- hiding: words, a whole section, and the studio's section switches (all designs, one place) ---------- */
var SECSEL="section,.cd-page,[data-fl-sec]";
var UNIT=/^(ثانية|ثانيه|ثواني|ثوان|ثوانى|Seconds?|Secs?|sec|دقيقة|دقيقه|دقايق|دقائق|Minutes?|Mins?|ساعة|ساعه|ساعات|Hours?|Hrs?|يوم|أيام|ايام|Days?)$/i;
var SEC=/^(ثانية|ثانيه|ثواني|ثوان|ثوانى|Seconds?|Secs?|sec)$/i;
var MAPKW=/(خريطة|خرائط|الخريطه|اللوكيشن|لوكيشن|\bMaps?\b|Directions|\bLocation\b)/i;
var RSVPTX=/^(تأكيد ?الحضور|أك+ّ?د ?حضورك(م)?|أكدوا ?حضوركم|RSVP|Confirm( attendance)?|Will you attend\??)$/i;
function vis(el){try{return el.checkVisibility?el.checkVisibility({checkOpacity:false,checkVisibilityCSS:true}):!!(el.offsetWidth||el.offsetHeight||el.getClientRects().length)}catch(e){return true}}
function secOf(el){if(!el||!el.closest)return null;var s=el.closest(SECSEL);if(s)return s;
  /* designs without sections: the block that sits straight under the page */
  var e=el,doc=el.ownerDocument;while(e&&e.parentElement&&e.parentElement!==doc.body&&!/^(MAIN)$/.test(e.parentElement.nodeName)&&e.parentElement.id!=="main")e=e.parentElement;
  return e&&e!==doc.body?e:null}
function firstKey(el){var w=(el.ownerDocument||el).createTreeWalker(el,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var p=n.parentNode;if(!p||SKIP[p.nodeName]||ui(p))continue;var k=keyOf(n);if(k)return k}return""}
function secKey(sec){if(!sec)return"";if(sec.dataset&&sec.dataset.flSk)return sec.dataset.flSk;var k=sec.id?"#"+sec.id:"t:"+firstKey(sec);try{sec.dataset.flSk=k}catch(e){}return k}
/* the smallest box that holds only these words (so hiding them leaves no empty line) */
function blockOf(n){var p=n.parentNode,t=trim(n.nodeValue);if(!p)return null;
  /* other words share this line: hide just these words, never their neighbours */
  if(trim(p.textContent)!==t)return hostOf(n,p.ownerDocument);
  while(p.parentElement&&!p.matches(SECSEL)&&!p.parentElement.matches(SECSEL)&&p.parentElement!==p.ownerDocument.body&&trim(p.parentElement.textContent)===trim(p.textContent))p=p.parentElement;
  return p}
function rsvpEls(root){var out=[];
  [].forEach.call(root.querySelectorAll("form,textarea,input:not([type=hidden]):not([type=radio]):not([type=checkbox]):not([type=color]):not([type=file])"),function(el){if(ui(el))return;
    var r=el.closest("[id*=rsvp i],[class*=rsvp i]")||el.closest("form");
    if(!r){r=el;for(var i=0;i<5&&r.parentElement&&!r.parentElement.matches(SECSEL);i++){r=r.parentElement;if(r.querySelector("button,[type=submit]"))break}}
    /* only an RSVP box: not the guests' photo or wishes box */
    if(!r.querySelector("input[type=radio]")&&!/حضور|هحضر|هكون معاك|الأفراد|عدد الحض|RSVP|attend|guests|Confirm/i.test(r.textContent||""))return;
    if(out.indexOf(r)<0)out.push(r)});
  /* the buttons that open the RSVP ("تأكيد الحضور") */
  [].forEach.call(root.querySelectorAll("a,button,[role=button],[onclick]"),function(el){if(ui(el))return;var t=trim(el.textContent);if(t.length>30)return;
    if(RSVPTX.test(t)||RSVPTX.test(t.replace(/\s+/g,""))||RSVPTX.test(t.replace(/[^\u0600-\u06FFa-zA-Z ]/g,"").trim()))if(out.indexOf(el)<0)out.push(el)});
  return out.filter(function(a){return !out.some(function(b){return b!==a&&b.contains(a)})})}
function cdEls(root){var out=[];
  texts(root,function(n){if(!SEC.test(trim(n.nodeValue)))return;var e=n.parentNode,best=null;
    for(var i=0;e&&i<6&&e!==root;i++,e=e.parentElement){var c=0;texts(e,function(m){if(UNIT.test(trim(m.nodeValue)))c++});if(c>=3){best=e;break}}
    if(best&&out.indexOf(best)<0)out.push(best)});
  return out.filter(function(a){return !out.some(function(b){return b!==a&&b.contains(a)})})}
function mapEls(root){var out=[];
  [].forEach.call(root.querySelectorAll("a[href],button,[role=button],[onclick],iframe[src]"),function(el){if(ui(el))return;
    var h=(el.getAttribute("href")||el.getAttribute("src")||"")+" "+(el.getAttribute("onclick")||"");
    var isMap=/google\.[a-z.]+\/maps|maps\.google|maps\.app\.goo\.gl|goo\.gl\/maps|waze\.com|maps\.apple/i.test(h)||(el.nodeName!=="IFRAME"&&trim(el.textContent).length<=34&&MAPKW.test(trim(el.textContent)));
    if(isMap&&out.indexOf(el)<0)out.push(el)});return out}
/* a map link that is also the hall's name: keep the words, drop only the link */
function mapOnly(el){var t=trim(el.textContent);if(el.nodeName==="IFRAME")return true;
  if(!t){var w=el.ownerDocument.defaultView;return !el.querySelector("img,picture,video")&&!/url\(/.test(w.getComputedStyle(el).backgroundImage||"")}
  return t.length<=34&&MAPKW.test(t)}
var UNL=new Set();
/* after a part is hidden: a section left with only a title (or nothing) goes too, so no empty page stays */
function emptyish(sec,names){var n=0,c=0,bad=false;texts(sec,function(t){if(bad)return;var p=t.parentNode;if(!vis(p))return;var v=trim(t.nodeValue);
    if(names&&names.some(function(x){return x&&v.indexOf(x)>-1}))bad=true;if(p.closest("h1,h2,h3,h4,h5,h6"))return;n+=v.length;c++});
  /* only a title, or a title and one short line, is left */
  return !bad&&c<=1&&n<=45}
var HID=new Set();
function hideRun(root,look){
  var want=new Set(),touched=new Set(),h=look.h||{},hs=look.hs||[],sw=look.__hide||[];
  function add(el,collapse){if(!el||el===root||ui(el))return;want.add(el);if(collapse){var s=secOf(el);if(s&&s!==el)touched.add(s)}}
  if(Object.keys(h).length)texts(root,function(n){if(h[keyOf(n)])add(blockOf(n),true)});
  if(hs.length)[].forEach.call(root.querySelectorAll(SECSEL),function(sec){if(hs.indexOf(secKey(sec))>-1)add(sec,false)});
  if(sw.indexOf("rsvp")>-1)rsvpEls(root).forEach(function(e){add(e,true)});
  if(sw.indexOf("cd")>-1)cdEls(root).forEach(function(e){add(e,true)});
  var unl=new Set();if(sw.indexOf("map")>-1)mapEls(root).forEach(function(e){if(mapOnly(e))add(e,true);else unl.add(e)});
  UNL.forEach(function(a){if(!unl.has(a)){if(a.dataset.flHref!=null){a.setAttribute("href",a.dataset.flHref);delete a.dataset.flHref}a.style.pointerEvents=a.dataset.flPe||"";delete a.dataset.flPe;[].forEach.call(a.querySelectorAll("svg[data-fl-hd]"),function(i){i.style.display=i.dataset.flHd;delete i.dataset.flHd});UNL.delete(a)}});
  unl.forEach(function(a){if(!UNL.has(a)){if(a.hasAttribute("href")){a.dataset.flHref=a.getAttribute("href");a.removeAttribute("href")}a.dataset.flPe=a.style.pointerEvents||"";a.style.pointerEvents="none";
    [].forEach.call(a.querySelectorAll("svg"),function(i){i.dataset.flHd=i.style.display||"";i.style.display="none"});UNL.add(a)}});
  /* buttons that only jump to a hidden part ("تأكيد الحضور" → #rsvp) go with it */
  if(want.size){var doc=root.ownerDocument||root;[].forEach.call(root.querySelectorAll('a[href^="#"]'),function(a){var id=(a.getAttribute("href")||"").slice(1);if(!id)return;var t=doc.getElementById(id);
    if(t&&[].some.call(Array.from(want),function(w){return w===t||w.contains(t)}))add(a,true)})}
  HID.forEach(function(el){if(!want.has(el)){el.style.display=el.dataset.flHd||"";delete el.dataset.flHd;delete el.dataset.flH;HID.delete(el)}});
  want.forEach(function(el){if(!HID.has(el)){el.dataset.flHd=el.style.display||"";el.dataset.flH="1";el.style.setProperty("display","none","important");HID.add(el)}});
  var names=look.__names||[];
  /* only a section on screen right now (paged designs keep the other pages hidden) */
  touched.forEach(function(sec){if(!HID.has(sec)&&vis(sec)&&emptyish(sec,names)){sec.dataset.flHd=sec.style.display||"";sec.dataset.flH="1";sec.style.setProperty("display","none","important");HID.add(sec)}});
}

function styleEl(el,st,doc){
  if(!el||!el.style)return;
  if(!BASE.has(el))BASE.set(el,{f:el.style.fontFamily,c:el.style.color,z:el.style.fontSize,
    px:parseFloat((doc.defaultView||window).getComputedStyle(el).fontSize)||0,webkit:el.style.webkitTextFillColor,bg:el.style.backgroundImage,tr:el.style.translate,d:el.style.display});
  var b=BASE.get(el);
  if(st&&st.f){loadFont(doc,st.f);el.style.fontFamily='"'+st.f+'",'+(b.f||"serif")}else el.style.fontFamily=b.f;
  if(st&&st.c){el.style.color=st.c;el.style.webkitTextFillColor=st.c;el.style.backgroundImage="none"}
  else{el.style.color=b.c;el.style.webkitTextFillColor=b.webkit;el.style.backgroundImage=b.bg}
  if(st&&st.z&&st.z!==1&&b.px)el.style.fontSize=(b.px*st.z).toFixed(1)+"px";else el.style.fontSize=b.z;
  /* moved by hand: offsets are kept as a share of the screen width so they fit every phone */
  if(st&&(st.x||st.y)){var vw=(doc.defaultView||window).innerWidth||390;
    if((doc.defaultView||window).getComputedStyle(el).display==="inline")el.style.display="inline-block";
    el.style.translate=((st.x||0)*vw).toFixed(1)+"px "+((st.y||0)*vw).toFixed(1)+"px"}
  else{el.style.translate=b.tr;el.style.display=b.d}
}

/* ---------- pictures: look.b = { "<original picture url>": {u:"<new url>", v:true if video} } ---------- */
function absUrl(doc,u){try{return new URL(u,doc.baseURI).href}catch(e){return u}}
function bgUrl(cs){var m=/url\((["']?)(.*?)\1\)/.exec(cs.backgroundImage||"");return m?m[2]:""}
/* what picture is this element showing (and so what it should be remembered by) */
function picOf(el,doc){
  if(!el||el.nodeType!==1)return null;var win=doc.defaultView||window;
  if(el.dataset&&el.dataset.flB)return{el:el,k:el.dataset.flB};
  if(el.nodeName==="IMG"){var u=el.currentSrc||el.src;return u&&!/^data:image\/svg/.test(u)?{el:el,k:absUrl(doc,el.getAttribute("src")||u)}:null}
  if(el.nodeName==="VIDEO"){var v=el.currentSrc||el.src||(el.querySelector("source")||{}).src;return v?{el:el,k:absUrl(doc,v)}:null}
  var b=bgUrl(win.getComputedStyle(el));if(b&&!/^data:image\/svg/.test(b))return{el:el,k:absUrl(doc,b)};
  return null}
function vidFor(doc,u,cls){var v=doc.createElement("video");v.className=(cls||"")+" fl-vid";v.src=u;v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.playsInline=true;
  v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("autoplay","");v.setAttribute("loop","");try{v.play().catch(function(){})}catch(e){}return v}
/* where the bride moved her photo inside its frame: x/y are 0–100 (% like object-position) */
function posPic(el,to){var ov=el.__flVid,has=to&&(to.x!=null||to.y!=null),pos=has?(+(to.x!=null?to.x:50)).toFixed(1)+"% "+(+(to.y!=null?to.y:50)).toFixed(1)+"%":"";
  var t=(el.nodeName==="IMG"||el.nodeName==="VIDEO")?"objectPosition":"backgroundPosition";
  if(el.dataset.flPos0==null){if(!has)return;el.dataset.flPos0=el.style[t]||""}
  el.style[t]=has?pos:el.dataset.flPos0;if(ov)ov.style.objectPosition=has?pos:"";if(!has)delete el.dataset.flPos0}
function applyPics(root,b){
  var doc=root.ownerDocument||root,keys=Object.keys(b||{}),win=doc.defaultView||window;
  var els=root.querySelectorAll?root.querySelectorAll("*"):[];
  for(var i=0;i<els.length;i++){var el=els[i];if(ui(el)||el.classList.contains("fl-vid"))continue;
    var k=el.dataset.flB||null;
    if(!k){if(!keys.length)continue;var p=picOf(el,doc);if(!p||!b[p.k])continue;k=p.k;el.dataset.flB=k}
    var to=b[k];if(to&&!to.u){/* only moved inside its frame, picture unchanged */posPic(el,to);continue}if(to&&el.dataset.flBad===to.u)to=null;
    if(!to){/* back to the original */
      if(el.dataset.flOld!=null){if(el.nodeName==="IMG"||el.nodeName==="VIDEO")el.src=el.dataset.flOld;else el.style.backgroundImage=el.dataset.flOld}
      var ov=el.__flVid;if(ov){ov.remove();el.__flVid=null;el.style.visibility=el.dataset.flVis||""}
      posPic(el,null);if(!el.hasAttribute("data-fl-fixed"))delete el.dataset.flB;delete el.dataset.flOld;delete el.dataset.flNow;continue}
    if(el.dataset.flNow===to.u){posPic(el,to);continue}
    if(el.dataset.flOld==null)el.dataset.flOld=(el.nodeName==="IMG"||el.nodeName==="VIDEO")?(el.getAttribute("src")||""):(el.style.backgroundImage||"");
    if(el.__flVid){el.__flVid.remove();el.__flVid=null;el.style.visibility=el.dataset.flVis||""}
    if(!to.v){
      if(el.nodeName==="IMG"){el.removeAttribute("srcset");el.src=to.u}
      else if(el.nodeName==="VIDEO"){try{el.pause()}catch(e){}el.querySelectorAll("source").forEach(function(x){x.remove()});el.removeAttribute("src");el.poster=to.u;try{el.load()}catch(e){}}
      else el.style.backgroundImage="url(\""+to.u+"\")";
    }else{
      if(el.nodeName==="VIDEO"){el.querySelectorAll("source").forEach(function(s){s.remove()});el.src=to.u;el.muted=true;try{el.load();el.play().catch(function(){})}catch(e){}}
      else if(el.nodeName==="IMG"){var v=vidFor(doc,to.u,el.className);v.style.cssText=el.style.cssText;var cs=win.getComputedStyle(el);
        v.style.objectFit=cs.objectFit||"cover";v.style.width=cs.width;v.style.height=cs.height;v.style.position=cs.position==="static"?"relative":cs.position;
        el.parentNode.insertBefore(v,el.nextSibling);el.dataset.flVis=el.style.visibility;el.style.visibility="hidden";if(cs.position!=="absolute"&&cs.position!=="fixed"){v.style.marginTop="-"+cs.height}el.__flVid=v}
      else{var v2=vidFor(doc,to.u,"");v2.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none";
        if(win.getComputedStyle(el).position==="static")el.style.position="relative";el.style.isolation="isolate";el.style.backgroundImage="none";el.insertBefore(v2,el.firstChild);el.__flVid=v2}
    }
    el.dataset.flNow=to.u;posPic(el,to);guard(el,to,win)}
}
/* a swapped picture or video that cannot load must never leave a hole: put the design's own picture back */
function guard(el,to,win){
  function back(){if(el.dataset.flNow!==to.u)return;var ov=el.__flVid;if(ov){ov.remove();el.__flVid=null;el.style.visibility=el.dataset.flVis||""}
    var o=el.dataset.flOld;if(o!=null){if(el.nodeName==="IMG")el.src=o;else if(el.nodeName==="VIDEO"){el.removeAttribute("poster");el.src=o;try{el.load()}catch(e){}}else{el.style.backgroundImage=o;el.style.isolation=""}}
    el.dataset.flBad=to.u;el.dataset.flNow=""}
  if(!to.v){var t=new win.Image();t.onerror=back;t.src=to.u;return}
  var v=el.__flVid||(el.nodeName==="VIDEO"?el:null);if(!v)return;v.addEventListener("error",back);
  setTimeout(function(){if(v.readyState<2&&!v.error)back()},9000)}

function apply(root,look){
  if(!root||!look)return;var doc=root.ownerDocument||root,t=look.t||{},s=look.s||{};
  /* while the bride is still choosing, show her draft on top of what is saved */
  try{if(look.b&&(Object.keys(look.b).length||root.querySelector("[data-fl-b]")))applyPics(root,look.b);else if(root.querySelector&&root.querySelector("[data-fl-b]"))applyPics(root,{})}catch(e){}
  var dr=look.__draft;if(dr){t=Object.assign({},t);s=Object.assign({},s);if(dr.t!==dr.k)t[dr.k]=dr.t;else delete t[dr.k];s[dr.k]=dr.s}
  texts(root,function(n){var k=keyOf(n);
    if(Object.prototype.hasOwnProperty.call(t,k)){ORIG.set(n,k);var v=n.nodeValue,lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0],nv=lead+t[k]+tail;if(v!==nv)n.nodeValue=nv}
    else if(ORIG.has(n)&&ORIG.get(n)!==trim(n.nodeValue)){/* an edit was undone */var o=ORIG.get(n);n.nodeValue=o;ORIG.delete(n)}
    var p=n.parentNode;
    if(s[k]){var h=hostOf(n,doc);STY.set(h,k);styleEl(h,s[k],doc)}
    else if(BASE.has(p)&&STY.get(p)===k){styleEl(p,null,doc);STY.delete(p)}});
  try{hideRun(root,look)}catch(e){}
}
/* keep applying while the design draws itself (countdowns, late text, language switch) */
function watch(root,look){
  var busy=0,doc=root.ownerDocument||root;
  function run(){busy=0;try{apply(root,look.get?look.get():look)}catch(e){}}
  run();
  try{new MutationObserver(function(){if(!busy){busy=1;setTimeout(run,120)}}).observe(root,{childList:true,subtree:true,characterData:true})}catch(e){}
  [300,900,2000,4000].forEach(function(ms){setTimeout(run,ms)});
  return run;
}

/* ---------------- the editor (preview only) ---------------- */
function editor(root,look,opts){
  opts=opts||{};var doc=root.ownerDocument||root,win=doc.defaultView||window;
  look.t=look.t||{};look.s=look.s||{};
  var fields=opts.fields||{};
  var css=doc.createElement("style");css.className="fl-ui";
  css.textContent=
  '.fl-ui{font-family:"Cairo",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif!important;direction:rtl;text-align:right;line-height:1.5;letter-spacing:0;color:#4a262d}'+
  '#flBtn{position:fixed;z-index:2147483600;left:max(12px,env(safe-area-inset-left));bottom:calc(150px + env(safe-area-inset-bottom));border:0;border-radius:999px;padding:9px 14px;background:linear-gradient(180deg,#7a2a36,#5a1420);color:#fbeedd;font-size:14px;font-weight:700;box-shadow:0 8px 22px -8px rgba(40,10,15,.7);cursor:pointer}'+
  '#flBtn.on{background:#1e6b34}'+
  '#flBar{position:fixed;z-index:2147483600;left:50%;top:calc(62px + env(safe-area-inset-top));transform:translateX(-50%);background:rgba(255,251,245,.96);border-radius:16px;padding:9px 14px;font-size:14px;box-shadow:0 8px 22px -10px rgba(40,10,15,.6);display:none;max-width:92vw;text-align:center}'+
  '#flBar.on{display:block}#flBar.mini{padding:5px 8px;opacity:.92}#flBar.mini #flBarT{display:none}#flBar.mini .sw{margin-top:0}#flBar.mini .sw button{padding:4px 10px;font-size:12px}#flBar .sw{display:flex;gap:6px;justify-content:center;margin-top:7px}#flBar .sw button{border:1.5px solid #e2cfc4;background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;font-family:inherit;color:#4a262d;cursor:pointer}#flBar .sw button.on{background:#6d1f2f;border-color:#6d1f2f;color:#fff}'+
  '.fl-pic{outline:3px dashed rgba(201,162,74,.95)!important;outline-offset:-3px!important}'+
  '#flPic{position:fixed;z-index:2147483601;left:0;right:0;bottom:0;background:#fffaf4;border-radius:20px 20px 0 0;box-shadow:0 -10px 30px -10px rgba(40,10,15,.5);padding:16px 14px calc(16px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .25s}#flPic.on{transform:none}'+
  '#flPic h4{margin:0 0 4px;font-size:15px;color:#6d1f2f}#flPic p{margin:0 0 12px;font-size:13px;color:#8a6b6f}#flPic .acts{display:flex;flex-direction:column;gap:8px}'+
  '#flPic button,#flPic label{display:block;text-align:center;border:0;border-radius:14px;padding:13px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer}'+
  '#flPic label{background:#1e6b34;color:#fff}#flPic .rs{background:#f3e3dd;color:#6d1f2f}#flPic .mvp{background:#fff;color:#1e6b34;border:2px solid #1e6b34}#flPic .mvp[hidden]{display:none}#flPic .cx{background:#eee;color:#555}#flPic input{display:none}#flPicErr{color:#b3261e;font-size:13px;margin-top:6px;text-align:center}'+
  '.fl-hit{outline:2px dashed rgba(201,162,74,.95)!important;outline-offset:3px!important;border-radius:4px}'+
  '#flSheet{position:fixed;z-index:2147483601;left:0;right:0;bottom:0;background:#fffaf4;border-radius:20px 20px 0 0;box-shadow:0 -10px 30px -10px rgba(40,10,15,.5);padding:14px 14px calc(14px + env(safe-area-inset-bottom));max-height:78vh;overflow:auto;transform:translateY(105%);transition:transform .25s}'+
  '#flSheet.on{transform:none}'+
  '#flSheet h4{margin:0 0 8px;font-size:15px;color:#6d1f2f}'+
  '#flSheet textarea{width:100%;box-sizing:border-box;min-height:64px;border:1.5px solid #d9c3b7;border-radius:12px;padding:10px;font-size:17px;font-family:inherit;direction:auto;text-align:start;background:#fff;color:#2b1a1d}'+
  '#flSheet .lb{font-size:13px;color:#8a6b6f;margin:10px 0 6px}'+
  '#flSheet .row{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}'+
  '#flSheet .fc{flex:0 0 auto;border:1.5px solid #e2cfc4;background:#fff;border-radius:12px;padding:6px 10px;font-size:17px;color:#4a262d;cursor:pointer;white-space:nowrap}'+
  '#flSheet .fc small{display:block;font-family:"Cairo",system-ui,sans-serif;font-size:10px;color:#8a6b6f}'+
  '#flSheet .fc.on,#flSheet .cc.on{border-color:#6d1f2f;box-shadow:0 0 0 2px rgba(109,31,47,.25)}'+
  '#flSheet .cc{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:2px solid #e2cfc4;cursor:pointer;position:relative}'+
  '#flSheet .cc.none{background:#fff}#flSheet .cc.none:after{content:"";position:absolute;left:3px;right:3px;top:50%;height:2px;background:#b3261e;transform:rotate(-45deg)}'+
  '#flSheet .cc input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}'+
  '#flSheet .cc.pick{background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)}'+
  '#flSheet .sz{display:flex;align-items:center;gap:10px}#flSheet .sz button{width:42px;height:38px;border-radius:12px;border:1.5px solid #e2cfc4;background:#fff;font-size:18px;color:#4a262d;cursor:pointer}'+
  '#flSheet .acts{display:flex;gap:8px;margin-top:14px}#flSheet .acts button{flex:1;border:0;border-radius:14px;padding:12px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer}'+
  '#flMove{position:fixed;z-index:2147483602;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom));background:rgba(255,251,245,.97);border-radius:16px;padding:10px 12px;display:none;align-items:center;gap:10px;font-size:14px;box-shadow:0 8px 22px -10px rgba(40,10,15,.6)}'+
  '#flPan{position:fixed;z-index:2147483602;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom));background:rgba(255,251,245,.97);border-radius:16px;padding:10px 12px;display:none;align-items:center;gap:8px;font-size:14px;box-shadow:0 8px 22px -10px rgba(40,10,15,.6)}#flPan.on{display:flex}#flPan span{flex:1}#flPan button{border:0;border-radius:12px;padding:10px 12px;background:#1e6b34;color:#fff;font-weight:700;font-size:14px;font-family:inherit;white-space:nowrap}'+
  '#flMove.on{display:flex}#flMove span{flex:1}#flMove button{border:0;border-radius:12px;padding:10px 16px;background:#1e6b34;color:#fff;font-weight:700;font-size:15px;font-family:inherit}'+
  '#flSheet .hd{background:#fff;color:#6d1f2f;border:1.5px solid #e2cfc4!important;font-size:14px!important}'+
  '#flHidL{position:fixed;z-index:2147483601;left:0;right:0;bottom:0;background:#fffaf4;border-radius:20px 20px 0 0;box-shadow:0 -10px 30px -10px rgba(40,10,15,.5);padding:14px 14px calc(84px + env(safe-area-inset-bottom));max-height:70vh;overflow:auto;transform:translateY(105%);transition:transform .25s}#flHidL.on{transform:none}'+
  '#flHidL h4{margin:0 0 6px;font-size:15px;color:#6d1f2f}#flHidL p{margin:0 0 10px;font-size:13px;color:#8a6b6f}#flHidL .it{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #f0e2da;font-size:14px}#flHidL .it span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '#flHidL button{border:0;border-radius:12px;padding:9px 12px;font-size:14px;font-weight:700;font-family:inherit;cursor:pointer;background:#1e6b34;color:#fff}#flHidL .full{display:block;width:100%;margin-top:10px}#flHidL .rst{background:#f3e3dd;color:#6d1f2f}#flHidL .cx{background:#eee;color:#555}'+
  '#flSheet .ok{background:#1e6b34;color:#fff}#flSheet .rs{background:#f3e3dd;color:#6d1f2f}#flSheet .cx{background:#eee;color:#555}';
  doc.head.appendChild(css);
  var btn=doc.createElement("button");btn.type="button";btn.id="flBtn";btn.className="fl-ui";btn.textContent="✏️ عدّلي على الدعوة";
  var bar=doc.createElement("div");bar.id="flBar";bar.className="fl-ui";bar.innerHTML='<div id="flBarT">دوسي على أي كلام في الدعوة (الأسامي، الختم، الجملة…) وغيّريه ✨</div><div class="sw"><button type="button" id="flMtx" class="on">✏️ الكلام</button><button type="button" id="flMbg">🖼️ الصور والخلفيات</button><button type="button" id="flMhd">👁️ المخفي</button></div>';
  var hl=doc.createElement("div");hl.id="flHidL";hl.className="fl-ui";
  var sh=doc.createElement("div");sh.id="flSheet";sh.className="fl-ui";
  sh.innerHTML='<h4>✏️ عدّلي الكلام ده</h4><textarea id="flTx" dir="auto"></textarea>'+
    '<div class="lb">الخط</div><div class="row" id="flF"></div>'+
    '<div class="lb">اللون</div><div class="row" id="flC"></div>'+
    '<div class="lb">المكان</div><div class="sz"><button type="button" id="flMv" style="width:auto;padding:0 14px;font-size:15px">✥ حرّكيه بإيدك</button><button type="button" id="flMv0" style="width:auto;padding:0 12px;font-size:13px">مكانه الأصلي</button></div>'+
    '<div class="lb">الحجم</div><div class="sz"><button type="button" id="flM">−</button><b id="flZ">100%</b><button type="button" id="flP">+</button></div>'+
    '<div class="acts"><button type="button" class="ok" id="flOk">حفظ ✓</button><button type="button" class="rs" id="flRs">رجّعيه للأصل</button><button type="button" class="cx" id="flCx">إلغاء</button></div>'+
    '<div class="acts"><button type="button" class="hd" id="flHide">🙈 اخفي الجملة دي</button><button type="button" class="hd" id="flHideS">🙈 اخفي القسم كله</button></div>';
  var mv=doc.createElement("div");mv.id="flMove";mv.className="fl-ui";
  mv.innerHTML='<span>اسحبي بصباعك في أي حتة على الشاشة، والكلام هيتحرك معاكِ ✥</span><button type="button" id="flMvOk">تم ✓</button>';
  var pm=doc.createElement("div");pm.id="flPan";pm.className="fl-ui";
  pm.innerHTML='<span>اسحبي الصورة بصباعك لحد ما تظبط في الإطار ✥</span><button type="button" id="flPan0" style="background:#f3e3dd;color:#6d1f2f">في النص</button><button type="button" id="flPanOk">تم ✓</button>';
  var pc=doc.createElement("div");pc.id="flPic";pc.className="fl-ui";
  pc.innerHTML='<h4>🖼️ غيّري الصورة أو الخلفية دي</h4><p>اختاري صورة أو فيديو قصير من موبايلك، وهيتحط مكانها.</p><div class="acts">'+
    '<label>📷 اختاري صورة أو فيديو<input type="file" id="flPicIn" accept="image/*,video/mp4,video/quicktime,video/webm"></label>'+
    '<button type="button" class="mvp" id="flPicMv">✥ حرّكي الصورة جوه الإطار</button>'+
    '<button type="button" class="rs" id="flPicRs">رجّعيها للأصل</button><button type="button" class="cx" id="flPicCx">إلغاء</button></div><div id="flPicErr"></div>';
  doc.body.appendChild(btn);doc.body.appendChild(bar);doc.body.appendChild(sh);doc.body.appendChild(mv);doc.body.appendChild(pm);doc.body.appendChild(pc);doc.body.appendChild(hl);
  var $=function(i){return doc.getElementById(i)};
  FONTS.forEach(function(f){if(f.f)loadFont(doc,f.f);var b=doc.createElement("button");b.type="button";b.className="fc";b.dataset.f=f.f;
    b.innerHTML='<span style="font-family:'+(f.f?"'"+f.f+"'":"inherit")+'">فرحتنا Ab</span><small>'+f.n+'</small>';$("flF").appendChild(b)});
  COLORS.forEach(function(c){var b=doc.createElement("button");b.type="button";b.className="cc"+(c?"":" none");b.dataset.c=c;if(c)b.style.background=c;b.title=c||"الأصلي";$("flC").appendChild(b)});
  var pk=doc.createElement("label");pk.className="cc pick";pk.innerHTML='<input type="color" id="flPick" value="#c9a24a">';$("flC").appendChild(pk);

  var on=false,cur=null,st=null,hit=null;
  function setOn(v){on=v;if(!v){try{closePic()}catch(e){}}try{opts.onMode&&opts.onMode(on)}catch(e){}btn.classList.toggle("on",on);btn.textContent=on?"✓ خلّصت التعديل":"✏️ عدّلي على الدعوة";bar.classList.toggle("on",on);if(on){bar.classList.remove("mini");clearTimeout(bar._t);bar._t=setTimeout(function(){bar.classList.add("mini")},4500)}if(!on)close()}
  btn.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();setOn(!on)},true);
  function inRects(n,x,y){try{var r=doc.createRange();r.selectNodeContents(n);var rs=r.getClientRects();
      for(var i=0;i<rs.length;i++){var q=rs[i];if(x>=q.left-6&&x<=q.right+6&&y>=q.top-6&&y<=q.bottom+6)return true}}catch(e){}return false}
  function nodeAt(e){
    var x=e.clientX,y=e.clientY,n=null;
    if(x==null&&e.touches&&e.touches[0]){x=e.touches[0].clientX;y=e.touches[0].clientY}
    try{if(doc.caretRangeFromPoint){var r=doc.caretRangeFromPoint(x,y);n=r&&r.startContainer}
      else if(doc.caretPositionFromPoint){var q=doc.caretPositionFromPoint(x,y);n=q&&q.offsetNode}}catch(er){}
    if(n&&n.nodeType===3&&trim(n.nodeValue)&&root.contains(n)&&!SKIP[n.parentNode.nodeName]&&!ui(n.parentNode)&&inRects(n,x,y))return n;
    /* the tapped element's own words */
    /* words hidden under a see-through layer (seals, doors, glass…): look through the whole stack */
    var stack=[];try{stack=doc.elementsFromPoint(x,y)}catch(er){stack=[e.target]}
    for(var i=0;i<stack.length;i++){var el=stack[i];if(!el||el.nodeType!==1||ui(el)||!root.contains(el)||SKIP[el.nodeName])continue;
      for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&trim(c.nodeValue)&&inRects(c,x,y))return c}
    /* words that ignore taps (pointer-events:none): any visible words under the finger */
    var best=null;texts(root,function(t){if(best)return;var p=t.parentNode,cs=win.getComputedStyle(p);
      if(cs.visibility==="hidden"||+cs.opacity===0)return;if(inRects(t,x,y))best=t});
    return best}
  function mark(el){try{if(el)bar.classList.add("mini")}catch(e){}if(hit)hit.classList.remove("fl-hit");hit=el;if(el&&el.classList)el.classList.add("fl-hit")}
  function syncUi(){
    [].forEach.call($("flF").children,function(b){b.classList.toggle("on",(st.f||"")===b.dataset.f)});
    [].forEach.call($("flC").querySelectorAll("button"),function(b){b.classList.toggle("on",(st.c||"")===b.dataset.c)});
    $("flZ").textContent=Math.round((st.z||1)*100)+"%";
    $("flTx").style.fontFamily=st.f?"'"+st.f+"',inherit":"inherit"}
  function preview(){look.__draft={k:cur.k,t:$("flTx").value.replace(/\s+/g," ").trim()||cur.k,s:st};apply(root,look)}
  function open(n){var k=keyOf(n);cur={n:n,k:k};st=Object.assign({},look.s[k]||{});
    $("flTx").value=Object.prototype.hasOwnProperty.call(look.t,k)?look.t[k]:k;mark(n.parentNode);syncUi();sh.classList.add("on");
    setTimeout(function(){try{$("flTx").focus()}catch(e){}},260)}
  function close(){delete look.__draft;sh.classList.remove("on");mark(null);cur=null;apply(root,look)}
  /* a tap on words opens the editor; a tap anywhere else works as usual (so the invitation still opens) */
  function block(e){e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  doc.addEventListener("click",function(e){if(!on||ui(e.target))return;if(moving||panning){e.preventDefault();block(e);return}
    if(bgMode){var pk=picAt(e);e.preventDefault();block(e);if(pk)openPic(pk);return}
    var n=nodeAt(e);if(!n)return;e.preventDefault();block(e);open(n)},true);
  /* ---- pictures mode ---- */
  var bgMode=false,curPic=null;look.b=look.b||{};
  function setMode(bg){bgMode=bg;$("flMtx").classList.toggle("on",!bg);$("flMbg").classList.toggle("on",bg);
    bar.classList.remove("mini");clearTimeout(bar._t);bar._t=setTimeout(function(){bar.classList.add("mini")},4500);$("flBarT").textContent=bg?"دوسي على أي صورة أو خلفية في الدعوة وغيّريها بصورة أو فيديو من عندك 🖼️":"دوسي على أي كلام في الدعوة (الأسامي، الختم، الجملة…) وغيّريه ✨";close();closePic()}
  $("flMtx").onclick=function(e){e.stopPropagation();setMode(false)};$("flMbg").onclick=function(e){e.stopPropagation();setMode(true)};
  function picAt(e){var x=e.clientX,y=e.clientY,st=[];try{st=doc.elementsFromPoint(x,y)}catch(er){st=[e.target]}
    for(var i=0;i<st.length;i++){var el=st[i];for(var k=0;el&&k<6&&el!==doc.documentElement;k++,el=el.parentNode){if(ui(el))break;var p=picOf(el,doc);if(p)return p}}
    /* pictures that ignore taps */
    var all=root.querySelectorAll("img,video,[style*='background'],div,section,figure,span,i");for(var j=all.length-1;j>=0;j--){var q=all[j];if(ui(q))continue;var r=q.getBoundingClientRect();
      if(r.width<20||x<r.left||x>r.right||y<r.top||y>r.bottom)continue;var pp=picOf(q,doc);if(pp)return pp}
    return null}
  function openPic(p){closePic();curPic=p;p.el.classList.add("fl-pic");$("flPicErr").textContent="";$("flPicMv").hidden=!canPan(p);pc.classList.add("on")}
  function closePic(){pc.classList.remove("on");if(curPic&&curPic.el)curPic.el.classList.remove("fl-pic");curPic=null}
  $("flPicCx").onclick=closePic;
  /* move the photo inside its frame (the frame itself stays where it is) */
  var panning=null,plast=null;
  function canPan(p){var el=p.el;if(el.nodeName==="IMG"||el.nodeName==="VIDEO"){var f=win.getComputedStyle(el).objectFit;return f==="cover"}
    var cs=win.getComputedStyle(el);return /cover/.test(cs.backgroundSize)&&!!bgUrl(cs)}
  function natural(u){return new Promise(function(res){var im=new win.Image();im.onload=function(){res([im.naturalWidth,im.naturalHeight])};im.onerror=function(){res(null)};im.src=u})}
  $("flPicMv").onclick=function(e){e.stopPropagation();if(!curPic)return;var p=curPic,k=p.k,el=p.el;
    var to=look.b[k];if(!to)to=look.b[k]={};
    var src=to.v?null:(to.u||(el.nodeName==="IMG"?(el.currentSrc||el.src):bgUrl(win.getComputedStyle(el))));
    (src?natural(src):Promise.resolve(el.__flVid?[el.__flVid.videoWidth,el.__flVid.videoHeight]:null)).then(function(nz){
      var w=el.offsetWidth,h=el.offsetHeight,ox=0,oy=0;if(nz&&nz[0]&&nz[1]){var sc=Math.max(w/nz[0],h/nz[1]);ox=nz[0]*sc-w;oy=nz[1]*sc-h}
      panning={k:k,el:el,ox:ox,oy:oy,x:to.x!=null?to.x:50,y:to.y!=null?to.y:50,old:{x:to.x,y:to.y}};
      pc.classList.remove("on");bar.classList.remove("on");pm.classList.add("on");doc.documentElement.style.touchAction="none";doc.body.style.touchAction="none"})};
  function panSet(){var to=look.b[panning.k];if(!to)return;to.x=Math.round(panning.x*10)/10;to.y=Math.round(panning.y*10)/10;posPic(panning.el,to)}
  function panEnd(save){if(!panning)return;var to=look.b[panning.k];
    if(!save&&to){if(panning.old.x==null)delete to.x;else to.x=panning.old.x;if(panning.old.y==null)delete to.y;else to.y=panning.old.y;posPic(panning.el,to)}
    if(to&&!to.u&&to.x==null&&to.y==null)delete look.b[panning.k];var el=panning.el;panning=null;plast=null;pm.classList.remove("on");bar.classList.add("on");doc.documentElement.style.touchAction="";doc.body.style.touchAction="";
    if(el)el.classList.remove("fl-pic");curPic=null;if(save)emit(null)}
  $("flPanOk").onclick=function(e){e.stopPropagation();panEnd(true)};
  $("flPan0").onclick=function(e){e.stopPropagation();if(!panning)return;panning.x=50;panning.y=50;panSet()};
  function pdown(e){if(!panning||(e.target.closest&&e.target.closest("#flPan")))return;plast=pt(e);e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function pmove(e){if(!panning||!plast)return;var q=pt(e),dx=q[0]-plast[0],dy=q[1]-plast[1];plast=q;
    /* dragging the photo down shows more of its top: like moving a real photo behind a frame */
    if(panning.ox>1)panning.x=Math.max(0,Math.min(100,panning.x-dx/panning.ox*100));
    if(panning.oy>1)panning.y=Math.max(0,Math.min(100,panning.y-dy/panning.oy*100));
    panSet();e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function pup(){plast=null}
  doc.addEventListener("touchstart",pdown,{capture:true,passive:false});doc.addEventListener("touchmove",pmove,{capture:true,passive:false});doc.addEventListener("touchend",pup,true);
  doc.addEventListener("mousedown",pdown,true);doc.addEventListener("mousemove",pmove,true);doc.addEventListener("mouseup",pup,true);
  $("flPicRs").onclick=function(){if(!curPic)return;delete look.b[curPic.k];closePic();apply(root,look);emit(null)};
  $("flPicIn").onchange=function(){var f=this.files&&this.files[0];this.value="";if(!f||!curPic)return;var k=curPic.k,isV=/^video\//.test(f.type);
    if(isV&&f.size>25*1024*1024){$("flPicErr").textContent="الفيديو كبير، اختاري فيديو أقصر (أقل من ٢٥ ميجا)";return}
    $("flPicErr").textContent="بتتجهز… ⏳";
    var prep=isV?Promise.resolve(f):shrink(f,1600);
    prep.then(function(blob){var local=URL.createObjectURL(blob);look.b[k]={u:local,v:isV};apply(root,look);
      if(!opts.upload)throw new Error("no upload");return opts.upload(blob,isV?(f.type||"video/mp4"):"image/jpeg").then(function(url){look.b[k]={u:url,v:isV};apply(root,look);closePic();emit(null)})})
    .catch(function(){delete look.b[k];apply(root,look);$("flPicErr").textContent="حصلت مشكلة في الرفع، جربي تاني أو اختاري ملف أصغر"})};
  function shrink(f,m){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){
    var sc=Math.min(1,m/Math.max(im.width,im.height)),c=doc.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){b?res(b):rej()},"image/jpeg",.85)};im.src=r.result};r.readAsDataURL(f)})}
  ["pointerdown","touchstart","mousedown","pointerup","touchend","mouseup"].forEach(function(ev){doc.addEventListener(ev,function(e){if(on&&!moving&&!panning&&!ui(e.target)&&nodeAt(e))block(e)},{capture:true,passive:true})});
  $("flF").addEventListener("click",function(e){var b=e.target.closest(".fc");if(!b)return;st.f=b.dataset.f||"";syncUi();preview()});
  $("flC").addEventListener("click",function(e){var b=e.target.closest("button.cc");if(!b)return;st.c=b.dataset.c||"";syncUi();preview()});
  $("flPick").addEventListener("input",function(){st.c=this.value;syncUi();preview()});
  $("flM").onclick=function(){st.z=Math.max(.5,Math.round(((st.z||1)-.1)*10)/10);syncUi();preview()};
  $("flP").onclick=function(){st.z=Math.min(2.5,Math.round(((st.z||1)+.1)*10)/10);syncUi();preview()};
  $("flTx").addEventListener("input",preview);
  /* move by hand */
  var moving=false,last=null;
  $("flMv").onclick=function(){moving=true;sh.classList.remove("on");mv.classList.add("on");bar.classList.remove("on");doc.documentElement.style.touchAction="none";doc.body.style.touchAction="none"};
  $("flMv0").onclick=function(){delete st.x;delete st.y;preview()};
  $("flMvOk").onclick=function(e){e.stopPropagation();moving=false;last=null;mv.classList.remove("on");sh.classList.add("on");bar.classList.add("on");doc.documentElement.style.touchAction="";doc.body.style.touchAction=""};
  function pt(e){var q=e.touches&&e.touches[0]?e.touches[0]:e;return[q.clientX,q.clientY]}
  function mdown(e){if(!moving||(e.target.closest&&e.target.closest("#flMove")))return;last=pt(e);e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function mmove(e){if(!moving||!last)return;var p=pt(e),vw=win.innerWidth||390;st.x=Math.round(((st.x||0)+(p[0]-last[0])/vw)*1000)/1000;st.y=Math.round(((st.y||0)+(p[1]-last[1])/vw)*1000)/1000;last=p;preview();e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function mup(){last=null}
  doc.addEventListener("touchstart",mdown,{capture:true,passive:false});doc.addEventListener("touchmove",mmove,{capture:true,passive:false});doc.addEventListener("touchend",mup,true);
  doc.addEventListener("mousedown",mdown,true);doc.addEventListener("mousemove",mmove,true);doc.addEventListener("mouseup",mup,true);
  $("flCx").onclick=close;
  $("flRs").onclick=function(){if(!cur)return;delete look.t[cur.k];delete look.s[cur.k];close();emit(null)};
  $("flOk").onclick=function(){if(!cur)return;var k=cur.k,v=$("flTx").value.replace(/\s+/g," ").trim()||k;
    var clean={};if(st.f)clean.f=st.f;if(st.c)clean.c=st.c;if(st.z&&st.z!==1)clean.z=st.z;if(st.x)clean.x=st.x;if(st.y)clean.y=st.y;
    var field=null;for(var f in fields){if(fields[f]&&trim(fields[f])===k){field=f;break}}
    if(field&&v!==k){
      /* a real detail (name, seal letters, sentence…): change it everywhere and tell the studio */
      fields[field]=v;delete look.t[k];
      if(Object.keys(clean).length)look.s[v]=clean;delete look.s[k];
      texts(root,function(n){var kk=keyOf(n);if(kk===k){ORIG.set(n,v);n.nodeValue=n.nodeValue.replace(k,v)}else if(n.nodeValue.indexOf(k)>-1&&!ORIG.has(n))n.nodeValue=n.nodeValue.split(k).join(v)});
      close();emit({field:field,value:v});return}
    if(v!==k)look.t[k]=v;else delete look.t[k];
    if(Object.keys(clean).length)look.s[k]=clean;else delete look.s[k];
    close();emit(null)};
  /* hide words / a whole section, see what is hidden, bring it back, or go back to the design as it came */
  look.h=look.h||{};look.hs=look.hs||[];
  $("flHide").onclick=function(){if(!cur)return;look.h[cur.k]=1;close();emit(null)};
  $("flHideS").onclick=function(){if(!cur)return;var sec=secOf(cur.n.parentNode),k=secKey(sec);if(!k){$("flHide").click();return}
    if(look.hs.indexOf(k)<0)look.hs.push(k);close();emit(null)};
  function label(k){return k.charAt(0)==="#"?("قسم ("+k.slice(1)+")"):k.slice(0,2)==="t:"?("قسم «"+k.slice(2,40)+"»"):("«"+k.slice(0,40)+"»")}
  function drawHid(){var items=Object.keys(look.h).map(function(k){return{t:"h",k:k}}).concat(look.hs.map(function(k){return{t:"s",k:k}}));
    hl.innerHTML='<h4>👁️ اللي انتي مخبياه</h4><p>'+(items.length?'دوسي «رجّعيه» عشان يظهر تاني للضيوف.':'مفيش حاجة مخفية دلوقتي.')+'</p><div id="flHidI"></div>'+
      '<button type="button" class="full rst" id="flReset">↺ رجوع لشكل التصميم الأصلي</button><button type="button" class="full cx" id="flHidX">قفل</button>';
    var box=$("flHidI");items.forEach(function(it){var d=doc.createElement("div");d.className="it";var sp=doc.createElement("span");sp.textContent=(it.t==="s"?"🗂️ ":"✏️ ")+label(it.t==="s"?it.k:it.k);
      var b=doc.createElement("button");b.type="button";b.textContent="رجّعيه";b.onclick=function(e){e.stopPropagation();if(it.t==="h")delete look.h[it.k];else look.hs=look.hs.filter(function(x){return x!==it.k});apply(root,look);emit(null);drawHid()};
      d.appendChild(sp);d.appendChild(b);box.appendChild(d)});
    $("flHidX").onclick=function(e){e.stopPropagation();hl.classList.remove("on")};
    $("flReset").onclick=function(e){e.stopPropagation();
      if(!win.confirm("هنرجّع شكل التصميم زي ما كان: الكلام اللي اتغير، والخطوط والألوان، والحاجات المخفية.\nبياناتك وصورك وموسيقتك هتفضل زي ما هي.\nنكمّل؟"))return;
      look.t={};look.s={};look.h={};look.hs=[];apply(root,look);emit(null);drawHid()}}
  $("flMhd").onclick=function(e){e.stopPropagation();close();closePic();drawHid();hl.classList.add("on")};
  function emit(ch){try{var c=JSON.parse(JSON.stringify(look));if(c.b)for(var q in c.b){if(c.b[q]&&/^blob:/.test(c.b[q].u||""))delete c.b[q]}opts.onChange&&opts.onChange(c,ch)}catch(e){}}
  if(opts.hidden)btn.style.display="none";
  return{button:btn,show:function(v){btn.style.display=v?"":"none";if(!v)setOn(false)},off:function(){setOn(false)}};
}

window.FarhetnaLook={apply:apply,watch:watch,editor:editor,fonts:FONTS,secKey:secKey,secOf:secOf};
})();
