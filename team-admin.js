/* فرحتنا · admin: «🔐 الأمان والفريق» — change the admin password (signs out every device) and read-only team accounts. Uses SB, PASS, $, toast from admin.html. */
(function(){
"use strict";
const P=document.getElementById("panel");if(!P)return;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PERM=[["stats","الإحصائيات والمبيعات"],["campaigns","نتائج الحملات"],["journey","رحلة الزوار"]];
const card=document.createElement("div");card.className="card";card.id="secCard";
card.innerHTML=`<h3>🔐 الأمان والفريق</h3>
<form id="cpw" autocomplete="on" style="margin-bottom:16px">
 <input type="text" name="username" autocomplete="username" value="admin@farhetnainvite.com" readonly tabindex="-1" aria-hidden="true" style="position:absolute;opacity:0;width:1px;height:1px;pointer-events:none">
 <b>تغيير باسورد الداشبورد</b>
 <label for="cpOld">الباسورد الحالي</label><input id="cpOld" type="password" autocomplete="current-password">
 <label for="cpNew">الباسورد الجديد (١٠ حروف أو أكتر)</label><input id="cpNew" type="password" autocomplete="new-password">
 <label for="cpNew2">اكتبي الجديد تاني</label><input id="cpNew2" type="password" autocomplete="new-password">
 <button class="btn p" type="submit">تغيير الباسورد وخروج كل الأجهزة</button><div class="err" id="cpErr"></div>
</form>
<b>حسابات الفريق (مشاهدة الإحصائيات بس)</b>
<p style="font-size:.82rem;color:#8a6b6f;margin:4px 0 8px">الحساب ده بيشوف الإحصائيات والأرقام بس. مايقدرش يشوف بيانات العملاء ولا يعدّل أي حاجة، والسيرفر هو اللي بيمنعه. لينك الدخول: <b dir="ltr">farhetnainvite.com/team.html</b></p>
<div id="tmList">…</div>
<details id="tmAdd" style="margin-top:10px"><summary style="cursor:pointer;color:#6d1f2f;font-weight:700">＋ حساب جديد</summary>
 <label for="tmUser">اسم المستخدم (إنجليزي، من غير مسافات)</label><input id="tmUser" autocapitalize="none" spellcheck="false" placeholder="mediabuyer">
 <label for="tmName">الاسم</label><input id="tmName">
 <label for="tmPw">باسورد ليه (٨ حروف أو أكتر، غير باسورد الداشبورد)</label><input id="tmPw" type="password" autocomplete="new-password">
 <div id="tmPerms">${PERM.map(p=>`<label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" data-p="${p[0]}" checked style="width:auto"> ${p[1]}</label>`).join("")}</div>
 <button class="btn p" id="tmSave" type="button">إنشاء الحساب</button><div class="err" id="tmErr"></div>
</details>`;
P.appendChild(card);
const err=(e)=>{const m=(e&&e.message)||"";return/wrong_old/.test(m)?"الباسورد الحالي غلط":/too_short/.test(m)?"الباسورد قصير":/same_as_admin/.test(m)?"ماينفعش نفس باسورد الداشبورد":/same/.test(m)?"الجديد زي القديم":/duplicate|unique/.test(m)?"اسم المستخدم موجود قبل كده":/check/.test(m)?"اسم المستخدم: حروف إنجليزي صغيرة وأرقام بس":/denied/.test(m)?"انتهت الجلسة، ادخلي تاني":"حصلت مشكلة، جربي تاني"};
$("cpw").addEventListener("submit",async e=>{e.preventDefault();$("cpErr").textContent="";
  const o=$("cpOld").value,n=$("cpNew").value;if(n!==$("cpNew2").value){$("cpErr").textContent="الباسورد الجديد مش متطابق";return}
  if(n.length<10){$("cpErr").textContent="خليه ١٠ حروف أو أكتر";return}
  if(!confirm("هنغيّر الباسورد ونخرّج كل الأجهزة (حتى الموبايل ده وحساب الفريق). تكمّلي؟"))return;
  const r=await SB.rpc("admin_change_password",{p_pass:PASS,p_old:o,p_new:n});
  if(r.error){$("cpErr").textContent=err(r.error);return}
  try{sessionStorage.removeItem("fp");sessionStorage.removeItem("fmp")}catch(x){}
  alert("✅ الباسورد اتغير وكل الأجهزة خرجت. ادخلي بالباسورد الجديد.");location.reload()});
async function list(){const r=await SB.rpc("admin_staff_list",{p_pass:PASS});const el=$("tmList");
  if(r.error){el.textContent="مش متاح دلوقتي";return}
  el.innerHTML=(r.data||[]).length?(r.data||[]).map(a=>`<div style="border:1px solid #eadbd3;border-radius:12px;padding:10px;margin:6px 0">
   <b>${esc(a.name||a.user)}</b> <span dir="ltr" style="color:#8a6b6f">${esc(a.user)}</span> · ${a.active?'<span style="color:#1e6b34">شغال</span>':'<span style="color:#b3261e">متوقف</span>'}${a.online?" · فاتح دلوقتي":""}
   <div style="font-size:.8rem;color:#8a6b6f">${PERM.filter(p=>a.perms&&a.perms[p[0]]).map(p=>p[1]).join(" · ")||"من غير صلاحيات"}</div>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
    <button class="btn g" type="button" data-act="${a.active?"stop":"start"}" data-id="${a.id}">${a.active?"⛔ إيقاف":"✅ تشغيل"}</button>
    <button class="btn g" type="button" data-act="perm" data-id="${a.id}">⚙️ الصلاحيات</button>
    <button class="btn g" type="button" data-act="pw" data-id="${a.id}">🔑 باسورد جديد</button>
    <button class="btn g" type="button" data-act="del" data-id="${a.id}" style="color:#b3261e">🗑 حذف</button></div></div>`).join(""):"لسه مفيش حسابات للفريق.";
  el._rows=r.data||[]}
async function save(a,o){const r=await SB.rpc("admin_staff_save",Object.assign({p_pass:PASS,p_id:a?a.id:null,p_user:a?a.user:"",p_name:a?a.name:"",p_newpass:null,p_active:a?a.active:true,p_perms:a?a.perms:null},o));
  if(r.error){alert(err(r.error));return false}toast("✅ اتحفظ");list();return true}
$("tmList").addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=($("tmList")._rows||[]).find(x=>x.id==b.dataset.id);if(!a)return;
  const k=b.dataset.act;
  if(k==="stop"){if(confirm("توقفي حساب "+(a.name||a.user)+"؟ هيخرج فورًا."))save(a,{p_active:false})}
  else if(k==="start")save(a,{p_active:true});
  else if(k==="pw"){const n=prompt("باسورد جديد للحساب ده (٨ حروف أو أكتر):");if(n)save(a,{p_newpass:n})}
  else if(k==="perm"){const p={};for(const x of PERM)p[x[0]]=confirm("يشوف «"+x[1]+"»؟\n(موافق = أيوه، إلغاء = لأ)");save(a,{p_perms:p})}
  else if(k==="del"){if(!confirm("تحذفي حساب "+(a.name||a.user)+" نهائي؟"))return;const r=await SB.rpc("admin_staff_delete",{p_pass:PASS,p_id:a.id});if(r.error)alert(err(r.error));else{toast("اتحذف");list()}}});
$("tmSave").onclick=async()=>{$("tmErr").textContent="";const u=$("tmUser").value.trim().toLowerCase(),pw=$("tmPw").value;
  if(!/^[a-z0-9._-]{3,32}$/.test(u)){$("tmErr").textContent="اسم المستخدم: حروف إنجليزي صغيرة وأرقام (٣ حروف على الأقل)";return}
  if(pw.length<8){$("tmErr").textContent="الباسورد ٨ حروف أو أكتر";return}
  const p={};$("tmPerms").querySelectorAll("[data-p]").forEach(c=>p[c.dataset.p]=c.checked);
  const r=await SB.rpc("admin_staff_save",{p_pass:PASS,p_id:null,p_user:u,p_name:$("tmName").value.trim(),p_newpass:pw,p_active:true,p_perms:p});
  if(r.error){$("tmErr").textContent=err(r.error);return}$("tmPw").value="";$("tmUser").value="";$("tmName").value="";$("tmAdd").open=false;toast("✅ الحساب اتعمل");list()};
const start=()=>{if(!P.hidden&&PASS)list()};new MutationObserver(start).observe(P,{attributes:true,attributeFilter:["hidden"]});start();
})();
