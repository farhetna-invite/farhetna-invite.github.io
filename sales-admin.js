/* فرحتنا · admin: «💰 المبيعات الفعلية» — money actually received, prepared vs self-designed, ads vs other, what Meta received,
   automatic test-order recognition and possible duplicates (flagged only, never excluded automatically). Hidden until the database has it. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const N=n=>AR(Math.round(+n||0).toLocaleString("en-US"));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pct=(a,b)=>b?AR((100*a/b).toFixed(1))+"٪":"—";
const WHY={same_receipt:"نفس صورة الإيصال",same_phone_3days:"نفس رقم الموبايل خلال ٣ أيام",same_names_14days:"نفس أسامي العروسين خلال ١٤ يوم"};
const ST={approved:"مقبول",pending:"مستني",rejected:"مرفوض"};
let D=30;
const st=document.createElement("style");st.textContent=`#slCard h3{color:#6d1f2f}.sl-t{width:100%;border-collapse:collapse;font-size:.84rem;margin-top:6px}.sl-t td,.sl-t th{border-bottom:1px solid #f0e6e1;padding:5px 6px;text-align:start}
.sl-tabs{display:flex;gap:6px;margin:6px 0}.sl-tabs button{border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:6px 12px;font:inherit;font-size:.82rem;cursor:pointer}.sl-tabs button.on{background:#6d1f2f;color:#fff}
.sl-n{color:#8a6b6f;font-size:.8rem;line-height:1.7;margin:6px 0 0}.sl-dup{border:1px solid #f0d9a8;background:#fffaf0;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:.84rem}`;document.head.appendChild(st);
const card=document.createElement("div");card.className="card";card.id="slCard";card.hidden=true;
card.innerHTML=`<h3>💰 المبيعات الفعلية</h3><div class="sl-tabs" id="slTabs"><button type="button" data-d="7">٧ أيام</button><button type="button" data-d="30" class="on">٣٠ يوم</button><button type="button" data-d="90">٩٠ يوم</button></div><div id="slBody">…</div><div id="slDup"></div>`;
const anchor=document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const $$=id=>document.getElementById(id);
async function call(fn,a){const q=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(q.error)throw q.error;return q.data}
const day=n=>{const d=new Date(Date.now()-n*864e5);return d.toISOString().slice(0,10)};
async function draw(){let r;try{r=await call("admin_sales_report",{p_from:day(D-1),p_to:day(0)})}catch(e){card.hidden=true;return}card.hidden=false;
  const K={};(r.by_kind||[]).forEach(x=>K[x.kind]=x);const s=K.self||{},p=K.prepared||{};
  const row=(t,a,b)=>`<tr><td>${t}</td><td>${a}</td><td>${b}</td></tr>`;
  let h=`<table class="sl-t"><tr><th></th><th>صممتها العميلة</th><th>جهزتها سلمى</th></tr>`+
    row("زوار",N(s.visitors),N(p.visitors))+row("وصلوا للدفع",N(s.reached_payment),N(p.reached_payment))+
    row("طلبات",N(s.orders),N(p.orders))+row("اتقبلت",N(s.approved),N(p.approved))+row("مستنية / اترفضت",N(s.pending)+" / "+N(s.rejected),N(p.pending)+" / "+N(p.rejected))+
    row("<b>فلوس وصلت فعلًا</b>","<b>"+N(s.received)+" ج</b>","<b>"+N(p.received)+" ج</b>")+
    row("متوسط الطلب",s.approved-s.approved_no_amount>0?N(s.received/(s.approved-s.approved_no_amount))+" ج":"—",p.approved-p.approved_no_amount>0?N(p.received/(p.approved-p.approved_no_amount))+" ج":"—")+
    row("تحويل (زوار ← طلبات)",pct(s.orders,s.visitors),pct(p.orders,p.visitors))+`</table>`;
  const na=(s.approved_no_amount||0)+(p.approved_no_amount||0);
  if(na)h+=`<p class="sl-n">⚠️ ${AR(na)} طلب مقبول من غير المبلغ اللي وصل، فمش محسوبين في «فلوس وصلت فعلًا» (سعرهم المتوقع ${N((s.expected_for_those||0)+(p.expected_for_those||0))} ج). اكتبي المبلغ في كارت الطلب عشان يتحسب.</p>`;
  const A=r.ads||{};h+=`<table class="sl-t" style="margin-top:10px"><tr><th></th><th>طلبات مقبولة</th><th>فلوس وصلت</th></tr>`+row("من إعلانات ميتا",N(A.approved_from_ads),N(A.received_from_ads)+" ج")+row("من أي مصدر تاني",N(A.approved_other),N(A.received_other)+" ج")+`</table>`;
  const M=r.meta||{};h+=`<p class="sl-n">📣 اللي وصل لميتا كـPurchase في نفس الفترة: ${N(M.purchase_sent)}${M.purchase_waiting?" · مستني الإرسال "+N(M.purchase_waiting):""}${M.purchase_failed?" · فشل "+N(M.purchase_failed):""}. ميتا بتحسب الشراء للإعلان بطريقتها، فرقمها ممكن يختلف عن «من إعلانات ميتا» هنا.</p>`;
  if((M.sent_but_excluded_here||[]).length)h+=`<p class="sl-n">ℹ️ ${AR(M.sent_but_excluded_here.length)} طلب مستبعد من الإحصائيات هنا كان اتبعت لميتا قبل كده. الاستبعاد بيصلّح أرقامك إنتي بس، وماينفعش يمسح حدث من ميتا. ومش هنبعت أي حدث «سالب» أو مزيف. عشان ده مايتكررش: راجعي التنبيه اللي تحت قبل قبول أي طلب شكله مكرر، وارفضي التكرار بدل ما تقبليه.</p>`;
  if((r.tests_auto||[]).length)h+=`<p class="sl-n">🧪 ${AR(r.tests_auto.length)} طلب تجريبي اتعرف لوحده (اسم لينك تجريبي أو متصفح آلي) ومش محسوب: ${r.tests_auto.slice(0,5).map(x=>esc(x.slug)).join("، ")}</p>`;
  if(r.excluded_by_you)h+=`<p class="sl-n">🚫 ${AR(r.excluded_by_you)} طلب إنتي استبعدتيه بنفسك ومش محسوب.</p>`;
  $$("slBody").innerHTML=h;
  try{const d=await call("admin_dup_check",{p_days:60});$$("slDup").innerHTML=d.length?`<h4 style="margin:12px 0 0;color:#6d1f2f">🔁 طلبات ممكن تكون مكررة (للمراجعة بس، ماتشالش حاجة)</h4>`+d.slice(0,8).map(x=>{const warn=(x.a.status==="pending"||x.b.status==="pending");
    return `<div class="sl-dup">${warn?"⚠️ ":""}<b>${esc(WHY[x.why]||x.why)}</b>: ${esc(x.a.slug)} (${esc(ST[x.a.status]||x.a.status)}${x.a.meta==="sent"?"، اتبعت لميتا":""}) و${esc(x.b.slug)} (${esc(ST[x.b.status]||x.b.status)}${x.b.meta==="sent"?"، اتبعت لميتا":""})${warn?"<br><small>فيه طلب منهم مستني موافقتك. لو هو تكرار، ارفضيه بدل ما تقبليه عشان ميتبعتش Purchase مرتين.</small>":""}</div>`}).join(""):""}catch(e){}
}
$$("slTabs").onclick=e=>{const b=e.target.closest("button[data-d]");if(!b)return;D=+b.dataset.d;[...$$("slTabs").children].forEach(x=>x.classList.toggle("on",x===b));draw()};
const panel=document.getElementById("panel");let done=false;
const start=()=>{if(!panel.hidden&&PASS&&!done){done=true;draw()}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
})();
