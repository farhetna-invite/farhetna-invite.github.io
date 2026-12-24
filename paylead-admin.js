/* فرحتنا · admin: «عرايس ماكمّلوش الدفع» — brides who wrote their WhatsApp number at the payment step.
   Each row turns «دفعت» by itself when her order (receipt) arrives. Contact is manual: the WhatsApp button opens the chat on the admin's phone. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NAMES={"lav": "Lavender Vows", "hsh": "Rose Keepsake", "rlc": "Royal Lace", "bbl": "Burgundy Bloom", "ilr": "Ivory Lace Royal", "pls": "Pearl & Silk", "bhy": "Blue Hydrangea", "uws": "The Unwritten Story", "bgd": "Blushing Garden", "vlt": "Velvet Letter", "yqt": "Ruby Velvet", "enp": "Enchanted Palace", "pgt": "Palace Gate", "snd": "Sunset Doors", "swp": "Swan Palace", "ica": "Ivory Calla", "hop": "Heart of Pearl", "ghv": "Golden Harvest", "rvl": "Rose Veil", "blp": "Blush Promise", "smn": "Sage Moon", "ivs": "Ivory Sonata", "sgp": "Sage & Peony", "sgm": "Sage Meadow", "ilt": "Ivory Lantern", "tsn": "Terracotta Sunset", "azl": "Azure Lake", "gdc": "Golden Calla", "sga": "Sage Arch", "bsw": "Blush Swan", "olg": "Olive Grove", "bdy": "Balloon Party", "bdn": "Golden Night", "sbg": "Little Bloom 🎀", "ssg": "Sweet Story 🦋", "ssb": "Sky Story 💙", "sbb": "Little Sky 💙", "rbw": "Golden Spring 🌿", "rbm": "Golden Prime ✨"};
const when=t=>{try{return new Date(t).toLocaleString("ar-EG",{timeZone:"Africa/Cairo",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}catch(e){return""}};
const ago=t=>{if(!t)return"";const s=(Date.now()-new Date(t))/1000;return s<90?"دلوقتي":s<3600?"من "+AR(Math.floor(s/60))+" دقيقة":s<86400?"من "+AR(Math.floor(s/3600))+" ساعة":"من "+AR(Math.floor(s/86400))+" يوم"};
let LIST=[],ALL=false,MISSING=false;
const st=document.createElement("style");st.textContent=`
#upCard h3{color:#6d1f2f}.up-tabs{display:flex;gap:6px;padding:8px 0}.up-tabs button{border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:8px 12px;font:inherit;font-size:.85rem;min-height:38px;cursor:pointer}.up-tabs button.on{background:#6d1f2f;color:#fff;border-color:#6d1f2f}
.up-it{border:1px solid #f0e6e1;border-radius:14px;padding:12px;margin-top:10px;font-size:.9rem;line-height:1.8}.up-it.paid{background:#f3faf5;border-color:#cfe8d6}
.up-it h4{display:flex;justify-content:space-between;gap:8px;margin:0;color:#3a1a20;font-size:1.02rem;direction:ltr;text-align:right}.up-it h4 small{color:#8a6b6f;font-weight:400;font-size:.76rem;white-space:nowrap;direction:rtl}
.up-pill{display:inline-block;border-radius:99px;padding:1px 9px;font-size:.76rem;font-weight:700;background:#fdeceb;color:#b42318}.up-it.paid .up-pill{background:#e3f4e8;color:#1e7a3b}
.up-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.up-acts .btn{flex:1;min-width:120px;margin:0;padding:10px;font-size:.86rem;text-align:center;text-decoration:none}
.up-empty{color:#8a6b6f;text-align:center;padding:18px 6px}`;document.head.appendChild(st);
const card=document.createElement("div");card.className="card";card.id="upCard";
card.innerHTML=`<h3>💌 عرايس ماكمّلوش الدفع</h3><p class="note" style="margin:0">العرايس اللي كتبوا رقم الواتساب في خطوة الدفع. أول ما العروسة ترفع الإيصال، بتتحول لـ «دفعت» لوحدها. الأحدث فوق.</p>
<div class="up-tabs" id="upTabs"><button type="button" data-a="0" class="on">⏳ لسه مادفعوش <b id="upN"></b></button><button type="button" data-a="1">📋 الكل</button></div><div id="upList"><div class="up-empty">…</div></div>`;
const anchor=document.getElementById("rcCard")||document.getElementById("stCard")||document.getElementById("panel").querySelector(".card");
if(anchor)anchor.after(card);else document.getElementById("panel").appendChild(card);
const $$=id=>document.getElementById(id);
async function rpc(fn,a){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},a||{}));if(r.error){if(r.error.code==="PGRST202"||new RegExp(fn).test(r.error.message||""))MISSING=true;throw r.error}return r.data}
function waLink(x){const n="2"+String(x.phone||"").replace(/\D/g,"");
  const msg="أهلاً يا عروسة 🤍 دعوتك على فرحتنا لسه محفوظة، لو محتاجة أي مساعدة في الدفع أو التعديل أنا معاكي 💌"+(x.link?" "+x.link:"");
  return "https://wa.me/"+n+"?text="+encodeURIComponent(msg)}
function draw(){const l=$$("upList"),rows=LIST.filter(x=>ALL||x.status==="unpaid");
  $$("upN").textContent=AR(LIST.filter(x=>x.status==="unpaid").length);
  if(!rows.length){l.innerHTML=`<div class="up-empty">${ALL?"مفيش أي عرايس لسه.":"مفيش عرايس مستنيين دفع دلوقتي 🎉"}</div>`;return}
  l.innerHTML=rows.map(x=>`<div class="up-it${x.status==="paid"?" paid":""}"><h4><span>${esc(x.phone)}</span><small>${esc(when(x.created))} · ${esc(ago(x.created))}</small></h4>
   <div><span class="up-pill">${x.status==="paid"?"✅ دفعت":"⏳ لسه مادفعتش"}</span> التصميم: <b>${esc(NAMES[x.tpl]||x.tpl||"—")}</b>${x.order?` · طلب <bdi dir="ltr"><b>F-${esc(x.order)}</b></bdi>`:""}</div>
   ${x.link?`<div style="font-size:.8rem;word-break:break-all;direction:ltr;text-align:right"><a href="${esc(x.link)}" target="_blank" rel="noopener" style="color:#6d1f2f">${esc(x.link)}</a></div>`:`<div style="font-size:.8rem;color:#8a6b6f">مفيش لينك محفوظ لدعوتها</div>`}
   <div class="up-acts"><a class="btn p" href="${esc(waLink(x))}" target="_blank" rel="noopener">💬 واتساب</a>${x.link?`<a class="btn g" href="${esc(x.link)}" target="_blank" rel="noopener">👀 دعوتها</a>`:""}</div></div>`).join("")}
async function load(){if(MISSING)return;try{LIST=await rpc("admin_pay_leads",{p_all:true});draw()}catch(e){if(MISSING)card.hidden=true;else $$("upList").innerHTML=`<div class="up-empty">ماقدرناش نجيب اللستة، جربي تاني</div>`}}
$$("upTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;ALL=b.dataset.a==="1";document.querySelectorAll("#upTabs button").forEach(x=>x.classList.toggle("on",x===b));draw()});
const panel=document.getElementById("panel");let started=false;
const start=()=>{if(!panel.hidden&&typeof PASS!=="undefined"&&PASS&&!started){started=true;load();setInterval(()=>{if(!document.hidden)load()},60e3)}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&started)load()});
window.farhetnaPayLeads=()=>LIST;
})();
