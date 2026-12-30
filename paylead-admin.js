/* فرحتنا · admin: «عرايس ماكمّلوش الدفع» — brides who wrote their WhatsApp number at the payment step.
   Each row turns «دفعت» by itself when her order (receipt) arrives. Contact is manual: the WhatsApp button opens the chat on the admin's phone. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NAMES={...{"pno":"Pearl Noir","lqm":"Moonlit Pearls","vvn":"Velvet Vinyl","pec":"Pearl Éclat"},"lav": "Lavender Vows", "hsh": "Rose Keepsake", "rlc": "Royal Lace", "bbl": "Burgundy Bloom", "ilr": "Ivory Lace Royal", "pls": "Pearl & Silk", "bhy": "Blue Hydrangea", "uws": "The Unwritten Story", "bgd": "Blushing Garden", "vlt": "Velvet Letter", "yqt": "Ruby Velvet", "enp": "Enchanted Palace", "pgt": "Palace Gate", "snd": "Sunset Doors", "swp": "Swan Palace", "ica": "Ivory Calla", "hop": "Heart of Pearl", "ghv": "Golden Harvest", "rvl": "Rose Veil", "blp": "Blush Promise", "smn": "Sage Moon", "ivs": "Ivory Sonata", "sgp": "Sage & Peony", "sgm": "Sage Meadow", "ilt": "Ivory Lantern", "tsn": "Terracotta Sunset", "azl": "Azure Lake", "gdc": "Golden Calla", "sga": "Sage Arch", "bsw": "Blush Swan", "olg": "Olive Grove", "bdy": "Balloon Party", "bdn": "Golden Night", "sbg": "Little Bloom 🎀", "ssg": "Sweet Story 🦋", "ssb": "Sky Story 💙", "sbb": "Little Sky 💙", "rbw": "Golden Spring 🌿", "rbm": "Golden Prime ✨"};
const when=t=>{try{return new Date(t).toLocaleString("ar-EG",{timeZone:"Africa/Cairo",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}catch(e){return""}};
const ago=t=>{if(!t)return"";const s=(Date.now()-new Date(t))/1000;return s<90?"دلوقتي":s<3600?"من "+AR(Math.floor(s/60))+" دقيقة":s<86400?"من "+AR(Math.floor(s/3600))+" ساعة":"من "+AR(Math.floor(s/86400))+" يوم"};
let LIST=[],ALL=true,MISSING=false,leads=[],serial=0;
const st=document.createElement("style");st.textContent=`
#upCard h3{color:#6d1f2f}.up-tabs{display:flex;gap:6px;padding:8px 0}.up-tabs button{border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:8px 12px;font:inherit;font-size:.85rem;min-height:38px;cursor:pointer}.up-tabs button.on{background:#6d1f2f;color:#fff;border-color:#6d1f2f}
.up-it{border:1px solid #f0e6e1;border-radius:14px;padding:12px;margin-top:10px;font-size:.9rem;line-height:1.8}.up-it.paid{background:#f3faf5;border-color:#cfe8d6}
.up-it h4{display:flex;justify-content:space-between;gap:8px;margin:0;color:#3a1a20;font-size:1.02rem;direction:ltr;text-align:right}.up-it h4 small{color:#8a6b6f;font-weight:400;font-size:.76rem;white-space:nowrap;direction:rtl}
.up-pill{display:inline-block;border-radius:99px;padding:1px 9px;font-size:.76rem;font-weight:700;background:#fdeceb;color:#b42318}.up-it.paid .up-pill{background:#e3f4e8;color:#1e7a3b}
.up-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.up-acts .btn{flex:1;min-width:120px;margin:0;padding:10px;font-size:.86rem;text-align:center;text-decoration:none}
.up-empty{color:#8a6b6f;text-align:center;padding:18px 6px}`;document.head.appendChild(st);
const card=document.createElement("div");card.className="card";card.id="upCard";
card.innerHTML=`<h3>💌 متابعة الطلبات غير المكتملة</h3><p class="note" style="margin:0">هنا الأرقام المحفوظة مع المسودات. التواصل للي طلبوا تذكير واحد بس. افتحي الرسالة وراجعيها، وبعد الإرسال سجّلي المتابعة. ظهور الإيصال معناه إن الطلب اتبعت، والتأكيد بعد المراجعة.</p>
<div class="up-tabs" id="upTabs"><button type="button" data-a="0">جاهزين للمتابعة <b id="upN"></b></button><button type="button" data-a="1" class="on">الكل</button><button type="button" data-a="refresh">تحديث</button></div><div id="upList"><div class="up-empty">…</div></div>`;
const anchor=document.getElementById("rcCard")||document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const $$=id=>document.getElementById(id);
async function rpc(fn,a){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(r.error){if(r.error.code==="PGRST202"||new RegExp(fn).test(r.error.message||""))MISSING=true;throw r.error}return r.data}

const norm=n=>String(n||"").replace(/\D/g,"").replace(/^(?:00)?20(?=1\d{9}$)/,"0");
function matched(x){
 const ph=norm(x.phone);
 if(!/^01[0125]\d{8}$/.test(ph)||x.status!=="unpaid"||x.order)return null;
 const rows=leads.filter(r=>norm(r.phone)===ph);
 if(rows.some(r=>r.status==="do_not_contact"||r.pending_order||r.step==="sent"))return null;
 const r=rows.find(r=>r.id&&r.msg==="طلب تذكير واحد على واتساب لاستكمال الدعوة"&&r.kind==="pay"&&r.status==="new"&&!Number(r.contacts)&&!r.last_contact&&r.consent!==false&&(!r.next_allowed||Date.parse(r.next_allowed)<=Date.now())&&/^[A-Za-z0-9_-]{16,40}$/.test(r.draft||"")&&x.link==="https://farhetnainvite.com/studio.html#d="+r.draft);
 if(!r)return null;
 const age=Date.now()-Date.parse(r.created);
 if(!(age>=0&&age<7*86400000))return null;
 return r
}
function waLink(x){
 const msg="أهلًا يا عروسة 🤍 معاكي فرحتنا. زي ما طلبتي، ده لينك دعوتك الخاص عشان تكمّلي من مكان ما وقفتي 💌\n"+x.link+"\nلو محتاجة مساعدة إحنا معاكي. احتفظي باللينك لنفسك لأنه بيسمح بالتعديل.";
 return "https://wa.me/2"+norm(x.phone)+"?text="+encodeURIComponent(msg)
}
function draw(){
 const list=$$("upList"),ready=LIST.filter(matched);
 $$("upN").textContent=AR(ready.length);
 const activity=x=>x.last_activity||x.updated_at||x.updated||x.created;
 const rows=(ALL?LIST:ready).slice().sort((a,b)=>Date.parse(activity(b))-Date.parse(activity(a)));
 list.innerHTML=rows.length?"":'<div class="up-empty">مفيش طلبات هنا حاليًا</div>';
 for(const x of rows){
 const r=matched(x),paid=x.status==="paid"||x.order;
 const item=document.createElement("div");item.className="up-it"+(paid?" paid":"");
 item.innerHTML='<h4><span>'+esc(x.phone)+'</span><small>'+"آخر تحديث مسجّل "+esc(when(activity(x)))+' · '+esc(ago(activity(x)))+'</small></h4><bdi>'+esc(NAMES[x.tpl]||x.tpl||"—")+'</bdi> · <span class="up-pill">'+(paid?"تم إرسال الطلب":r?"طلبت تذكير":"المتابعة غير متاحة")+'</span>';
 const detail=document.createElement("div");detail.style.cssText="font-size:13px;color:#70595a;margin-top:5px";
 const stage=({s1:"بيانات الدعوة",s2:"المعاينة",pay:"الدفع",preview:"المعاينة"})[x.step]||"مسودة محفوظة";
 detail.textContent=paid?"راجعي حالة الدفع في الطلبات":stage+" · "+(x.status==="unpaid"?"لم يظهر إيصال":"الدفع غير مؤكد");
 item.append(detail);list.append(item);if(!r)continue;
 const actions=document.createElement("div");actions.className="up-acts";item.append(actions);
 const button=(label,fn)=>{const b=document.createElement("button");b.type="button";b.className="btn g";b.textContent=label;b.onclick=fn;actions.append(b)};
 button("تجهيز رسالة واتساب",async()=>{
  actions.textContent="بنتأكد من حالة الطلب…";
  try{const [a,b]=await Promise.all([rpc("admin_pay_leads",{p_all:true}),rpc("admin_leads")]);leads=b;
   const fresh=a.find(v=>v.link===x.link&&norm(v.phone)===norm(x.phone)&&matched(v)?.id===r.id);
   if(!fresh){await load();return}
   const link=document.createElement("a");link.className="btn p";link.target="_blank";link.rel="noopener noreferrer";link.href=waLink(fresh);link.textContent="افتحي واتساب بالرسالة";actions.replaceChildren(link);
   button("سجّلي إني بعتّ",()=>set(r,"contacted"));button("وقف التواصل",()=>set(r,"do_not_contact"));
  }catch{actions.textContent="تعذّر التأكد. اضغطي تحديث."}
 });
 button("وقف التواصل",()=>set(r,"do_not_contact"));
 }
}
async function set(r,status){
 if(!confirm(status==="contacted"?"بعتّي الرسالة فعلًا؟":"توقفي التواصل مع الرقم ده؟"))return;
 try{await rpc("admin_lead_set",{p_id:r.id,p_status:status,p_note:"متابعة طلب الدعوة"});await load()}catch{alert("التغيير ما اتحفظش. حدّثي القائمة.")}
}
async function load(){
 const id=++serial;
 try{const [a,b]=await Promise.all([rpc("admin_pay_leads",{p_all:true}),rpc("admin_leads")]);if(id!==serial)return;LIST=a||[];leads=b||[];draw()}
 catch{if(id!==serial)return;LIST=[];leads=[];$$("upN").textContent="";$$("upList").textContent="تعذّر تحميل بيانات المتابعة. اضغطي تحديث."}
}
$$("upTabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.a==="refresh")return load();ALL=b.dataset.a==="1";document.querySelectorAll("#upTabs button").forEach(x=>x.classList.toggle("on",x===b));draw()};
const panel=document.getElementById("panel");let started=false;
const start=()=>{if(!panel.hidden&&typeof PASS!=="undefined"&&PASS&&!started){started=true;load();setInterval(()=>{if(!document.hidden&&!panel.hidden)load()},60e3)}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&started&&!panel.hidden)load()});
window.farhetnaPayLeads=()=>LIST;
})();
