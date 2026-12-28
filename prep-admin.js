/* فرحتنا · admin: «دعوات مجهزة في انتظار الدفع» + «جهازي مستبعد من التتبع»
   Uses SB, PASS, $, toast, waNum from admin.html. Every action is checked again on the server with the session key. */
(function(){
"use strict";
const BASE=location.origin+location.pathname.replace(/[^/]*$/,"");
const linkOf=t=>BASE+"studio.html#k="+t;
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const fmt=d=>d?new Date(d).toLocaleString("ar-EG",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"—";
const ago=d=>{if(!d)return"";const h=(Date.now()-new Date(d))/36e5;return h<1?"من شوية":h<24?"من "+AR(Math.floor(h))+" ساعة":"من "+AR(Math.floor(h/24))+" يوم"};
let LIST=[],TAB="wait",MISSING=false;

/* ---------- styles + card ---------- */
const st=document.createElement("style");st.textContent=`
#prepCard .row{display:flex;gap:8px;flex-wrap:wrap}#prepCard .row .btn{flex:1;min-width:140px}
.ptabs{display:flex;gap:6px;margin:10px 0;flex-wrap:wrap}.ptabs button{flex:1;min-width:90px;border:1.5px solid #e2cfc4;background:#fff;border-radius:12px;padding:9px 4px;font:inherit;font-size:.82rem;color:#6d1f2f;cursor:pointer}
.ptabs button.on{background:#6d1f2f;border-color:#6d1f2f;color:#fff}.ptabs b{font-size:.75rem;margin-inline-start:3px}
.prp{border:1px solid #f0e6e1;border-radius:14px;padding:12px;margin-top:10px}.prp.late{border-color:#e7b25c;background:#fffaf0}
.prp h4{display:flex;justify-content:space-between;gap:8px;color:#6d1f2f;font-size:1rem}.prp h4 small{font-weight:400;color:#8a6b6f;font-size:.78rem}
.prp .meta{font-size:.84rem;color:#6b4a50;line-height:1.85;margin-top:4px}
.prp .steps{display:flex;gap:4px;flex-wrap:wrap;margin:8px 0}.prp .steps span{font-size:.75rem;padding:3px 8px;border-radius:99px;background:#f1ebe7;color:#8a7a7c}.prp .steps span.y{background:#e6f4ea;color:#1e6b34;font-weight:700}
.prp .acts{display:flex;gap:6px;flex-wrap:wrap}.prp .acts .btn{flex:1;min-width:110px;margin-top:6px;padding:10px;font-size:.88rem}
.prp .warn{background:#fff4e0;color:#8a5a00;border-radius:10px;padding:6px 10px;font-size:.82rem;margin-top:6px}
.staffsw{display:flex;align-items:center;gap:10px;font-size:.9rem;color:#3a1a20;cursor:pointer}.staffsw input{width:22px;height:22px;flex:none}
.ptag{background:#e9d6dc;color:#6d1f2f;font-weight:700;margin-inline-start:6px}.ptag.w{background:#fff4e0;color:#8a5a00}`;
document.head.appendChild(st);

const card=document.createElement("div");card.className="card";card.id="prepCard";
card.innerHTML=`<h3 style="color:#6d1f2f;margin-bottom:4px">💌 دعوات مجهزة في انتظار الدفع <span id="ppend" class="tag free"></span></h3>
<p style="color:#8a6b6f;font-size:.85rem;margin-bottom:8px">جهزي الدعوة بنفسك، وابعتي للعميلة «لينك الدفع». هي بتفتحه تلاقي كل حاجة جاهزة، تحوّل وترفع صورة التحويل من موبايلها. الطلب بيوصلك فوق في «الطلبات الجديدة» زي أي طلب.</p>
<div class="row"><button class="btn p" id="quickNew">لينك دفع سريع</button><button class="btn p" id="prepNew">✨ تجهيز دعوة لعميلة</button></div>
<div class="ptabs" id="ptabs">
 <button type="button" data-t="wait" class="on">⏳ مستنية الدفع <b id="pc_wait"></b></button>
 <button type="button" data-t="late">⚠️ أكتر من ٢٤ ساعة <b id="pc_late"></b></button>
 <button type="button" data-t="ordered">🧾 رفعت الإيصال <b id="pc_ordered"></b></button>
 <button type="button" data-t="off">⛔ منتهية/ملغية <b id="pc_off"></b></button>
</div>
<div id="preps"></div><div class="err" id="prerr"></div>
<hr style="border:0;border-top:1px solid #f0e6e1;margin:14px 0">
<label class="staffsw"><input type="checkbox" id="staffSw"> <span><b>جهازي مستبعد من التتبع</b><br><small style="color:#8a6b6f">وإنتي شغالة، زياراتك للموقع على الجهاز ده ما بتتبعتش لميتا ولا بتتحسب في الإحصائيات. اقفليه لو عايزة تجربي الموقع كعميلة (من غير ما تبعتي طلبات حقيقية).</small></span></label>`;
const anchor=document.getElementById("orders").closest(".card");anchor.after(card);

/* ---------- device exclusion switch (only an admin can reach this switch) ---------- */
const sw=document.getElementById("staffSw");
try{sw.checked=localStorage.getItem("farhetna_staff")==="1"}catch(e){}
sw.onchange=()=>{try{if(sw.checked)localStorage.setItem("farhetna_staff","1");else localStorage.removeItem("farhetna_staff")}catch(e){}
  toast(sw.checked?"✅ جهازك مستبعد من التتبع":"جهازك بقى زي أي زائر (ما تبعتيش طلبات حقيقية)")};

/* ---------- open the studio in THIS tab (the session key stays in this tab only, never in a link) ---------- */
document.getElementById("prepNew").onclick=()=>{location.href="studio.html#prep"};
const fast=document.createElement("dialog");
fast.dir="rtl";fast.style.cssText="width:min(92vw,410px);border:1px solid #ead8cd;border-radius:22px;color:#622435;padding:22px;background:#fffaf5";
fast.innerHTML='<form><h3>لينك دفع سريع</h3><label>المبلغ بالجنيه<input id="qAmount" type="number" min="1" max="100000" required value="299"></label><label>اسم العميلة (اختياري)<input id="qName" maxlength="80"></label><p>لينك لطلب واحد. بعد مراجعة الإيصال افتحي الطلب لاستكمال بيانات الدعوة.</p><button class="btn p">إنشاء ونسخ لينك الدفع</button><input dir="ltr" readonly hidden aria-label="لينك الدفع"><div role="status"></div><button class="btn g" type="button">إغلاق</button></form>';
document.body.append(fast);
const f=fast.querySelector('form'),copy=f.querySelector('button'),out=f.querySelector('[readonly]'),statusQ=f.querySelector('[role=status]');
f.querySelector('[type=button]').onclick=()=>fast.close();
const quickNew=document.getElementById('quickNew');
quickNew.onclick=()=>{if(copy.disabled)return;f.reset();out.value='';out.hidden=true;statusQ.textContent='';copy.textContent='إنشاء ونسخ لينك الدفع';f.querySelectorAll('input:not([readonly])').forEach(i=>i.disabled=false);fast.showModal()};
f.onsubmit=async e=>{e.preventDefault();if(copy.disabled)return;copy.disabled=true;
 const inputs=f.querySelectorAll('input:not([readonly])'),price=Number(inputs[0].value),name=inputs[1].value.trim();
 inputs.forEach(i=>i.disabled=true);
 try{if(!out.value){
 const list=await SB.rpc('admin_prep_list',{p_pass:PASS});
 if(list.error)throw list.error;
 const existing=(list.data||[]).filter(x=>x.status==='ready'&&!x.expired&&x.note==='دفع سريع'&&Number(x.price_egp)===price&&(x.cust_name||'').trim()===name);
 let token='';
 if(existing.length&&confirm('فيه لينك دفع بنفس الاسم والمبلغ لسه مستني الدفع. تستخدمي نفس اللينك؟ اختاري إلغاء لو ده طلب مختلف.'))token=existing[0].token;
 else{
 const slug='pay-'+Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>n.toString(16).padStart(2,'0')).join('');
 const r=await SB.rpc('admin_prep_save',{p_pass:PASS,p_id:null,p_slug:slug,p_price:price,p_name:name,p_phone:'',p_note:'دفع سريع',p_data:{quickPay:true,tpl:'pec',groom:'دفع',bride:'سريع',kind:'حفل زفاف',invLang:'ar',pal:0,photos:{hero:null,album:[]},dress:[],hide:[],music:'design'}});
 if(r.error)throw r.error;
 token=r.data?.token;
 }
 if(!/^[-_a-zA-Z0-9]{16,40}$/.test(token||''))throw Error('missing_token');
 const verify=await SB.rpc('get_prepared',{p_token:token});
 if(verify.error)throw verify.error;
 const d=verify.data;
 if(d?.state!=='ready'||!d.data?.quickPay||!/^pay-[a-f0-9]{20}$/.test(d.slug)||Number(d.price)!==price)throw Error('link_check');
 out.value=BASE+'quick-pay.html#'+token;out.hidden=false;copy.textContent='نسخ اللينك تاني';loadPrep().catch(()=>{});
 }
 try{await navigator.clipboard.writeText(out.value);statusQ.textContent='اتنسخ ✓ ابعتيه للعميلة بس'}catch{out.select();statusQ.textContent='اللينك جاهز، اضغطي نسخ'}
  }catch(err){inputs.forEach(i=>i.disabled=false);
 const m=String(err?.message||''),code=String(err?.code||'').replace(/[^A-Z0-9]/gi,'').slice(0,12);
 const tag=/^[a-z_]{2,36}$/.test(m)?m:code;
 statusQ.textContent=/denied|unauthorized|expired_session/i.test(m)?'سجّلي دخول الأدمن من جديد.':/missing_token|link_check/.test(m)?'ماقدرناش نتحقق من اللينك. ما تبعتيهوش وراجعي الدعوات المجهزة.':/fetch|network|load failed/i.test(m)?'الاتصال اتقطع. راجعي الدعوات المجهزة قبل محاولة تانية.':'تعذّر إنشاء اللينك. راجعي الدعوات المجهزة.';if(tag)statusQ.textContent+=' ('+tag+')'
 }finally{copy.disabled=false}};
const editIn=id=>{location.href="studio.html#prep="+id};

/* ---------- list ---------- */
async function loadPrep(){
  const r=await SB.rpc("admin_prep_list",{p_pass:PASS});
  if(r.error){if(r.error.code==="PGRST202"||/admin_prep_list/.test(r.error.message||"")){MISSING=true;card.hidden=true;return}
    if(!loadPrep._retry){loadPrep._retry=1;setTimeout(loadPrep,1500);return}
    const er=document.getElementById("prerr");er.textContent="ماقدرناش نجيب الدعوات المجهزة ("+((r.error.message||r.error.code||"")+"").slice(0,80)+")";
    const rb=document.createElement("button");rb.className="btn g";rb.textContent="🔄 جربي تاني";rb.onclick=()=>{loadPrep._retry=0;er.textContent="";loadPrep()};er.appendChild(document.createElement("br"));er.appendChild(rb);return}
  loadPrep._retry=0;document.getElementById("prerr").textContent="";
  LIST=r.data||[];draw();tagOrders();}
window.farhetnaLoadPrep=loadPrep;
const isLate=x=>x.status==="ready"&&!x.expired&&(Date.now()-new Date(x.created_at))>864e5;
const inTab=(x,t)=>t==="wait"?(x.status==="ready"&&!x.expired):t==="late"?isLate(x):t==="ordered"?x.status==="ordered":(x.status==="cancelled"||x.expired);
document.getElementById("ptabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;TAB=b.dataset.t;
  document.querySelectorAll("#ptabs button").forEach(x=>x.classList.toggle("on",x===b));draw();});
const ORD={pending:"⏳ مستني موافقتك",approved:"✅ اتقبل",rejected:"❌ اترفض"};
function draw(){
  ["wait","late","ordered","off"].forEach(t=>{const n=LIST.filter(x=>inTab(x,t)).length;document.getElementById("pc_"+t).textContent=n||""});
  const w=LIST.filter(x=>inTab(x,"wait")).length;document.getElementById("ppend").textContent=w?w+" مستنية":"";
  const box=document.getElementById("preps");box.innerHTML="";
  const list=LIST.filter(x=>inTab(x,TAB));
  if(!list.length){box.innerHTML='<p style="color:#8a6b6f;text-align:center;padding:10px">مفيش دعوات هنا</p>';return}
  list.forEach(x=>{const quick=x.note==='دفع سريع';const payLink=t=>quick?BASE+'quick-pay.html#'+t:linkOf(t);
    const d=document.createElement("div");d.className="prp"+(isLate(x)?" late":"");
    const h=document.createElement("h4");const nm=document.createElement("span");nm.textContent=(quick?"دفع سريع":x.names||"بدون أسامي")+" · "+AR(x.price_egp)+" جنيه";
    const sm=document.createElement("small");sm.textContent="جهزتيها "+fmt(x.created_at);h.append(nm,sm);
    const m=document.createElement("div");m.className="meta";
    const add=(t)=>{m.append(t,document.createElement("br"))};
    if(x.cust_name||x.cust_phone)add("👰 "+(x.cust_name||"")+(x.cust_phone?" · "+x.cust_phone:""));
    if(x.note)add("📝 "+x.note);
    add(x.opens?("👀 فتحت اللينك "+AR(x.opens)+" مرة · أول مرة "+fmt(x.first_open_at)+" · آخر مرة "+fmt(x.last_open_at)):"لسه ما فتحتش اللينك");
    if(x.status==="ready")add(x.expired?"⛔ اللينك انتهى "+fmt(x.expires_at):"اللينك شغال لحد "+fmt(x.expires_at));
    if(x.order_id)add("🧾 الطلب F-"+x.order_id+" · "+(ORD[x.order_status]||x.order_status||"")+(x.approved_amount?" · وصل "+AR(x.approved_amount)+" جنيه":""));
    const s=document.createElement("div");s.className="steps";
    [["فتحت",x.opens>0],["عاينت الدعوة",!!x.previewed_at],["وصلت للدفع",!!x.pay_open_at],["رفعت الإيصال",!!x.order_id],["اتأكد الدفع",x.order_status==="approved"]]
      .forEach(([t,y])=>{const e=document.createElement("span");if(y)e.className="y";e.textContent=(y?"✓ ":"")+t;s.appendChild(e)});
    d.append(h,m,s);
    if(x.prep_flag&&/^old_price/.test(x.prep_flag)){const wv=document.createElement("div");wv.className="warn";const p=x.prep_flag.replace("old_price:","").split(">");
      wv.textContent="⚠️ العميلة دفعت والصفحة كانت لسه على السعر القديم "+AR(p[0])+" جنيه (السعر الحالي "+AR(p[1])+"). اتأكدي من المبلغ اللي وصلك قبل القبول.";d.append(wv)}
    if(x.rejected_before){const wv=document.createElement("div");wv.className="warn";wv.textContent="فيه "+AR(x.rejected_before)+" طلب مرفوض قبل كده على نفس الدعوة.";d.append(wv)}
    const a=document.createElement("div");a.className="acts";
    const btn=(t,cls,fn)=>{const b=document.createElement("button");b.className="btn "+cls;b.textContent=t;b.onclick=fn;a.appendChild(b);return b};
    const live=x.status==="ready"&&!x.expired;
    if(live){
      btn("📋 نسخ لينك الدفع","p",async()=>{try{await navigator.clipboard.writeText(payLink(x.token));toast("✅ اتنسخ لينك الدفع")}catch(e){prompt("انسخي اللينك:",payLink(x.token))}});
      if(x.cust_phone){const wa=document.createElement("a");wa.className="btn w";wa.target="_blank";wa.rel="noopener";wa.textContent="💬 واتساب";
        wa.href="https://wa.me/"+waNum(x.cust_phone)+"?text="+encodeURIComponent(`أهلاً${x.cust_name?" "+x.cust_name:""} 🤍 دعوتك جاهزة!\nافتحي اللينك ده تشوفيها، وبعدها حوّلي وارفعي صورة التحويل من نفس الصفحة:\n${payLink(x.token)}`);a.appendChild(wa)}
      if(!quick)btn("✏️ تعديل","g",()=>editIn(x.id));
    }
    if(!quick)btn("👀 معاينة","g",()=>{location.href="studio.html#prep="+x.id+"&look"});
    if(x.status==="ready")btn("⏰ +٣٠ يوم","g",()=>act("admin_prep_extend",{p_id:x.id,p_days:30},"✅ اتمدت ٣٠ يوم"));
    if(live)btn("⛔ إلغاء اللينك","no-btn",()=>{if(confirm("اللينك هيبطل يشتغل. تكمّلي؟"))act("admin_prep_cancel",{p_id:x.id},"اتلغى اللينك")});
    if(x.status==="cancelled"||(x.status==="ready"&&x.expired)||live)btn("🔁 لينك جديد","g",async()=>{
      if(!confirm("هيتعمل لينك جديد، والقديم هيبطل يشتغل. تكمّلي؟"))return;
      const r=await SB.rpc("admin_prep_renew",{p_pass:PASS,p_id:x.id});if(r.error){alert("حصلت مشكلة");return}
      try{await navigator.clipboard.writeText(payLink(r.data));toast("✅ اللينك الجديد اتنسخ")}catch(e){prompt("اللينك الجديد:",payLink(r.data))}loadPrep()});
    if(x.status==="ordered"&&x.order_status==="rejected")btn("↩️ إعادة فتح اللينك","g",()=>{if(confirm("العميلة هتقدر ترفع إيصال جديد على نفس اللينك. تكمّلي؟"))act("admin_prep_reopen",{p_id:x.id},"✅ اللينك اتفتح تاني")});
    d.append(a);box.appendChild(d);
  });
}
async function act(fn,args,msg){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},args));if(r.error){alert("حصلت مشكلة ومتسجلش 😕");return}toast(msg);loadPrep()}

/* ---------- mark prepared orders in «الطلبات الجديدة» ---------- */
function tagOrders(){if(MISSING||!LIST.length)return;
  const by={};LIST.forEach(x=>{if(x.order_id)by[x.order_id]=x});
  document.querySelectorAll("#orders .ord").forEach(o=>{const no=o.querySelector(".no");if(!no||o.querySelector(".ptag"))return;
    const id=+no.textContent.replace(/\D/g,""),x=by[id];if(!x)return;
    const t=document.createElement("span");t.className="tag ptag";t.textContent=(x.note==="دفع سريع"?"دفع سريع · ":"💌 مجهزة · ")+AR(x.price_egp)+" جنيه";no.after(t);
    if(x.prep_flag){const w=document.createElement("span");w.className="tag ptag w";w.textContent="⚠️ سعر قديم";t.after(w)}});}
new MutationObserver(tagOrders).observe(document.getElementById("orders"),{childList:true});

/* ---------- start after a real login ---------- */
const panel=document.getElementById("panel");
const start=()=>{if(!panel.hidden&&PASS)loadPrep()};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!panel.hidden&&PASS&&!MISSING)loadPrep()});
})();
