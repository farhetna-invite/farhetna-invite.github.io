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
/* the same words can stand in two places (Sage & Peony: the colours title and the label under it).
   An edit is kept for that one place: key «words§2» = the 2nd time those words appear. Plain «words» (older saves) still means every place. */
var OCC=new WeakMap();
function occRun(root){var seen={},list=[];texts(root,function(n){var b=keyOf(n);list.push([n,b]);seen[b]=(seen[b]||0)+1});
  var c={};list.forEach(function(x){var b=x[1];c[b]=(c[b]||0)+1;OCC.set(x[0],seen[b]>1?b+"\u00a7"+c[b]:b)})}
function occOf(n){return OCC.get(n)||keyOf(n)}
function keyOf(n){return ORIG.has(n)?ORIG.get(n):(typeof ENO!=="undefined"&&ENO.has(n))?trim(ENO.get(n)):(typeof SEPO!=="undefined"&&SEPO.has(n))?trim(SEPO.get(n)):trim(n.nodeValue)}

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
    /* a reply form whose answer buttons sit beside it (Yaqout) */
    if(r&&r.nodeName==="FORM"&&!r.matches("[id*=rsvp i],[class*=rsvp i]")){for(var j=0,q=r;j<3&&q.parentElement&&!q.parentElement.matches(SECSEL);j++){q=q.parentElement;if(q===root||q.nodeName==="BODY"||q.querySelector(SECSEL)||(q.textContent||"").length>500)break;if([].some.call(q.querySelectorAll("button,[role=button]"),function(b){return !r.contains(b)})){r=q;break}}}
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

/* ---------- sections the bride adds, the order she picks, and studio details a design has no place for ---------- */
var ADDED=new Map();
function visText(el){var o=[];texts(el,function(t){if(vis(t.parentNode))o.push(trim(t.nodeValue))});return o.join(" ")}
function pageSecs(root){if(root.id==="invite"){var base=root.querySelector("[data-fl-classic]");return base?Array.from(base.children).filter(function(x){return x.hasAttribute("data-fl-sec")&&!x.hidden}):[]}return [].filter.call(root.querySelectorAll(SECSEL),function(s){return !ui(s)&&!s.parentElement.closest(SECSEL)&&!s.matches(".cd-page,#cover,#opener,#introVideo,#gate,.opener,.opening,[data-fl-fixed]")})}
function styleOf(src,dst,win,keys){if(!src)return;var cs=win.getComputedStyle(src);keys.forEach(function(k){dst.style.setProperty(k,cs.getPropertyValue(k))})}
var TXK=["font-family","font-size","font-weight","font-style","color","letter-spacing","line-height","text-align","text-transform","text-shadow","-webkit-text-fill-color","background-image","-webkit-background-clip","background-clip"];
function refSec(secs,names){var best=null;secs.forEach(function(s){if(best||!vis(s))return;var h=s.querySelector("h2,h3"),p=s.querySelector("p");if(h&&p&&!emptyish(s,null)&&!(names||[]).some(function(n){return n&&visText(s).indexOf(n)>-1}))best=s});return best||secs.filter(vis)[1]||secs[0]||null}
function buildSec(doc,win,ref,a,names){
  var sec=doc.createElement(ref&&ref.nodeName==="SECTION"?"section":"div");sec.dataset.flAdd=a.id;sec.setAttribute("data-fl-sec","1");sec.dataset.flSk="add:"+a.id;
  if(ref){sec.className=ref.className.split(/\s+/).filter(function(c){return c&&!/^(rv|reveal|fade|in|on|show|visible|hide|hidden|d\d)$/i.test(c)}).join(" ");
    styleOf(ref,sec,win,["background-color","background-image","background-size","background-position","padding-top","padding-bottom","padding-left","padding-right","text-align","color","font-family"])}
  sec.style.setProperty("opacity","1","important");sec.style.setProperty("visibility","visible","important");sec.style.setProperty("transform","none","important");sec.style.setProperty("display","block","important");
  if(!sec.style.paddingTop||sec.style.paddingTop==="0px"){sec.style.padding="34px 22px"}
  sec.style.textAlign=sec.style.textAlign||"center";sec.style.position="relative";
  var rh=ref&&ref.querySelector("h2,h3"),rp=ref&&ref.querySelector("p");
  /* a block with no heading of its own (classic designs): borrow the design's headings and lines from around it */
  if(ref&&!rh){var sc=ref.parentElement||ref;rh=[].filter.call(sc.querySelectorAll("h2,h3,h4,[class*=title i],[class*=ttl i],[class*=head i]"),function(e){return !ui(e)&&vis(e)&&trim(e.textContent).length>1&&trim(e.textContent).length<40})[0]||null;
    if(!rp)rp=[].filter.call(sc.querySelectorAll("p"),function(e){return !ui(e)&&vis(e)&&trim(e.textContent).length>8})[0]||null;sec.style.textAlign="center";
    if(!rh||!rp){/* else: the design's own lines, the biggest for the title and a plain one for the text */var cands=[];[].forEach.call(sc.querySelectorAll("*"),function(e){if(ui(e)||!vis(e)||/^(BUTTON|A|INPUT|TEXTAREA|LABEL|SELECT|OPTION|SCRIPT|STYLE)$/.test(e.nodeName)||e.closest("form,button,a"))return;
        var own=[].some.call(e.childNodes,function(c){return c.nodeType===3&&trim(c.nodeValue).length>1});if(!own)return;var t=trim(e.textContent);if(t.length>120||(names||[]).some(function(n){return n&&t.indexOf(n)>-1}))return;
        var cs=win.getComputedStyle(e),fill=cs.webkitTextFillColor||cs.color;if(/rgba\([^)]*,\s*0\)|transparent/.test(fill)||/rgba\([^)]*,\s*0\)|transparent/.test(cs.color)||parseFloat(cs.opacity)<.3)return;
        cands.push({e:e,z:parseFloat(cs.fontSize)||0,n:t.length})});
      if(!rh){var big=cands.filter(function(c){return c.n<40}).sort(function(x,y){return y.z-x.z})[0];if(big)rh=big.e}
      if(!rp){var mid=cands.filter(function(c){return c.n>=12&&c.e!==rh}).sort(function(x,y){return x.z-y.z})[Math.floor(cands.length/4)]||cands.filter(function(c){return c.e!==rh})[0];if(mid)rp=mid.e}}}
  if(a.title){var h=doc.createElement("h2");h.textContent=a.title;styleOf(rh,h,win,TXK);h.style.margin="0 0 12px";h.style.opacity="1";sec.appendChild(h)}
  if(a.img){var im=doc.createElement("img");im.src=a.img;im.alt="";im.loading="lazy";im.style.cssText="display:block;margin:6px auto 12px;max-width:86%;max-height:62vh;border-radius:16px;object-fit:cover;box-shadow:0 10px 28px -14px rgba(0,0,0,.45)";sec.appendChild(im)}
  if(a.body){String(a.body).split(/\n+/).forEach(function(line){if(!trim(line))return;var p=doc.createElement("p");p.textContent=line;styleOf(rp,p,win,TXK);p.style.margin="0 auto 8px";p.style.maxWidth="34em";p.style.whiteSpace="pre-line";p.style.opacity="1";sec.appendChild(p)})}
  if(a.wa){var n=String(a.wa).replace(/\D/g,"");if(/^0/.test(n))n="2"+n;if(n){var l=doc.createElement("a");l.href="https://wa.me/"+n;l.target="_blank";l.rel="noopener";l.textContent=a.waLabel||"💬 واتساب";
    var rb=ref&&ref.querySelector("a.btn,button.btn,.btn,a[class*=btn],button");styleOf(rb,l,win,["font-family","font-size","font-weight","color","background-color","background-image","border-radius","border","padding-top","padding-bottom","padding-left","padding-right","box-shadow"]);
    l.style.display="inline-block";l.style.textDecoration="none";l.style.marginTop="6px";if(!rb){l.style.cssText+="padding:10px 18px;border-radius:999px;background:#1e6b34;color:#fff"}sec.appendChild(l)}}
  return sec}
