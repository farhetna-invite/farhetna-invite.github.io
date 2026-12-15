/* فرحتنا · admin: «👥 العملاء المسجلين» — every account (bought or not), the furthest step each one reached, and the sign-up funnel.
   Follow-up uses the existing «فرص البيع» records (same contact limits, same «do not contact»). WhatsApp opens on the admin's own phone. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const N=n=>AR(Math.round(+n||0).toLocaleString("en-US"));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pct=(a,b)=>b?AR((100*a/b).toFixed(1))+"٪":"—";
const ago=t=>{if(!t)return"—";const s=(Date.now()-new Date(t))/1000;return s<90?"دلوقتي":s<3600?"من "+AR(Math.floor(s/60))+" دقيقة":s<86400?"من "+AR(Math.floor(s/3600))+" ساعة":"من "+AR(Math.floor(s/86400))+" يوم"};
const SRC={ig_ads:"إعلانات إنستجرام",fb_ads:"إعلانات فيسبوك",meta_ads:"إعلانات ميتا",google_ads:"إعلانات جوجل",search:"بحث",social:"سوشيال",direct:"مباشر",other:"أخرى",prepared:"لينك مجهز",unknown:"غير معروف"};
const STAGE={registered:["سجّلت بس",0],price:["شافت الأسعار",1],start:["بدأت التصميم",2],draft:["حفظت مسودة",3],pay:["وصلت للدفع",4],receipt:["رفعت الإيصال",5],bought:["اشترت ✅",6]};
const LS={new:"🆕 لسه محدش كلمها",contacted:"📞 اتكلمت",waiting:"⏳ مستنية ردها",bought:"✅ اشترت",not_interested:"🙅 مش مهتمة",do_not_contact:"⛔ ماتتكلمش تاني"};
let D=30,ALL=[],SHOW=60;
const st=document.createElement("style");st.textContent=`#cuCard h3{color:#6d1f2f}.cu-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.cu-tabs button{border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:6px 12px;font:inherit;font-size:.82rem;cursor:pointer}.cu-tabs button.on{background:#6d1f2f;color:#fff}
.cu-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}.cu-k div{background:#faf5f2;border-radius:12px;padding:9px 11px}.cu-k p{margin:0;font-size:.74rem;color:#8a6b6f}.cu-k b{font-size:1.15rem;color:#3a1a20}
.cu-f{width:100%;border-collapse:collapse;font-size:.84rem;margin-top:6px}.cu-f td{border-bottom:1px solid #f0e6e1;padding:5px 6px}.cu-f td:last-child{text-align:end;white-space:nowrap}.cu-bar{height:6px;border-radius:9px;background:#6d1f2f;opacity:.75}
.cu-flt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}.cu-flt input,.cu-flt select{width:100%;border:1.5px solid #e2cfc4;border-radius:10px;padding:8px;font:inherit;font-size:.85rem;background:#fff}.cu-flt .w{grid-column:1/-1}
.cu-it{border:1px solid #f0e6e1;border-radius:14px;padding:11px;margin-top:9px;font-size:.86rem;line-height:1.75}.cu-it.u{border-color:#e9a3ae;background:#fff7f8}
.cu-it h4{display:flex;justify-content:space-between;gap:8px;margin:0;font-size:.98rem;color:#3a1a20}.cu-it h4 small{color:#8a6b6f;font-weight:400;font-size:.74rem;white-space:nowrap}
.cu-steps{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0}.cu-steps span{border-radius:99px;padding:0 8px;font-size:.72rem;background:#f1ebe8;color:#9b8a8d}.cu-steps span.y{background:#e6f2e8;color:#1e7a3b;font-weight:700}
.cu-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}.cu-acts .btn{flex:1;min-width:100px;margin:0;padding:9px;font-size:.82rem}.cu-n{color:#8a6b6f;font-size:.78rem;line-height:1.7;margin:6px 0 0}`;document.head.appendChild(st);
const card=document.createElement("div");card.className="card";card.id="cuCard";card.hidden=true;
card.innerHTML=`<h3>👥 العملاء المسجلين</h3><p class="cu-n" style="margin-top:0">كل اللي عملوا حساب، اشتروا أو لأ، وآخر خطوة وصلوا لها. البيانات الشخصية هنا بس، ومش بتروح لأي أداة تحليلات ولا لميتا.</p>
<div class="cu-tabs" id="cuTabs"><button type="button" data-d="7">٧ أيام</button><button type="button" data-d="30" class="on">٣٠ يوم</button><button type="button" data-d="90">٩٠ يوم</button><button type="button" data-d="0">الكل</button></div>
<div id="cuSum">…</div><div id="cuFun"></div>
<div class="cu-flt"><input class="w" id="cuQ" type="search" placeholder="دوّري بالاسم أو الإيميل أو الرقم"><select id="cuSt"><option value="">كل المراحل</option></select><select id="cuBuy"><option value="">اشترت أو لأ</option><option value="no">ما اشترتش</option><option value="yes">اشترت</option></select>
<select id="cuTpl"><option value="">كل التصميمات</option></select><select id="cuSrc"><option value="">كل المصادر</option></select><select class="w" id="cuMk"><option value="">موافقة التواصل: الكل</option><option value="yes">وافقت إننا نكلمها</option><option value="no">ما وافقتش (مفيش تواصل)</option></select></div>
<div id="cuList"></div><button type="button" class="btn ghost" id="cuMore" hidden style="width:100%;margin-top:10px">عرض المزيد</button>`;
const anchor=document.getElementById("rcCard")||document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const $$=id=>document.getElementById(id);
Object.keys(STAGE).forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=STAGE[k][0];$$("cuSt").appendChild(o)});
async function call(fn,a){const q=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(q.error)throw q.error;return q.data}
const day=n=>new Date(Date.now()-n*864e5).toLocaleDateString("en-CA",{timeZone:"Africa/Cairo"});   /* Cairo dates (UTC was a day behind after midnight) */
function waMsg(x){return waMsg0(x)+"\n\n(رسالة متابعة من فرحتنا. لو مش حابة نكلمك تاني ردي بكلمة «إلغاء» ومش هنبعتلك تاني.)"}
function waMsg0(x){const nm=x.name?" "+String(x.name).split(" ")[0]:"",d=(x.s.tpls||[])[0]?" ("+x.s.tpls[0]+")":"",s=x.s.stage;
  if(s==="receipt")return`أهلاً${nm} 🤍 معاكي فرحتنا. وصلنا طلبك وبنراجعه، ولو محتاجة أي حاجة في دعوتك${d} إحنا معاكي.`;
  if(s==="pay")return`أهلاً${nm} 🤍 معاكي فرحتنا. شفنا إنك وصلتي لخطوة الدفع في دعوتك${d}. لو واجهتي أي مشكلة في التحويل أو رفع صورة الإيصال، نكمّلها سوا خطوة بخطوة.`;
  if(s==="draft"||s==="start")return`أهلاً${nm} 🤍 معاكي فرحتنا. شفنا إنك بدأتي تجهزي دعوتك${d}. تحبي نساعدك تكمّليها؟ ولو حابة أجهزهالك أنا وأبعتلك لينك جاهز للدفع.`;
  return`أهلاً${nm} 🤍 معاكي فرحتنا. شكرًا إنك عملتي حساب عندنا. تحبي نساعدك تختاري التصميم المناسب لفرحك؟`}
