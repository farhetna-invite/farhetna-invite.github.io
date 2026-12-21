/* فرحتنا · Custom Invitation Studio (admin only). Works from the iPhone, saves to the database, uploads to the existing public buckets. */
(function(){
"use strict";
const F=window.FHCD;F.addCss();
const SB=supabase.createClient("https://fjoyqftndulavcjcxaya.supabase.co","sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui",{auth:{persistSession:false}});
let PASS="";try{PASS=sessionStorage.getItem("fp")||""}catch(e){}
if(!PASS){location.replace("admin.html");return}
const $=id=>document.getElementById(id),E=F.esc,SITE="https://farhetnainvite.com/";
async function rpc(f,a){const r=await SB.rpc(f,Object.assign({p_pass:PASS},a||{}));if(r.error){if(/denied/.test(r.error.message||"")){alert("انتهت الجلسة، ادخلي على الداشبورد تاني");location.replace("admin.html")}throw r.error}return r.data}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2200)}
function busy(t,p){$("busy").hidden=!t;if(t)$("busyT").textContent=t;$("busyP").hidden=p==null;if(p!=null)$("busyP").value=p}
const uid=F.uid,clone=o=>JSON.parse(JSON.stringify(o));
const TRACKS=[["","بدون موسيقى"],["track:piano","بيانو رومانسي"],["track:piano2","بيانو هادي"],["track:waltz","الرقصة الأولى"],["track:canon","كانون"],["track:bridal","مارش الزفاف"],["track:entrance","دخلة ملكية"],["track:harp","هارب حالم"],["track:box","صندوق موسيقى"],["track:oud","عود شرقي"],["track:oudsolo","تقاسيم عود"],["track:ney","ناي وعود"],["track:orient","أوركسترا شرقي"],["track:zaffa","زفة مصري"],["track:zaffa2","زفة سريعة"],["track:party","حفلة مبهجة"],["track:hbd","هابي بيرث داي"],["track:hbdpiano","هابي بيرث داي بيانو"]];
const CATS=[["wedding","فرح / خطوبة / كتب كتاب"],["birthday","عيد ميلاد"]];

/* ---------------- a new design starts with 4 simple pages ---------------- */
function T(txt,y,o){return Object.assign({id:uid(),t:"text",txt:txt,x:50,y:y,w:84,size:6,anim:"up",sp:.9,dl:0},o||{})}
function W(k,y,o){return Object.assign({id:uid(),t:"w",k:k,x:50,y:y,w:80,size:4.4,anim:"up",sp:.9,dl:.3},o||{})}
function starter(){return{v:1,theme:{bg:"#f6ece1",ink:"#4a1f28",font:"Aref Ruqaa"},
  opener:{type:"envelope",color:"#6d1f2f",hint:"اضغطي لفتح الدعوة 🤍",sealTxt:"{g1}&{b1}",tc:"#ffffff"},tr:"scroll",tsp:.8,music:"track:piano",
  pages:[{id:uid(),els:[T("بسم الله الرحمن الرحيم",14,{size:4.4,anim:"fade"}),T("{names}",42,{size:11,anim:"zoom",dl:.3}),T("{date}",60,{size:4.6,font:"Cairo",dl:.7}),T("{venue}",67,{size:4.6,font:"Cairo",dl:.9})]},
    {id:uid(),els:[T("{intro}",30,{size:5.5}),W("countdown",58,{txt:"باقي على فرحتنا",size:4.2})]},
    {id:uid(),els:[T("{venue}",28,{size:8}),T("{addr}",38,{size:4.4,font:"Cairo"}),T("{time}",46,{size:4.6,font:"Cairo"}),W("map",62),W("calendar",72)]},
    {id:uid(),els:[T("{closing}",32,{size:6}),W("rsvp",56),W("dress",74,{txt:"الدريس كود",size:4})]}]}}
function blankPage(){return{id:uid(),els:[]}}

/* ---------------- list ---------------- */
let LIST=[];
const STL={draft:"مسودة",private:"خاص",public:"عام على الموقع"};
async function loadList(){try{LIST=await rpc("admin_cd_list");drawList()}catch(e){const l=$("lerr");l.hidden=false;l.textContent="مش قادرة أحمّل التصميمات دلوقتي. جربي تاني."}}
function drawList(){$("dl").innerHTML=LIST.length?LIST.map(d=>`<div class="dz"><div class="th" style="background-image:url('${E(F.safeUrl(d.thumb))}')"><span class="st-${d.status}">${STL[d.status]||""}${d.tpl?" · قالب":""}</span></div>
  <div class="nm">${E(d.name||"بدون اسم")}</div><div class="mt">${F.ar(d.pages)} صفحات${d.invites?" · "+F.ar(d.invites)+" دعوة":""}</div>
  <div class="ac"><button data-a="edit" data-id="${d.id}">تعديل</button><button data-a="copy" data-id="${d.id}">نسخ</button><button data-a="del" data-id="${d.id}" class="danger">حذف</button></div></div>`).join(""):'<p class="tip" style="grid-column:1/-1">لسه مفيش تصميمات. ابدئي بـ«تصميم جديد».</p>'}
$("dl").onclick=async e=>{const b=e.target.closest("[data-a]");if(!b)return;const id=b.dataset.id,a=b.dataset.a;
  if(a==="edit")openDesign(id);else if(a==="copy")copyDesign(id);
  else if(a==="del"){const d=LIST.find(x=>x.id===id);if(!confirm("تحذفي «"+(d.name||"")+"»؟"+(d.invites?"\nالدعوات اللي اتعملت بيه هتفضل شغالة.":"")))return;try{await rpc("admin_cd_archive",{p_id:id});toast("اتحذف");loadList()}catch(x){alert("ماتحذفش")}}};
$("royalNew").onclick=async()=>{try{
const r=await fetch("/custom/royal/design.json");if(!r.ok)throw Error();
const spec=await r.json();spec.pages.forEach(p=>{p.id=uid();p.els.forEach(e=>e.id=uid())});
CUR={id:null,name:"Royal Lace",category:"wedding",status:"draft",tpl:false,spec};startEd()
}catch(e){alert("تعذر فتح مسودة الدانتيل")}};
$("newBtn").onclick=()=>{CUR={id:null,name:"تصميم جديد",category:"wedding",status:"draft",tpl:false,spec:starter()};startEd()};
$("copyBtn").onclick=()=>{const c=$("cpList");if(!c.hidden){c.hidden=true;return}c.hidden=false;
  const l=LIST.slice().sort((a,b)=>(b.tpl?1:0)-(a.tpl?1:0));
  c.innerHTML=l.length?'<div class="h" style="margin-top:0">اختاري الأساس</div>'+l.map(d=>`<button class="big" data-cp="${d.id}"><i>${d.tpl?"⭐":"📄"}</i><span><b>${E(d.name)}</b><small>${d.tpl?"قالب":STL[d.status]}</small></span></button>`).join(""):'<p class="tip">لسه مفيش تصميمات تتنسخ.</p>';};
$("cpList").onclick=e=>{const b=e.target.closest("[data-cp]");if(b)copyDesign(b.dataset.cp)};
$("guideBtn").onclick=()=>location.href="designer-guide.html";
async function copyDesign(id){busy("بنجهّز النسخة…");try{const d=await rpc("admin_cd_get",{p_id:id});busy();
  const sp=clone(d.spec);(sp.pages||[]).forEach(p=>{p.id=uid();(p.els||[]).forEach(x=>x.id=uid())});
  CUR={id:null,name:(d.name||"")+" (نسخة)",category:d.category,status:"draft",tpl:false,spec:sp};startEd();toast("دي نسخة جديدة، الأصل زي ما هو")}catch(e){busy();alert("مقدرتش أفتحه")}}
async function openDesign(id){busy("بنفتح التصميم…");try{const d=await rpc("admin_cd_get",{p_id:id});busy();
  CUR={id:d.id,name:d.name,category:d.category,status:d.status,tpl:d.tpl,spec:d.spec,pub0:d.status!=="draft",base:JSON.stringify(d.spec)};
  try{const loc=JSON.parse(localStorage.getItem("cd_local_"+id)||"null");if(loc&&loc.t>Date.parse(LIST.find(x=>x.id===id).updated_at)+2000&&confirm("فيه تعديلات على الموبايل ده ماتحفظتش. أكمّل بيها؟"))CUR.spec=loc.s}catch(e){}
  startEd()}catch(e){busy();alert("مقدرتش أفتحه")}}