var MISS=[],FLBL={intro:"المقدمة",story:"حكايتكم",poem:"الشعر / الكلمة",dressNote:"ملاحظة اللبس",gift:"الهدايا",notes:"الملاحظات",closing:"الختام"};
function addRun(root,look){
  var doc=root.ownerDocument||root,win=doc.defaultView||window,adds=(look.add||[]).slice(),F=look.__fields||{},names=look.__names||[];
  /* details written in the studio that this design has no place for: shown in a section of its own, in the design's style */
  var AUTO=[["intro",""],["story",look.__en?"Our story":"حكايتنا"],["poem",""],["dressNote",look.__en?"Dress code":"اللبس"],["gift",look.__en?"Gifts":"الهدايا"],["notes",""],["closing",""]];
  var secs=pageSecs(root);
  /* classic studio designs: #invite holds every design's page, only one is shown; work inside the one shown */
  var classic=false;
  if(root.id==="invite"&&doc.getElementById("details")){classic=true;var top=[].filter.call(root.children,function(c){return !ui(c)&&vis(c)&&!/opener|back/.test(c.className||"")&&trim(c.textContent).length>40});
    top.sort(function(a,b){return b.textContent.length-a.textContent.length});var scope=top[0];
    if(scope){var inner=pageSecs(scope).filter(vis);secs=inner.length>1?inner:[].filter.call(scope.children,function(c){return !ui(c)&&vis(c)&&trim(c.textContent).length>0&&!/^(SCRIPT|STYLE|BUTTON|A)$/.test(c.nodeName)})}else secs=[]}
  if(!secs.length&&!adds.length){ADDED.forEach(function(el){el.remove()});ADDED.clear();return}
  function nz(x){return String(x||"").replace(/[\u064B-\u0652\u0640]/g,"").replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,"").toLowerCase()}
  /* classic studio designs already have a place for every studio detail: only the bride's own sections there */
  if(secs.length&&!classic){var shown=nz(visText(root));
    var AF=look.af||[];MISS=[];
    AUTO.forEach(function(f){var v=trim(F[f[0]]||"");if(!v||(look.h&&look.h["auto:"+f[0]]))return;var probe=nz(v).slice(0,12);
      if(AF.indexOf(f[0])<0){var ex0=ADDED.get("auto-"+f[0]);if(!(ex0&&ex0.isConnected)&&probe&&shown.indexOf(probe)<0)MISS.push(f);return}
      var ex=ADDED.get("auto-"+f[0]);if(ex&&ex.isConnected){adds.push({id:"auto-"+f[0],title:f[1],body:F[f[0]],auto:1});return}
      if(shown.indexOf(probe)>-1)return;adds.push({id:"auto-"+f[0],title:f[1],body:F[f[0]],auto:1})})}
  var keep=new Set();
  adds.forEach(function(a){if(!a||!a.id)return;keep.add(a.id);var sig=JSON.stringify([a.title,a.body,a.img,a.wa,a.after]);var el=ADDED.get(a.id);
    if(el&&el.isConnected&&el.dataset.flSig===sig)return;if(el)el.remove();
    var ref=refSec(secs,names);if(!ref&&!secs.length)return;el=buildSec(doc,win,ref,a,names);el.dataset.flSig=sig;
    var anchor=null;if(a.after){secs.forEach(function(s){if(secKey(s)===a.after)anchor=s})}
    if(!anchor){/* before the last section (usually the closing / RSVP) */anchor=secs.length>1?secs[secs.length-2]:secs[secs.length-1]}
    var absA=false;try{absA=classic&&anchor&&/absolute|fixed/.test(win.getComputedStyle(anchor).position)}catch(e){}
    if(absA&&anchor.parentElement){/* the pages: siblings shaped like the biggest one; use the one before the last page, inside its words */
      var kids=[].slice.call(anchor.parentElement.children).filter(function(c){return !ui(c)&&!c.hasAttribute("data-fl-add")});var big=kids.slice().sort(function(x,y){return y.textContent.length-x.textContent.length})[0];
      var c1=big&&(big.className||"").split(/\s+/)[0];var pages=c1?kids.filter(function(c){return (" "+c.className+" ").indexOf(" "+c1+" ")>-1}):[];
      if(pages.length>1){var pg=pages[pages.length-2];var inner=[].slice.call(pg.querySelectorAll("div")).filter(function(d){return trim(d.textContent).length>0&&!d.querySelector("div div")}).sort(function(x,y){return y.textContent.length-x.textContent.length})[0];
        anchor=(inner&&inner.parentElement)||pg}}
    if(absA){/* page-turning designs (Swan): the words go inside that page, not on top of the pages; they fade with their page */el.className="";el.style.removeProperty("opacity");el.style.removeProperty("visibility");el.style.removeProperty("transform");el.style.setProperty("padding","14px 10px","important");el.style.textAlign="center";el.style.width="100%";el.style.boxSizing="border-box";el.style.alignSelf="stretch";[].forEach.call(el.children,function(x){x.style.textAlign="center";x.style.marginLeft="auto";x.style.marginRight="auto"});el.style.background="none";anchor.appendChild(el)}
    else if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(el,anchor.nextSibling)}else root.appendChild(el);
    ADDED.set(a.id,el)});
  ADDED.forEach(function(el,id){if(!keep.has(id)){el.remove();ADDED.delete(id)}});
  /* the order the bride picked (only sections that sit side by side under the same parent move) */
  var ord=look.ord||[];if(ord.length&&!root._flInitial)root._flInitial=pageSecs(root).filter(x=>!x.dataset.flAdd).map(secKey);if(!ord.length&&root._flInitial){ord=root._flInitial;root._flInitial=null}if(ord.length){var all=pageSecs(root),byK={};all.forEach(function(s){byK[secKey(s)]=s});
    var par=null,list=ord.map(function(k){return byK[k]}).filter(Boolean);if(list.length>1){par=list[0].parentNode;list=list.filter(function(s){return s.parentNode===par});
      var slots=all.filter(function(s){return s.parentNode===par&&list.indexOf(s)>-1});
      if(slots.length!==list.length||slots.every(function(x,i){return x===list[i]}))return;var marks=slots.map(function(s){var m=doc.createComment("fl");par.insertBefore(m,s);return m});
      list.forEach(function(s,i){if(marks[i]&&marks[i].nextSibling!==s)par.insertBefore(s,marks[i].nextSibling)});marks.forEach(function(m){m.remove()})}}
}

/* ---------- English for any design: the design's own words from fh-en.js, the bride's own English for her sentences (look.te), dates and times ---------- */
var ENO=new WeakMap(),ENH=new Set(),enReq=false;
var ARF=/Aref Ruqaa|Reem Kufi|Lalezar|Marhey|Rakkas|Katibeh|Lateef|Harmattan|Mada|Tajawal|Changa/i;
function enWords(v){var W=window.FH_EN_WORDS||[],o=v.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)});
  W.forEach(function(w){o=o.split(w[0]).join(w[1])});o=o.replace(/(\d)\s*م\b/g,"$1 PM").replace(/(\d)\s*ص\b/g,"$1 AM").replace(/،/g,",").replace(/\s+م$/,"PM");return o}
function onlyDate(v){var r=v.replace(/[٠-٩0-9:٫.,،·|\-–—\/\s‎]/g,"");(window.FH_EN_WORDS||[]).forEach(function(w){r=r.split(w[0]).join("")});return !r.replace(/[مص]/g,"").trim()}
function enOf(v,look){var k=trim(v),te=look.te||{},D=window.FH_EN||{};if(te[k])return te[k];if(D[k])return D[k];
  /* the same words with an emoji or ✦ around them: «📍 اللوكيشن», «✦ اخدشوا … ✦» */
  var m=k.match(/^([^\u0600-\u06FFA-Za-z0-9]*)([\s\S]*?[\u0600-\u06FF][\s\S]*?)([^\u0600-\u06FFA-Za-z0-9]*)$/);
  if(m&&(m[1]||m[3])){var c=trim(m[2]),hit2=te[c]||D[c];if(hit2)return m[1]+hit2+m[3]}
  var nm=look.__namemap||{};if(nm[k])return nm[k];if(k==="و"||k==="&")return "&";
  if(/[\u0600-\u06FF]/.test(k)&&onlyDate(k))return enWords(k);
  /* the couple's initials, «ك م» / «كم&» */
  var ks=Object.keys(nm).filter(function(a){return /[\u0600-\u06FF]/.test(a)});
  if(ks.length>1&&k.length<=7){var bare=k.replace(/[\s&·.\-+♡♥🤍]/g,"");var ini={};ks.forEach(function(a){ini[a.charAt(0)]=(nm[a].charAt(0)||"").toUpperCase()});
    if(bare.length===2&&ini[bare[0]]&&ini[bare[1]])return k.replace(/[\u0600-\u06FF]/g,function(c){return ini[c]||c})}
  /* names inside a line: «كريم و مريم» */
  var o=k,hit=false;Object.keys(nm).forEach(function(a){if(a&&o.indexOf(a)>-1){o=o.split("و"+a).join(" & "+nm[a]).split(a).join(nm[a]);hit=true}});if(hit){o=o.replace(/\sو\s/g," & ").replace(/\s+&\s+&\s+/g," & ").replace(/\s{2,}/g," ");if(!/[\u0600-\u06FF]/.test(o))return o}
  return null}