const lvl=x=>(STAGE[x.s.stage]||[0,0])[1];
const canTalk=x=>x.marketing&&x.phone&&x.lead&&["new","contacted","waiting"].includes(x.lead.status)&&x.s.stage!=="bought"&&(x.lead.contacts||0)<2;
const prio=x=>x.s.stage==="bought"?99:(canTalk(x)?0:50)-lvl(x)*5-(new Date(x.last_seen||x.created)>Date.now()-3*864e5?2:0);
function fill(sel,vals,lab){const s=$$(sel),v=s.value;s.length=1;vals.forEach(x=>{const o=document.createElement("option");o.value=x;o.textContent=lab?lab(x):x;s.appendChild(o)});s.value=v}
function list(){const q=$$("cuQ").value.trim().toLowerCase(),stg=$$("cuSt").value,buy=$$("cuBuy").value,tpl=$$("cuTpl").value,src=$$("cuSrc").value,mk=$$("cuMk").value;
  const L=ALL.filter(x=>(!q||[x.name,x.email,x.phone].join(" ").toLowerCase().includes(q))&&(!stg||x.s.stage===stg)&&(!buy||(buy==="yes")===(x.s.stage==="bought"))
    &&(!tpl||(x.s.tpls||[]).includes(tpl))&&(!src||(x.src||"unknown")===src)&&(!mk||(mk==="yes")===!!x.marketing)).sort((a,b)=>prio(a)-prio(b)||new Date(b.created)-new Date(a.created));
  $$("cuList").innerHTML=L.length?L.slice(0,SHOW).map(x=>{const s=x.s,u=canTalk(x)&&lvl(x)>=3;
    const steps=[["price","الأسعار"],["start","بدأت"],["draft","مسودة"],["pay","الدفع"],["receipt","الإيصال"],["bought","اشترت"]].map(([k,t])=>`<span class="${s[k]?"y":""}">${t}</span>`).join("");
    return`<div class="cu-it${u?" u":""}"><h4><span>${esc(x.name||"بدون اسم")}${x.country?" · "+esc(x.country):""}</span><small>سجّلت ${ago(x.created)}</small></h4>
    <div dir="ltr" style="text-align:end">${esc(x.email||"")}${x.phone?" · +"+esc(x.phone):""}</div>
    <div>📍 <b>${esc((STAGE[s.stage]||[s.stage])[0])}</b> · 🕒 آخر نشاط ${ago(s.last_at||x.last_seen)}</div><div class="cu-steps">${steps}</div>
    ${(s.tpls||[]).length?`<div>🎨 ${s.tpls.map(esc).join("، ")}</div>`:""}
    <div>🧭 ${SRC[x.src]||esc(x.src||"غير معروف")}${x.camp?" · "+esc(x.camp):""}${x.ad?" · إعلان "+esc(x.ad):""}</div>
    ${s.potential||s.paid?`<div>💰 ${s.paid?"دفعت "+N(s.paid)+" ج":"قيمة الطلب "+N(s.potential)+" ج"}</div>`:""}
    <div>${x.marketing?"✅ موافقة على التواصل":"🚫 ما وافقتش على التواصل"}${x.lead?" · "+(LS[x.lead.status]||x.lead.status)+(x.lead.contacts?" ("+AR(x.lead.contacts)+" مرة)":""):""}</div>
    ${canTalk(x)?`<div class="cu-acts"><a class="btn primary" target="_blank" rel="noopener" data-c="${x.lead.id}" href="https://wa.me/${esc(String(x.phone).replace(/\D/g,""))}?text=${encodeURIComponent(waMsg(x))}">💬 واتساب</a><button type="button" class="btn ghost" data-s="not_interested" data-l="${x.lead.id}">🙅 مش مهتمة</button><button type="button" class="btn ghost" data-s="do_not_contact" data-l="${x.lead.id}">⛔ ماتتكلمش تاني</button></div>`
      :x.marketing&&x.lead&&x.lead.contacts>=2&&x.s.stage!=="bought"?`<p class="cu-n">اتكلمت مرتين خلاص، كفاية متابعة 🙏</p>`:""}</div>`}).join(""):`<p class="cu-n" style="text-align:center;padding:10px">مفيش عملاء هنا</p>`;
  $$("cuMore").hidden=L.length<=SHOW}