/* ---------------- editor ---------------- */
let CUR=null,P=0,SEL=null,TAB="add",UNDO=[],DIRTY=false;
const S=()=>CUR.spec,PG=()=>S().pages[P],EL=()=>SEL&&PG()?(PG().els||[]).find(x=>x.id===SEL):null;
function snap(){UNDO.push(JSON.stringify(S()));if(UNDO.length>40)UNDO.shift();$("undo").disabled=false}
function changed(){DIRTY=true;$("saveBtn").textContent="حفظ •";try{localStorage.setItem("cd_local_"+(CUR.inv?"i-"+CUR.inv:CUR.id||"new"),JSON.stringify({t:Date.now(),s:S()}))}catch(e){}}
$("undo").onclick=()=>{if(!UNDO.length)return;CUR.spec=JSON.parse(UNDO.pop());if(P>=S().pages.length)P=S().pages.length-1;$("undo").disabled=!UNDO.length;changed();draw()};
function startEd(){libLoad();$("list").hidden=true;$("ed").hidden=false;P=0;SEL=null;TAB="add";UNDO=[];DIRTY=false;$("saveBtn").textContent="حفظ";$("undo").disabled=true;draw();history.pushState({ed:1},"")}
addEventListener("popstate",()=>{if(!$("ed").hidden)leave()});
function leave(){if(DIRTY&&!confirm("فيه تعديلات ماتحفظتش. تخرجي من غير حفظ؟\n(هي متسجلة على الموبايل ده لو رجعتي)")){history.pushState({ed:1},"");return}$("ed").hidden=true;$("list").hidden=false;loadList()}
$("back").onclick=()=>history.back();
let SAMPLE=F.data(null);
function size(){const w=$("cvw"),r=w.getBoundingClientRect(),H=Math.max(200,r.height-16),Wd=Math.min(r.width-16,H*390/844);const cv=$("cv");cv.style.width=Wd+"px";cv.style.height=(Wd*844/390)+"px"}
addEventListener("resize",()=>{if(!$("ed").hidden){size()}});
function draw(){$("edName").textContent=CUR.name||"تصميم";drawPages();drawCanvas();drawTabs();drawPanel()}
function drawPages(){$("pgs").innerHTML=S().pages.map((p,i)=>`<button class="${i===P?"on":""}${p.hide?" off":""}" data-p="${i}">${F.ar(i+1)}</button>`).join("")+'<button data-p="add" title="صفحة جديدة">＋</button>'}
$("pgs").onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;if(b.dataset.p==="add"){snap();S().pages.splice(P+1,0,blankPage());P++;SEL=null;TAB="page";changed();draw();return}P=+b.dataset.p;SEL=null;if(TAB==="el")TAB="add";draw()};
function drawCanvas(){size();SAMPLE=F.data(null,S());const cv=$("cv");cv.innerHTML=F.pageHtml(PG(),S(),SAMPLE,{editor:true});F.tickers(cv,SAMPLE);
  cv.querySelectorAll("video").forEach(v=>{v.muted=true;v.setAttribute("playsinline","");const p=v.play();if(p&&p.catch)p.catch(()=>{})});mark()}
function mark(){$("cv").querySelectorAll(".cd-el").forEach(n=>n.classList.toggle("sel",n.dataset.eid===SEL))}

/* drag / pinch / rotate on the canvas */
const ptr=new Map();let G=null;
function stageRect(){const s=$("cv").querySelector(".cd-stage");return s.getBoundingClientRect()}
$("cv").addEventListener("pointerdown",e=>{const n=e.target.closest(".cd-el");ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size===1){if(!n){SEL=null;mark();if(TAB==="el"){TAB="add";drawTabs();drawPanel()}return}
    if(SEL!==n.dataset.eid){SEL=n.dataset.eid;TAB="el";mark();drawTabs();drawPanel()}
    const el=EL();if(!el||el.lock)return;try{$("cv").setPointerCapture(e.pointerId)}catch(x){}const r=stageRect();
    const mates=el.g?(PG().els||[]).filter(x=>x.g===el.g&&x.id!==el.id&&!x.lock).map(x=>({el:x,x0:+x.x||50,y0:+x.y||50,n:$("cv").querySelector('.cd-el[data-eid="'+x.id+'"]')})):[];
    G={m:"drag",el:el,n:n,r:r,sx:e.clientX,sy:e.clientY,x0:el.x,y0:el.y,snapped:0,mates:mates}}
  else if(ptr.size===2&&EL()){const el=EL(),[a,b]=[...ptr.values()];G={m:"pinch",el:el,n:$("cv").querySelector('.cd-el[data-eid="'+el.id+'"]'),d0:Math.hypot(b.x-a.x,b.y-a.y),a0:Math.atan2(b.y-a.y,b.x-a.x),w0:+el.w||60,s0:+el.size||5,r0:+el.r||0}}});
$("cv").addEventListener("pointermove",e=>{if(!ptr.has(e.pointerId)||!G)return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(G.m==="drag"){if(!G.snapped){G.snapped=1;snap()}let x=G.x0+(e.clientX-G.sx)/G.r.width*100,y=G.y0+(e.clientY-G.sy)/G.r.height*100;
    guides(Math.abs(x-50)<1.5,Math.abs(y-50)<1.2);if(Math.abs(x-50)<1.5)x=50;if(Math.abs(y-50)<1.2)y=50;
    G.el.x=Math.round(Math.max(-20,Math.min(120,x))*10)/10;G.el.y=Math.round(Math.max(-20,Math.min(120,y))*10)/10;G.n.style.left=G.el.x+"%";G.n.style.top=G.el.y+"%";
    /* the rest of the group moves with it */(G.mates||[]).forEach(m=>{m.el.x=Math.round((m.x0+G.el.x-G.x0)*10)/10;m.el.y=Math.round((m.y0+G.el.y-G.y0)*10)/10;if(m.n){m.n.style.left=m.el.x+"%";m.n.style.top=m.el.y+"%"}})}
  else if(G.m==="pinch"&&ptr.size>=2){if(!G.snapped){G.snapped=1;snap()}const[a,b]=[...ptr.values()],k=Math.hypot(b.x-a.x,b.y-a.y)/G.d0;let r=G.r0+(Math.atan2(b.y-a.y,b.x-a.x)-G.a0)*180/Math.PI;
    r=Math.round(r);if(Math.abs(r%90)<4)r=Math.round(r/90)*90;G.el.w=Math.round(Math.max(4,Math.min(160,G.w0*k))*10)/10;G.el.size=Math.round(Math.max(1,Math.min(40,G.s0*k))*10)/10;G.el.r=r;
    if(G.n){G.n.style.width=G.el.w+"%";G.n.style.setProperty("--r",r+"deg");const i=G.n.querySelector(".in");if(i)i.style.fontSize=G.el.size+"cqw"}}},{passive:true});
function end(e){ptr.delete(e.pointerId);if(!ptr.size){guides(0,0);if(G&&G.snapped){changed();drawPanel()}G=null}else if(G&&G.m==="pinch")G=null}
$("cv").addEventListener("pointerup",end);$("cv").addEventListener("pointercancel",end);
function guides(v,h){const cv=$("cv");cv.querySelectorAll(".guide").forEach(g=>g.remove());if(v)cv.insertAdjacentHTML("beforeend",'<div class="guide" style="left:50%;top:0;bottom:0;width:1px"></div>');if(h)cv.insertAdjacentHTML("beforeend",'<div class="guide" style="top:50%;left:0;right:0;height:1px"></div>')}

