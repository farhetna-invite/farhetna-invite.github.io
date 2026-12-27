/* فرحتنا · admin: «💬 فرص البيع» (Sales Recovery) + live alerts. Manual contact only (WhatsApp opens on the admin's phone). */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const N=n=>AR(Math.round(+n||0).toLocaleString("en-US"));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ago=t=>{if(!t)return"";const s=(Date.now()-new Date(t))/1000;return s<90?"دلوقتي":s<3600?"من "+AR(Math.floor(s/60))+" دقيقة":s<86400?"من "+AR(Math.floor(s/3600))+" ساعة":"من "+AR(Math.floor(s/86400))+" يوم"};
const SRC={ig_ads:"إعلانات إنستجرام",fb_ads:"إعلانات فيسبوك",meta_ads:"إعلانات ميتا",google_ads:"إعلانات جوجل",search:"بحث",social:"سوشيال",direct:"مباشر",other:"أخرى",prepared:"لينك مجهز",unknown:"غير معروف"};
const STEP={acct:"عملت حساب",visit:"لسه بتتفرج",view:"اختارت تصميم",start:"بتجهز الدعوة",pay:"وصلت للدفع",sent:"بعتت الطلب"};
const STS={new:["🆕 جديدة","#6d1f2f"],contacted:["📞 اتكلمت","#185fa5"],waiting:["⏳ مستنية ردها","#8a5a00"],bought:["✅ اشترت","#1e7a3b"],not_interested:["🙅 مش مهتمة","#666"],do_not_contact:["⛔ ماتتكلمش تاني","#b42318"]};
let LIST=[],TAB="urgent",MISSING=false,LAST_NEW=null,timer=null,REP_D=30;

const st=document.createElement("style");st.textContent=`
#rcCard h3{color:#6d1f2f}.rc-tabs{display:flex;gap:6px;overflow-x:auto;padding:8px 0;scrollbar-width:none}.rc-tabs::-webkit-scrollbar{display:none}
.rc-tabs button{flex:none;border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:8px 12px;font:inherit;font-size:.85rem;min-height:38px;cursor:pointer}.rc-tabs button.on{background:#6d1f2f;color:#fff;border-color:#6d1f2f}
.rc-it{border:1px solid #f0e6e1;border-radius:14px;padding:12px;margin-top:10px;font-size:.88rem;line-height:1.75}.rc-it.u{border-color:#e9a3ae;background:#fff7f8}
.rc-it h4{display:flex;justify-content:space-between;gap:8px;margin:0;color:#3a1a20;font-size:1rem}.rc-it h4 small{color:#8a6b6f;font-weight:400;font-size:.76rem;white-space:nowrap}
.rc-pill{display:inline-block;border-radius:99px;padding:1px 9px;font-size:.74rem;font-weight:700;background:#f4ece8;margin-inline-end:4px}
.rc-msg{background:#f6ede8;border-radius:10px;padding:6px 10px;margin-top:6px}
.rc-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.rc-acts .btn{flex:1;min-width:110px;margin:0;padding:10px;font-size:.84rem}
.rc-log{font-size:.76rem;color:#8a6b6f;margin-top:6px}
.rc-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}.rc-k div{background:#faf5f2;border-radius:12px;padding:10px 12px}.rc-k p{margin:0;font-size:.76rem;color:#8a6b6f}.rc-k b{font-size:1.2rem;color:#3a1a20}
#rcBell{position:sticky;top:0;z-index:40;margin:0 0 10px;border-radius:14px;padding:11px 14px;background:#6d1f2f;color:#fff;font-weight:700;font-size:.92rem;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;box-shadow:0 8px 20px -10px rgba(60,16,26,.6)}
#rcBell[hidden]{display:none}`;
document.head.appendChild(st);

