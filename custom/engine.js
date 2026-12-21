/* فرحتنا · Flexible design engine (Custom Invitation Studio).
   One renderer for every design made in the dashboard: the guest page (custom/index.html) and the editor canvas both use it.
   A design is a plain JSON "spec"; nothing here is specific to one design. */
(function(){
"use strict";
var AD="٠١٢٣٤٥٦٧٨٩";
function ar(s){return String(s).replace(/\d/g,function(d){return AD[d]})}
function en(s){return String(s||"").replace(/[٠-٩]/g,function(d){return AD.indexOf(d)})}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function safeUrl(u){u=String(u||"");return /^(https:\/\/|\.\.\/|\/|blob:|data:image\/)/.test(u)?u:""}

/* ---------- the couple's details (live / preview) or sample details (demo / editor) ---------- */
var SAMPLE={groom:"أحمد",bride:"مريم",groomEn:"Ahmed",brideEn:"Mariam",date:"",time:"19:00",venue:"قاعة الماسة",venueEn:"Al Masa Hall",
  addr:"القاهرة",map:"",intro:"يسعدنا دعوتكم لمشاركتنا فرحتنا",notes:"",gift:"",dressNote:"",dress:["#e8d8c4","#6d1f2f"],program:[["19:00","استقبال الضيوف"],["20:00","الزفة"],["21:00","العشاء"]],
  album:[],hero:"",kind:"حفل زفاف",story:"",closing:"في انتظاركم لتكتمل فرحتنا 🤍",wa:"",hide:[]};
function sampleDate(){var d=new Date(Date.now()+86400000*95);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function data(raw,spec){
  var o=raw||{},real=!!raw,S=SAMPLE;if(!real&&spec&&spec.sample){S=Object.assign({},SAMPLE);for(var sk in spec.sample)if(spec.sample[sk])S[sk]=spec.sample[sk]}function g(k){return real?(o[k]||""):S[k]}
  var prog=[];try{prog=real&&window.farhetnaData?((window.farhetnaData("cst")||{}).program||[]):S.program}catch(e){}
  var album=real?((o.photos&&o.photos.album)||[]).filter(function(u){return/^https:/.test(u)}):[];
  var hero=real&&o.photos&&/^https:/.test(o.photos.hero||"")?o.photos.hero:"";
  return{real:real,groom:g("groom"),bride:g("bride"),groomEn:g("groomEn"),brideEn:g("brideEn"),date:real?(o.date||""):sampleDate(),time:(real?o.time:S.time)||"19:00",
    venue:g("venue"),venueEn:g("venueEn"),addr:g("addr"),map:g("map"),intro:g("intro"),notes:g("notes"),gift:g("gift"),story:g("story"),closing:g("closing"),
    dressNote:g("dressNote"),dress:(real?(o.dress||[]):S.dress).filter(function(c){return/^#[0-9a-f]{3,8}$/i.test(c)}),program:prog,album:album,hero:hero,
    kind:g("kind")||"حفل زفاف",wa:real?(o.wa||""):(S.wa||""),hide:real?(o.hide||[]):[],groomFirst:real?o.order!=="bride":true}}
var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],DAY=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
var MONE=["January","February","March","April","May","June","July","August","September","October","November","December"],DAYE=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function dt(d){var m=String(d.date||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(!m)return null;var t=en(d.time||"19:00").match(/(\d{1,2}):(\d{2})/)||[0,19,0];
  return new Date(+m[1],+m[2]-1,+m[3],+t[1],+t[2])}
function tok(s,d){var x=dt(d);
  var h=x?x.getHours():19,mi=x?("0"+x.getMinutes()).slice(-2):"00",h12=(h%12)||12;
  var map={monthAr:x?MON[x.getMonth()]:"",groom:d.groom,bride:d.bride,groomEn:d.groomEn||d.groom,brideEn:d.brideEn||d.bride,
    g1:(d.groomEn||d.groom||"").charAt(0),b1:(d.brideEn||d.bride||"").charAt(0),
    names:d.groomFirst?(d.groom+" & "+d.bride):(d.bride+" & "+d.groom),namesEn:d.groomFirst?((d.groomEn||d.groom)+" & "+(d.brideEn||d.bride)):((d.brideEn||d.bride)+" & "+(d.groomEn||d.groom)),
    date:x?ar(DAY[x.getDay()]+" "+x.getDate()+" "+MON[x.getMonth()]+" "+x.getFullYear()):"",
    dateEn:x?DAYE[x.getDay()]+", "+MONE[x.getMonth()]+" "+x.getDate()+", "+x.getFullYear():"",
    dateNum:x?ar(x.getDate()+" / "+(x.getMonth()+1)+" / "+x.getFullYear()):"",dateNumEn:x?(x.getDate()+" . "+(x.getMonth()+1)+" . "+x.getFullYear()):"",
    day:x?ar(DAY[x.getDay()]):"",dayEn:x?DAYE[x.getDay()]:"",
    time:ar(h12+":"+mi)+(h<12?" صباحًا":" مساءً"),timeEn:h12+":"+mi+(h<12?" AM":" PM"),
    venue:d.venue,venueEn:d.venueEn||d.venue,addr:d.addr,intro:d.intro,notes:d.notes,gift:d.gift,story:d.story,closing:d.closing,kind:d.kind,dressNote:d.dressNote};
  return String(s||"").replace(/\{([a-zA-Z0-9]+)\}/g,function(a,k){return k in map?(map[k]||""):a})}
var FIELDS=[["names","الاسمين"],["groom","العريس"],["bride","العروسة"],["namesEn","الاسمين EN"],["g1","أول حرف العريس"],["b1","أول حرف العروسة"],["date","التاريخ"],["dateEn","Date"],["dateNum","التاريخ أرقام"],["day","اليوم"],["time","الساعة"],["timeEn","Time"],["venue","القاعة"],["venueEn","Venue"],["addr","العنوان"],["intro","كلمة الدعوة"],["story","قصتنا"],["closing","الختام"],["notes","ملاحظات"],["gift","الهدايا"],["dressNote","ملاحظة اللبس"]];
/* a text made of one field only is hidden when the bride left that field empty or hid it */
function emptyTok(s,d){var m=String(s||"").trim().match(/^\{([a-zA-Z]+)\}$/);return m&&!tok(s,d).trim()}

/* ---------- ready effects ---------- */
var ANIMS=[["none","بدون"],["custom","🎛️ مخصصة (اتجاه، لف، حجم)"],["fade","ظهور"],["up","طلوع لفوق"],["down","نزول"],["left","من اليمين"],["right","من الشمال"],["zoom","تكبير"],["zoomout","تصغير"],["blur","وضوح تدريجي"],["flip","قلب"],["spin","لفّة"],["drop","سقوط"],["type","كتابة حرف حرف"]];
var LOOPS=[["none","ثابت"],["float","طفو"],["pulse","نبض"],["sway","تمايل"],["shine","لمعة"],["rotate","دوران مستمر"]];
var OPENERS=[["royal","ظرف رباعي"],["none","بدون"],["envelope","ظرف يتفتح"],["doors","باب يتفتح"],["curtain","ستارة"],["fade","تلاشي"],["seal","ختم بس"],["video","فيديو افتتاحي"]];
var TRANS=[["scroll","سحب لفوق"],["fade","تلاشي"],["zoom","تكبير"],["slide","انزلاق جانبي"]];
var WIDGETS=[["countdown","⏳ العد التنازلي"],["calendar","📅 إضافة للتقويم"],["map","📍 اللوكيشن"],["rsvp","💌 تأكيد الحضور"],["dress","👗 الدريس كود"],["program","🕰️ برنامج اليوم"],["gallery","🖼️ معرض الصور"],["photo","📷 صورة العروسين"],["music","🎵 زر الموسيقى"],["whatsapp","💬 واتساب"],["gift","🎁 الهدايا"]];

var CSS=`
@font-face{font-family:RoyalNaskh;src:url(/custom/royal/ar.ttf)}
.cd-bg[src="/custom/royal/9.webp"]{object-fit:fill}

.cd-page{position:relative;width:100%;height:100%;overflow:hidden;background:#f6ece1;container-type:size}
.cd-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.cd-ov{position:absolute;inset:0;pointer-events:none}
.cd-stage{position:absolute;inset:0;margin:0 auto;max-width:calc(100cqh * .4621);container-type:size}
.cd-el{position:absolute;transform:translate(-50%,-50%) rotate(var(--r,0deg));box-sizing:border-box}
.cd-el>.in{width:100%;height:100%;animation-fill-mode:both;animation-timing-function:cubic-bezier(.2,.7,.2,1)}
.cd-t{white-space:pre-wrap;word-break:break-word;line-height:1.35}
.cd-img{display:block;width:100%;height:auto;pointer-events:none;user-select:none;-webkit-user-drag:none}
.cd-w{font-family:inherit}
.cd-btn{display:inline-flex;align-items:center;justify-content:center;gap:.4em;border-radius:999px;padding:.6em 1.2em;border:1.5px solid currentColor;background:var(--wb,transparent);color:inherit;font:inherit;cursor:pointer;text-decoration:none;width:100%;box-sizing:border-box}
.cd-cd{display:flex;gap:3%;justify-content:center;direction:ltr}.cd-cd div{flex:1;border:1px solid currentColor;border-radius:.6em;padding:.4em 0;text-align:center;background:var(--wb,transparent)}.cd-cd b{display:block;font-size:1.5em;line-height:1.1}.cd-cd small{font-size:.6em;opacity:.85}
.cd-dress{display:flex;gap:.5em;justify-content:center;flex-wrap:wrap}.cd-dress i{width:1.6em;height:1.6em;border-radius:50%;border:1.5px solid rgba(255,255,255,.7);box-shadow:0 1px 4px rgba(0,0,0,.2)}
.cd-gal{display:flex;align-items:center;gap:3%;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}.cd-gal::-webkit-scrollbar{display:none}
.cd-gal>*{flex:0 0 var(--gw,78%);width:var(--gw,78%);height:auto;min-width:0;aspect-ratio:var(--ga,3/4);object-fit:var(--gf,cover);max-height:70vh;border-radius:.6em;scroll-snap-align:center;background:rgba(0,0,0,.08)}
.cd-photo{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:var(--rad,0);display:block}
.cd-prog{display:grid;grid-template-columns:max-content 1fr;column-gap:1.2em}
.cd-prog>div{display:contents}
.cd-prog b,.cd-prog span{padding:.45em 0;border-bottom:1px dashed currentColor;border-bottom-color:color-mix(in srgb,currentColor 45%,transparent)}
.cd-prog b{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.cd-prog span{text-align:left;overflow-wrap:anywhere}
.cd-prog>div:last-child b,.cd-prog>div:last-child span{border-bottom:0}
.cd-hide{display:none!important}
@keyframes cdfade{from{opacity:0}}
@keyframes cdup{from{opacity:0;transform:translateY(30%)}}
@keyframes cdcustom{from{opacity:var(--ao,0);transform:translate(var(--ax,0%),var(--ay,0%)) rotate(var(--ar,0deg)) scale(var(--as,1))}}
@keyframes cddown{from{opacity:0;transform:translateY(-30%)}}
@keyframes cdleft{from{opacity:0;transform:translateX(40%)}}
@keyframes cdright{from{opacity:0;transform:translateX(-40%)}}
@keyframes cdzoom{from{opacity:0;transform:scale(.6)}}
@keyframes cdzoomout{from{opacity:0;transform:scale(1.5)}}
@keyframes cdblur{from{opacity:0;filter:blur(12px)}}
@keyframes cdflip{from{opacity:0;transform:perspective(600px) rotateY(90deg)}}
@keyframes cdspin{from{opacity:0;transform:rotate(-200deg) scale(.4)}}
@keyframes cddrop{0%{opacity:0;transform:translateY(-120%)}60%{opacity:1;transform:translateY(6%)}80%{transform:translateY(-3%)}}
@keyframes cdtype{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}
@keyframes cdfloat{50%{transform:translateY(-6%)}}
@keyframes cdpulse{50%{transform:scale(1.06)}}
@keyframes cdsway{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
@keyframes cdshine{50%{filter:brightness(1.35) drop-shadow(0 0 6px rgba(255,236,190,.8))}}
@keyframes cdrotate{to{transform:rotate(360deg)}}
.cd-loop{width:100%;height:100%}
.cd-wait .cd-el>.in{animation-play-state:paused!important;opacity:0}
.cd-hold>.in,.cd-svw>.in{animation-play-state:paused!important;opacity:0!important}.cd-hold{pointer-events:none}.cd-tap{cursor:pointer}.cd-gone{opacity:0!important;transition:opacity .5s,transform .5s!important;pointer-events:none}
.cd-scr{position:absolute;inset:0;width:100%;height:100%;touch-action:none;z-index:3;transition:opacity .6s}.cd-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}
`;
function addCss(){if(document.getElementById("cdCss"))return;var s=document.createElement("style");s.id="cdCss";s.textContent=CSS;document.head.appendChild(s)}
function fontStack(f){return f?("'"+String(f).replace(/'/g,"")+"',"):""}

/* ---------- one element ---------- */
function widget(el,d,ctx){var k=el.k,h="",st=el.wb?' style="--wb:'+esc(el.wb)+'"':"";var lab=el.txt?esc(tok(el.txt,d)):"";
  if(d.hide.indexOf(k)>=0&&ctx.live)return null;
  if(k==="royalMark"){
    var a=String(d.groom||"").trim().charAt(0),b=String(d.bride||"").trim().charAt(0);
    if(a==="ف"&&b==="ص"&&d.groomFirst)return '<img class="cd-img" src="/custom/royal/fs.svg" alt="ف و ص">';
    return '<div style="font-size:21cqw;line-height:1.2">'+esc(d.groomFirst?a:b)+'<br><span style="margin-inline-start:13cqw">'+esc(d.groomFirst?b:a)+'</span></div>'}
  if(k==="royalCal"){
    var x=dt(d);if(!x)return "";
    var n=new Date(x.getFullYear(),x.getMonth()+1,0).getDate(),off=new Date(x.getFullYear(),x.getMonth(),1).getDay();
    var cells="SMTWTFS".split("").map(function(y){return "<b>"+y+"</b>"}).join("");
    for(var i=1-off;i<=n;i++)cells+='<span style="'+(i===x.getDate()?'background:#681f36;color:white;border-radius:100%':'')+'">'+(i>0?i:"")+'</span>';
    return '<div dir="ltr" style="display:grid;grid-template-columns:repeat(7,1fr);font:3.9cqw/1.58 Georgia">'+cells+'</div>'}
  var pos=["swans","hotel","tableArt","coupleArt"].indexOf(k);
  if(pos>=0)return '<div style="aspect-ratio:1;clip-path:inset(1%);background:url(/custom/royal/ink.webp) '+(pos%2*100)+'% '+(pos>1?100:0)+'%/200% 200%"></div>';
  if(k==="countdown"){if(d.hide.indexOf("cd")>=0&&ctx.live)return null;var en_=el.lang==="en";
    h='<div class="cd-cd"'+st+' data-cd>'+[["d",en_?"Days":"يوم"],["h",en_?"Hours":"ساعة"],["m",en_?"Minutes":"دقيقة"],["s",en_?"Seconds":"ثانية"]].map(function(x){return'<div><b data-u="'+x[0]+'">0</b><small>'+x[1]+'</small></div>'}).join("")+'</div>';
    if(lab)h='<div style="text-align:center;margin-bottom:.4em">'+lab+'</div>'+h;return h}
  if(k==="calendar")return'<button type="button" class="cd-btn" data-act="cal"'+st+'>'+(lab||"📅 أضيفي الموعد للتقويم")+'</button>';
  if(k==="map"){if(ctx.live&&!d.map&&!d.venue&&!d.addr)return null;return'<button type="button" class="cd-btn" data-act="map"'+st+'>'+(lab||"📍 اللوكيشن")+'</button>'}
  if(k==="rsvp")return'<button type="button" class="cd-btn" data-act="rsvp"'+st+'>'+(lab||"💌 تأكيد الحضور")+'</button>';
  if(k==="whatsapp"){if(ctx.live&&!d.wa)return null;return'<button type="button" class="cd-btn" data-act="wa"'+st+'>'+(lab||"💬 كلمينا على واتساب")+'</button>'}
  if(k==="music")return'<button type="button" class="cd-btn" data-act="music"'+st+'>'+(lab||"🎵 تشغيل / إيقاف الموسيقى")+'</button>';
  if(k==="dress"){if(ctx.live&&!d.dress.length&&!d.dressNote)return null;return(lab?'<div style="text-align:center;margin-bottom:.4em">'+lab+'</div>':"")+'<div class="cd-dress">'+d.dress.map(function(c){return'<i style="background:'+esc(c)+'"></i>'}).join("")+'</div>'+(d.dressNote?'<div style="text-align:center;margin-top:.4em;font-size:.85em">'+esc(d.dressNote)+'</div>':"")}
  if(k==="program"){if(ctx.live&&!d.program.length)return null;return(lab?'<div style="text-align:center;margin-bottom:.4em">'+lab+'</div>':"")+'<div class="cd-prog">'+d.program.map(function(p){var t=p[0]?ar(((+p[0].slice(0,2)%12)||12)+":"+p[0].slice(3))+(+p[0].slice(0,2)<12?" ص":" م"):"";return'<div><b>'+esc(t)+'</b><span>'+esc(p[1])+'</span></div>'}).join("")+'</div>'}
  if(k==="gift"){if(!d.gift&&ctx.live)return null;return'<div style="text-align:center">'+(lab?lab+"<br>":"")+esc(d.gift||"🎁 ملاحظة الهدايا")+'</div>'}
  if(k==="photo"){var u=safeUrl(d.hero||el.src);if(!u)return ctx.live?null:'<div class="cd-photo" style="display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.1)">📷</div>';return'<img class="cd-photo" style="--rad:'+(+el.rad||0)+'%" src="'+esc(u)+'" alt="" loading="lazy">'}
  if(k==="gallery"){var items=(el.media||[]).concat(d.album.length?d.album.map(function(u){return{src:u}}):(d.real?[]:(el.demo||[])));if(!items.length)return ctx.live?null:'<div class="cd-gal"><div></div><div></div></div>';
    return(lab?'<div style="text-align:center;margin-bottom:.4em">'+lab+'</div>':"")+'<div class="cd-gal" style="--gw:'+(+el.gw||78)+'%;--ga:'+esc(el.ga||"3/4")+';--gf:'+(el.gf==="contain"?"contain":"cover")+'">'+items.map(function(m){var u=safeUrl(m.src);if(!u)return"";return/\.(mp4|mov|webm)(\?|$)/i.test(u)||m.v?'<video src="'+esc(u)+'" playsinline muted loop controls preload="metadata"></video>':'<img src="'+esc(u)+'" alt="" loading="lazy">'}).join("")+'</div>'}
  return null}
function elHtml(el,d,ctx){
  if(el.hide&&!ctx.editor)return"";
  var inner="",style="left:"+(+el.x||50)+"%;top:"+(+el.y||50)+"%;width:"+(+el.w||60)+"%;--r:"+(+el.r||0)+"deg;z-index:"+(+el.z||1)+";";
  var css="font-size:"+(+el.size||5)+"cqw;color:"+(el.color||"inherit")+";";
  if(el.font)css+="font-family:"+fontStack(el.font)+"inherit;";
  if(el.op!=null&&el.op!=="")css+="opacity:"+(+el.op)+";";
  if(el.t==="text"){if(ctx.live&&emptyTok(el.txt,d))return"";
    css+="text-align:"+(el.align||"center")+";font-weight:"+(el.bold?700:400)+";"+(el.lh?"line-height:"+el.lh+";":"")+(el.ls?"letter-spacing:"+el.ls+"em;":"")+(el.shadow?"text-shadow:0 2px 10px rgba(0,0,0,.45);":"")+(el.italic?"font-style:italic;":"");
    if(el.dir)css+="direction:"+el.dir+";";
    inner='<div class="cd-t">'+esc(tok(el.txt,d))+'</div>'}
  else if(el.t==="img"){var u=safeUrl(el.src);if(!u)return ctx.editor?'<div style="aspect-ratio:1;background:rgba(0,0,0,.1)"></div>':"";
    if(el.v)inner='<video class="cd-img" src="'+esc(u)+'" autoplay muted loop playsinline preload="auto"'+(el.rad?' style="border-radius:'+(+el.rad)+'%"':"")+'></video>';
    else inner='<img class="cd-img" src="'+esc(u)+'" alt="" decoding="async"'+(el.rad?' style="border-radius:'+(+el.rad)+'%"':"")+'>'}
  else if(el.t==="w"){var w=widget(el,d,ctx);if(w==null)return ctx.editor?'':"";inner='<div class="cd-w" style="text-align:center">'+w+'</div>';css+=(el.bold?"font-weight:700;":"")}
  var dur=+el.sp||0.9,del=+el.dl||0,an=el.anim&&el.anim!=="none"?"animation:cd"+el.anim+" "+dur+"s "+del+"s both"+(el.anim==="type"?" steps(24)":"")+";":"";
  if(el.anim==="custom")an+="--ax:"+(+el.ax||0)+"%;--ay:"+(+el.ay||0)+"%;--ar:"+(+el.ar||0)+"deg;--as:"+(el.as==null||el.as===""?1:+el.as)+";--ao:"+(el.afade===false?1:0)+";";
  var lp=el.loop&&el.loop!=="none"?'<div class="cd-loop" style="animation:cd'+el.loop+' '+(el.loop==="rotate"?12:3.2)/(+el.lsp||1)+'s '+(del+dur)+'s infinite ease-in-out">':"";
  /* interactions: hidden until another element is tapped · tap shows/hides/next page · scratch to reveal */
  var ia="",sh=(el.tapShow||[]).filter(Boolean).join(",");
  if(!ctx.editor){if(sh)ia+=' data-show="'+esc(sh)+'"';if(el.tapHide)ia+=' data-hide="1"';if(el.tapGo)ia+=' data-go="1"';if(el.drag)ia+=' data-drag="1"'}
  var mv="";if(!ctx.editor){var st=(el.steps||[]).filter(function(q){return q&&+q.d>0});if(st.length)mv+=" data-st='"+esc(JSON.stringify(st))+"' data-t0=\""+((el.anim&&el.anim!=="none"?dur:0)+del)+"\"";if(el.sv)mv+=' data-sv="1"';if(+el.par)mv+=' data-par="'+(+el.par)+'"'}
  var scr=el.scr&&!ctx.editor?'<canvas class="cd-scr" data-c="'+esc(el.scrc||"#c9a96e")+'" data-l="'+esc(el.scrl==null?"امسحي بصباعك ✨":el.scrl)+'"></canvas>':"";
  return'<div class="cd-el'+(el.hide?" cd-off":"")+(el.hold&&!ctx.editor?" cd-hold":"")+(ia?" cd-tap":"")+(scr?" cd-scrw":"")+'" data-eid="'+esc(el.id)+'"'+ia+mv+' style="'+style+'"><div class="in" style="'+an+css+'">'+(lp?lp+inner+"</div>":inner)+'</div>'+scr+'</div>'}
function pageHtml(pg,spec,d,ctx){
  var th=spec.theme||{},bg="",bc=pg.bgc||th.bg||"#f6ece1";
  var u=safeUrl(pg.bg);if(u)bg=pg.bgv?'<video class="cd-bg" src="'+esc(u)+'" autoplay muted loop playsinline preload="auto"'+(pg.poster?' poster="'+esc(safeUrl(pg.poster))+'"':"")+'></video>':'<img class="cd-bg" src="'+esc(u)+'" alt="" decoding="async"'+(ctx.lazy?' loading="lazy"':"")+'>';
  var ov=+pg.ov?'<div class="cd-ov" style="background:'+esc(pg.ovc||"#000")+';opacity:'+(+pg.ov)+'"></div>':"";
  var fx=pg.fx&&pg.fx!=="none"&&!ctx.editor?'<canvas class="cd-fx" data-fx="'+esc(pg.fx)+'" data-n="'+(+pg.fxn||24)+'"'+(pg.fx==="img"&&safeUrl(pg.fxImg)?' data-img="'+esc(safeUrl(pg.fxImg))+'"':"")+'></canvas>':"";
  return'<div class="cd-page" style="background:'+esc(bc)+';color:'+esc(th.ink||"#3a1a20")+';font-family:'+fontStack(th.font)+'Cairo,system-ui,sans-serif">'+bg+ov+fx+'<div class="cd-stage">'+(pg.els||[]).map(function(e){return elHtml(e,d,ctx)}).join("")+'</div></div>'}

/* ---------- interactions that run on the guest's phone ---------- */
function interact(root,onGo){
  root.addEventListener("click",function(e){var w=e.target.closest&&e.target.closest(".cd-tap");if(!w||w.dataset.drag||e.target.closest("[data-act]"))return;
    var pg=w.closest(".cd-page")||root;(w.dataset.show||"").split(",").forEach(function(id){if(!id)return;var t=pg.querySelector('.cd-el[data-eid="'+id.replace(/"/g,"")+'"]');if(!t)return;
      t.classList.remove("cd-hold");var i=t.querySelector(".in");if(i){var a=i.style.animation;i.style.animation="none";void i.offsetWidth;i.style.animation=a}});
    if(w.dataset.hide)w.classList.add("cd-gone");if(w.dataset.go&&onGo)onGo()});
  [].forEach.call(root.querySelectorAll(".cd-tap[data-drag]"),dragOut);
  [].forEach.call(root.querySelectorAll(".cd-scr"),scratch);
  [].forEach.call(root.querySelectorAll(".cd-fx"),fxRun)}
/* drag it away to reveal what's under it (a card, a ribbon, a curtain piece) */
/* more moves after it appears: each step waits, then moves/turns/grows over its own duration */
function steps(sec,off){off=off||0;var pg=sec.querySelector(".cd-page")||sec,R=pg.getBoundingClientRect();
  [].forEach.call(sec.querySelectorAll(".cd-el[data-st]"),function(n){var st;try{st=JSON.parse(n.dataset.st)}catch(e){return}if(n.__an)n.__an.cancel();
    var T=0;st.forEach(function(q){T+=(+q.w||0)+(+q.d||0)});if(!T)return;var t=0,K=[{offset:0,translate:"0px 0px",rotate:"0deg",scale:"1",opacity:1}],c={x:0,y:0,r:0,s:1,o:1};
    st.forEach(function(q){t+=(+q.w||0);K.push({offset:t/T,translate:c.x+"px "+c.y+"px",rotate:c.r+"deg",scale:String(c.s),opacity:c.o});
      c={x:(+q.x||0)/100*R.width,y:(+q.y||0)/100*R.height,r:+q.r||0,s:q.s==null||q.s===""?1:+q.s,o:q.o==null||q.o===""?1:+q.o};t+=(+q.d||0);
      K.push({offset:Math.min(1,t/T),translate:c.x+"px "+c.y+"px",rotate:c.r+"deg",scale:String(c.s),opacity:c.o,easing:"ease-in-out"})});
    for(var i=1;i<K.length;i++)if(K[i].offset<K[i-1].offset)K[i].offset=K[i-1].offset;
    try{n.__an=n.animate(K,{duration:T*1000,delay:Math.max(0,(+n.dataset.t0||0)-off)*1000,fill:"forwards"})}catch(e){}})}
/* appear when scrolled to, and drift while scrolling (parallax) */
function scrollFx(M){var sv=[].slice.call(M.querySelectorAll(".cd-el[data-sv]")),px=[].slice.call(M.querySelectorAll(".cd-el[data-par]"));
  sv.forEach(function(n){n.classList.add("cd-svw")});
  if(sv.length&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var n=e.target;n.classList.remove("cd-svw");var i=n.querySelector(".in");if(i){var a=i.style.animation;i.style.animation="none";void i.offsetWidth;i.style.animation=a.replace(/ [\d.]+s both/," 0s both")}io.unobserve(n)}})},{threshold:.25});sv.forEach(function(n){io.observe(n)})}
  if(px.length){var tick=function(){var H=innerHeight;px.forEach(function(n){var r=n.getBoundingClientRect(),p=(r.top+r.height/2-H/2)/H;n.style.translate="0 "+(-p*(+n.dataset.par)*40)+"px"})};M.addEventListener("scroll",function(){requestAnimationFrame(tick)},{passive:true});tick()}}
function dragOut(w){var s=null,moved=false;w.style.touchAction="none";
  function fire(){(w.dataset.show||"").split(",").forEach(function(id){if(!id)return;var pg=w.closest(".cd-page")||document,t=pg.querySelector('.cd-el[data-eid="'+id.replace(/"/g,"")+'"]');if(!t)return;t.classList.remove("cd-hold");var i=t.querySelector(".in");if(i){var a=i.style.animation;i.style.animation="none";void i.offsetWidth;i.style.animation=a}})}
  w.addEventListener("pointerdown",function(e){s=[e.clientX,e.clientY];moved=false;try{w.setPointerCapture(e.pointerId)}catch(x){}e.stopPropagation()});
  w.addEventListener("pointermove",function(e){if(!s)return;var dx=e.clientX-s[0],dy=e.clientY-s[1];if(Math.abs(dx)+Math.abs(dy)>6)moved=true;w.style.translate=dx+"px "+dy+"px";e.stopPropagation()});
  function up(e){if(!s)return;var pg=w.closest(".cd-page")||document.body,r=pg.getBoundingClientRect(),dx=e.clientX-s[0],dy=e.clientY-s[1];s=null;
    if(Math.hypot(dx,dy)>Math.min(r.width,r.height)*.22){w.style.transition="translate .5s ease-in, opacity .5s";w.style.translate=(dx*3)+"px "+(dy*3)+"px";w.style.opacity=0;w.style.pointerEvents="none";fire()}
    else{w.style.transition="translate .3s";w.style.translate="0 0";setTimeout(function(){w.style.transition=""},320)}}
  w.addEventListener("pointerup",up);w.addEventListener("pointercancel",up);
  w.addEventListener("click",function(e){if(moved){e.stopPropagation();e.preventDefault()}},true);
  ["touchstart","touchmove","touchend"].forEach(function(ev){w.addEventListener(ev,function(e){e.stopPropagation();if(ev==="touchmove")e.preventDefault()},{passive:false})})}
function scratch(c){var x=c.getContext("2d"),done=false,drawn=false;
  function paint(){var r=c.getBoundingClientRect();if(!r.width)return false;var k=Math.min(devicePixelRatio||1,2);c.width=r.width*k;c.height=r.height*k;x.setTransform(k,0,0,k,0,0);
    var g=x.createLinearGradient(0,0,r.width,r.height),b=c.dataset.c;g.addColorStop(0,b);g.addColorStop(.5,"#fff7e0");g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,r.width,r.height);
    var l=c.dataset.l;if(l){x.fillStyle="rgba(60,30,20,.75)";x.font="600 "+Math.max(12,Math.min(22,r.width/12))+"px Cairo,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(l,r.width/2,r.height/2)}
    x.globalCompositeOperation="destination-out";drawn=true;return true}
  function at(e){var r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return[p.clientX-r.left,p.clientY-r.top,r]}
  function rub(e){if(done)return;if(!drawn&&!paint())return;var q=at(e);x.beginPath();x.arc(q[0],q[1],Math.max(16,q[2].width/9),0,7);x.fill();e.preventDefault();e.stopPropagation()}
  function check(){if(done||!drawn)return;var d=x.getImageData(0,0,c.width,c.height).data,n=0,t=0;for(var i=3;i<d.length;i+=160){t++;if(d[i]<20)n++}
    if(n/t>.45){done=true;c.style.opacity=0;setTimeout(function(){c.remove()},700)}}
  var dn=false;c.addEventListener("pointerdown",function(e){dn=true;rub(e)});c.addEventListener("pointermove",function(e){if(dn)rub(e)});
  addEventListener("pointerup",function(){if(dn){dn=false;check()}});c.addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});
  var tries=0;(function wait(){if(paint())return;if(++tries<40)setTimeout(wait,250)})()}
function fxRun(c){var x=c.getContext("2d"),ty=c.dataset.fx,N=Math.min(60,+c.dataset.n||24),P=[],im=null,W=0,H=0,k=Math.min(devicePixelRatio||1,2);
  if(ty==="img"&&c.dataset.img){im=new Image();im.src=c.dataset.img}
  var COL={petals:["#f4b6c2","#e88fa3","#fbd3dc","#d9667f"],hearts:["#e0485e","#f08aa0","#c2183b"],spark:["#ffe7a6","#fff","#f5d27a"],snow:["#fff"],img:["#fff"]}[ty]||["#fff"];
  function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0)}
  function mk(y0){return{x:Math.random()*W,y:y0==null?Math.random()*H:y0,s:(ty==="spark"?2:8)+Math.random()*(ty==="spark"?3:10),vy:ty==="spark"?0:.4+Math.random()*1.1,vx:(Math.random()-.5)*.6,r:Math.random()*6,vr:(Math.random()-.5)*.04,c:COL[Math.floor(Math.random()*COL.length)],p:Math.random()*6.3}}
  function heart(s){x.beginPath();x.moveTo(0,s*.3);x.bezierCurveTo(0,0,-s*.5,0,-s*.5,s*.3);x.bezierCurveTo(-s*.5,s*.6,0,s*.8,0,s);x.bezierCurveTo(0,s*.8,s*.5,s*.6,s*.5,s*.3);x.bezierCurveTo(s*.5,0,0,0,0,s*.3);x.fill()}
  var last=0;function f(t){requestAnimationFrame(f);if(document.hidden||t-last<30)return;last=t;var pg=c.closest(".cd-page"),sec=pg&&pg.parentNode;if(sec&&sec.classList&&!sec.classList.contains("on")&&!document.body.classList.contains("cd-scroll"))return;
    if(!W){size();if(!W)return;for(var i=0;i<N;i++)P.push(mk())}x.clearRect(0,0,W,H);
    P.forEach(function(q,i){q.y+=q.vy;q.x+=q.vx+Math.sin(t/900+q.p)*.3;q.r+=q.vr;if(q.y>H+20)P[i]=mk(-20);x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;
      if(ty==="spark"){x.globalAlpha=.4+.6*Math.abs(Math.sin(t/400+q.p));x.beginPath();x.arc(0,0,q.s,0,7);x.fill();x.fillRect(-q.s*2.2,-.4,q.s*4.4,.8);x.fillRect(-.4,-q.s*2.2,.8,q.s*4.4)}
      else if(ty==="hearts"){x.globalAlpha=.85;heart(q.s*1.4)}
      else if(ty==="img"&&im&&im.complete&&im.naturalWidth){var s2=q.s*2.4;x.drawImage(im,-s2/2,-s2/2,s2,s2*im.naturalHeight/im.naturalWidth)}
      else if(ty==="snow"){x.globalAlpha=.8;x.beginPath();x.arc(0,0,q.s/3,0,7);x.fill()}
      else{x.globalAlpha=.9;x.beginPath();x.ellipse(0,0,q.s*.55,q.s*.3,0,0,7);x.fill()}
      x.restore()})}
  addEventListener("resize",function(){W=0;P=[]});requestAnimationFrame(f)}

/* ---------- actions that reuse what designs already do ---------- */
function cal(d,spec){var x=dt(d);if(!x)return;var e=new Date(x.getTime()+4*3600000);function z(v){return v.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"")}
  var title=tok("{kind} {names}",d),loc=[d.venue,d.addr].filter(Boolean).join(" - ");
  if(/iPhone|iPad|Macintosh/.test(navigator.userAgent)){var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Farhetna//Invite//EN","BEGIN:VEVENT","UID:"+z(x)+"-"+Math.random().toString(36).slice(2)+"@farhetna","DTSTAMP:"+z(new Date()),"DTSTART:"+z(x),"DTEND:"+z(e),"SUMMARY:"+title,"LOCATION:"+loc,"END:VEVENT","END:VCALENDAR"].join("\r\n");
    location.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(ics);return}
  window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(title)+"&dates="+z(x)+"/"+z(e)+"&location="+encodeURIComponent(loc),"_blank")}
/* opened by a real link click: works inside the preview frame and on iPhone (window.open there gave an empty page) */
function out(u){var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}
function mapGo(d){var u=d.map&&/^https:/.test(d.map)?d.map:"https://maps.google.com/?q="+encodeURIComponent([d.venue,d.addr].filter(Boolean).join(" "));out(u)}
function waGo(d,spec){var w=String(d.wa||"").replace(/\D/g,"");if(/^0/.test(w))w="2"+w;if(!w)return false;var m=spec&&spec.waMsg?tok(spec.waMsg,d):"";out("https://wa.me/"+w+(m?"?text="+encodeURIComponent(m):""));return true}
function rsvp(root,d,ctx){var m=document.createElement("div");m.className="cd-rsvp";
  m.innerHTML='<div class="cd-rs"><b>💌 تأكيد الحضور</b><input id="cdRn" placeholder="اسمك" autocomplete="name"><input id="cdRc" inputmode="numeric" placeholder="عدد الأفراد (اختياري)"><textarea id="cdRm" rows="2" placeholder="رسالة للعروسين (اختياري)"></textarea><div class="cd-rb"><button type="button" data-y="1">✅ هحضر إن شاء الله</button><button type="button" data-y="0">مش هقدر أحضر</button></div><button type="button" class="cd-rx">إلغاء</button><p class="cd-rt"></p></div>';
  root.appendChild(m);
  m.onclick=function(e){if(e.target===m||e.target.classList.contains("cd-rx")){m.remove();return}var b=e.target.closest("[data-y]");if(!b)return;
    var n=m.querySelector("#cdRn").value.trim();if(!n){m.querySelector("#cdRn").focus();return}
    var r={yes:b.dataset.y==="1",name:n,count:en(m.querySelector("#cdRc").value).replace(/\D/g,""),msg:m.querySelector("#cdRm").value.trim()};
    var sent=window.farhetnaRsvp&&window.farhetnaRsvp(r);m.querySelector(".cd-rt").textContent=sent?"✓ بنفتح واتساب العروسين…":"✓ (تجربة) في الدعوة الحقيقية الرد بيتبعت على واتساب العروسين";
    if(!sent)setTimeout(function(){m.remove()},1800)}}
function tickers(root,d){var x=dt(d),els=root.querySelectorAll("[data-cd]");if(!els.length||!x)return;
  function t(){var s=Math.max(0,Math.floor((x-new Date())/1000)),v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};
    els.forEach(function(c){c.querySelectorAll("[data-u]").forEach(function(b){b.textContent=v[b.dataset.u]})})}
  t();return setInterval(t,1000)}

window.FHCD={ar:ar,esc:esc,tok:tok,data:data,FIELDS:FIELDS,ANIMS:ANIMS,LOOPS:LOOPS,OPENERS:OPENERS,TRANS:TRANS,WIDGETS:WIDGETS,addCss:addCss,
  pageHtml:pageHtml,elHtml:elHtml,interact:interact,steps:steps,scrollFx:scrollFx,cal:cal,mapGo:mapGo,waGo:waGo,out:out,rsvp:rsvp,tickers:tickers,safeUrl:safeUrl,
  FONTS:["Cairo","Tajawal","Amiri","Aref Ruqaa","El Messiri","Reem Kufi","Lateef","Noto Naskh Arabic","Playfair Display","Cormorant Garamond","Cinzel","Bellefair","Josefin Sans","Dancing Script","Pinyon Script"],
  uid:function(){return Math.random().toString(36).slice(2,9)}};
})();