/* ---------------- panels ---------------- */
const TABS=[["add","➕ إضافة"],["el","✏️ العنصر"],["lay","🧱 طبقات"],["page","📄 الصفحة"],["inv","💌 الدعوة"],["pub","🚀 نشر"]];
function drawTabs(){$("tabs").innerHTML=TABS.map(t=>`<button data-t="${t[0]}" class="${t[0]===TAB?"on":""}"${t[0]==="el"&&!EL()?" disabled style='opacity:.4'":""}>${t[1]}</button>`).join("")}
$("tabs").onclick=e=>{const b=e.target.closest("[data-t]");if(!b||b.disabled)return;const sh=$("sheet");if(b.dataset.t===TAB){sh.classList.toggle("min");size();return}sh.classList.remove("min");TAB=b.dataset.t;setTimeout(size,0);drawTabs();drawPanel();$("pan").scrollTop=0};
const opt=(arr,v)=>arr.map(a=>`<option value="${E(a[0])}"${String(a[0])===String(v)?" selected":""}>${E(a[1])}</option>`).join("");
const rv=(k,v)=>{v=+v;return /^(sp|dl|tsp)$/.test(k)?v.toFixed(1)+" ث":Math.abs(v)<2&&v%1?v.toFixed(2):String(Math.round(v*10)/10)};
const rng=(k,lab,v,min,max,st)=>`<div class="row"><label>${lab}</label><input type="range" data-k="${k}" min="${min}" max="${max}" step="${st||1}" value="${v}"><b class="rv" style="min-width:3.2em;text-align:center;font-size:.8rem;color:#6d1f2f">${rv(k,v)}</b></div>`;
const col=(k,lab,v)=>`<div class="row"><label>${lab}</label><input type="color" data-k="${k}" value="${/^#[0-9a-f]{6}$/i.test(v||"")?v:"#ffffff"}"></div>`;
const chk=(k,lab,v)=>`<div class="row"><label style="min-width:0;flex:1">${lab}</label><input type="checkbox" data-k="${k}"${v?" checked":""} style="width:22px;height:22px;accent-color:#6d1f2f"></div>`;
const up=(k,lab,acc)=>`<button type="button" class="add" data-up="${k}" data-acc="${acc}" style="width:100%;margin:4px 0">${lab}</button>`;
const fontSel=(k,v,def)=>`<div class="row"><label>الخط</label><select data-k="${k}">${def?'<option value="">'+def+'</option>':""}${F.FONTS.map(f=>`<option value="${f}"${f===v?" selected":""} style="font-family:'${f}'">${f}</option>`).join("")}</select></div>`;
function drawPanel(){const p=$("pan"),el=EL(),pg=PG(),s=S();let h="";
  if(TAB==="add"){const LIB=libGet();h=(LIB.length?`<div class="h" style="margin-top:0">📚 من المكتبة</div><div class="grid2">${LIB.map((l,i)=>`<button data-libadd="${i}">${E(l.n)}</button>`).join("")}</div><div class="tip"><a href="#" data-libdel="1">إدارة المكتبة</a></div>`:"")+`<div class="h"${LIB.length?"":' style="margin-top:0"'}>نص</div><div class="grid2"><button data-add="text">🔤 نص جديد</button><button data-add="field">👰 من بيانات العروسين</button></div>
    <div class="chips" id="fieldChips" hidden>${F.FIELDS.map(f=>`<button data-fld="${f[0]}">${f[1]}</button>`).join("")}</div>
    <div class="h">صور وعناصر</div><div class="grid2"><button data-add="img">🖼️ صورة / PNG شفافة</button><button data-add="vid">🎬 فيديو صغير</button></div>
    <div class="h">خصائص تفاعلية</div><div class="chips">${F.WIDGETS.map(w=>`<button data-w="${w[0]}">${w[1]}</button>`).join("")}</div>
    <div class="tip">اضغطي على أي عنصر في الصفحة عشان تعدليه. اسحبيه بصباع، وبصباعين كبّري أو لفّي.</div>`}
  else if(TAB==="el"&&el){const isT=el.t==="text",isW=el.t==="w",isI=el.t==="img";
    if(isT)h+=`<textarea data-k="txt" rows="2">${E(el.txt)}</textarea><div class="chips">${F.FIELDS.slice(0,12).map(f=>`<button data-ins="${f[0]}">+ ${f[1]}</button>`).join("")}</div>`;
    if(isW)h+=`<div class="tip">${E((F.WIDGETS.find(w=>w[0]===el.k)||[])[1]||"")} · بتاخد بياناتها من العروسة تلقائيًا</div><div class="row"><label>العنوان</label><input data-k="txt" value="${E(el.txt||"")}" placeholder="(اختياري)"></div>`+(el.k==="countdown"?`<div class="row"><label>اللغة</label><select data-k="lang">${opt([["","عربي"],["en","English"]],el.lang||"")}</select></div>`:"")+col("wb","لون الخلفية",el.wb||"#ffffff")+`<div class="row"><button class="add" data-k0="wb" style="flex:1">خلفية شفافة</button></div>`;
    if(isW&&el.k==="gallery")h+=up("gdemo","＋ صور تجريبية (بتظهر في المعاينة، وصور العروسة بتحل مكانها)","image/*,video/*")+((el.demo||[]).length?`<div class="tip">${F.ar(el.demo.length)} صورة تجريبية · <a href="#" data-clr="demo">مسح</a></div>`:"")+up("gal","＋ صور/فيديوهات ثابتة (بتفضل مع صور العروسة)","image/*,video/*")+((el.media||[]).length?`<div class="tip">${F.ar(el.media.length)} ملف · <a href="#" data-clr="media">مسح</a></div>`:"")+`<div class="row"><label>شكل الصورة</label><select data-k="ga">${opt([["3/4","طولي ٣:٤"],["4/5","طولي ٤:٥"],["1/1","مربع"],["4/3","عرضي ٤:٣"],["16/9","عرضي ١٦:٩"]],el.ga||"3/4")}</select></div><div class="row"><label>العرض جوه الإطار</label><select data-k="gf">${opt([["cover","تملا الإطار"],["contain","الصورة كلها من غير قص"]],el.gf||"cover")}</select></div>`+rng("gw","عرض كل صورة %",el.gw||78,40,100);
    if(isI)h+=up("rep","🔁 تغيير الصورة",el.v?"video/*":"image/*")+rng("rad","استدارة",el.rad||0,0,50);
    if(isT||isW)h+=fontSel("font",el.font,"خط الدعوة")+rng("size","الحجم",el.size||5,1,30,.2)+col("color","اللون",el.color||s.theme.ink||"#000000");
    if(isT)h+=`<div class="chips"><button data-tg="bold" class="${el.bold?"on":""}">B عريض</button><button data-tg="italic" class="${el.italic?"on":""}"><i>I</i></button><button data-tg="shadow" class="${el.shadow?"on":""}">ظل</button>${["right","center","left"].map(a=>`<button data-al="${a}" class="${(el.align||"center")===a?"on":""}">${{right:"يمين",center:"وسط",left:"شمال"}[a]}</button>`).join("")}</div>`+rng("lh","تباعد السطور",el.lh||1.35,.8,2.4,.05)+rng("ls","تباعد الحروف",el.ls||0,-.05,.5,.01);
    h+=`<div class="h">المكان والحجم</div>`+rng("w","العرض",el.w||60,4,160,.5)+rng("x","يمين/شمال",el.x,-20,120,.5)+rng("y","فوق/تحت",el.y,-20,120,.5)+rng("r","الدوران",el.r||0,-180,180)+rng("op","الشفافية",el.op==null||el.op===""?1:el.op,.05,1,.05);
    h+=`<div class="chips"><button data-z="up">⬆ قدّام</button><button data-z="down">⬇ ورا</button><button data-z="center">⊕ في النص</button></div>`;
    h+=`<div class="h">الحركة</div><div class="row"><label>الظهور</label><select data-k="anim">${opt(F.ANIMS,el.anim||"none")}</select></div>`+rng("sp","المدة (ث)",el.sp||.9,.2,4,.1)+rng("dl","يبدأ بعد (ث)",el.dl||0,0,12,.1)+(el.anim==="custom"?rng("ax","جاي من يمين/شمال %",el.ax||0,-150,150)+rng("ay","جاي من فوق/تحت %",el.ay||0,-150,150)+rng("ar","لفّة البداية °",el.ar||0,-360,360,5)+rng("as","حجم البداية",el.as==null?1:el.as,0,3,.05)+chk("afadeOff","يبدأ ظاهر (من غير تلاشي)",el.afade===false):"")+`<div class="row"><label>بعد الظهور</label><select data-k="loop">${opt(F.LOOPS,el.loop||"none")}</select></div>`;
    { /* ⚡ interactions: tap one element to reveal others, scratch to reveal */
      const others=(pg.els||[]).filter(x=>x.id!==el.id),lab=x=>x.t==="text"?("«"+String(x.txt||"").replace(/\s+/g," ").slice(0,18)+"»"):x.t==="img"?(x.v?"🎬 فيديو":"🖼️ صورة"):("🧩 "+((F.WIDGETS.find(w=>w[0]===x.k)||[])[1]||x.k));
      h+=`<div class="h">⚡ التفاعل</div>`+chk("hold","يستخبى لحد ما يضغطوا على عنصر تاني",el.hold)+
        (others.length?`<div class="tip">لما يضغطوا على العنصر ده، يظهر:</div>`+others.map(x=>`<div class="row"><label style="min-width:0;flex:1">${E(lab(x))}${x.hold?"":" <span style=\"color:#a33\">(مش مستخبي)</span>"}</label><input type="checkbox" data-k="tshow_${E(x.id)}"${(el.tapShow||[]).includes(x.id)?" checked":""} style="width:22px;height:22px;accent-color:#6d1f2f"></div>`).join(""):"")+
        chk("tapHide","يختفي بعد ما يضغطوا عليه (زي ختم أو صندوق هدية)",el.tapHide)+chk("tapGo","الضغط عليه يودّي للصفحة اللي بعدها",el.tapGo)+chk("drag","يتسحب بالصباع ويكشف اللي تحته",el.drag)+(el.drag?`<div class="tip">اختاري فوق العناصر اللي تظهر لما يتسحب بعيد.</div>`:"")+
        chk("scr","طبقة تتمسح بالصباع وتكشفه",el.scr)+(el.scr?col("scrc","لون طبقة المسح",el.scrc||"#c9a96e")+`<div class="row"><label>كلمة على الطبقة</label><input data-k="scrl" value="${E(el.scrl==null?"امسحي بصباعك ✨":el.scrl)}"></div>`:"")+
        `<div class="tip">💡 جربيها في «▶ معاينة». المحرر بيعرض كل العناصر عشان تعدّلي براحتك.</div>`}
    { const st=el.steps||[];h+=`<div class="h">🎞️ حركات بعد الظهور</div>`+st.map((q,i)=>`<div style="border:1px solid #f0e4dd;border-radius:12px;padding:6px 8px;margin:6px 0"><div class="row"><b style="flex:1">حركة ${F.ar(i+1)}</b><button class="add" data-stdel="${i}">🗑</button></div>`+
        rng("st_"+i+"_w","تستنى (ث)",q.w||0,0,10,.1)+rng("st_"+i+"_d","مدتها (ث)",q.d||1,.1,6,.1)+rng("st_"+i+"_x","تروح يمين/شمال %",q.x||0,-120,120)+rng("st_"+i+"_y","تروح فوق/تحت %",q.y||0,-120,120)+rng("st_"+i+"_r","تلف °",q.r||0,-720,720,5)+rng("st_"+i+"_s","حجمها",q.s==null?1:q.s,0,3,.05)+rng("st_"+i+"_o","ظهورها",q.o==null?1:q.o,0,1,.05)+`</div>`).join("")+
        `<button class="add" data-stadd="1" style="width:100%">＋ حركة كمان</button><div class="tip">كل حركة بتبدأ من مكان اللي قبلها. المسافات من مكانه الأصلي. جربيها في «▶ معاينة».</div>`+
        `<div class="h">السكرول</div>`+chk("sv","يظهر لما الضيف يوصله بالسكرول",el.sv)+rng("par","يتحرك مع السكرول (عمق)",el.par||0,-3,3,.5)+`<div class="tip">بيشتغل لما يكون الانتقال بين الصفحات «سكرول».</div>`}
    h+=chk("hide","إخفاء العنصر ده (من غير ما يتمسح)",el.hide);
    h+=`<div class="grid2" style="margin-top:8px"><button data-do="dup">📄 تكرار</button><button data-do="del" class="danger">🗑 حذف</button></div>`}
  else if(TAB==="lay"){const els=(pg.els||[]).slice().sort((a,b)=>(+b.z||1)-(+a.z||1)),mx=Math.max(4,...els.map(x=>(+x.dl||0)+(+x.sp||.9)+.2));
    const nm=x=>x.t==="text"?String(x.txt||"").replace(/\s+/g," ").slice(0,16)||"نص":x.t==="img"?(x.v?"🎬 فيديو":"🖼️ صورة"):("🧩 "+(((F.WIDGETS.find(w=>w[0]===x.k)||[])[1])||x.k));
    const ib='style="border:1px solid #ead9d2;background:#fff;border-radius:9px;padding:5px 7px;font-size:.8rem;min-width:30px"';
    h=`<div class="h" style="margin-top:0">الطبقات (اللي فوق في القايمة فوق في الصفحة)</div>`+(els.length?els.map((x,i)=>{const on=x.id===SEL,gc=x.g?"hsl("+(parseInt(String(x.g).slice(-4),36)%360)+",55%,45%)":"";
      return `<div data-ly="${E(x.id)}" style="border:1.5px solid ${on?"#6d1f2f":"#f0e4dd"};border-radius:12px;padding:6px 8px;margin:6px 0;background:${on?"#fbf3f0":"#fff"}">
        <div style="display:flex;align-items:center;gap:4px"><input type="checkbox" data-lpick="${E(x.id)}" style="width:20px;height:20px;accent-color:#6d1f2f"><b data-lsel="${E(x.id)}" style="flex:1;font-size:.85rem;opacity:${x.hide?.45:1};overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${x.g?`<span style="color:${gc}">🔗</span> `:""}${E(nm(x))}</b>
        <button ${ib} data-lz="up" data-id="${E(x.id)}"${i===0?" disabled":""}>⬆</button><button ${ib} data-lz="down" data-id="${E(x.id)}"${i===els.length-1?" disabled":""}>⬇</button><button ${ib} data-lt="hide" data-id="${E(x.id)}">${x.hide?"🙈":"👁"}</button><button ${ib} data-lt="lock" data-id="${E(x.id)}">${x.lock?"🔒":"🔓"}</button><button ${ib} data-lt="dup" data-id="${E(x.id)}">📄</button></div>
        <div style="display:flex;align-items:center;gap:4px;margin-top:5px;font-size:.75rem;color:#7d6468"><span style="min-width:40px">⏱ ${(+x.dl||0).toFixed(1)}ث</span>
          <div style="flex:1;height:12px;background:#f4ebe7;border-radius:6px;position:relative"><i style="position:absolute;top:0;bottom:0;right:${((+x.dl||0)/mx*100).toFixed(1)}%;width:${(Math.max(.15,x.anim&&x.anim!=="none"?(+x.sp||.9):.15)/mx*100).toFixed(1)}%;background:${x.hold?"#c9a96e":"#6d1f2f"};border-radius:6px"></i></div>
          <button ${ib} data-lsh="-1" data-id="${E(x.id)}">−</button><button ${ib} data-lsh="1" data-id="${E(x.id)}">＋</button><button ${ib} data-ledit="${E(x.id)}">⚙️</button></div><div style="font-size:.72rem;color:#9a8487;margin-top:2px">${E(((F.ANIMS.find(a=>a[0]===(x.anim||"none"))||[])[1])||"")}${x.anim&&x.anim!=="none"?" · "+(+x.sp||.9).toFixed(1)+"ث":""}${x.hold?" · مستني ضغطة":""}${x.drag?" · بيتسحب":""}${x.scr?" · بيتمسح":""}</div></div>`}).join(""):'<div class="tip">مفيش عناصر في الصفحة دي</div>')+
      `<div class="tip">⏱ الخط ده هو وقت ظهور كل عنصر. − و＋ بيقدّموا أو يأخّروا ظهوره ربع ثانية. الدهبي = بيستنى ضغطة. السرعة ونوع الحركة من «✏️ العنصر».</div>
      <div class="h">اللي متعلم عليهم ☑</div><div class="grid2"><button data-lg="group">🔗 تجميع</button><button data-lg="ungroup">✂️ فك التجميع</button><button data-lg="seq">🎬 يظهروا ورا بعض</button><button data-lg="lib">📚 حفظ في المكتبة</button></div>`}
  else if(TAB==="page"){h=`<div class="h" style="margin-top:0">خلفية الصفحة ${F.ar(P+1)}</div><div class="grid2"><button data-up="bg" data-acc="image/*">🖼️ صورة خلفية</button><button data-up="bgv" data-acc="video/*">🎬 فيديو خلفية</button></div>`+
      (pg.bg?`<div class="row"><span class="tip" style="flex:1;margin:0">${pg.bgv?"فيديو":"صورة"} ✓</span><button class="add" data-do="nobg">شيلي الخلفية</button></div>`:"")+col("bgc","لون الخلفية",pg.bgc||s.theme.bg)+col("ovc","لون التظليل",pg.ovc||"#000000")+rng("ov","تظليل فوق الخلفية",pg.ov||0,0,.8,.05)+
      `<div class="h">✨ مؤثرات على الصفحة</div><div class="row"><label>المؤثر</label><select data-k="fx">${opt([["none","بدون"],["petals","ورد بيقع"],["hearts","قلوب"],["spark","لمعان"],["snow","ثلج"],["img","صورة من عندي (PNG)"]],pg.fx||"none")}</select></div>`+
      (pg.fx&&pg.fx!=="none"?rng("fxn","الكمية",pg.fxn||24,6,60):"")+(pg.fx==="img"?up("fximg",pg.fxImg?"✓ تغيير الصورة":"＋ ارفعي صورة PNG شفافة","image/*"):"")+
      chk("phide","إخفاء الصفحة دي من الدعوة",pg.hide)+
      `<div class="h">ترتيب الصفحات</div><div class="grid2"><button data-do="pup">→ قبلها</button><button data-do="pdown">← بعدها</button><button data-do="pdup">📄 تكرار الصفحة</button><button data-do="pdel" class="danger">🗑 حذف الصفحة</button></div>`}
  else if(TAB==="inv"){const o=s.opener||(s.opener={});
    h=`<div class="row"><label>الاسم</label><input data-k="name" value="${E(CUR.name)}"></div><div class="row"><label>النوع</label><select data-k="category">${opt(CATS,CUR.category)}</select></div>`+
      `<div class="h">الألوان والخط الأساسي</div>`+col("tbg","لون الصفحات",s.theme.bg)+col("tink","لون الكلام",s.theme.ink)+fontSel("tfont",s.theme.font)+
      `<div class="h">افتتاح الدعوة</div><div class="row"><label>الشكل</label><select data-k="otype">${opt(F.OPENERS,o.type||"none")}</select></div>`+(o.type==="royal"?chk("stag","فتح تدريجي: الختم الأول، وبعدين كل جناح دانتيل لوحده والتول بيتحرك معاه",o.stag):"");
    if(o.type==="video")h+=up("ovid","🎬 "+(o.video?"تغيير":"رفع")+" فيديو الافتتاح","video/*")+chk("vsound","تشغيل صوت الفيديو (الموسيقى تبدأ بعده)",o.vsound)+`<div class="tip">بعد ما الفيديو يخلص بيدخل على الدعوة لوحده، وفيه زرار «تخطي».</div>`;
    if(o.type&&o.type!=="none")h+=up("oimg","🖼️ "+(o.img?"تغيير":"رفع")+" صورة "+(o.type==="video"?"قبل التشغيل":"الظرف/الباب/الغلاف"),"image/*")+(o.img?`<div class="row"><button class="add" data-do="noimg" style="flex:1">شيلي الصورة (لون بس)</button></div>`:"")+col("ocolor","اللون",o.color||"#6d1f2f")+
      (o.type!=="video"?up("oseal","🔴 "+(o.seal?"تغيير":"رفع")+" صورة الختم (PNG)","image/*")+(o.seal?`<div class="row"><button class="add" data-do="noseal" style="flex:1">ختم بالحروف بدل الصورة</button></div>`+chk("sealOn","حروف العروسين فوق صورة الختم",o.sealOn):chk("plain","الحروف على الغلاف من غير دايرة الختم",o.plain))+`<div class="row"><label>الحروف</label><input data-k="sealTxt" value="${E(o.sealTxt==null?"{g1}&{b1}":o.sealTxt)}"></div>`+fontSel("sf",o.sf,"الخط الأصلي")+col("sc","لون الحروف",o.sc||"#f5e6c8")+rng("sz","حجم الحروف %",o.sz||30,8,80)+rng("sx","الحروف يمين/شمال",o.sx||0,-100,100)+rng("sy","الحروف فوق/تحت",o.sy||0,-100,100)+chk("eng","تأثير حفر على الختم",o.eng)+rng("ss","حجم الختم",o.ss||30,10,70)+chk("noSeal","من غير ختم",o.noSeal):"")+
      `<div class="row"><label>جملة الضغط</label><input data-k="hint" value="${E(o.hint||"")}"></div>`+col("otc","لون الجملة",o.tc||"#ffffff")+fontSel("hf",o.hf,"الخط الأصلي")+rng("hz","حجم الجملة",o.hz||15,10,40)+rng("hy","مكان الجملة من فوق %",o.hy==null||o.hy===""?78:o.hy,2,96)+
      `<div class="h">بيانات المعاينة (للتجربة بس)</div><div class="tip">بتظهر في المحرر والمعاينة بس. في دعوة العروسة بتتبدل ببياناتها تلقائيًا. استخدمي {names} و{g1} في الكلام عشان الأسامي والختم يمشوا مع بعض.</div>`+[["groom","العريس","أحمد"],["bride","العروسة","مريم"],["groomEn","Groom EN","Ahmed"],["brideEn","Bride EN","Mariam"],["map","لينك لوكيشن تجريبي","https://maps.app.goo.gl/..."],["wa","رقم واتساب تجريبي","01xxxxxxxxx"]].map(x=>`<div class="row"><label>${x[1]}</label><input data-k="smp_${x[0]}" value="${E((s.sample||{})[x[0]]||"")}" placeholder="${x[2]}" dir="auto"></div>`).join("")+
      `<div class="row"><label>رسالة الواتساب</label><input data-k="waMsg" value="${E(s.waMsg||"")}" placeholder="أهلا، بخصوص دعوة {names}…"></div>`;
    h+=`<div class="h">الانتقال بين الصفحات</div><div class="row"><label>الطريقة</label><select data-k="tr">${opt(F.TRANS,s.tr||"scroll")}</select></div>`+rng("tsp","سرعة الانتقال",s.tsp||.8,.3,2,.1);
    h+=`<div class="h">الموسيقى</div><div class="row"><select data-k="music">${opt(TRACKS.concat(s.music&&!/^track:|^$/.test(s.music)?[[s.music,"🎵 أغنية مرفوعة"]]:[]),s.music||"")}</select></div>`+up("mus","🎵 رفع أغنية (MP3 / M4A / WAV)","")+chk("muBtn","زرار الموسيقى ظاهر",s.muBtn!==false)+chk("sync","🎶 الحركات تمشي مع الأغنية (الوقت بيتحسب من أول الأغنية)",s.sync)+`<div class="tip">لو العروسة اختارت أغنية في الاستوديو، أغنيتها هي اللي بتشتغل.</div>`}
  else if(TAB==="pub"&&CUR.inv){h=`<div class="tip" style="margin-top:0">✏️ بتعدلي <b>دعوة ${E(CUR.inv)}</b> بس. التصميم الأصلي ودعوات باقي العميلات مش هيتغيروا، وبيانات الدعوة والدفع وتأكيدات الحضور زي ما هي.</div>
      <button class="ib p" data-do="save" style="width:100%;padding:12px;margin-top:8px">💾 حفظ للدعوة دي بس</button><button class="ib" data-do="pv" style="width:100%;padding:12px;margin-top:8px">▶ معاينة</button>
      <div class="lnk">${SITE}${E(CUR.inv)}</div>`+(CUR.own?`<button class="add" data-do="ireset" style="width:100%;margin-top:6px">↩️ رجّعيها لشكل التصميم الأصلي</button>`:"")}
  else if(TAB==="pub"){const id=CUR.id;
    h=`<div class="h" style="margin-top:0">مين يشوف التصميم؟</div><div class="seg2">${[["draft","📝 مسودة"],["private","🔒 خاص لعميلة"],["public","🌍 عام"]].map(x=>`<button data-st="${x[0]}" class="${CUR.status===x[0]?"on":""}">${x[1]}</button>`).join("")}</div>
      <div class="tip">${{draft:"المسودة محدش يقدر يطلبها. احفظي وكمّلي وقت ما تحبي.",private:"مش ظاهر في التصميمات العامة. العميلة بتوصله باللينك بس.",public:"ظاهر لكل العملاء في الاستوديو."}[CUR.status]}</div>`+
      chk("tpl","احفظيه كقالب (يظهر أول حاجة في «من قالب»)",CUR.tpl)+
      `<button class="ib p" data-do="save" style="width:100%;padding:12px;margin-top:8px">💾 حفظ</button><button class="ib" data-do="pv" style="width:100%;padding:12px;margin-top:8px">▶ معاينة كاملة بكل الخصائص</button>`;
    if(id&&CUR.status!=="draft")h+=`<div class="h">اللينكات (بعد الحفظ)</div><div class="tip">لينك للعميلة تعمل دعوتها وتدفع بنفسها:</div><div class="lnk">${SITE}studio.html#cd=${id}</div><button class="add" data-copy="${SITE}studio.html#cd=${id}" style="width:100%">📋 نسخ لينك العميلة</button>
      <button class="add" data-do="prep" style="width:100%;margin-top:6px">✨ تجهيز دعوة لعميلة بالتصميم ده</button>`;
    else if(CUR.status!=="draft")h+=`<div class="tip">احفظي الأول عشان يطلع اللينك.</div>`
    if(id&&CUR.status==="public")h+=`<div class="h">🏠 كتالوج صفحة التصميمات</div><div id="catBox"><div class="tip">بنحمّل…</div></div>`;
    else if(id)h+=`<div class="tip">🏠 عشان يظهر في كتالوج صفحة التصميمات: اختاري «عام» واحفظي.</div>`;
    if(id&&CUR.status==="public")setTimeout(catDraw,0);
    if(id)h+=`<div class="h">الدعوات اللي اتعملت بالتصميم ده</div><div id="invL" class="tip">بنحمّل…</div>`;
    if(id)setTimeout(async()=>{const l=$("invL");if(!l)return;try{const r=await rpc("admin_cd_invites",{p_id:id});
      l.outerHTML=r.length?`<div class="tip">أي تعديل على التصميم بيوصل للدعوات الجديدة بس، إلا لو اخترتي غير كده وقت الحفظ.</div>`+r.map(x=>`<div class="row" style="border-bottom:1px solid #f3e9e4;padding-bottom:6px"><span style="flex:1;font-size:.85rem"><b>${E(x.names||x.slug)}</b><br><small style="color:#8a6b6f">${E(x.slug)}${x.own?" · متعدلة لوحدها":""}</small></span><button class="add" data-inv="${E(x.slug)}">✏️ الدعوة دي بس</button></div>`).join(""):`<div class="tip">لسه مفيش دعوات بالتصميم ده.</div>`}catch(e){l.textContent="مقدرتش أحمّل الدعوات"}},0)}
  p.innerHTML=h;const fc=p.querySelector('[data-add="field"]');if(fc)fc.onclick=()=>{$("fieldChips").hidden=!$("fieldChips").hidden}}