const card=document.createElement("div");card.className="card";card.id="rcCard";
card.innerHTML=`<h3>💬 فرص البيع والمتابعة</h3>
<p style="color:#8a6b6f;font-size:.84rem;margin:2px 0 0">العميلات اللي طلبوا مساعدة ووافقوا إننا نكلمهم. التواصل منك إنتي بإيدك. المتابعة بتقف لوحدها لما تشتري أو تقول مش مهتمة، ومفيش أكتر من متابعتين بينهم ٤٨ ساعة على الأقل.</p>
<div class="rc-tabs" id="rcTabs"><button type="button" data-t="urgent" class="on">🔴 عاجل <b id="rc_urgent"></b></button><button type="button" data-t="open">📋 مفتوحة <b id="rc_open"></b></button><button type="button" data-t="bought">✅ اشتروا <b id="rc_bought"></b></button><button type="button" data-t="closed">⛔ مقفولة <b id="rc_closed"></b></button></div>
<div id="rcList"></div>
<div style="border-top:1px solid #f0e6e1;margin-top:14px;padding-top:10px"><h4 style="margin:0;color:#6d1f2f;display:flex;justify-content:space-between;align-items:center">📊 تقرير فرص البيع <span class="rc-tabs" id="rcRep" style="padding:0"><button type="button" data-d="7">٧ أيام</button><button type="button" data-d="30" class="on">٣٠ يوم</button></span></h4><div id="rcReport"></div></div>`;
const anchor=document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const bell=document.createElement("div");bell.id="rcBell";bell.hidden=true;document.getElementById("panel").prepend(bell);
bell.onclick=()=>{TAB="urgent";syncTabs();draw();card.scrollIntoView({behavior:"smooth"})};
const $$=id=>document.getElementById(id);