$$("cuList").addEventListener("click",async e=>{const a=e.target.closest("a[data-c]"),b=e.target.closest("button[data-l]");
  try{if(a){await call("admin_lead_set",{p_id:+a.dataset.c,p_status:"contacted",p_note:"من قسم العملاء"});setTimeout(draw,800)}
    else if(b){if(!confirm(b.dataset.s==="do_not_contact"?"مش هتظهر في المتابعة تاني. متأكدة؟":"هتتقفل متابعتها. متأكدة؟"))return;await call("admin_lead_set",{p_id:+b.dataset.l,p_status:b.dataset.s,p_note:"من قسم العملاء"});draw()}}catch(x){alert("في مشكلة في الاتصال، جربي تاني")}});
["cuQ","cuSt","cuBuy","cuTpl","cuSrc","cuMk"].forEach(i=>$$(i).addEventListener(i==="cuQ"?"input":"change",()=>{SHOW=60;list()}));
$$("cuMore").onclick=()=>{SHOW+=60;list()};
async function draw(){
  let L;try{L=await call("admin_customers",D?{p_from:day(D-1),p_to:day(0)}:{})}catch(e){card.hidden=true;return}
  card.hidden=false;ALL=L||[];
  const b=ALL.filter(x=>x.s.stage==="bought").length,mk=ALL.filter(x=>x.marketing).length,todo=ALL.filter(x=>canTalk(x)).length;
  $$("cuSum").innerHTML=`<div class="cu-k"><div><p>${D?"سجّلوا في الفترة":"كل الحسابات"}</p><b>${N(ALL.length)}</b></div><div><p>اشتروا منهم</p><b>${N(b)}</b> <small>${pct(b,ALL.length)}</small></div>
    <div><p>وافقوا على التواصل</p><b>${N(mk)}</b></div><div><p>ممكن تتابعيهم دلوقتي</p><b>${N(todo)}</b></div></div>`;
  fill("cuTpl",[...new Set(ALL.flatMap(x=>x.s.tpls||[]))].sort());fill("cuSrc",[...new Set(ALL.map(x=>x.src||"unknown"))],k=>SRC[k]||k);
  list();
  try{const f=await call("admin_signup_funnel",{p_from:day((D||90)-1),p_to:day(0)}),top=Math.max(1,f.visitors||0);
    const R=[["زوار الموقع",f.visitors],["شافوا التصميمات",f.designs],["ظهرلهم التسجيل",f.gate],["بدأوا التسجيل",f.reg_start],["كمّلوا التسجيل",f.reg_done],["خرجوا وسط التسجيل",f.reg_left],["دخلوا بحساب قديم",f.login],
      ["شافوا الأسعار بعد التسجيل",f.price],["بدأوا تصميم",f.start],["وصلوا للدفع",f.pay],["بعتوا الإيصال",f.sent],["اشتروا فعلًا (طلبات مقبولة)",f.bought]];
    const cr=f.visitors?f.bought/f.visitors:0,crp=f.prev&&f.prev.visitors?f.prev.bought/f.prev.visitors:null,from=f.gate_from||{};
    $$("cuFun").innerHTML=`<h4 style="margin:12px 0 0;color:#6d1f2f">🪜 رحلة التسجيل والشراء (${AR(f.days)} يوم)</h4><table class="cu-f">${R.map(([t,n])=>`<tr><td>${t}<div class="cu-bar" style="width:${Math.max(2,Math.round(100*(n||0)/top))}%"></div></td><td><b>${N(n)}</b> <small>${pct(n||0,top)}</small></td></tr>`).join("")}</table>
    <p class="cu-n">التسجيل ظهر من: الأسعار ${N(from.price||0)} · بداية تصميم ${N((from.design||0)+(from.start||0))} · غيره ${N(from.menu||0)}<br>
    💰 الإيراد المستلم في الفترة: <b>${N(f.revenue)}</b> ج · 🔁 مبيعات رجعت بعد المتابعة: <b>${N(f.recovered)}</b> (${N(f.recovered_egp)} ج)<br>
    📈 نسبة الشراء من الزوار: <b>${cr?AR((100*cr).toFixed(2))+"٪":"—"}</b>${crp!==null?" · الفترة اللي قبلها: "+AR((100*crp).toFixed(2))+"٪":""}
    <br><small>المقارنة بتبقى مفيدة بعد أسبوعين على الأقل وعدد طلبات كافي. تكلفة البيعة بتظهر في قسم ميتا لما توكن ads_read يتحط.</small></p>`}catch(e){$$("cuFun").innerHTML=""}
}
$$("cuTabs").onclick=e=>{const b=e.target.closest("button[data-d]");if(!b)return;D=+b.dataset.d;[...$$("cuTabs").children].forEach(x=>x.classList.toggle("on",x===b));SHOW=60;draw()};
const panel=document.getElementById("panel");let started=false;
const start=()=>{if(!panel.hidden&&PASS&&!started){started=true;draw()}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
})();
