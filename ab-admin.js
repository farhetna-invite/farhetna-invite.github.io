/* فرحتنا · admin: «🧪 تجارب A/B». Hidden until the database has the A/B functions. Nothing starts by itself. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const GOAL={start:"بدأت تجهز الدعوة",pay:"وصلت للدفع",sent:"بعتت الطلب"};
const PAGE={studio:"الاستوديو",home:"الرئيسية",designs:"التصميمات",any:"أي صفحة"};
const STS={draft:["📝 مسودة","#8a5a00"],running:["▶️ شغالة","#1e7a3b"],stopped:["⏹ اتقفلت","#666"]};
const VERD={not_started:"لسه ما بدأتش.",too_early:"⏳ لسه بدري: مش هنحكم قبل ما الشروط تكتمل.",no_clear_difference:"🤝 مفيش فرق واضح بين النسخ. خليكي على الأصلية.",
  variant_better:"✅ النسخة الجديدة أحسن بفرق واضح.",original_better:"↩️ النسخة الأصلية أحسن بفرق واضح."};
let MISSING=false;
const st=document.createElement("style");st.textContent=`#abCard h3{color:#6d1f2f}.ab-it{border:1px solid #f0e6e1;border-radius:14px;padding:12px;margin-top:10px;font-size:.88rem;line-height:1.75}
.ab-it h4{display:flex;justify-content:space-between;gap:8px;margin:0;color:#3a1a20;font-size:1rem}.ab-pill{display:inline-block;border-radius:99px;padding:1px 9px;font-size:.74rem;font-weight:700;background:#f4ece8}
.ab-t{width:100%;border-collapse:collapse;margin-top:6px;font-size:.84rem}.ab-t td,.ab-t th{border-bottom:1px solid #f0e6e1;padding:4px 6px;text-align:start}
.ab-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ab-acts button,#abNew button{border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:10px;padding:7px 12px;font:inherit;font-size:.84rem;min-height:38px;cursor:pointer}
#abNew{display:none;gap:6px;grid-template-columns:1fr 1fr;margin-top:10px}#abNew.on{display:grid}#abNew input,#abNew select,#abNew textarea{width:100%;padding:8px;border-radius:9px;border:1px solid #e2cfc4;font:inherit;font-size:16px}#abNew .w{grid-column:1/-1}
#abNew label{font-size:.78rem;color:#8a6b6f}`;document.head.appendChild(st);
const card=document.createElement("div");card.className="card";card.id="abCard";card.hidden=true;
card.innerHTML=`<h3>🧪 تجارب A/B</h3>
<p style="color:#8a6b6f;font-size:.84rem;margin:2px 0 0">مفيش تجربة بتشتغل لوحدها. والموقع نفسه مقفول فيه نظام التجارب لحد ما توافقي. مش هنعلن نسخة كسبانة إلا لما كل نسخة توصل للعدد المحسوب من معدل الشراء الفعلي، و٣٠ عملية على الأقل لكل نسخة، وأسبوعين كاملين، وفرق واضح إحصائيًا. والزوار اللي اختاروا «الضروري بس» أو من أوروبا مش بيدخلوا التجارب.</p>
<div class="ab-acts"><button type="button" id="abAdd">＋ مسودة تجربة جديدة</button></div>
<div id="abNew"><div><label>كود قصير (إنجليزي)</label><input id="abK" placeholder="cta-text" maxlength="24"></div><div><label>الاسم</label><input id="abN" placeholder="نص زرار الطلب" maxlength="120"></div>
<div><label>بنقيس إيه</label><select id="abG"><option value="sent">بعتت الطلب</option><option value="pay">وصلت للدفع</option><option value="start">بدأت تجهز</option></select></div>
<div><label>الصفحة</label><select id="abP"><option value="studio">الاستوديو</option><option value="home">الرئيسية</option><option value="designs">التصميمات</option></select></div>
<div><label>أقل فرق يستاهل (٪)</label><select id="abM"><option value="0.2">٢٠٪ أحسن</option><option value="0.3">٣٠٪ أحسن</option><option value="0.5">٥٠٪ أحسن</option></select></div><div><label>تقسيم الزوار</label><select id="abW"><option value="50">٥٠٪ / ٥٠٪</option><option value="80">٨٠٪ أصلية / ٢٠٪ جديدة</option></select></div>
<div class="w"><label>النسخة الجديدة بتغيّر إيه</label><textarea id="abNote" rows="2" maxlength="600"></textarea></div>
<div class="w ab-acts"><button type="button" id="abSave">💾 احفظي كمسودة</button><span id="abErr" style="color:#b42318;font-size:.84rem"></span></div></div>
<div id="abList"></div>`;
const anchor=document.getElementById("rcCard")||document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const $$=id=>document.getElementById(id);
async function rpc(fn,a){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(r.error){if(r.error.code==="PGRST202"||new RegExp(fn).test(r.error.message||""))MISSING=true;throw r.error}return r.data}
function arms(rep){return `<table class="ab-t"><tr><th>النسخة</th><th>زوار</th><th>${esc(GOAL[rep.goal]||"")}</th><th>النسبة</th></tr>`+
  rep.arms.map((a,i)=>`<tr><td>${i?"جديدة ("+esc(a.variant)+")":"الأصلية"}</td><td>${AR(a.visitors)}</td><td>${AR(a.conversions)}</td><td>${a.rate==null?"—":AR(a.rate)+"٪"}</td></tr>`).join("")+`</table>`}
async function draw(){let L;try{L=await rpc("admin_ab_list")}catch(e){if(MISSING)card.hidden=true;return}card.hidden=false;
  const box=$$("abList");if(!L.length){box.innerHTML=`<p style="color:#8a6b6f;font-size:.84rem;margin-top:10px">مفيش تجارب لسه.</p>`;return}
  box.innerHTML=L.map(x=>{const s=STS[x.status]||["",""];return `<div class="ab-it" data-k="${esc(x.key)}"><h4>${esc(x.name)} <span class="ab-pill" style="color:${s[1]}">${s[0]}</span></h4>
   <div style="color:#8a6b6f;font-size:.8rem">${esc(PAGE[x.page]||x.page)} · بنقيس: ${esc(GOAL[x.goal]||x.goal)} · أقل عدد: ${AR(x.min)} لكل نسخة · زوار لحد دلوقتي: ${AR(x.visitors)}</div>
   ${x.note?`<div style="margin-top:4px">${esc(x.note)}</div>`:""}<div class="ab-rep"></div>
   <div class="ab-acts">${x.status!=="draft"?`<button type="button" data-a="rep">📊 النتيجة</button>`:""}${x.status==="draft"?`<button type="button" data-a="run">▶️ ابدأ</button><button type="button" data-a="del">🗑 امسحي المسودة</button>`:""}${x.status==="running"?`<button type="button" data-a="stop">⏹ اقفلي التجربة</button>`:""}</div></div>`}).join("")}
$$("abList").onclick=async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const it=b.closest(".ab-it"),k=it.dataset.k,a=b.dataset.a;
  try{if(a==="rep"){const r=await rpc("admin_ab_report",{p_key:k});it.querySelector(".ab-rep").innerHTML=arms(r)+`<p style="margin:6px 0 0"><b>${esc(VERD[r.verdict]||"")}</b>${r.p!=null?" <small>(p = "+AR(r.p)+")</small>":""}`+
      (r.diff_pct_points&&r.verdict!=="too_early"?`<br><small>الفرق الحقيقي غالبًا بين ${AR(r.diff_pct_points[0])} و${AR(r.diff_pct_points[1])} نقطة مئوية</small>`:"")+
      ((r.waiting_for||[]).length?`<br><small>مستنيين: ${r.waiting_for.map(esc).join("، ")}${r.eta_days!=null?" · بالزيارات الحالية حوالي "+AR(r.eta_days)+" يوم كمان":""}</small>`:"")+
      `<br><small style="color:#8a6b6f">${AR(r.days)} يوم · العدد المطلوب لكل نسخة ${AR(r.need_per_version||0)} (عشان نكتشف فرق ${AR(r.mde_pct||20)}٪ أو أكتر) · ${esc(r.rule)}</small></p>`;return}
    if(a==="run"&&!confirm("التجربة هتبدأ تظهر لزوار حقيقيين (لو نظام التجارب متفعّل في الموقع). متأكدة؟"))return;
    if(a==="stop"&&!confirm("هتقفلي التجربة؟ مش هينفع تشتغل تاني، والنتيجة هتفضل محفوظة."))return;
    if(a==="del"&&!confirm("تمسحي المسودة؟"))return;
    await rpc("admin_ab_status",{p_key:k,p_status:a==="run"?"running":a==="stop"?"stopped":"deleted"});draw()}catch(err){alert("ما نفعش: "+(err.message||""))}};
$$("abAdd").onclick=()=>$$("abNew").classList.toggle("on");
$$("abSave").onclick=async()=>{const k=$$("abK").value.trim().toLowerCase(),n=$$("abN").value.trim(),w=+$$("abW").value;$$("abErr").textContent="";
  if(!/^[a-z0-9_-]{2,24}$/.test(k)){$$("abErr").textContent="الكود حروف إنجليزي صغيرة وأرقام بس";return}if(n.length<2){$$("abErr").textContent="اكتبي اسم";return}
  try{await rpc("admin_ab_save",{p:{key:k,name:n,note:$$("abNote").value.trim(),goal:$$("abG").value,page:$$("abP").value,mde:+$$("abM").value||0.2,variants:["a","b"],weights:[w,100-w]}});
    $$("abNew").classList.remove("on");draw()}catch(e){$$("abErr").textContent=/locked/.test(e.message||"")?"التجربة بدأت، مش هينفع تتعدل":"ما اتحفظتش"}};
const panel=document.getElementById("panel");let done=false;
const start=()=>{if(!panel.hidden&&PASS&&!done){done=true;draw()}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
})();