/* panel events */
$("pan").addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;if(e.target.type==="range"){const o=e.target.nextElementSibling;if(o&&o.classList.contains("rv"))o.textContent=rv(k,e.target.value)}setVal(k,e.target,true)});
$("pan").addEventListener("change",e=>{const k=e.target.dataset.k;if(!k)return;setVal(k,e.target,false)});
let lastSnapK="",lastSnapT=0;
function setVal(k,inp,live){const v=inp.type==="checkbox"?inp.checked:inp.value,el=EL(),pg=PG(),s=S(),o=s.opener||(s.opener={});
  if(!(lastSnapK===k&&Date.now()-lastSnapT<1500))snap();lastSnapK=k;lastSnapT=Date.now();
  const num=["size","w","x","y","r","op","sp","dl","lh","ls","rad","gw","ax","ay","ar","as","par"];
  if(TAB==="el"&&el){if(k==="hide")el.hide=v;else if(k.indexOf("tshow_")===0){const id=k.slice(6),a=(el.tapShow||[]).filter(x=>x!==id);if(v){a.push(id);const t=(pg.els||[]).find(x=>x.id===id);if(t)t.hold=true}el.tapShow=a;drawPanel()}else if(/^st_\d+_[wdxyrso]$/.test(k)){const[,i,f]=k.split("_");(el.steps=el.steps||[])[+i]=Object.assign(el.steps[+i]||{},{[f]:+v})}else if(k==="afadeOff"){if(v)el.afade=false;else delete el.afade}else{el[k]=num.includes(k)?+v:v;if(k==="scr"||k==="hold"||k==="anim"||k==="drag")drawPanel()}}
  else if(TAB==="page"){if(k==="phide")pg.hide=v;else pg[k]=(k==="ov"||k==="fxn")?+v:v;if(k==="fx")drawPanel()}
  else if(TAB==="inv"){if(k==="name"){CUR.name=v;$("edName").textContent=v}else if(k==="category")CUR.category=v;else if(k==="tbg")s.theme.bg=v;else if(k==="tink")s.theme.ink=v;else if(k==="tfont")s.theme.font=v;
    else if(k==="otype"){o.type=v;drawPanel()}else if(k==="ocolor")o.color=v;else if(k==="otc")o.tc=v;else if(k==="ss")o.ss=+v;else if(["vsound","noSeal","sealTxt","hint","sealOn","plain","sf","sc","eng","hf","stag"].includes(k))o[k]=v;else if(["sz","sx","sy","hz","hy"].includes(k))o[k]=+v;
    else if(k.indexOf("smp_")===0){s.sample=s.sample||{};const sk=k.slice(4);if(v.trim())s.sample[sk]=v.trim();else delete s.sample[sk];drawCanvas()}else if(k==="waMsg")s.waMsg=v;
    else if(k==="tr")s.tr=v;else if(k==="tsp")s.tsp=+v;else if(k==="music")s.music=v;else if(k==="muBtn")s.muBtn=v;else if(k==="sync")s.sync=v}
  else if(TAB==="pub"&&k==="tpl")CUR.tpl=v;
  changed();if(TAB!=="pub"&&TAB!=="inv"||["tbg","tink","tfont"].includes(k))drawCanvas();if(!live&&TAB==="page")drawPages()}