async function rpc(fn,a){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(r.error){if(r.error.code==="PGRST202"||new RegExp(fn).test(r.error.message||""))MISSING=true;throw r.error}return r.data}
const isUrgent=x=>x.status==="new"&&x.prio<=2;
const inTab=(x,t)=>t==="urgent"?isUrgent(x):t==="open"?["new","contacted","waiting"].includes(x.status):t==="bought"?x.status==="bought":["not_interested","do_not_contact"].includes(x.status);
function syncTabs(){document.querySelectorAll("#rcTabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===TAB))}
$$("rcTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;TAB=b.dataset.t;syncTabs();draw()});
$$("rcRep").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;REP_D=+b.dataset.d;document.querySelectorAll("#rcRep button").forEach(x=>x.classList.toggle("on",x===b));report()});

function waMsg(x){const nm=x.name?" "+x.name:"",d=x.tpl?" ("+x.tpl+")":"",link=x.draft?"\nدعوتك محفوظة هنا: "+location.origin+location.pathname.replace(/[^/]*$/,"")+"studio.html#d="+x.draft:"";
  if(x.err||x.step==="pay"||x.step==="sent"||x.kind==="pay")return`أهلاً${nm} 🤍 معاكي فرحتنا. شفنا إنك كنتي بتكمّلي طلب دعوتك${d}، ولو واجهتي أي مشكلة في التحويل أو رفع صورة الإيصال إحنا معاكي نكمّلها سوا خطوة بخطوة.${link}`;
  if(x.step==="start")return`أهلاً${nm} 🤍 معاكي فرحتنا. شفنا إنك بدأتي تجهزي دعوتك${d}، تحبي نساعدك تكمّليها؟ ولو حابة أجهزهالك أنا وأبعتلك لينك جاهز للدفع.${link}`;
  if(x.kind==="acct")return`أهلاً${nm} 🤍 معاكي فرحتنا. شكرًا إنك عملتي حساب عندنا. تحبي نساعدك تختاري التصميم المناسب لفرحك؟${link}\n\n(رسالة متابعة من فرحتنا. لو مش حابة نكلمك تاني ردي بكلمة «إلغاء» ومش هنبعتلك تاني.)`;
  return`أهلاً${nm} 🤍 معاكي فرحتنا. وصلتنا رسالتك، تحبي نساعدك تختاري التصميم المناسب ليكي؟${link}`}
const waNumOf=p=>String(p||"").replace(/\D/g,"");
function draw(){
  ["urgent","open","bought","closed"].forEach(t=>{const n=LIST.filter(x=>inTab(x,t)).length;$$("rc_"+t).textContent=n?AR(n):""});
  const L=LIST.filter(x=>inTab(x,TAB)),box=$$("rcList");
  if(!L.length){box.innerHTML=`<p style="color:#8a6b6f;text-align:center;padding:10px">${TAB==="urgent"?"مفيش حاجة عاجلة دلوقتي 🤍":"مفيش هنا حاجة"}</p>`;return}
  box.innerHTML=L.map(x=>{const s=STS[x.status]||[x.status,"#333"],can=x.msg!=="طلب تذكير واحد على واتساب لاستكمال الدعوة"&&!["bought","not_interested","do_not_contact"].includes(x.status),wait=x.next_allowed&&new Date(x.next_allowed)>new Date(),stop=x.contacts>=2;
    return`<div class="rc-it${isUrgent(x)?" u":""}" data-id="${x.id}"><h4><span>${esc(x.name||"عميلة")} · <span dir="ltr">+${esc(x.phone)}</span></span><small>${ago(x.created)}</small></h4>
    <div><span class="rc-pill" style="color:${s[1]}">${s[0]}</span>${isUrgent(x)?'<span class="rc-pill" style="color:#b42318">🔴 أولوية</span>':""}${x.err?'<span class="rc-pill" style="color:#b42318">⚠️ واجهت مشكلة: '+esc(x.err)+'</span>':""}${x.pending_order?'<span class="rc-pill" style="color:#185fa5">🧾 بعتت طلب F-'+x.pending_order+'</span>':""}</div>
    <div>📍 ${STEP[x.step]||esc(x.step||"")}${x.tpl?" · "+esc(x.tpl):""}${x.price?" · "+N(x.price)+" ج":""}</div>
    <div>🧭 ${SRC[x.src]||esc(x.src||"غير معروف")}${x.camp?" · "+esc(x.camp):""}${x.ad?" · إعلان "+esc(x.ad):""}</div>
    <div>🕒 آخر نشاط ${ago(x.last_active)}${x.contacts?" · اتكلمت "+AR(x.contacts)+" مرة"+(x.last_contact?" ("+ago(x.last_contact)+")":""):""}</div>
    ${x.msg?`<div class="rc-msg">«${esc(x.msg)}»</div>`:""}
    ${x.draft?`<div><a href="studio.html#d=${esc(x.draft)}" target="_blank" rel="noopener" style="color:#6d1f2f">👀 افتحي دعوتها المحفوظة</a></div>`:""}
    ${can?`<div class="rc-acts">${stop?'<span style="font-size:.8rem;color:#8a5a00">اتكلمت مرتين خلاص، كفاية متابعة 🙏</span>':`<a class="btn w" data-wa="${x.id}" target="_blank" rel="noopener" href="https://wa.me/${waNumOf(x.phone)}?text=${encodeURIComponent(waMsg(x))}">💬 واتساب برسالة جاهزة${wait?" (بدري شوية)":""}</a>`}
      <button type="button" class="btn g" data-s="waiting">⏳ مستنية ردها</button><button type="button" class="btn g" data-s="bought">✅ اشترت</button><button type="button" class="btn g" data-s="not_interested">🙅 مش مهتمة</button><button type="button" class="btn no-btn" data-s="do_not_contact">⛔ ماتكلمنيش تاني</button></div>` :x.msg==="طلب تذكير واحد على واتساب لاستكمال الدعوة"?"<small>المتابعة من تبويب الطلبات غير المكتملة</small>":`<div class="rc-acts"><button type="button" class="btn g" data-s="new">↩️ افتحيها تاني</button></div>`}
    <details class="rc-log"><summary>السجل</summary>${(x.log||[]).map(l=>`<div>${new Date(l.at).toLocaleString("ar-EG",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})} · ${esc((STS[l.what]||[l.what])[0])}${l.note?" · "+esc(l.note):""}</div>`).join("")}</details></div>`}).join("");}
