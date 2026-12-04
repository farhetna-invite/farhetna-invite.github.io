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

function apply(root,look){
  if(!root||!look)return;var doc=root.ownerDocument||root,t=look.t||{},s=look.s||{};
  /* while the bride is still choosing, show her draft on top of what is saved */
  var dr=look.__draft;if(dr){t=Object.assign({},t);s=Object.assign({},s);if(dr.t!==dr.k)t[dr.k]=dr.t;else delete t[dr.k];s[dr.k]=dr.s}
  texts(root,function(n){var k=keyOf(n);
    if(Object.prototype.hasOwnProperty.call(t,k)){ORIG.set(n,k);var v=n.nodeValue,lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0],nv=lead+t[k]+tail;if(v!==nv)n.nodeValue=nv}
    else if(ORIG.has(n)&&ORIG.get(n)!==trim(n.nodeValue)){/* an edit was undone */var o=ORIG.get(n);n.nodeValue=o;ORIG.delete(n)}
    var p=n.parentNode;
    if(s[k]){var h=hostOf(n,doc);STY.set(h,k);styleEl(h,s[k],doc)}
    else if(BASE.has(p)&&STY.get(p)===k){styleEl(p,null,doc);STY.delete(p)}});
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
  '#flBar.on{display:block}'+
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
  '#flMove.on{display:flex}#flMove span{flex:1}#flMove button{border:0;border-radius:12px;padding:10px 16px;background:#1e6b34;color:#fff;font-weight:700;font-size:15px;font-family:inherit}'+
  '#flSheet .ok{background:#1e6b34;color:#fff}#flSheet .rs{background:#f3e3dd;color:#6d1f2f}#flSheet .cx{background:#eee;color:#555}';
  doc.head.appendChild(css);
  var btn=doc.createElement("button");btn.type="button";btn.id="flBtn";btn.className="fl-ui";btn.textContent="✏️ عدّلي على الدعوة";
  var bar=doc.createElement("div");bar.id="flBar";bar.className="fl-ui";bar.innerHTML="دوسي على أي كلام في الدعوة (الأسامي، الختم، الجملة…) وغيّريه ✨";
  var sh=doc.createElement("div");sh.id="flSheet";sh.className="fl-ui";
  sh.innerHTML='<h4>✏️ عدّلي الكلام ده</h4><textarea id="flTx" dir="auto"></textarea>'+
    '<div class="lb">الخط</div><div class="row" id="flF"></div>'+
    '<div class="lb">اللون</div><div class="row" id="flC"></div>'+
    '<div class="lb">المكان</div><div class="sz"><button type="button" id="flMv" style="width:auto;padding:0 14px;font-size:15px">✥ حرّكيه بإيدك</button><button type="button" id="flMv0" style="width:auto;padding:0 12px;font-size:13px">مكانه الأصلي</button></div>'+
    '<div class="lb">الحجم</div><div class="sz"><button type="button" id="flM">−</button><b id="flZ">100%</b><button type="button" id="flP">+</button></div>'+
    '<div class="acts"><button type="button" class="ok" id="flOk">حفظ ✓</button><button type="button" class="rs" id="flRs">رجّعيه للأصل</button><button type="button" class="cx" id="flCx">إلغاء</button></div>';
  var mv=doc.createElement("div");mv.id="flMove";mv.className="fl-ui";
  mv.innerHTML='<span>اسحبي بصباعك في أي حتة على الشاشة، والكلام هيتحرك معاكِ ✥</span><button type="button" id="flMvOk">تم ✓</button>';
  doc.body.appendChild(btn);doc.body.appendChild(bar);doc.body.appendChild(sh);doc.body.appendChild(mv);
  var $=function(i){return doc.getElementById(i)};
  FONTS.forEach(function(f){if(f.f)loadFont(doc,f.f);var b=doc.createElement("button");b.type="button";b.className="fc";b.dataset.f=f.f;
    b.innerHTML='<span style="font-family:'+(f.f?"'"+f.f+"'":"inherit")+'">فرحتنا Ab</span><small>'+f.n+'</small>';$("flF").appendChild(b)});
  COLORS.forEach(function(c){var b=doc.createElement("button");b.type="button";b.className="cc"+(c?"":" none");b.dataset.c=c;if(c)b.style.background=c;b.title=c||"الأصلي";$("flC").appendChild(b)});
  var pk=doc.createElement("label");pk.className="cc pick";pk.innerHTML='<input type="color" id="flPick" value="#c9a24a">';$("flC").appendChild(pk);

  var on=false,cur=null,st=null,hit=null;
  function setOn(v){on=v;try{opts.onMode&&opts.onMode(on)}catch(e){}btn.classList.toggle("on",on);btn.textContent=on?"✓ خلّصت التعديل":"✏️ عدّلي على الدعوة";bar.classList.toggle("on",on);if(!on)close()}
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
  function mark(el){if(hit)hit.classList.remove("fl-hit");hit=el;if(el&&el.classList)el.classList.add("fl-hit")}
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
  doc.addEventListener("click",function(e){if(!on||ui(e.target))return;if(moving){e.preventDefault();block(e);return}var n=nodeAt(e);if(!n)return;e.preventDefault();block(e);open(n)},true);
  ["pointerdown","touchstart","mousedown","pointerup","touchend","mouseup"].forEach(function(ev){doc.addEventListener(ev,function(e){if(on&&!moving&&!ui(e.target)&&nodeAt(e))block(e)},{capture:true,passive:true})});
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
  function emit(ch){try{opts.onChange&&opts.onChange(JSON.parse(JSON.stringify(look)),ch)}catch(e){}}
  if(opts.hidden)btn.style.display="none";
  return{button:btn,show:function(v){btn.style.display=v?"":"none";if(!v)setOn(false)},off:function(){setOn(false)}};
}

window.FarhetnaLook={apply:apply,watch:watch,editor:editor,fonts:FONTS};
})();