/* saved pieces (a gift box with its message, a seal that reveals the date…) reused in any design on this phone */
let LIBC=[];function libGet(){return LIBC}
/* kept on the admin account (any phone); pieces saved earlier on this phone are moved there once */
async function libLoad(){try{LIBC=await rpc("admin_lib_list")||[];let old=[];try{old=JSON.parse(localStorage.getItem("cd_lib")||"[]")}catch(e){}
  if(old.length){for(const l of old){try{await rpc("admin_lib_save",{p_name:l.n,p_els:l.els})}catch(e){}}localStorage.removeItem("cd_lib");LIBC=await rpc("admin_lib_list")||[]}
  if(TAB==="add")drawPanel()}catch(e){}}
async function libAdd(n,els){busy("بنحفظ في المكتبة…");try{await rpc("admin_lib_save",{p_name:n,p_els:els});LIBC=await rpc("admin_lib_list")||[];busy();return true}catch(e){busy();alert("ماتحفظتش في المكتبة، جربي تاني");return false}}
$("pan").addEventListener("click",async e=>{const t=e.target,el=EL(),pg=PG(),s=S();let b;
  if(b=t.closest("[data-libadd]")){const it=libGet()[+b.dataset.libadd];if(!it)return;snap();const map={},g=it.els.length>1?uid():null,z=Math.max(1,...(pg.els||[]).map(x=>+x.z||1));
    const add=it.els.map((x,i)=>{const c=clone(x);map[x.id]=c.id=uid();c.z=z+1+i;if(g)c.g=g;else delete c.g;return c});add.forEach(c=>{if(c.tapShow)c.tapShow=c.tapShow.map(id=>map[id]).filter(Boolean)});
    pg.els=(pg.els||[]).concat(add);SEL=add[0].id;TAB="lay";changed();draw();toast("✅ اتضاف");return}
  if(b=t.closest("[data-libdel]")){e.preventDefault();const L=libGet();const n=prompt("اكتبي رقم اللي عايزة تمسحيه:\n"+L.map((l,i)=>(i+1)+". "+l.n).join("\n"));const i=+n-1;if(L[i]&&confirm("تمسحي «"+L[i].n+"» من المكتبة؟")){try{await rpc("admin_lib_delete",{p_id:L[i].id});LIBC=await rpc("admin_lib_list")||[]}catch(x){alert("مااتمسحش")}drawPanel()}return}
  if(b=t.closest("[data-stadd]")){if(!el)return;snap();(el.steps=el.steps||[]).push({w:0,d:1,x:0,y:-10,r:0,s:1,o:1});changed();drawPanel();return}
  if(b=t.closest("[data-stdel]")){if(!el)return;snap();el.steps.splice(+b.dataset.stdel,1);changed();drawPanel();return}
  if(TAB==="lay"){const byId=id=>(pg.els||[]).find(x=>x.id===id),picked=()=>[...$("pan").querySelectorAll("[data-lpick]:checked")].map(i=>byId(i.dataset.lpick)).filter(Boolean);
    if(b=t.closest("[data-lsel]")){SEL=b.dataset.lsel;mark();drawPanel();return}
    if(b=t.closest("[data-ledit]")){SEL=b.dataset.ledit;TAB="el";mark();drawTabs();drawPanel();$("pan").scrollTop=9999;return}
    if(b=t.closest("[data-lz]")){const els=(pg.els||[]).slice().sort((a,c)=>(+c.z||1)-(+a.z||1));els.forEach((x,i)=>x.z=els.length-i);const i=els.findIndex(x=>x.id===b.dataset.id),j=b.dataset.lz==="up"?i-1:i+1;if(j<0||j>=els.length)return;snap();const tz=els[i].z;els[i].z=els[j].z;els[j].z=tz;changed();drawCanvas();drawPanel();return}
    if(b=t.closest("[data-lt]")){const x=byId(b.dataset.id);if(!x)return;snap();const a=b.dataset.lt;if(a==="hide")x.hide=!x.hide;else if(a==="lock")x.lock=!x.lock;else{const c=clone(x);c.id=uid();c.y=Math.min(110,(+c.y||50)+6);c.z=Math.max(1,...pg.els.map(q=>+q.z||1))+1;pg.els.push(c);SEL=c.id}changed();drawCanvas();drawPanel();return}
    if(b=t.closest("[data-lsh]")){const x=byId(b.dataset.id);if(!x)return;snap();x.dl=Math.max(0,Math.round(((+x.dl||0)+(+b.dataset.lsh)*.25)*100)/100);changed();drawPanel();return}
    if(b=t.closest("[data-lg]")){const a=b.dataset.lg,P2=picked();if(!P2.length){toast("علّمي ☑ على العناصر الأول");return}
      if(a==="lib"){const n=prompt("اسم للحاجة دي في المكتبة (زي: صندوق هدية):");if(!n)return;const ids=new Set(P2.map(x=>x.id));const els2=P2.map(x=>{const c=clone(x);if(c.tapShow)c.tapShow=c.tapShow.filter(id=>ids.has(id));return c});if(await libAdd(n.slice(0,30),els2))toast("✅ اتحفظت في المكتبة، هتلاقيها في «➕ إضافة» من أي موبايل");return}
      snap();if(a==="group"){if(P2.length<2){toast("علّمي عنصرين أو أكتر");return}const g=uid();P2.forEach(x=>x.g=g);toast("🔗 اتجمعوا، اسحبي أي واحد فيهم يتحركوا مع بعض")}
      else if(a==="ungroup")P2.forEach(x=>delete x.g);
      else if(a==="seq"){P2.sort((x,y)=>(+x.y||50)-(+y.y||50));let t0=Math.min(...P2.map(x=>+x.dl||0));P2.forEach(x=>{if(!x.anim||x.anim==="none")x.anim="up";x.dl=Math.round(t0*100)/100;t0+=(+x.sp||.9)*.6});toast("🎬 هيظهروا واحد ورا التاني")}
      changed();drawCanvas();drawPanel();return}}
  if(b=t.closest("[data-add]")){const a=b.dataset.add;if(a==="field")return;if(a==="text")addEl(T("اكتبي هنا",50,{size:6}));else if(a==="img")pick("image/*",f=>addMedia(f,false));else if(a==="vid")pick("video/*",f=>addMedia(f,true));return}
  if(b=t.closest("[data-fld]")){addEl(T("{"+b.dataset.fld+"}",50,{size:6}));return}
  if(b=t.closest("[data-w]")){addEl(W(b.dataset.w,50,b.dataset.w==="gallery"||b.dataset.w==="photo"?{w:84}:{}));return}
  if(b=t.closest("[data-ins]")&&el){const ta=$("pan").querySelector('textarea[data-k="txt"]');snap();const ins="{"+t.closest("[data-ins]").dataset.ins+"}";if(ta){const p=ta.selectionStart||ta.value.length;ta.value=ta.value.slice(0,p)+ins+ta.value.slice(p);el.txt=ta.value}changed();drawCanvas();return}
  if(b=t.closest("[data-tg]")){snap();el[b.dataset.tg]=!el[b.dataset.tg];changed();drawCanvas();drawPanel();return}
  if(b=t.closest("[data-al]")){snap();el.align=b.dataset.al;changed();drawCanvas();drawPanel();return}
  if(b=t.closest("[data-k0]")){snap();delete el[b.dataset.k0];changed();drawCanvas();drawPanel();return}
  if(b=t.closest("[data-clr]")){e.preventDefault();snap();el[b.dataset.clr==="demo"?"demo":"media"]=[];changed();drawCanvas();drawPanel();return}
  if(b=t.closest("[data-z]")){snap();const z=b.dataset.z,els=pg.els,zs=els.map(x=>+x.z||1);if(z==="up")el.z=Math.max(...zs)+1;else if(z==="down"){el.z=Math.max(0,Math.min(...zs)-1)}else{el.x=50;el.y=50}changed();drawCanvas();drawPanel();return}
  if(b=t.closest("[data-inv]")){openInvite(b.dataset.inv);return}
  if(b=t.closest("[data-st]")){CUR.status=b.dataset.st;changed();drawPanel();return}
  if(b=t.closest("[data-copy]")){try{await navigator.clipboard.writeText(b.dataset.copy);toast("✅ اتنسخ")}catch(x){prompt("انسخي اللينك:",b.dataset.copy)}return}
  if(b=t.closest("[data-cat]")){const a=b.dataset.cat;if(CAT)Object.assign(CAT,catVals());if(a==="up")pick("image/*",async f=>{const r=await img(f,1440);if(r){CAT.img=r.u;catDraw()}});else if(a==="auto")catAuto();else catSave(a==="on");return}
  if(b=t.closest("[data-up]")){const k=b.dataset.up;pick(b.dataset.acc,f=>upFor(k,f));return}
  if(b=t.closest("[data-do]")){const d=b.dataset.do;
    if(d==="dup"){snap();const c=clone(el);c.id=uid();c.y=Math.min(110,(+c.y||50)+6);pg.els.push(c);SEL=c.id;changed();drawCanvas();drawPanel()}
    else if(d==="del"){snap();pg.els=pg.els.filter(x=>x.id!==el.id);SEL=null;TAB="add";changed();draw()}
    else if(d==="nobg"){snap();delete pg.bg;delete pg.bgv;delete pg.poster;changed();drawCanvas();drawPanel()}
    else if(d==="noimg"){snap();delete s.opener.img;changed();drawPanel()}else if(d==="noseal"){snap();delete s.opener.seal;changed();drawPanel()}
    else if(d==="pup"&&P>0){snap();const a=s.pages;[a[P-1],a[P]]=[a[P],a[P-1]];P--;changed();draw()}
    else if(d==="pdown"&&P<s.pages.length-1){snap();const a=s.pages;[a[P+1],a[P]]=[a[P],a[P+1]];P++;changed();draw()}
    else if(d==="pdup"){snap();const c=clone(pg);c.id=uid();c.els.forEach(x=>x.id=uid());s.pages.splice(P+1,0,c);P++;changed();draw()}
    else if(d==="pdel"){if(s.pages.length<2){alert("لازم الدعوة يكون فيها صفحة واحدة على الأقل");return}if(!confirm("تحذفي الصفحة "+F.ar(P+1)+"؟"))return;snap();s.pages.splice(P,1);P=Math.max(0,P-1);SEL=null;changed();draw()}
    else if(d==="ireset"){if(!confirm("ترجّعي الدعوة دي لشكل التصميم؟ تعديلاتها الخاصة هتتشال."))return;busy("لحظة…");try{await rpc("admin_cd_invite_reset",{p_slug:CUR.inv});busy();DIRTY=false;toast("↩️ رجعت لشكل التصميم");$("ed").hidden=true;$("list").hidden=false;loadList()}catch(x){busy();alert("ماتمش")}}
    else if(d==="save")save();else if(d==="pv")preview();
    else if(d==="prep"){if(DIRTY&&!(await save()))return;location.href="studio.html#prep&cd="+CUR.id}}});