$$("rcList").addEventListener("click",async e=>{const it=e.target.closest(".rc-it");if(!it)return;const id=+it.dataset.id;
  const w=e.target.closest("[data-wa]");if(w){setTimeout(async()=>{if(confirm("بعتيلها الرسالة؟ أسجّلها «اتكلمت»؟")){try{await rpc("admin_lead_set",{p_id:id,p_status:"contacted",p_note:"واتساب"});load()}catch(x){alert("ماتسجلش")}}},900);return}
  const b=e.target.closest("[data-s]");if(!b)return;const s=b.dataset.s;
  if(s==="do_not_contact"&&!confirm("مش هتظهر في المتابعة تاني. تكمّلي؟"))return;
  const note=s==="bought"||s==="new"?"":(prompt("ملاحظة (اختياري):","")||"");
  try{await rpc("admin_lead_set",{p_id:id,p_status:s,p_note:note});toast("✅ اتسجلت");load()}catch(x){alert("ماتسجلش")}});

async function report(){try{const t=new Date(),f=new Date(t);f.setDate(f.getDate()-(REP_D-1));const y=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const r=await rpc("admin_recovery_report",{p_from:y(f),p_to:y(t)});
  $$("rcReport").innerHTML=`<div class="rc-k"><div><p>فرص بيع</p><b>${N(r.leads)}</b></div><div><p>لسه مفتوحة · قيمتها</p><b>${N(r.open)} · ${N(r.potential)} ج</b></div>
    <div><p>اتكلموا</p><b>${N(r.contacted)}</b></div><div><p>اشتروا بعد المتابعة</p><b>${N(r.bought_after_contact)}</b></div>
    <div><p>مبيعات رجعت بالمتابعة</p><b>${N(r.recovered)} ج</b></div><div><p>مش مهتمين / وقف تواصل</p><b>${N(r.not_interested)}</b></div></div>
    <p style="font-size:.76rem;color:#8a6b6f;margin:6px 0 0">«اشتروا بعد المتابعة» يعني طلب اتقبل واتعمل بعد أول مرة اتكلمتي معاها، والمبالغ من الطلبات الفعلية بس.</p>`}catch(e){}}

async function alerts(){try{const a=await rpc("admin_recovery_alerts");const urgent=LIST.filter(isUrgent).length;
  const parts=[];if(a.new)parts.push("🔔 "+AR(a.new)+" عميلة مستنية تواصل"+(urgent?" ("+AR(urgent)+" عاجل)":""));if(a.pay_errors_1h>=2)parts.push("⚠️ "+AR(a.pay_errors_1h)+" مشكلة في الدفع آخر ساعة");
  bell.hidden=!parts.length;bell.innerHTML=parts.length?`<span>${parts.join(" · ")}</span><span>افتحي ←</span>`:"";
  document.title=(a.new?"("+a.new+") ":"")+document.title.replace(/^\(\d+\) /,"");
  if(LAST_NEW&&a.newest&&a.newest>LAST_NEW){try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(e){}toast("🔔 عميلة جديدة طلبت مساعدة");load()}
  LAST_NEW=a.newest||LAST_NEW}catch(e){}}
async function load(){if(MISSING)return;try{LIST=await rpc("admin_leads");draw();report();alerts()}catch(e){if(MISSING){card.hidden=true;bell.hidden=true}}}
const panel=document.getElementById("panel");
const start=()=>{if(!panel.hidden&&PASS&&!timer){load();timer=setInterval(()=>{if(!document.hidden&&!MISSING)alerts()},30e3)}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&timer&&!MISSING)load()});
})();
