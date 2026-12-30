/* Admin layout only: bottom navigation with 5 sections.
   It moves nothing out of its card and changes no data or logic: every existing card keeps its own code;
   this file only decides which card is visible. Remove the <script> tag to get the old page back. */
(function(){
const P=document.getElementById("panel");if(!P)return;
const $=id=>document.getElementById(id);
const cardOf=id=>{const e=$(id);return e?(e.classList.contains("card")?e:e.closest(".card")):null};
const st=document.createElement("style");
st.textContent=`
body.nv{padding-bottom:96px}
body.nv .wrap>h1{font-size:1.5rem;margin-bottom:6px}body.nv .wrap>.sub{display:none}
#nvBar{position:fixed;inset-inline:0;bottom:0;z-index:40;background:rgba(255,253,251,.97);border-top:1px solid #eadbd3;display:flex;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 18px rgba(0,0,0,.05)}
#nvBar button{flex:1;border:0;background:none;font:inherit;font-size:.74rem;color:#9a8487;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 0;position:relative;cursor:pointer}
#nvBar button svg{width:23px;height:23px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#nvBar button.on{color:#6d1f2f;font-weight:700}
#nvBar .bd{position:absolute;top:0;inset-inline-start:calc(50% + 6px);background:#b3261e;color:#fff;border-radius:10px;font-size:.66rem;min-width:17px;height:17px;line-height:17px;padding:0 4px;font-weight:700}
.nv-hide{display:none!important}
.nv-seg{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;scrollbar-width:none}.nv-seg::-webkit-scrollbar{display:none}
.nv-seg button{flex:1 0 auto;border:1px solid #eadbd3;background:#fff;color:#6d1f2f;border-radius:12px;padding:9px 12px;font:inherit;font-size:.85rem;font-weight:600;cursor:pointer;white-space:nowrap}
.nv-seg button.on{background:#6d1f2f;color:#fff;border-color:#6d1f2f}
.nv-h{font-size:1.25rem;color:#6d1f2f;font-weight:800;margin:2px 2px 10px}
.nv-hero{background:#6d1f2f;color:#fff;border-radius:18px;padding:18px;margin-bottom:12px;cursor:pointer}
.nv-hero p{opacity:.85;font-size:.88rem}.nv-hero b{display:block;font-size:1.9rem;margin:4px 0}.nv-hero small{opacity:.85}
.nv-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.nv-t{background:#fff;border-radius:16px;padding:14px;box-shadow:0 2px 10px rgba(0,0,0,.05);cursor:pointer;text-align:start;border:0;font:inherit;color:inherit}
.nv-t p{color:#8a6b6f;font-size:.82rem}.nv-t b{display:block;font-size:1.45rem;color:#6d1f2f;margin-top:4px}.nv-t.hot{background:#fff4e0}
.nv-m{background:#fff;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.05);margin-bottom:14px;overflow:hidden}
.nv-m button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;font:inherit;text-align:start;padding:14px;border-bottom:1px solid #f3e9e4;cursor:pointer;color:#3a1a20}
.nv-m button:last-child{border-bottom:0}.nv-m i{font-style:normal;font-size:1.3rem;width:38px;height:38px;border-radius:11px;background:#f6ebe6;display:flex;align-items:center;justify-content:center;flex:none}
.nv-m span{flex:1}.nv-m span b{display:block;color:#6d1f2f}.nv-m span small{color:#8a6b6f;font-size:.8rem}.nv-m em{font-style:normal;color:#b9a3a6}
.nv-back{border:0;background:none;color:#6d1f2f;font:inherit;font-weight:700;padding:4px 2px 10px;cursor:pointer}
.nv-qa{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.nv-qa button{margin-top:0}
`;
document.head.appendChild(st);

const IC={
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
orders:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM8.5 11h7M8.5 15h7"/>',
cust:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.9.1 5 2.2 5 5.4"/>',
stats:'<path d="M4 20V10M9 20V6M14 20v-8M19 20V4"/>',
more:'<path d="M4 7h16M4 12h16M4 17h10"/>'};
const TABS=[["home","الرئيسية"],["orders","الطلبات"],["cust","العملاء"],["stats","الإحصائيات"],["more","المزيد"]];

/* the views this layout adds (they only show numbers already on the page) */
const home=document.createElement("div");home.id="nvHome";
home.innerHTML=`<div class="nv-hero" data-go="stats:sales"><p>المبيعات الفعلية المؤكدة · <span id="nvHp">…</span></p><b id="nvHs">…</b><small id="nvHo"></small></div>
<div class="nv-g">
 <button class="nv-t" data-go="orders:site"><p>طلبات جديدة محتاجة مراجعة</p><b id="nvNew">…</b></button>
 <button class="nv-t" data-go="orders:prep"><p>دعوات مجهزة مستنية الدفع</p><b id="nvPrep">…</b></button>
 <button class="nv-t" data-go="cust:leads"><p>فرص بيع محتاجة متابعة</p><b id="nvLead">…</b></button>
 <button class="nv-t" data-go="stats:journey"><p>زوار الموقع</p><b id="nvVis">…</b></button>
</div>
<div class="nv-qa"><button class="btn p" style="grid-column:1/-1" id="nvQuick">لينك دفع سريع</button><button class="btn p" id="nvPrepNew">＋ تجهيز دعوة لعميلة</button><button class="btn g" data-go="more:codes">🎁 أكواد التفعيل</button><button class="btn g" onclick="location.href='designer.html'" style="grid-column:1/-1">🎨 استوديو التصميمات</button></div>`;
const moreMenu=document.createElement("div");moreMenu.id="nvMore";
const ITEMS=[
 ["studio","🎨","استوديو التصميمات","تصميم دعوة جديدة بالكامل من الموبايل"],
 ["codes","🎁","أكواد التفعيل والباقات","عمل أكواد لعميلة بعد التحويل"],
 ["allcodes","🔑","كل الأكواد","الأكواد واستخدامها"],
 ["mag","📖","My Magazine","مراجعة ونشر المجلات"],
 ["mem","📸","ألبومات الذكريات","تفعيل ألبومات الضيوف"],
 ["ab","🧪","تجارب A/B","التجارب ونتايجها"],
 ["sec","🔐","الأمان والفريق","تغيير الباسورد · حساب الميديا باير"],
 ["tools","🗂️","أدوات الإحصائيات","التصدير · الطلبات المستبعدة · الجولة · مساحة قاعدة البيانات"]];
moreMenu.innerHTML=`<div class="nv-m">${ITEMS.map(x=>`<button type="button" data-open="${x[0]}"><i>${x[1]}</i><span><b>${x[2]}</b><small>${x[3]}</small></span><em>‹</em></button>`).join("")}</div>`;
const back=document.createElement("button");back.type="button";back.className="nv-back";back.textContent="› رجوع للمزيد";back.onclick=()=>go("more");
const head=document.createElement("div");head.className="nv-h";
const seg=document.createElement("div");seg.className="nv-seg";
P.prepend(head,seg,home,moreMenu,back);

const SEGS={orders:[["site","طلبات الموقع"],["prep","دعوات مجهزة"]],
 cust:[["leads","فرص البيع والمتابعة"],["unpaid","طلبات غير مكتملة"],["reg","المسجلين"],["file","ملف العميلات"]],
 stats:[["sales","المبيعات"],["ads","الإعلانات"],["journey","رحلة الزوار"],["designs","التصميمات"]]};
const DEF={orders:"site",cust:"unpaid",stats:"sales"};
let T="home",S="";

/* which card belongs where; a card that isn't known stays under «المزيد» list so nothing gets lost */
function map(){const m=new Map();const put=(el,t,s)=>{if(el)m.set(el,[t,s])};
 put(cardOf("orders"),"orders","site");put($("prepCard"),"orders","prep");
 put($("rcCard"),"cust","leads");put($("upCard"),"cust","unpaid");put($("cuCard"),"cust","reg");put(cardOf("users"),"cust","file");
 put($("stCard"),"stats","*");put($("slCard"),"stats","sales");
 put(cardOf("newc"),"more","codes");put(cardOf("list"),"more","allcodes");put($("magCard"),"more","mag");put($("memCard"),"more","mem");put($("abCard"),"more","ab");put($("secCard"),"more","sec");
 return m}
/* sections inside the statistics card */
function stSec(){const c=$("stCard");if(!c)return[];const by=id=>{const e=$(id);return e?e.closest(".st-sec"):null};
 return[[by("stChart"),"sales"],[by("stFunnel"),"journey"],[by("stDev"),"journey"],[by("stSrc"),"ads"],[by("stMeta"),"ads"],[by("stDes"),"designs"],
  [by("stFlags"),"tools"],[c.querySelector("[data-x]")&&c.querySelector("[data-x]").closest(".st-sec"),"tools"],[by("stDb"),"tools"],[by("stTour"),"tools"]]}

function render(){const m=map();const known=new Set(m.keys());
 const titles={home:"الرئيسية",orders:"إدارة الطلبات",cust:"العملاء والمتابعة",stats:"الإحصائيات والأداء",more:"المزيد"};
 head.textContent=S&&T==="more"?"":titles[T];head.classList.toggle("nv-hide",!!(T==="more"&&S));
 const sg=SEGS[T];seg.classList.toggle("nv-hide",!sg||(T==="stats"&&S==="tools"));
 if(sg)seg.innerHTML=sg.map(x=>`<button type="button" data-s="${x[0]}"${x[0]===S?' class="on"':""}>${x[1]}</button>`).join("");
 home.classList.toggle("nv-hide",T!=="home");
 moreMenu.classList.toggle("nv-hide",!(T==="more"&&!S));
 back.classList.toggle("nv-hide",!((T==="more"&&S)||(T==="stats"&&S==="tools")));
 const bell=$("rcBell");if(bell)bell.classList.toggle("nv-hide",T!=="home");
 [...P.children].forEach(el=>{if(!el.classList.contains("card"))return;
  if(!known.has(el)){el.classList.toggle("nv-hide",!(T==="more"&&S==="other"));return}
  const[t,s]=m.get(el);el.classList.toggle("nv-hide",!(t===T&&(s==="*"||s===S||(T==="stats"&&S==="tools"&&el.id==="stCard"))));
  if(el.classList.contains("fold")&&t===T&&s===S)el.classList.remove("shut")});
 if($("stCard")){const tools=T==="stats"&&S==="tools";
  stSec().forEach(([el,s])=>{if(el)el.classList.toggle("nv-hide",s!==S)});
  ["stK","stAlerts"].forEach(id=>{const e=$(id);if(e)e.classList.toggle("nv-hide",tools||S!=="sales")})}
 document.querySelectorAll("#nvBar button").forEach(b=>b.classList.toggle("on",b.dataset.t===T));
 if(!m.size)return;
 /* any card nobody mapped gets a row in «المزيد» */
 const extra=[...P.children].filter(el=>el.classList.contains("card")&&!known.has(el));let row=moreMenu.querySelector('[data-open="other"]');
 if(extra.length&&!row){moreMenu.firstChild.insertAdjacentHTML("beforeend",`<button type="button" data-open="other"><i>🧰</i><span><b>أدوات تانية</b><small>باقي أدوات الإدارة</small></span><em>‹</em></button>`)}}

function go(t,s){T=t;S=s||(t==="more"?"":DEF[t]||"");if(t==="stats"&&s==="tools")back.textContent="› رجوع للمزيد";
 try{sessionStorage.setItem("nvT",T+":"+S)}catch(e){}render();scrollTo(0,0)}

/* bottom bar */
const bar=document.createElement("nav");bar.id="nvBar";
bar.innerHTML=TABS.map(x=>`<button type="button" data-t="${x[0]}"><svg viewBox="0 0 24 24">${IC[x[0]]}</svg>${x[1]}${x[0]==="orders"?'<span class="bd" id="nvBd" hidden></span>':""}</button>`).join("");
bar.addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(b.dataset.t)});
seg.addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(T,b.dataset.s)});
moreMenu.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;const k=b.dataset.open;if(k==="studio"){location.href="designer.html";return}if(k==="tools")go("stats","tools");else go("more",k)});
home.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;const[t,s]=b.dataset.go.split(":");go(t,s)});
$("nvQuick").onclick=()=>$("quickNew").click();$("nvPrepNew").onclick=()=>{const b=$("prepNew");if(b)b.click();else go("orders","prep")};