function addEl(x){snap();PG().els=PG().els||[];x.z=Math.max(1,...PG().els.map(e=>+e.z||1))+1;PG().els.push(x);SEL=x.id;TAB="el";changed();drawCanvas();drawTabs();drawPanel()}
function pick(acc,cb){const i=document.createElement("input");i.type="file";i.accept=acc;i.onchange=()=>{const f=i.files[0];if(f)cb(f)};i.click()}

/* ---------------- uploads: compressed on the phone, stored in the existing public buckets ---------------- */
const folder=()=>"cd/"+(CUR.inv?"inv-"+CUR.inv:CUR.id||"new-"+(CUR._tmp||(CUR._tmp=uid())));
async function blobOf(c,type,q){return await new Promise(r=>c.toBlob(r,type,q))}
async function shrinkImage(f,maxSide){const bmp=await new Promise((res,rej)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=u});
  let w=bmp.naturalWidth,h=bmp.naturalHeight;const k=Math.min(1,maxSide/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
  const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(bmp,0,0,w,h);
  let b=await blobOf(c,"image/webp",.84);if(b&&b.type==="image/webp")return{b,ext:"webp",ct:"image/webp",w,h};
  /* the iPhone cannot make WebP: a picture with no see-through parts becomes JPEG (~10× smaller); only truly transparent layers stay PNG */
  let alpha=false;if(/png|webp|gif/i.test(f.type)){try{const t=document.createElement("canvas"),tw=Math.min(256,w),th=Math.max(1,Math.round(h*tw/w));t.width=tw;t.height=th;const tx=t.getContext("2d");tx.drawImage(bmp,0,0,tw,th);
    const px=tx.getImageData(0,0,tw,th).data;for(let i=3;i<px.length;i+=4){if(px[i]<250){alpha=true;break}}}catch(e){alpha=true}}
  if(alpha){const lim=Math.min(maxSide,1400),k2=Math.min(1,lim/Math.max(w,h));if(k2<1){const c2=document.createElement("canvas");c2.width=Math.round(w*k2);c2.height=Math.round(h*k2);c2.getContext("2d").drawImage(bmp,0,0,c2.width,c2.height);b=await blobOf(c2,"image/png");return{b,ext:"png",ct:"image/png",w:c2.width,h:c2.height}}
    b=await blobOf(c,"image/png");return{b,ext:"png",ct:"image/png",w,h}}
  b=await blobOf(c,"image/jpeg",.88);return{b,ext:"jpg",ct:"image/jpeg",w,h}}