function langRun(root,look){
  var en=look.__lang==="en",doc=root.ownerDocument||root,win=doc.defaultView||window;
  if(en&&!window.FH_EN&&!enReq){enReq=true;var sc=doc.createElement("script");sc.src="/fh-en.js?v=ed1";sc.onload=function(){try{apply(root,look)}catch(e){}};doc.head.appendChild(sc);return}
  texts(root,function(n){var p=n.parentNode;
    if(!en){if(ENO.has(n)){var o=ENO.get(n);if(n.nodeValue!==o)n.nodeValue=o;ENO.delete(n)}return}
    var cur=ENO.has(n)?ENO.get(n):n.nodeValue;if(!/[\u0600-\u06FF]/.test(cur))return;
    var k0=keyOf(n),e=(look.te&&(look.te[occOf(n)]||look.te[k0]))||enOf(cur,look);if(e==null)return;if(!ENO.has(n))ENO.set(n,n.nodeValue);var lead=cur.match(/^\s*/)[0],tail=cur.match(/\s*$/)[0];if(n.nodeValue!==lead+e+tail)n.nodeValue=lead+e+tail;
    if(p&&p.style&&!ENH.has(p)){ENH.add(p);p.dataset.flUb=p.style.unicodeBidi||"";p.style.unicodeBidi="plaintext";
      try{var ff=win.getComputedStyle(p).fontFamily;if(ARF.test(ff.split(",")[0])){loadFont(doc,"Cormorant Garamond");p.dataset.flFf=p.style.fontFamily||"";p.style.fontFamily="'Cormorant Garamond','Playfair Display',serif"}}catch(er){}}});
  [].forEach.call(root.querySelectorAll?root.querySelectorAll("[placeholder]"):[],function(i){if(ui(i))return;if(i.dataset.flPh==null){if(!en||!/[\u0600-\u06FF]/.test(i.placeholder))return;i.dataset.flPh=i.placeholder}
    if(en){var e=enOf(i.dataset.flPh,look);if(e!=null)i.placeholder=e}else{i.placeholder=i.dataset.flPh;delete i.dataset.flPh}});
  if(!en&&ENH.size){ENH.forEach(function(p){p.style.unicodeBidi=p.dataset.flUb||"";if(p.dataset.flFf!=null){p.style.fontFamily=p.dataset.flFf;delete p.dataset.flFf}delete p.dataset.flUb});ENH.clear()}
  try{doc.documentElement.lang=en?"en":(doc.documentElement.dataset.flLang0||doc.documentElement.lang)}catch(e){}
}
/* the AR / EN switch for guests, on every design that has none of its own */
function langBtn(root,look){
  var doc=root.ownerDocument||root;if(!look.__toggle)return;var ex=doc.getElementById("flLang");if(ex){placeLang(doc,ex);return}
  var has=[].some.call(doc.querySelectorAll("button,a,[role=button]"),function(b){if(ui(b))return false;var t=trim(b.textContent);return /^(EN|AR|ع|عربي|العربية|English|E N)$/i.test(t)&&vis(b)});
  if(has)return;
  var b=doc.createElement("button");b.type="button";b.id="flLang";b.className="fl-ui";
  b.style.cssText="position:fixed;z-index:2147483500;top:calc(12px + env(safe-area-inset-top));inset-inline-end:12px;right:auto;left:12px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(255,250,244,.88);color:#5a2a33;font:600 14px/1 'Cormorant Garamond',Georgia,serif;box-shadow:0 4px 14px -6px rgba(0,0,0,.4);cursor:pointer;backdrop-filter:blur(4px)";
  function lab(){b.textContent=look.__lang==="en"?"ع":"EN";b.setAttribute("aria-label",look.__lang==="en"?"العربية":"English")}lab();
  b.onclick=function(e){e.stopPropagation();e.preventDefault();var nx=look.__lang==="en"?"ar":"en";
    if(look.__native){var h=location.hash.replace(/[#&]fl=(en|ar)/,"");location.hash=h+(h.indexOf("#")===0?"&":"#")+"fl="+nx;location.reload();return}
    look.__lang=nx;try{sessionStorage.setItem("fl_lang",nx)}catch(er){}lab();apply(root,look)};
  doc.body.appendChild(b);placeLang(doc,b)}
/* the switch sits in a free corner: never over the design's music or skip button */
function placeLang(doc,b){var win=doc.defaultView||window,W=win.innerWidth;
  var spots=[["12px",null,"left"],["12px",null,"right"],["62px",null,"left"],["62px",null,"right"],["112px",null,"left"]];
  var btns=[].filter.call(doc.querySelectorAll("button,a,[role=button]"),function(e){if(e===b||ui(e))return false;try{if(!e.checkVisibility())return false}catch(x){}var q=e.getBoundingClientRect();return q.width>3&&q.width<300&&q.top<200});
  for(var i=0;i<spots.length;i++){var sp=spots[i],top=parseFloat(sp[0]),x=sp[2]==="left"?12:W-54,clash=btns.some(function(e){var q=e.getBoundingClientRect();return q.left<x+42+6&&q.right>x-6&&q.top<top+42+6&&q.bottom>top-6});
    if(!clash){b.style.top="calc("+sp[0]+" + env(safe-area-inset-top))";b.style.left=sp[2]==="left"?"12px":"auto";b.style.right=sp[2]==="right"?"12px":"auto";b.style.insetInlineEnd="auto";return}}}
/* ---------- the joiner between the couple's names and between the seal letters: «و», «&», «♥» or none ----------
   chosen in the studio (sepN for names, sepS for the seal); not chosen = the design as it is */
var SEPO=new WeakMap(),SEPH=new Set(),SEPR=/^\s*(و|&|＆|♥|♡|❤|❤️|\+|and)\s*$/i,SEPIN="(?:\\s*(?:و|&|＆|♥|♡|❤️|❤|\\+)\\s*|\\s+and\\s+|\\s+)";
function sepFmt(v,en){if(v==="")return " ";if(v==="و"&&en)v="&";return " "+v+" "}
function esc(x){return x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function sepRun(root,look){var doc0=root.ownerDocument||root,sp=look.__sep||{},N=(look.__names||[]).filter(function(x){return x&&trim(x)}).map(trim);
  var en=look.__lang==="en"||look.__en===true&&look.__lang!=="ar";
  var on=(sp.n!=null&&sp.n!=="d")||(sp.s!=null&&sp.s!=="d");
  /* back to the design's own joiner */
  texts(root,function(n){if(SEPO.has(n)){var o=SEPO.get(n);if(n.nodeValue!==o&&!on)n.nodeValue=o;if(!on)SEPO.delete(n)}});
  if(!on){SEPH.forEach(function(e){if(e.dataset.flSd)e.setAttribute("style",e.dataset.flSd);else e.removeAttribute("style");delete e.dataset.flSd});SEPH.clear();return}
  var ini=[];N.forEach(function(x){var c=x.charAt(0);if(c&&ini.indexOf(c.toUpperCase())<0)ini.push(c.toUpperCase())});
  var g=N[0],b=N[1],gE=N[2],bE=N[3];var NP=[[g,b],[b,g],[gE,bE],[bE,gE]].filter(function(p){return p[0]&&p[1]});
  var list=[];texts(root,function(n){list.push(n)});
  function orig(n){return SEPO.has(n)?SEPO.get(n):n.nodeValue}
  function set(n,v){if(!SEPO.has(n))SEPO.set(n,n.nodeValue);if(n.nodeValue!==v)n.nodeValue=v}
  function near(i,d){for(var j=i+d,k=0;j>=0&&j<list.length&&k<3;j+=d,k++){var t=trim(orig(list[j]));if(t)return t}return ""}
  list.forEach(function(n,i){var v=orig(n),t=trim(v);if(!t)return;
    /* both names in one line */
    if(sp.n!=null&&sp.n!=="d"){for(var q=0;q<NP.length;q++){var re=new RegExp("("+esc(NP[q][0])+")"+SEPIN+"("+esc(NP[q][1])+")");if(re.test(v)){set(n,v.replace(re,function(m,a,c){return a+sepFmt(sp.n,en)+c}));return}}}
    /* the seal letters in one line: «ك و م», «M&S» */
    if(sp.s!=null&&sp.s!=="d"&&t.length<=9){var m=t.match(/^([^\s&＆♥♡❤+و])\s*(?:و|&|＆|♥|♡|❤️|❤|\+)?\s*([^\s&＆♥♡❤+و])$/);
      if(m&&ini.indexOf(m[1].toUpperCase())>-1&&ini.indexOf(m[2].toUpperCase())>-1&&m[1]!==m[2]){var lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0];set(n,lead+m[1]+sepFmt(sp.s,en)+m[2]+tail);return}}
    /* the joiner standing alone between two names or two letters */
    if(SEPR.test(t)){var a=near(i,-1),c=near(i,1),isSeal=a.length<=2&&c.length<=2&&ini.indexOf(a.slice(-1).toUpperCase())>-1&&ini.indexOf(c.charAt(0).toUpperCase())>-1;
      var isNames=!isSeal&&N.some(function(x){return a.indexOf(x)>-1||a===x})&&N.some(function(x){return c.indexOf(x)>-1||c===x});
      var want=isSeal?sp.s:isNames?sp.n:null;if(want==null||want==="d")return;
      var p=n.parentNode,only=p&&p.nodeType===1&&trim(p.textContent)===t&&!ui(p);
      /* no joiner: on one line the names keep a space between them; names stacked on their own lines just lose the joiner's line */
      if(want===""){var inl=false;try{var dsp=(doc0.defaultView||window).getComputedStyle(p).display;inl=/^inline/.test(dsp)&&!/flex|grid/.test((doc0.defaultView||window).getComputedStyle(p.parentElement).display)}catch(e){inl=true}
        /* a joiner on its own line (Heart of Pearl «Yusuf / & / Amira»): it keeps its place as an empty line, so the names stay one under the other */
        if(only&&!inl){if(p.dataset.flSd==null)p.dataset.flSd=p.getAttribute("style")||"";set(n,"");p.style.setProperty("font-size","0","important");p.style.setProperty("line-height","0","important");p.style.setProperty("margin","0","important");p.style.setProperty("padding","0","important");p.style.setProperty("height","0","important");SEPH.add(p)}else set(n,"\u00a0")}
      else{if(only&&SEPH.has(p)){if(p.dataset.flSd)p.setAttribute("style",p.dataset.flSd);else p.removeAttribute("style");delete p.dataset.flSd;SEPH.delete(p)}var sym=(want==="و"&&en)?"&":want;set(n,v.replace(t,sym))}}
  })}
var HID=new Set();
function hideRun(root,look){
  var want=new Set(),touched=new Set(),h={},hs=look.hs||[],sw=look.__hide||[];Object.keys(look.h||{}).forEach(function(k){if(look.h[k])h[trim(k)]=1});
  function add(el,collapse){if(!el||el===root||ui(el))return;want.add(el);if(collapse){var s=secOf(el);if(s&&s!==el)touched.add(s)}}
  if(Object.keys(h).length){try{occRun(root)}catch(e){}texts(root,function(n){if(h[keyOf(n)]||h[occOf(n)])add(blockOf(n),true)})}
  if(hs.length)[].forEach.call(root.querySelectorAll(SECSEL),function(sec){if(hs.indexOf(secKey(sec))>-1)add(sec,false)});
  if(sw.indexOf("rsvp")>-1)rsvpEls(root).forEach(function(e){add(e,true)});
  if(sw.indexOf("cd")>-1)cdEls(root).forEach(function(e){add(e,true)});
  var unl=new Set();if(sw.indexOf("map")>-1)mapEls(root).forEach(function(e){if(mapOnly(e))add(e,true);else unl.add(e)});
  UNL.forEach(function(a){if(!unl.has(a)){if(a.dataset.flHref!=null){a.setAttribute("href",a.dataset.flHref);delete a.dataset.flHref}a.style.pointerEvents=a.dataset.flPe||"";delete a.dataset.flPe;[].forEach.call(a.querySelectorAll("svg[data-fl-hd]"),function(i){i.style.display=i.dataset.flHd;delete i.dataset.flHd});UNL.delete(a)}});
  unl.forEach(function(a){if(!UNL.has(a)){if(a.hasAttribute("href")){a.dataset.flHref=a.getAttribute("href");a.removeAttribute("href")}a.dataset.flPe=a.style.pointerEvents||"";a.style.pointerEvents="none";
    [].forEach.call(a.querySelectorAll("svg"),function(i){i.dataset.flHd=i.style.display||"";i.style.display="none"});UNL.add(a)}});
  /* buttons that only jump to a hidden part ("تأكيد الحضور" → #rsvp) go with it */
  if(want.size){var doc=root.ownerDocument||root;[].forEach.call(root.querySelectorAll('a[href^="#"],[data-s],[data-go],[data-sec],[data-target]'),function(a){if(ui(a))return;var id=(a.getAttribute("href")||"").replace(/^#/,"")||a.getAttribute("data-s")||a.getAttribute("data-go")||a.getAttribute("data-sec")||(a.getAttribute("data-target")||"").replace(/^#/,"");if(!id||/[^\w-]/.test(id))return;
    if(id==="rsvp"&&sw.indexOf("rsvp")>-1){add(a,true);return}var t=doc.getElementById(id);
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
  /* «في سطر واحد»: the same one line on every phone, the words shrink a little only if that phone is narrower */
  if(b.ws==null)b.ws=el.style.whiteSpace||"";
  if(st&&st.w){el.style.whiteSpace="nowrap";var win2=doc.defaultView||window;var fit=function(){try{var par=el.parentElement;if(!par)return;var cs=win2.getComputedStyle(par),avail=par.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);
      var w=el.getBoundingClientRect().width;var cur=parseFloat(win2.getComputedStyle(el).fontSize)||0;if(avail>0&&w>avail+1&&cur){el.style.fontSize=Math.max(cur*.55,cur*avail/w*.98).toFixed(1)+"px"}}catch(e){}};
    if(win2.getComputedStyle(el).display==="inline")el.style.display="inline-block";fit();try{win2.requestAnimationFrame(fit)}catch(e){}}
  else el.style.whiteSpace=b.ws;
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
  if(el.dataset.vinylCrop){el.style.transformOrigin=has?pos:"";el.style.transform=has?"scale("+Math.min(3,Math.max(1,Number(to.z)||1))+")":""}
  el.style[t]=has?pos:el.dataset.flPos0;if(ov)ov.style.objectPosition=has?pos:"";if(!has)delete el.dataset.flPos0}
function applyPics(root,b){
  var doc=root.ownerDocument||root,keys=Object.keys(b||{}),win=doc.defaultView||window;
  var els=root.querySelectorAll?[].slice.call(root.querySelectorAll("*")):[];
  /* the page background itself (Palace Gate, Golden Calla) */
  if(root.nodeType===1)els.unshift(root);if(doc.documentElement&&doc.documentElement!==root&&doc.documentElement.contains(root))els.unshift(doc.documentElement);
  for(var i=0;i<els.length;i++){var el=els[i];if(ui(el)||el.classList.contains("fl-vid"))continue;
    var k=el.dataset.flB||null;
    if(!k){if(!keys.length)continue;var p=picOf(el,doc);if(!p||!b[p.k])continue;k=p.k;el.dataset.flB=k}
    var to=b[k];
    /* the bride removed this picture */
    /* a page background or a picture holding text is never hidden whole: only its picture goes */
    var soft=el===root||el===doc.documentElement||el.nodeName==="BODY"||(el.nodeName!=="IMG"&&el.nodeName!=="VIDEO"&&/\S/.test(el.textContent||""));
    if(to&&to.h){if(el.dataset.flPh0==null){if(soft){el.dataset.flPh0="bg:"+(el.style.backgroundImage||"");el.style.setProperty("background-image","none","important")}else{el.dataset.flPh0=el.style.display||"";el.style.setProperty("display","none","important")}}continue}
    if(el.dataset.flPh0!=null){var o0=el.dataset.flPh0;if(o0.indexOf("bg:")===0){el.style.removeProperty("background-image");if(o0.slice(3))el.style.backgroundImage=o0.slice(3)}else el.style.display=o0;delete el.dataset.flPh0}
    if(to&&!to.u){/* only moved inside its frame, picture unchanged */posPic(el,to);continue}if(to&&el.dataset.flBad===to.u)to=null;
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
  if(!root||!look)return;
  if(![].concat(look.ord||[],look.hs||[]).some(function(k){return /^t:/.test(k)}))pageSecs(root).forEach(function(x,j){if(!x.id&&!x.dataset.flSk&&!x.dataset.flAdd)x.dataset.flSk="@page:"+j});
  var doc=root.ownerDocument||root,t=look.t||{},s=look.s||{};
  /* while the bride is still choosing, show her draft on top of what is saved */
  try{if(look.b&&(Object.keys(look.b).length||root.querySelector("[data-fl-b]")))applyPics(root,look.b);else if(root.querySelector&&root.querySelector("[data-fl-b]"))applyPics(root,{})}catch(e){}
  var dr=look.__draft;if(dr){t=Object.assign({},t);s=Object.assign({},s);if(dr.t!==(dr.b||dr.k))t[dr.k]=dr.t;else delete t[dr.k];s[dr.k]=dr.s}
  try{occRun(root)}catch(e){}
  texts(root,function(n){var k0=keyOf(n),ko=occOf(n),k=Object.prototype.hasOwnProperty.call(t,ko)||s[ko]?ko:k0;
    var tk=Object.prototype.hasOwnProperty.call(t,ko)?ko:k0;
    if(Object.prototype.hasOwnProperty.call(t,tk)){ORIG.set(n,k0);var v=n.nodeValue,lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0],nv=lead+t[tk]+tail;if(v!==nv)n.nodeValue=nv}
    else if(ORIG.has(n)&&ORIG.get(n)!==trim(n.nodeValue)){/* an edit was undone */var o=ORIG.get(n);n.nodeValue=o;ORIG.delete(n)}
    var p=n.parentNode;
    var sk=s[ko]?ko:k0;if(s[sk]){var h=hostOf(n,doc);STY.set(h,sk);styleEl(h,s[sk],doc)}
    else if(BASE.has(p)&&(STY.get(p)===k0||STY.get(p)===ko)){styleEl(p,null,doc);STY.delete(p)}});
  try{addRun(root,look)}catch(e){}
  try{langRun(root,look)}catch(e){}
  try{sepRun(root,look)}catch(e){}
  try{langBtn(root,look)}catch(e){}
  try{hideRun(root,look)}catch(e){}
  if(look.ord?.length||look.hs?.length||look.add?.length||root._flSorted){root._flSorted=true;doc.dispatchEvent(new CustomEvent("fh-order"))}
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
  var bar=doc.createElement("div");bar.id="flBar";bar.className="fl-ui";bar.innerHTML='<div id="flBarT">دوسي على أي كلام في الدعوة (الأسامي، الختم، الجملة…) وغيّريه ✨</div><div class="sw"><button type="button" id="flMtx" class="on">✏️ الكلام</button><button type="button" id="flMbg">🖼️ الصور والخلفيات</button><button type="button" id="flMhd">ترتيب الصفحات</button></div>';
  var hl=doc.createElement("div");hl.id="flHidL";hl.className="fl-ui";
  var sh=doc.createElement("div");sh.id="flSheet";sh.className="fl-ui";
  sh.innerHTML='<h4>✏️ عدّلي الكلام ده</h4><textarea id="flTx" dir="auto"></textarea>'+
    '<details id="flTeW"><summary class="lb" style="cursor:pointer">🌐 نفس الكلام بالإنجليزي (لو الضيف اختار English)</summary><textarea id="flTe" dir="ltr" placeholder="English (optional)"></textarea></details>'+
    '<div class="lb">الخط</div><div class="row" id="flF"></div>'+
    '<div class="lb">اللون</div><div class="row" id="flC"></div>'+
    '<div class="lb">المكان</div><div class="sz"><button type="button" id="flMv" style="width:auto;padding:0 14px;font-size:15px">✥ حرّكيه بإيدك</button><button type="button" id="flMv0" style="width:auto;padding:0 12px;font-size:13px">مكانه الأصلي</button></div>'+
    '<div class="lb">الحجم</div><div class="sz"><button type="button" id="flM">−</button><b id="flZ">100%</b><button type="button" id="flP">+</button><button type="button" id="flW" style="width:auto;padding:0 12px;font-size:13px">↔️ في سطر واحد</button></div>'+
    '<div class="acts"><button type="button" class="ok" id="flOk">حفظ ✓</button><button type="button" class="rs" id="flRs">رجّعيه للأصل</button><button type="button" class="cx" id="flCx">إلغاء</button></div>'+
    '<div class="acts"><button type="button" class="hd" id="flHide">اخفي الجملة دي</button><button type="button" class="hd" id="flHideS">اخفي القسم كله</button></div>';
  var mv=doc.createElement("div");mv.id="flMove";mv.className="fl-ui";
  mv.innerHTML='<span>اسحبي بصباعك في أي حتة على الشاشة، والكلام هيتحرك معاكِ ✥</span><button type="button" id="flMvOk">تم ✓</button>';
  var pm=doc.createElement("div");pm.id="flPan";pm.className="fl-ui";
  pm.innerHTML='<span>اسحبي الصورة بصباعك لحد ما تظبط في الإطار ✥</span><button type="button" id="flPan0" style="background:#f3e3dd;color:#6d1f2f">في النص</button><button type="button" id="flPanOk">تم ✓</button>';
  var pc=doc.createElement("div");pc.id="flPic";pc.className="fl-ui";
  pc.innerHTML='<h4>🖼️ غيّري الصورة أو الخلفية دي</h4><p>اختاري صورة أو فيديو قصير من موبايلك، وهيتحط مكانها.</p><div class="acts">'+
    '<label>📷 اختاري صورة أو فيديو<input type="file" id="flPicIn" accept="image/*,video/mp4,video/quicktime,video/webm"></label>'+
    '<button type="button" class="mvp" id="flPicMv">✥ حرّكي الصورة جوه الإطار</button>'+
    '<button type="button" class="mvp" id="flPicHd">🗑️ شيلي الصورة دي</button><button type="button" class="rs" id="flPicRs">رجّعيها للأصل</button><button type="button" class="cx" id="flPicCx">إلغاء</button></div><div id="flPicErr"></div>';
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
    $("flZ").textContent=Math.round((st.z||1)*100)+"%";try{$("flW").classList.toggle("on",!!st.w);$("flW").style.background=st.w?"#6d1f2f":"";$("flW").style.color=st.w?"#fff":""}catch(e){}
    $("flTx").style.fontFamily=st.f?"'"+st.f+"',inherit":"inherit"}
  function preview(){look.__draft={k:cur.k,t:$("flTx").value.replace(/\s+/g," ").trim()||cur.b,s:st,b:cur.b};apply(root,look)}
  function open(n){try{occRun(root)}catch(e){}var b=keyOf(n),k=occOf(n);cur={n:n,k:k,b:b};st=Object.assign({},look.s[k]||look.s[b]||{});
    $("flTx").value=Object.prototype.hasOwnProperty.call(look.t,k)?look.t[k]:Object.prototype.hasOwnProperty.call(look.t,b)?look.t[b]:b;try{var te0=(look.te||{})[k]||"";$("flTe").value=te0;$("flTeW").open=!!te0}catch(e){}mark(n.parentNode);syncUi();sh.classList.add("on");
    setTimeout(function(){try{$("flTx").focus()}catch(e){}},260)}
  function close(){delete look.__draft;sh.classList.remove("on");mark(null);cur=null;apply(root,look)}
  /* a tap on words opens the editor; a tap anywhere else works as usual (so the invitation still opens) */
  function block(e){e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation()}
  doc.addEventListener("click",function(e){if(!on||ui(e.target))return;if(moving||panning){e.preventDefault();block(e);return}
    if(e.target.dataset&&e.target.dataset.vinylCrop){var framePic=picOf(e.target,doc);e.preventDefault();block(e);openPic(framePic);if(!bgMode)$("flPicMv").click();return}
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
      if(el.dataset.vinylCrop&&el.naturalWidth){var ratio=Math.max(w/el.naturalWidth,h/el.naturalHeight);ox=el.naturalWidth*ratio-w;oy=el.naturalHeight*ratio-h}panning={k:k,el:el,ox:ox,oy:oy,x:to.x!=null?to.x:50,y:to.y!=null?to.y:50,old:{x:to.x,y:to.y}};
      pc.classList.remove("on");bar.classList.remove("on");pm.classList.add("on");if(el.dataset.vinylCrop)vinylControls(panning);doc.documentElement.style.touchAction="none";doc.body.style.touchAction="none"})};
  function vinylSize(){
    var p=panning;if(!p||!p.vinyl)return;
    p.ox=p.fullWidth*p.z-p.el.offsetWidth;p.oy=p.fullHeight*p.z-p.el.offsetHeight;
  }
  function vinylControls(p){
    pm.classList.add("vinylPan");p.vinyl=true;
    p.fullWidth=p.el.offsetWidth+p.ox;p.fullHeight=p.el.offsetHeight+p.oy;
    p.z=Math.max(1,Math.min(3,+look.b[p.k].z||1));p.old.z=look.b[p.k].z;vinylSize();
    ["x","y","z"].forEach(function(k,i){
      var l=doc.createElement("label"),r=doc.createElement("input");l.textContent=["يمين وشمال","فوق وتحت","تكبير"][i];
      r.type="range";r.min=i===2?"1":"0";r.max=i===2?"3":"100";r.step=i===2?"0.05":"0.1";r.value=p[k];r.dataset.axis=k;
      r.oninput=function(){if(panning!==p)return;p[k]=+r.value;if((k==="x"&&p.ox<1)||(k==="y"&&p.oy<1))p.z=1.15;vinylSize();panSet()};
      l.appendChild(r);pm.appendChild(l);
    });
    p.el.scrollIntoView({block:"center",inline:"nearest"});
  }
  function panSet(){var to=look.b[panning.k];if(!to)return;to.x=Math.round(panning.x*10)/10;to.y=Math.round(panning.y*10)/10;if(panning.vinyl){to.z=panning.z;pm.querySelectorAll("input[data-axis]").forEach(function(r){r.value=panning[r.dataset.axis]})}posPic(panning.el,to)}
  function panEnd(save){if(!panning)return;var to=look.b[panning.k];
    if(panning.vinyl){pm.classList.remove("vinylPan");pm.querySelectorAll("label").forEach(function(l){l.remove()});if(!save&&to)to.z=panning.old.z}if(!save&&to){if(panning.old.x==null)delete to.x;else to.x=panning.old.x;if(panning.old.y==null)delete to.y;else to.y=panning.old.y;posPic(panning.el,to)}
    if(to&&!to.u&&!to.h&&to.x==null&&to.y==null)delete look.b[panning.k];var el=panning.el;panning=null;plast=null;pm.classList.remove("on");bar.classList.add("on");doc.documentElement.style.touchAction="";doc.body.style.touchAction="";
    if(el)el.classList.remove("fl-pic");curPic=null;if(save)emit(null)}
  $("flPanOk").onclick=function(e){e.stopPropagation();panEnd(true)};
  $("flPan0").onclick=function(e){e.stopPropagation();if(!panning)return;panning.x=50;panning.y=50;if(panning.vinyl){panning.z=1;vinylSize()}panSet()};
  function pdown(e){if(!panning||(e.target.closest&&e.target.closest("#flPan")))return;plast=pt(e);e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function pmove(e){if(!panning||!plast)return;var q=pt(e),dx=q[0]-plast[0],dy=q[1]-plast[1];plast=q;
    /* dragging the photo down shows more of its top: like moving a real photo behind a frame */
    if(panning.ox>1)panning.x=Math.max(0,Math.min(100,panning.x-dx/panning.ox*100));
    if(panning.oy>1)panning.y=Math.max(0,Math.min(100,panning.y-dy/panning.oy*100));
    panSet();e.stopPropagation();if(e.cancelable)e.preventDefault()}
  function pup(){plast=null}
  doc.addEventListener("touchstart",pdown,{capture:true,passive:false});doc.addEventListener("touchmove",pmove,{capture:true,passive:false});doc.addEventListener("touchend",pup,true);
  doc.addEventListener("mousedown",pdown,true);doc.addEventListener("mousemove",pmove,true);doc.addEventListener("mouseup",pup,true);
  $("flPicHd").onclick=function(){if(!curPic)return;look.b[curPic.k]={h:true};closePic();apply(root,look);emit(null);try{drawHid&&drawHid()}catch(e){}};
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
  $("flW").onclick=function(){st.w=st.w?0:1;syncUi();preview()};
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
  $("flRs").onclick=function(){if(!cur)return;delete look.t[cur.k];delete look.s[cur.k];delete look.t[cur.b];delete look.s[cur.b];close();emit(null)};
  $("flOk").onclick=function(){if(!cur)return;var k=cur.k,kb=cur.b,v=$("flTx").value.replace(/\s+/g," ").trim()||kb;
    /* an older save for every place of these words: keep it for the other places, this place gets its own */
    if(k!==kb&&(Object.prototype.hasOwnProperty.call(look.t,kb)||look.s[kb])){texts(root,function(n){var o=occOf(n);if(keyOf(n)===kb&&o!==k){if(Object.prototype.hasOwnProperty.call(look.t,kb)&&!Object.prototype.hasOwnProperty.call(look.t,o))look.t[o]=look.t[kb];if(look.s[kb]&&!look.s[o])look.s[o]=look.s[kb]}});delete look.t[kb];delete look.s[kb]}
    try{var ten=$("flTe").value.replace(/\s+/g," ").trim();look.te=look.te||{};if(ten)look.te[k]=ten;else delete look.te[k];if(!Object.keys(look.te).length)delete look.te}catch(e){}
    var clean={};if(st.f)clean.f=st.f;if(st.c)clean.c=st.c;if(st.z&&st.z!==1)clean.z=st.z;if(st.x)clean.x=st.x;if(st.y)clean.y=st.y;if(st.w)clean.w=1;
    var field=null;for(var f in fields){if(fields[f]&&trim(fields[f])===kb){field=f;break}}
    if(field&&v!==kb){k=kb;
      /* a real detail (name, seal letters, sentence…): change it everywhere and tell the studio */
      fields[field]=v;delete look.t[k];
      if(Object.keys(clean).length)look.s[v]=clean;delete look.s[k];
      texts(root,function(n){var kk=keyOf(n);if(kk===k){ORIG.set(n,v);n.nodeValue=n.nodeValue.replace(k,v)}else if(n.nodeValue.indexOf(k)>-1&&!ORIG.has(n))n.nodeValue=n.nodeValue.split(k).join(v)});
      close();emit({field:field,value:v});return}
    if(v!==kb)look.t[k]=v;else delete look.t[k];
    if(Object.keys(clean).length)look.s[k]=clean;else delete look.s[k];
    close();emit(null)};
  /* hide words / a whole section, see what is hidden, bring it back, or go back to the design as it came */
  look.h=look.h||{};look.hs=look.hs||[];
  $("flHide").onclick=function(){if(!cur)return;look.h[cur.k]=1;close();emit(null)};
  $("flHideS").onclick=function(){if(!cur)return;var sec=secOf(cur.n.parentNode),k=secKey(sec);if(!k){$("flHide").click();return}
    if(look.hs.indexOf(k)<0)look.hs.push(k);close();emit(null)};
  function label(k){return k.charAt(0)==="#"?("قسم ("+k.slice(1)+")"):k.slice(0,2)==="t:"?("قسم «"+k.slice(2,40)+"»"):("«"+k.slice(0,40)+"»")}
  function drawHid(){
    look.add=look.add||[];look.ord=look.ord||[];
    var secs=pageSecs(root),keys=secs.map(secKey);
    hl.innerHTML='<h4>ترتيب صفحات الدعوة</h4><p>اسحبي من المقبض أو استخدمي الأسهم. اضغطي على اسم الصفحة لنقلها للأول أو الآخر. الافتتاحية ثابتة.</p><div id="flSecL"></div>'+
      '<div id="flMiss"></div><button type="button" class="full" id="flAddB">➕ ضيفي قسم جديد</button><div id="flAddF" hidden style="margin-top:10px">'+
      '<input id="flAT" placeholder="عنوان القسم (اختياري)" style="width:100%;box-sizing:border-box;border:1.5px solid #d9c3b7;border-radius:12px;padding:10px;font:inherit;margin-bottom:8px">'+
      '<textarea id="flAB" placeholder="الكلام" style="width:100%;box-sizing:border-box;min-height:70px;border:1.5px solid #d9c3b7;border-radius:12px;padding:10px;font:inherit;margin-bottom:8px"></textarea>'+
      '<input id="flAW" inputmode="tel" placeholder="رقم واتساب (اختياري)" style="width:100%;box-sizing:border-box;border:1.5px solid #d9c3b7;border-radius:12px;padding:10px;font:inherit;margin-bottom:8px" dir="ltr">'+
      '<label style="display:block;text-align:center;border:1.5px dashed #c9a24a;border-radius:12px;padding:10px;margin-bottom:8px;cursor:pointer">📷 صورة للقسم (اختياري)<input type="file" id="flAI" accept="image/*" style="display:none"></label><div id="flAIs" style="font-size:12px;color:#8a6b6f;text-align:center;margin-bottom:6px"></div>'+
      '<button type="button" class="full" id="flAOk">حفظ القسم ✓</button></div>'+
      (Object.keys(look.h).length?'<h4 style="margin-top:14px">✏️ جمل مخفية</h4><div id="flHidI"></div>':'')+
      '<button type="button" class="full rst" id="flReset">↺ رجوع لشكل التصميم الأصلي</button><button type="button" class="full cx" id="flHidX">قفل</button>';
    var box=$("flSecL");
    if(!keys.length)box.textContent="مفيش صفحات قابلة للنقل في التصميم ده حالياً.";
    var eye='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3"/>';
    function describe(sec,i){
      var text=trim(sec.textContent).replace(/[\u064B-\u065F]/g,""),v=(sec.id+" "+sec.className+" "+text.slice(0,110)).toLowerCase();
      var rules=[[/rsvp|respond|حضور|تشاركونا|join us/,"تأكيد الحضور"],[/dress|ألوان|الزي|لبس|أناقت|الأنيقة/,"الدريس كود"],[/gallery|album|ألبوم|صورنا/,"ألبوم الصور"],[/gift|هدايا|هدية/,"الهدايا"],[/timeline|program|برنامج|تفاصيل يوم|إيقاع/,"برنامج اليوم"],[/venue|location|مكان|خريطة|map|القاعة/,"مكان الحفل"],[/countdown|العد التنازلي/,"العد التنازلي"],[/save the date|calendar|احفظوا|موعد|تاريخ/,"تاريخ المناسبة"],[/blessing|بسم الله|من آياته/,"الافتتاحية المكتوبة"],[/family|parents|يتشرف|يتشرفان|السيد|أهل العرو/,"أهل العروسين"],[/closing|forever|ختام|تكتمل|إغلاق/,"كلمة الختام"],[/our story|حكايتنا|قصتنا/,"حكايتنا"],[/invitation|promise|ندعوكم|دعوتكم|يدعوكم|ضيوفنا/,"كلمة الدعوة"]];
      if(sec.querySelector("input[name],#guest,form"))return "تأكيد الحضور";
      if(sec.querySelector("a[href*='maps']"))return "مكان الحفل";
      if(sec.querySelector(".cal,#cal"))return "تاريخ المناسبة";
      if(sec.querySelector(".photo,.cd-img")&&!sec.querySelector("form")&&text.length<85)return "صورة العروسين";
      for(var pair of rules)if(pair[0].test(v))return pair[1];
      if(sec.querySelector("h1")||/زفاف|خطوبة|wedding|engagement/.test(v))return "أسماء العروسين";
      if(sec.querySelector("img,video"))return "صورة العروسين";
      return trim(sec.querySelector("h2,h3")?.textContent||"").slice(0,23)||"صفحة "+(i+1)
    }
    function shift(from,to){
      if(from===to||to<0||to>=keys.length)return;
      if(secs[from].parentNode!==secs[to].parentNode||new Set(keys).size!==keys.length){win.alert("الصفحة دي مرتبطة بجزء ثابت في التصميم");return}
      var order=keys.slice();order.splice(to,0,order.splice(from,1)[0]);look.ord=order;apply(root,look);emit(null);drawHid();
      $("flSecL").children[to]?.scrollIntoView({block:"nearest"})
    }
    secs.forEach(function(sec,i){var k=keys[i],hidden=look.hs.indexOf(k)>-1,isAdd=sec.dataset.flAdd,a=isAdd?look.add.filter(function(x){return x.id===sec.dataset.flAdd})[0]:null;
      var d=doc.createElement("div");d.className="it";var sp=doc.createElement("span");
      var nm=isAdd?(a?.title||"قسم مضاف"):describe(sec,i);
      d.style.cssText="gap:5px;flex-wrap:wrap;direction:rtl";
      function btn(t,f){var b=doc.createElement("button");b.type="button";b.textContent=t;b.style.cssText="padding:6px;min-width:33px;min-height:37px;background:#fff;color:#6d1f2f;border:1px solid #e2cfc4";b.onclick=function(e){e.stopPropagation();f()};d.appendChild(b);return b}
      var grip=btn("⠿",function(){});grip.setAttribute("aria-label","اسحبي لتحريك "+nm);grip.style.cssText+=";touch-action:none;cursor:grab;font-size:20px;border:0;background:none;min-width:23px";
      var target=i;
      function endDrag(e){e.stopPropagation();d.style.opacity="";Array.from(box.children).forEach(x=>x.style.boxShadow="");if(e.type==="pointerup")shift(i,target);target=i}
      grip.onpointerdown=function(e){e.stopPropagation();target=i;grip.setPointerCapture(e.pointerId);d.style.opacity=".55"};
      grip.onpointermove=function(e){if(!grip.hasPointerCapture(e.pointerId))return;e.stopPropagation();
        var r=hl.getBoundingClientRect();if(e.clientY<r.top+48)hl.scrollTop-=12;if(e.clientY>r.bottom-75)hl.scrollTop+=12;
        var dist=Infinity;Array.from(box.children).forEach(function(row,j){var z=row.getBoundingClientRect(),v=Math.abs(e.clientY-z.top-z.height/2);if(v<dist){dist=v;target=j}row.style.boxShadow=""});
        box.children[target].style.boxShadow="inset 0 "+(target<i?2:-2)+"px #762639"};
      grip.onpointerup=grip.onpointercancel=endDrag;
      var title=btn("",function(){actions.hidden=!actions.hidden;title.setAttribute("aria-expanded",String(!actions.hidden))});
      title.style.cssText="display:flex;align-items:center;gap:6px;flex:1;min-width:88px;background:transparent;color:#55202b;padding:2px;text-align:right;font-size:13px";
      var pic=sec.querySelector("img.photo,img.cd-img,img:not([hidden]),video"),src=pic&&(pic.poster||pic.currentSrc||pic.getAttribute("src")||pic.dataset.src);
      if(!src){var bg=win.getComputedStyle(sec).backgroundImage.match(/url\(["']?([^"')]+)/);src=bg&&bg[1]}
      var thumb=doc.createElement("i");thumb.style.cssText="display:grid;place-items:center;flex:none;width:29px;height:40px;border-radius:6px;background:#f1e4da center/cover;font-style:normal;box-shadow:0 0 0 1px #e7d6c5";thumb.textContent=i+1;
      if(src&&!/\.(mp4|mov|webm)(\?|$)/i.test(src)){thumb.style.backgroundImage="url("+JSON.stringify(src)+")";thumb.textContent=""}
      sp.textContent=nm+(hidden?" (مخفية)":"")+" ‹";sp.style.whiteSpace="normal";title.append(thumb,sp);
      if(i>0)btn("↑",function(){shift(i,i-1)}).setAttribute("aria-label","طلّعي "+nm);
      if(i<secs.length-1)btn("↓",function(){shift(i,i+1)}).setAttribute("aria-label","نزّلي "+nm);
      var toggle=btn("",function(){if(hidden)look.hs=look.hs.filter(function(x){return x!==k});else{if(keys.filter(x=>!look.hs.includes(x)).length<2)return win.alert("لازم تسيبي صفحة واحدة ظاهرة");look.hs.push(k)}apply(root,look);emit(null);drawHid()});
      toggle.innerHTML=eye+(hidden?'<path d="M3 3L21 21"/>':'')+'</svg>';toggle.setAttribute("aria-label",(hidden?"إظهار ":"إخفاء ")+nm);
      var actions=doc.createElement("div");actions.style.width="100%";actions.hidden=true;
      if(i)actions.append(btn("اجعليها أول صفحة",function(){shift(i,0)}));
      if(i<keys.length-1)actions.append(btn("انقليها للآخر",function(){shift(i,keys.length-1)}));
      actions.append(btn(hidden?"إظهار الصفحة":"إخفاء الصفحة",function(){toggle.click()}));d.append(actions);
      if(a){btn("✏️",function(){openAdd(a)});btn("🗑️",function(){if(!win.confirm("نمسح القسم ده؟"))return;look.add=look.add.filter(function(x){return x!==a});apply(root,look);emit(null);drawHid()})}
      box.appendChild(d)});
    var done=doc.createElement("button");done.type="button";done.className="full";done.textContent="حفظ الترتيب ومعاينة الدعوة";done.style.cssText="position:sticky;bottom:0;background:#702338;z-index:2;padding:13px";box.after(done);
    done.onclick=async function(e){e.stopPropagation();done.disabled=true;emit(null);try{
      if(opts.canSave&&await opts.canSave()){var r=await opts.onSave();if(!r?.ok){win.alert(r?.msg||"تعذر الحفظ");return}}
      hl.classList.remove("on");setOn(false);
    }finally{done.disabled=false}}
    var hbox=$("flHidI");if(hbox)Object.keys(look.h).forEach(function(k){var d=doc.createElement("div");d.className="it";var sp=doc.createElement("span");sp.textContent="«"+k.slice(0,40)+"»";
      var b=doc.createElement("button");b.type="button";b.textContent="رجّعيه";b.onclick=function(e){e.stopPropagation();delete look.h[k];apply(root,look);emit(null);drawHid()};d.appendChild(sp);d.appendChild(b);hbox.appendChild(d)});
    if(hbox)Object.keys(look.b||{}).forEach(function(k){if(!look.b[k]||!look.b[k].h)return;var d=doc.createElement("div");d.className="it";var im=doc.createElement("img");im.src=k;im.alt="";im.style.cssText="width:44px;height:44px;object-fit:cover;border-radius:8px;flex:none";
      var sp=doc.createElement("span");sp.textContent="صورة مشالة";var b=doc.createElement("button");b.type="button";b.textContent="رجّعيها";b.onclick=function(e){e.stopPropagation();delete look.b[k];apply(root,look);emit(null);drawHid()};d.appendChild(im);d.appendChild(sp);d.appendChild(b);hbox.appendChild(d)});
    var editing=null,img=null;
    function openAdd(a){editing=a||null;img=a&&a.img||null;$("flAddF").hidden=false;$("flAT").value=a?a.title||"":"";$("flAB").value=a?a.body||"":"";$("flAW").value=a?a.wa||"":"";$("flAIs").textContent=img?"✔ في صورة":"";$("flAB").focus()}
    $("flAddB").onclick=function(e){e.stopPropagation();openAdd(null)};
    /* studio details this design has no place for: shown only if she taps to add them */
    var mz=$("flMiss");if(mz&&MISS.length){mz.innerHTML='<p style="margin:10px 0 6px">كلام كتبتيه في الاستوديو ومش ظاهر في التصميم ده، تقدري تضيفيه في قسم:</p>';
      MISS.forEach(function(f){var b=doc.createElement("button");b.type="button";b.className="full";b.style.marginBottom="6px";b.textContent="➕ اعرضي «"+(FLBL[f[0]]||f[0])+"»";
        b.onclick=function(e){e.stopPropagation();look.af=(look.af||[]).concat([f[0]]);apply(root,look);emit(null);drawHid()};mz.appendChild(b)})}
    $("flAI").onchange=function(){var f=this.files&&this.files[0];this.value="";if(!f)return;$("flAIs").textContent="بتترفع… ⏳";
      shrink(f,1600).then(function(bl){if(!opts.upload)throw 0;return opts.upload(bl,"image/jpeg")}).then(function(u){img=u;$("flAIs").textContent="✔ اترفعت"}).catch(function(){$("flAIs").textContent="الصورة ماترفعتش، جربي تاني"})};
    $("flAOk").onclick=function(e){e.stopPropagation();var t=trim($("flAT").value),b=$("flAB").value.trim(),w=$("flAW").value.trim();if(!t&&!b&&!img&&!w)return;
      var vis0=secs.filter(function(x){return look.hs.indexOf(secKey(x))<0});
      if(editing){editing.title=t;editing.body=b;editing.wa=w;editing.img=img}
      else look.add.push({id:"s"+Date.now().toString(36),title:t,body:b,wa:w,img:img,after:vis0.length>1?secKey(vis0[vis0.length-2]):""});
      apply(root,look);emit(null);drawHid()};
    $("flHidX").onclick=function(e){e.stopPropagation();hl.classList.remove("on")};
    $("flReset").onclick=function(e){e.stopPropagation();
      if(!win.confirm("هنرجّع شكل التصميم زي ما كان: الكلام اللي اتغير، والخطوط والألوان، والحاجات المخفية، وترتيب الأقسام، والأقسام اللي ضفتيها.\nبياناتك وصورك وموسيقتك هتفضل زي ما هي.\nنكمّل؟"))return;
      look.t={};look.s={};look.h={};look.hs=[];look.add=[];look.ord=[];delete look.te;delete look.af;apply(root,look);emit(null);drawHid()}}
  $("flMhd").onclick=function(e){e.stopPropagation();close();closePic();drawHid();hl.classList.add("on");hl.scrollTop=0};
  function emit(ch){try{var c=JSON.parse(JSON.stringify(look));if(c.b)for(var q in c.b){if(c.b[q]&&/^blob:/.test(c.b[q].u||""))delete c.b[q]}opts.onChange&&opts.onChange(c,ch)}catch(e){}}
  /* «💾 حفظ التعديلات» at the end of the invitation, in the preview only (guests never get the editor) */
  var svB=null,svOk=false;
  if(opts.onSave){svB=doc.createElement("div");svB.id="flSaveEnd";svB.className="fl-ui";
    svB.style.cssText="display:none;position:relative;z-index:2147483000;padding:26px 16px calc(200px + env(safe-area-inset-bottom));text-align:center;clear:both;scroll-snap-align:end;scroll-snap-stop:normal";
    svB.innerHTML='<button type="button" style="all:unset;box-sizing:border-box;display:block;width:100%;max-width:420px;margin:0 auto;padding:16px 18px;border-radius:999px;background:#6d1f2f;color:#fff;font:700 17px/1.2 Tajawal,system-ui,sans-serif;text-align:center;box-shadow:0 10px 24px -10px rgba(80,20,30,.6);cursor:pointer">💾 حفظ التعديلات</button><div style="margin-top:8px;font:500 13px/1.5 Tajawal,system-ui,sans-serif;color:#6b4a50;background:rgba(255,255,255,.8);display:inline-block;padding:4px 10px;border-radius:10px">بيتحفظ على نفس لينك الضيوف</div>';
    var sbtn=svB.querySelector("button"),snote=svB.querySelector("div");
    var host=(root===doc.body||root===doc.documentElement)?doc.body:root;
    /* after the design's last part, inside whatever scrolls (Royal Lace scrolls a box, not the page) */
    function keepLast(){if(!svOk)return;var secs=[];try{secs=pageSecs(root).filter(function(x){return !ui(x)&&!x.hasAttribute("data-fl-add")||x.hasAttribute("data-fl-add")})}catch(e){}
      var last=secs[secs.length-1],par=last&&last.parentElement;
      if(!svB.__fx){if(par&&par!==doc.documentElement){if(par.lastElementChild!==svB)par.appendChild(svB)}else if(host.lastElementChild!==svB)host.appendChild(svB)}
      /* designs that slide or stack their pages (Burgundy Bloom, Pearl Silk, the classic studio…) have no "end" to scroll to: the button then floats at the bottom of the screen */
      var fixed=false,win3=doc.defaultView||window;for(var q=(par&&par!==doc.documentElement)?par:host;q&&q!==doc.body&&q!==doc.documentElement;q=q.parentElement){var cs=win3.getComputedStyle(q);if(/absolute|fixed|sticky/.test(cs.position)||/hidden|clip/.test(cs.overflowY+cs.overflowX)&&q.scrollHeight<=q.clientHeight+2||cs.transform!=="none"||(q.style&&q.style.display==="none")){fixed=true;break}}
      if(!fixed){try{var hs0=win3.getComputedStyle(doc.body).overflowY,he0=win3.getComputedStyle(doc.documentElement).overflowY;if(/hidden|clip/.test(hs0)&&/hidden|clip/.test(he0))fixed=true}catch(e){}}
      if(root.id==="invite")fixed=true;
      if(fixed!==svB.__fx){svB.__fx=fixed;if(fixed){doc.body.appendChild(svB);svB.style.position="fixed";svB.style.left="auto";svB.style.right="12px";svB.style.bottom="calc(16px + env(safe-area-inset-bottom))";svB.style.padding="0";svB.style.width="auto";
          sbtn.style.width="auto";sbtn.style.padding="13px 18px";sbtn.style.fontSize="15px";snote.style.display="none"}
        else{svB.style.position="relative";svB.style.right="";svB.style.bottom="";svB.style.left="";svB.style.padding="26px 16px calc(200px + env(safe-area-inset-bottom))";sbtn.style.width="100%";sbtn.style.padding="16px 18px";sbtn.style.fontSize="17px";snote.style.display="inline-block"}}
      if(svB.__fx&&svB.parentElement!==doc.body)doc.body.appendChild(svB)}
    svB.addEventListener("click",function(e){if(e.target===svB||e.target===snote)e.stopPropagation()});
    sbtn.onclick=function(e){e.stopPropagation();e.preventDefault();if(sbtn.disabled)return;close();closePic();sbtn.disabled=true;sbtn.textContent="⏳ بنحفظ تعديلاتك…";
      Promise.resolve().then(function(){return opts.onSave()}).then(function(r){r=r||{};
        if(r.ok){sbtn.textContent="✓ تم حفظ تعديلاتك بنجاح 🤍";snote.textContent="الضيوف هيشوفوا التعديلات على نفس اللينك"}
        else{sbtn.textContent="💾 حفظ التعديلات";snote.textContent=r.msg||"ماتحفظش، اتأكدي من النت وجربي تاني"}
      },function(){sbtn.textContent="💾 حفظ التعديلات";snote.textContent="ماتحفظش، اتأكدي من النت وجربي تاني"}).then(function(){sbtn.disabled=false})};
    Promise.resolve().then(function(){return opts.canSave?opts.canSave():true}).then(function(v){svOk=!!v;svB.style.display=svOk?"block":"none";keepLast()},function(){});
    try{new MutationObserver(function(){keepLast()}).observe(host,{childList:true,subtree:false})}catch(e){}[600,2000,5000].forEach(function(ms){setTimeout(keepLast,ms)})}
  if(opts.hidden)btn.style.display="none";
  return{button:btn,show:function(v){btn.style.display=v?"":"none";if(svB)svB.style.display=v&&svOk?"block":"none";if(!v)setOn(false)},off:function(){setOn(false)}};
}

window.FarhetnaLook={apply:apply,watch:watch,editor:editor,fonts:FONTS,secKey:secKey,secOf:secOf};
})();