/* home numbers: copied from what the existing cards already show, never computed here */
const num=t=>{const m=String(t||"").match(/[\d٠-٩][\d٠-٩,٬.]*/);return m?m[0]:""};
function sync(){
 const n=num(($("tc_pending")||{}).textContent);$("nvNew").textContent=n||"٠";
 const bd=$("nvBd");if(bd){const v=+String(n).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));bd.hidden=!v;bd.textContent=n}
 $("nvPrep").textContent=num(($("ppend")||{}).textContent)||"٠";
 const rb=$("rcBell");$("nvLead").textContent=rb&&!rb.hidden?(num(rb.textContent)||"—"):"٠";
 const k=$("stK");if(k&&k.children.length){const tl=[...k.children].map(d=>[(d.querySelector("p")||{}).textContent||"",d.querySelector("b")]);
  const f=re=>tl.find(x=>re.test(x[0])&&x[1]);const s=f(/مبيعات|إيراد/),v=f(/زوار|زيارات/),o=f(/طلب|مقبول/);
  $("nvHs").textContent=s?s[1].textContent:"—";$("nvVis").textContent=v?v[1].textContent:"—";$("nvHo").textContent=o?o[0]+": "+o[1].textContent:"";
  const on=document.querySelector("#stChips button.on");$("nvHp").textContent=on?on.textContent:""}}

const MINE=[head,seg,home,moreMenu,back];let pend=0;const mo=new MutationObserver(rs=>{if(rs.every(r=>MINE.some(x=>x.contains(r.target))))return;if(pend)return;pend=setTimeout(()=>{pend=0;sync();render()},150)});
function start(){document.body.classList.add("nv");document.body.appendChild(bar);
 let s="home:";try{s=sessionStorage.getItem("nvT")||s}catch(e){}const[t,ss]=s.split(":");T=t;S=ss||(t==="more"?"":DEF[t]||"");
 render();sync();mo.observe(P,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden"]})}
/* start once the panel is open (after login) */
if(!P.hidden)start();else{const w=new MutationObserver(()=>{if(!P.hidden){w.disconnect();start()}});w.observe(P,{attributes:true,attributeFilter:["hidden"]})}
})();