async function shrinkVideo(f,maxSide,kbps,onP){
  if(f.size<6e6&&/mp4|quicktime/.test(f.type))return{b:f,ct:f.type==="video/quicktime"?"video/mp4":f.type,ext:"mp4"};
  const mt=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1","video/mp4"].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  if(!mt)return{b:f,ct:"video/mp4",ext:"mp4"};
  const v=document.createElement("video");v.playsInline=true;v.muted=false;v.src=URL.createObjectURL(f);v.preload="auto";
  await new Promise((res,rej)=>{v.onloadedmetadata=res;v.onerror=rej});
  let w=v.videoWidth,h=v.videoHeight;const k=Math.min(1,maxSide/Math.max(w,h));w=Math.round(w*k/2)*2;h=Math.round(h*k/2)*2;
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");const st=c.captureStream(30);
  try{const ac=new (window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaElementSource(v),dst=ac.createMediaStreamDestination();src.connect(dst);dst.stream.getAudioTracks().forEach(t=>st.addTrack(t))}catch(e){v.muted=true}
  const rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:kbps*1000,audioBitsPerSecond:96000}),ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  const done=new Promise(r=>rec.onstop=r);let run=true;const loop=()=>{if(!run)return;x.drawImage(v,0,0,w,h);onP&&onP(Math.min(99,Math.round(v.currentTime/v.duration*100)));requestAnimationFrame(loop)};
  rec.start(500);await v.play();loop();await new Promise(r=>v.onended=r);run=false;rec.stop();await done;
  const b=new Blob(ch,{type:"video/mp4"});if(!b.size||b.size>f.size)return{b:f,ct:"video/mp4",ext:"mp4"};return{b,ct:"video/mp4",ext:"mp4"}}
async function upload(bucket,o){if(o.b&&o.b.type!==o.ct)o=Object.assign({},o,{b:new Blob([o.b],{type:o.ct})});/* the stored file keeps the right type (iPhone files can come without one) */
  const path=folder()+"/"+Date.now().toString(36)+uid()+"."+o.ext;
  const r=await SB.storage.from(bucket).upload(path,o.b,{contentType:o.ct,upsert:false,cacheControl:"31536000"});if(r.error)throw r.error;return SB.storage.from(bucket).getPublicUrl(path).data.publicUrl}
async function img(f,maxSide){busy("بنضغط الصورة ونرفعها…");try{const o=await shrinkImage(f,maxSide);if(o.b.size>5e6)throw new Error("big");const u=await upload("photos",o);busy();return{u,w:o.w,h:o.h}}catch(e){busy();alert(e.message==="big"?"الصورة كبيرة أوي حتى بعد الضغط":"الصورة ماترفعتش، جربي تاني");return null}}
async function vid(f){if(f.size>200e6){alert("الفيديو كبير أوي. قصّريه الأول (أقل من دقيقة).");return null}
  busy("بنضغط الفيديو… سيبي الصفحة مفتوحة",0);try{const o=await shrinkVideo(f,1280,1800,p=>busy("بنضغط الفيديو… "+F.ar(p)+"٪",p));
    if(o.b.size>20e6){busy();alert("الفيديو لسه أكبر من ٢٠ ميجا بعد الضغط. قصّري مدته وجربي تاني.");return null}
    busy("بنرفع الفيديو…");const u=await upload("songs",o);busy();return{u}}catch(e){busy();alert("الفيديو ماترفعش، جربي تاني");return null}}
async function addMedia(f,isV){const r=isV?await vid(f):await img(f,1400);if(!r)return;addEl({id:uid(),t:"img",src:r.u,v:isV||undefined,x:50,y:50,w:isV?70:(r.w&&r.h&&r.h>r.w*1.6?30:50),anim:"fade",sp:.9,dl:0})}
async function upFor(k,f){const s=S(),pg=PG(),el=EL(),o=s.opener||(s.opener={});let r;
  if(k==="bg"){r=await img(f,2400);if(!r)return;snap();pg.bg=r.u;delete pg.bgv}
  else if(k==="bgv"){r=await vid(f);if(!r)return;snap();pg.bg=r.u;pg.bgv=true}
  else if(k==="oimg"){r=await img(f,2400);if(!r)return;snap();o.img=r.u}
  else if(k==="oseal"){r=await img(f,700);if(!r)return;snap();o.seal=r.u}
  else if(k==="ovid"){r=await vid(f);if(!r)return;snap();o.video=r.u}
  else if(k==="rep"&&el){r=el.v?await vid(f):await img(f,1400);if(!r)return;snap();el.src=r.u}
  else if(k==="fximg"){r=await img(f,400);if(!r)return;snap();PG().fx="img";PG().fxImg=r.u;drawPanel()}
  else if(k==="gdemo"&&el){const isV=/^video/.test(f.type);r=isV?await vid(f):await img(f,1400);if(!r)return;snap();(el.demo=el.demo||[]).push({src:r.u,v:isV||undefined})}
  else if(k==="gal"&&el){const isV=/^video/.test(f.type);r=isV?await vid(f):await img(f,1400);if(!r)return;snap();(el.media=el.media||[]).push({src:r.u,v:isV||undefined})}
  else if(k==="mus"){/* no accept filter: on the iPhone "audio/*" opens the video library instead of Files */
    const ext=(f.name.split(".").pop()||"").toLowerCase(),AU={mp3:"audio/mpeg",m4a:"audio/mp4",aac:"audio/aac",wav:"audio/wav"};
    if(!AU[ext]){alert("اختاري ملف صوت MP3 أو M4A أو WAV من «الملفات» (Files)");return}
    if(f.size>20e6){alert("الأغنية أكبر من ٢٠ ميجا");return}busy("بنرفع الأغنية…");try{const u=await upload("songs",{b:f,ct:AU[ext],ext:ext});busy();snap();s.music=u}catch(e){busy();alert("الأغنية ماترفعتش");return}}
  changed();drawCanvas();drawPanel()}

/* ---------------- catalog card (designs.html) ---------------- */
let CAT=null;
async function catDraw(){const box=$("catBox");if(!box)return;if(!CAT||CAT._id!==CUR.id){try{CAT=Object.assign({},await rpc("admin_cd_cat_get",{p_id:CUR.id})||{},{_id:CUR.id})}catch(e){box.innerHTML='<div class="tip">مقدرتش أحمّل بيانات الكتالوج</div>';return}}
  const c=CAT;box.innerHTML=`<div class="row"><label style="min-width:0;flex:1">${c.on?"✅ ظاهر في الكتالوج":"⛔ مش ظاهر في الكتالوج"}</label></div>
  <div class="row"><label>الاسم</label><input id="cTitle" value="${E(c.title||CUR.name||"")}"></div>
  <div class="row"><label>السعر (جنيه)</label><input id="cPrice" type="number" inputmode="numeric" value="${c.price||""}" placeholder="مثلا ٣٥٠"></div>
  <div class="row"><label>وصف قصير</label><input id="cDesc" value="${E(c.desc||"")}" placeholder="ظرف نبيتي بختم دهبي…"></div>
  <div class="row"><label>الترتيب</label><input id="cOrd" type="number" value="${c.ord==null||c.ord===999?"":c.ord}" placeholder="١ = أول واحد"></div>
  <div class="row"><label style="min-width:0;flex:1">علامة «جديد»</label><input type="checkbox" id="cNew"${c.new?" checked":""} style="width:22px;height:22px;accent-color:#6d1f2f"></div>
  <div class="h">صورة العرض</div>${c.img?`<img src="${E(c.img)}" alt="" style="display:block;width:38%;margin:4px auto;border-radius:16px;border:5px solid #222">`:'<div class="tip">لسه مفيش صورة، هتتاخد صورة الغلاف.</div>'}
  <div class="grid2"><button class="add" data-cat="up">📷 رفع صورة</button><button class="add" data-cat="auto">✨ اعمليها تلقائي</button></div>
  <div class="grid2" style="margin-top:8px"><button class="ib p" data-cat="on" style="padding:12px">${c.on?"💾 حفظ التعديلات":"🚀 نشر في الكتالوج"}</button>${c.on?'<button class="ib" data-cat="off" style="padding:12px">إلغاء النشر</button>':""}</div>
  ${c.on?`<div class="tip">«شاهدي التصميم» بيفتح المعاينة، و«اختاري التصميم ده» بيفتح استوديو العميلة والدفع. <a href="${SITE}designs.html" target="_blank">افتحي الكتالوج</a></div>`:""}`}
function catVals(){return{title:$("cTitle").value.trim(),price:$("cPrice").value,desc:$("cDesc").value.trim(),ord:$("cOrd").value,new:$("cNew").checked,img:CAT.img||""}}
/* a 1:2 phone screen from the cover (or the first page) with the couple's letters, like the other cards */
async function catAuto(){const s=S(),o=s.opener||{},pg=(s.pages||[]).find(p=>!p.hide)||{};const W=720,H=1440,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const load=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.crossOrigin="anonymous";i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
  const cover=(i)=>{const sc=Math.max(W/i.width,H/i.height),w=i.width*sc,h=i.height*sc;x.drawImage(i,(W-w)/2,(H-h)/2,w,h)};
  x.fillStyle=o.img?(o.color||"#6d1f2f"):(pg.bgc||s.theme.bg||"#f7efe4");x.fillRect(0,0,W,H);
  const bg=await load(o.img||(!pg.bgv&&pg.bg));if(bg)cover(bg);
  if(o.type&&o.type!=="none"&&!o.noSeal){const sz=W*(+o.ss||30)/100*1.4,cx=W/2,cy=H/2,txt=F.tok(o.sealTxt==null?"{g1}&{b1}":o.sealTxt,SAMPLE);
    const si=await load(o.seal);if(si)x.drawImage(si,cx-sz/2,cy-sz/2,sz,sz);else if(!o.plain){const g=x.createRadialGradient(cx-sz*.15,cy-sz*.2,4,cx,cy,sz/2);g.addColorStop(0,"#a8323f");g.addColorStop(1,"#6b1420");x.fillStyle=g;x.beginPath();x.arc(cx,cy,sz/2,0,7);x.fill()}
    if(txt&&(!si||o.sealOn)){try{await document.fonts.load("700 40px '"+(o.sf||"Aref Ruqaa")+"'")}catch(e){}x.fillStyle=o.sc||"#f5e6c8";x.textAlign="center";x.textBaseline="middle";x.font="700 "+Math.round(sz*(+o.sz||30)/100)+"px '"+(o.sf||"Aref Ruqaa")+"',serif";x.fillText(txt,cx+sz*(+o.sx||0)/100,cy+sz*(+o.sy||0)/100)}}
  let b=null;try{b=await new Promise(r=>c.toBlob(r,"image/webp",.86))}catch(e){alert("الصورة ماتعملتش: صورة الغلاف مش متاحة للرسم");return}
  let ct="image/webp",ext="webp";if(!b||b.type!=="image/webp"){b=await new Promise(r=>c.toBlob(r,"image/jpeg",.88));ct="image/jpeg";ext="jpg"}
  busy("بنرفع صورة العرض…");try{CAT.img=await upload("photos",{b,ct,ext});busy();catDraw()}catch(e){busy();alert("الصورة ماترفعتش")}}
async function catSave(on){const v=Object.assign(catVals(),{on});if(on&&!(+v.price>0)){alert("اكتبي سعر التصميم");$("cPrice").focus();return}
  busy("بنحفظ…");try{const r=await rpc("admin_cd_cat_save",{p_id:CUR.id,p_cat:v});CAT=Object.assign(r||{},{_id:CUR.id});busy();toast(on?"✅ ظاهر في الكتالوج":"اتشال من الكتالوج");catDraw()}
  catch(e){busy();alert("ماتحفظش: "+(e.message||"جربي تاني"))}}
/* ---------------- save / preview ---------------- */
function thumbOf(){const s=S(),o=s.opener||{};if(o.img)return o.img;const p=s.pages.find(p=>p.bg&&!p.bgv);return p?p.bg:""}
function askApply(n){return new Promise(res=>{const d=document.createElement("div");d.id="busy";
  d.innerHTML=`<div style="text-align:start"><b>التصميم ده اتعمل بيه ${F.ar(n)} دعوة.</b><p style="font-size:.9rem;opacity:.9">التعديلات تتطبق على إيه؟</p>
  <button class="ib p" data-a="new" style="width:100%;padding:12px;margin:4px 0">✅ الطلبات والدعوات الجديدة بس</button>
  <button class="ib" data-a="all" style="width:100%;padding:12px;margin:4px 0">كل الدعوات، حتى القديمة</button>
  <button class="ib" data-a="" style="width:100%;padding:10px;margin-top:4px;background:none;color:#fff">إلغاء</button></div>`;
  document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;let a=b.dataset.a;
    if(a==="all"&&!confirm("متأكدة؟ شكل الـ"+F.ar(n)+" دعوة القديمة هيتغير للشكل الجديد.\n(الدعوات اللي عدلتيها لوحدها مش هتتغير)"))return;d.remove();res(a||null)}})}
async function save(){if(CUR.inv)return saveInvite();
  let apply="new";
  if(CUR.id&&CUR.pub0&&CUR.status!=="draft"&&CUR.base!==JSON.stringify(S())){let n=0;try{n=(await rpc("admin_cd_invites",{p_id:CUR.id})).length}catch(e){}
    if(n){apply=await askApply(n);if(!apply)return false}}
  busy("بنحفظ…");try{const id=await rpc("admin_cd_save",{p_id:CUR.id,p_name:CUR.name||"تصميم",p_category:CUR.category,p_status:CUR.status,p_tpl:!!CUR.tpl,p_spec:S(),p_thumb:thumbOf(),p_apply:apply});
    CUR.pub0=CUR.status!=="draft";CUR.base=JSON.stringify(S());
    const was=CUR.id;CUR.id=id;DIRTY=false;$("saveBtn").textContent="حفظ";try{localStorage.removeItem("cd_local_"+(was||"new"))}catch(e){}busy();toast(apply==="all"?"✅ اتحفظ واتطبق على كل الدعوات":"✅ اتحفظ");if(TAB==="pub")drawPanel();return true}
  catch(e){busy();alert("ماتحفظش: "+(e.message||"جربي تاني"));return false}}
$("saveBtn").onclick=save;
async function openInvite(slug){if(DIRTY&&!confirm("فيه تعديلات على التصميم ماتحفظتش. تكمّلي من غير حفظ؟"))return;busy("بنفتح الدعوة…");try{const d=await rpc("admin_cd_invite_get",{p_slug:slug});busy();
  CUR={id:d.design_id,inv:slug,name:"دعوة "+slug,spec:d.spec,own:d.own,status:"private",category:"wedding"};startEd();TAB="pub";draw();toast("التعديل هنا للدعوة دي بس")}catch(e){busy();alert("مقدرتش أفتح الدعوة")}}
async function saveInvite(){busy("بنحفظ الدعوة…");try{await rpc("admin_cd_invite_save",{p_slug:CUR.inv,p_spec:S()});CUR.own=true;DIRTY=false;$("saveBtn").textContent="حفظ";busy();toast("✅ اتحفظ للدعوة دي بس");if(TAB==="pub")drawPanel();return true}
  catch(e){busy();alert("ماتحفظش: "+(e.message||"جربي تاني"));return false}}
function preview(){try{localStorage.setItem("cd_spec",JSON.stringify(S()))}catch(e){alert("مش قادرة أعرض المعاينة");return}
  const d=document.createElement("div");d.id="pv";d.innerHTML='<button type="button">✕ رجوع للتعديل</button><iframe src="custom/index.html?pv='+Date.now()+'#cdp" allow="autoplay"></iframe>';document.body.appendChild(d);d.querySelector("button").onclick=()=>d.remove()}
$("pvBtn").onclick=preview;
addEventListener("beforeunload",e=>{if(DIRTY){e.preventDefault();e.returnValue=""}});
loadList();
})();
