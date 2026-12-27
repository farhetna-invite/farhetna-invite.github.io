/* فرحتنا · admin: «📊 إحصائيات وتحليل الزوار». Uses SB, PASS, $, toast from admin.html. Everything is read through admin-only functions. */
(function(){
"use strict";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const N=n=>AR(Math.round(+n||0).toLocaleString("en-US"));
const PCT=(a,b)=>b?Math.round(a/b*1000)/10:0;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SRC={ig_ads:"إعلانات إنستجرام",fb_ads:"إعلانات فيسبوك",meta_ads:"إعلانات ميتا",google_ads:"إعلانات جوجل",search:"بحث (طبيعي)",social:"سوشيال (طبيعي)",direct:"مباشر",other:"مصادر أخرى",prepared:"لينك دفع مجهز",unknown:"غير معروف"};
const DEV={mobile:"موبايل",desktop:"كمبيوتر",tablet:"تابلت",unknown:"غير معروف"};
const BR={instagram:"متصفح إنستجرام",facebook:"متصفح فيسبوك",safari:"Safari",chrome:"Chrome",samsung:"Samsung",firefox:"Firefox",other:"أخرى"};
const STEP={visit:"دخل الموقع",view:"شاف تصميم",start:"بدأ يصمم",pay:"وصل للدفع",sent:"بعت الطلب",err:"مشكلة",help:"طلب مساعدة",save:"حفظ دعوته",tour:"الجولة"};
const TSTEP={tpl:"اختيار التصميم",start:"بداية التصميم",kind:"نوع المناسبة",groom:"اسم العريس",bride:"اسم العروسة",n1:"التالي (حكايتكم)",date:"التاريخ والميعاد",venue:"اسم القاعة",addr:"العنوان",map:"اللوكيشن",n2:"التالي (تفاصيل اليوم)",photos:"الصور",music:"المزيكا",n3:"التالي (لمستكم)",cover:"معاينة الدعوة",pay:"زرار الدفع",slug:"اسم اللينك",transfer:"بيانات التحويل",receipt:"رفع الإيصال",name:"الاسم",phone:"الموبايل",send:"إرسال الطلب",need:"خانة مطلوبة",x:"—"};
const PAGE={home:"الرئيسية",designs:"التصميمات",studio:"الاستوديو",other:"صفحة تانية"};
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmtT=t=>t?new Date(t).toLocaleString("ar-EG",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
const ago=t=>{const s=(Date.now()-new Date(t))/1000;return s<60?"دلوقتي":s<3600?"من "+AR(Math.floor(s/60))+" د":fmtT(t)};
let R="7",FROM=null,TO=null,DATA=null,PREV=null,MISSING=false,FTAB="self",METRIC="v",DSORT="views",SRCOPEN=null,FLAGS={};

/* ---------- styles ---------- */
const st=document.createElement("style");st.textContent=`
#stCard{padding-bottom:14px}#stCard h3{color:#6d1f2f}
.st-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.st-live{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #cfe9d6;background:#f1fbf4;color:#1e6b34;border-radius:99px;padding:7px 12px;font:inherit;font-size:.88rem;font-weight:700;cursor:pointer}
.st-live i{width:9px;height:9px;border-radius:50%;background:#2ea44f;box-shadow:0 0 0 0 rgba(46,164,79,.5);animation:stp 1.8s infinite}
@keyframes stp{70%{box-shadow:0 0 0 8px rgba(46,164,79,0)}100%{box-shadow:0 0 0 0 rgba(46,164,79,0)}}
@media (prefers-reduced-motion:reduce){.st-live i{animation:none}}
.st-chips{display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px;scrollbar-width:none}.st-chips::-webkit-scrollbar{display:none}
.st-chips button{flex:none;border:1.5px solid #e2cfc4;background:#fff;color:#6d1f2f;border-radius:99px;padding:8px 13px;font:inherit;font-size:.85rem;cursor:pointer;min-height:38px}
.st-chips button.on{background:#6d1f2f;border-color:#6d1f2f;color:#fff}
.st-range{display:none;gap:6px;align-items:center;margin-top:6px}.st-range.on{display:flex}.st-range input{flex:1;min-width:0;padding:8px;border:1.5px solid #e2cfc4;border-radius:10px;font:inherit;font-size:16px}
.st-sub{font-size:.78rem;color:#8a6b6f;margin:4px 0 0}
.st-alert{border-radius:12px;padding:10px 12px;margin-top:10px;font-size:.86rem;line-height:1.7}
.st-alert.w{background:#fff4e0;color:#8a5a00}.st-alert.d{background:#fdecec;color:#9b1c1c}
.st-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
.st-k div{background:#faf5f2;border-radius:12px;padding:10px 12px;min-width:0}
.st-k p{margin:0;font-size:.76rem;color:#8a6b6f}.st-k b{display:block;font-size:1.35rem;color:#3a1a20;margin-top:2px;line-height:1.2}
.st-d{font-size:.72rem;font-weight:700}.st-d.up{color:#1e7a3b}.st-d.dn{color:#b42318}.st-d.eq{color:#8a6b6f}
.st-sec{border-top:1px solid #f0e6e1;margin-top:14px;padding-top:12px}
.st-sec h4{display:flex;justify-content:space-between;align-items:center;gap:6px;color:#6d1f2f;font-size:.98rem;margin:0 0 8px}
.st-sec h4 small{font-weight:400;color:#8a6b6f;font-size:.75rem}
.st-seg{display:inline-flex;background:#f4ece8;border-radius:10px;padding:3px;gap:2px}.st-seg button{border:0;background:none;padding:6px 10px;border-radius:8px;font:inherit;font-size:.78rem;color:#6d1f2f;cursor:pointer}.st-seg button.on{background:#fff;font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.st-chart{position:relative}.st-chart svg{display:block;width:100%;height:170px;touch-action:pan-y}
.st-tip{position:absolute;top:0;background:#3a1a20;color:#fff;border-radius:8px;padding:5px 8px;font-size:.75rem;pointer-events:none;white-space:nowrap;transform:translateX(-50%)}
.st-row{display:grid;grid-template-columns:minmax(0,7.5em) minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 0;font-size:.84rem;border-bottom:1px dashed #f0e6e1;cursor:default}
.st-row.c{cursor:pointer}.st-row.c:active{background:#fbf6f3}
.st-row .bar{height:12px;border-radius:6px;background:#efe3de;overflow:hidden}.st-row .bar i{display:block;height:100%;background:#a3374e;border-radius:6px}
.st-row .bar.g i{background:#c79a4b}
.st-row .n{text-align:left;direction:ltr;white-space:nowrap;font-weight:700;color:#3a1a20}.st-row .n small{display:block;font-weight:400;color:#b42318;font-size:.7rem}
.st-t{width:100%;border-collapse:collapse;font-size:.8rem}.st-t th{font-weight:400;color:#8a6b6f;text-align:right;padding:6px 4px;border-bottom:1px solid #f0e6e1;cursor:pointer;white-space:nowrap}.st-t th.on{color:#6d1f2f;font-weight:700}
.st-t td{padding:8px 4px;border-bottom:1px dashed #f0e6e1}.st-t td.n{text-align:center}.st-scroll{overflow-x:auto}
.st-sub2 td{background:#fbf6f3;font-size:.75rem}
.st-btns{display:flex;gap:6px;flex-wrap:wrap}.st-btns .btn{flex:1;min-width:120px;padding:10px;font-size:.84rem;margin:0}
.st-meter{height:10px;border-radius:6px;background:#efe3de;overflow:hidden;margin:6px 0}.st-meter i{display:block;height:100%;background:#1e7a3b}
.st-sheet{position:fixed;inset:0;z-index:95;background:rgba(40,12,18,.5);display:flex;align-items:flex-end;justify-content:center}
.st-sheet>div{background:#fffaf4;width:100%;max-width:560px;max-height:86vh;border-radius:22px 22px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));overflow:auto}
.st-sheet h5{display:flex;justify-content:space-between;align-items:center;font-size:1.02rem;color:#6d1f2f;margin:0 0 10px}
.st-sheet h5 button{border:0;background:#f1e7e2;border-radius:50%;width:36px;height:36px;font-size:1.1rem;cursor:pointer}
.st-v{border:1px solid #f0e6e1;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:.84rem;line-height:1.7;cursor:pointer}.st-v b{color:#3a1a20}
.st-tl{border-inline-start:2px solid #e2cfc4;margin:6px 6px 0 0;padding-inline-start:12px}.st-tl div{position:relative;padding:5px 0;font-size:.84rem}
.st-tl div:before{content:"";position:absolute;inset-inline-start:-18px;top:11px;width:10px;height:10px;border-radius:50%;background:#a3374e}
.st-tl small{color:#8a6b6f}
.st-xtag{background:#eee;color:#555;margin-inline-start:6px}`;
document.head.appendChild(st);

/* ---------- card ---------- */
const card=document.createElement("div");card.className="card";card.id="stCard";
card.innerHTML=`<div class="st-top"><h3>📊 إحصائيات وتحليل الزوار</h3><button type="button" class="st-live" id="stLive"><i></i><span id="stLiveN">…</span></button></div>
<div class="st-chips" id="stChips">${[["0","اليوم"],["1","أمس"],["7","آخر ٧ أيام"],["30","آخر ٣٠ يوم"],["m","الشهر ده"],["c","فترة مخصصة"]].map(x=>`<button type="button" data-r="${x[0]}"${x[0]==="7"?' class="on"':""}>${x[1]}</button>`).join("")}</div>
<div class="st-range" id="stRange"><input type="date" id="stFrom"><span>←</span><input type="date" id="stTo"><button type="button" class="btn p" id="stGo" style="flex:none;margin:0;padding:9px 14px">عرض</button></div>
<p class="st-sub" id="stSub"></p><div id="stAlerts"></div>
<div class="st-k" id="stK"></div>
<div class="st-sec"><h4>📈 الزيارات والمبيعات <span class="st-seg" id="stMet"><button type="button" data-m="v" class="on">زوار</button><button type="button" data-m="o">طلبات</button><button type="button" data-m="s">مبيعات</button></span></h4><div class="st-chart" id="stChart"></div></div>
<div class="st-sec"><h4>🛤️ رحلة العميل <span class="st-seg" id="stFt"><button type="button" data-f="self" class="on">صممت بنفسها</button><button type="button" data-f="prep">لينك مجهز</button></span></h4><div id="stFunnel"></div>
 <div class="st-btns" style="margin-top:8px"><button type="button" class="btn g" id="stOutA">🚪 خرجوا قبل الدفع</button><button type="button" class="btn g" id="stOutB">💳 وصلوا للدفع ومارفعوش</button></div></div>
<div class="st-sec"><h4>🧭 جم منين؟ <small>دوسي على المصدر للحملات والإعلانات</small></h4><div class="st-scroll"><table class="st-t" id="stSrc"></table></div><p class="st-sub" id="stUtm"></p></div>
<div class="st-sec"><h4>💌 التصميمات <small>دوسي على العنوان للترتيب</small></h4><div id="fhRank" style="padding:14px;border-radius:16px;background:#fbf3ed;margin-bottom:10px"></div><div class="st-scroll"><table class="st-t" id="stDes"></table></div></div>
<div class="st-sec"><h4>📱 الأجهزة والمتصفحات والدول</h4><div id="stDev"></div></div>
<div class="st-sec"><h4>🚫 طلبات مستبعدة من الإحصائيات <small>الطلب نفسه ما بيتغيرش، ومفيش حاجة بتتبعت لميتا</small></h4><div id="stFlags"></div></div>
<div class="st-sec"><h4>⬇️ تصدير</h4><div class="st-btns"><button type="button" class="btn g" data-x="daily">يوم بيوم</button><button type="button" class="btn g" data-x="sources">المصادر والإعلانات</button><button type="button" class="btn g" data-x="designs">التصميمات</button><button type="button" class="btn g" data-x="funnel">رحلة العميل</button></div><p class="st-sub">ملفات CSV بتتفتح في Excel وGoogle Sheets.</p></div>
<div class="st-sec"><h4>🗄️ مساحة قاعدة البيانات</h4><div id="stDb"></div></div>
<div class="st-sec"><h4>🧭 الجولة الإرشادية</h4><div id="stTour"></div></div><div class="st-sec"><h4>📣 أداء الحملات من ميتا <small>قراءة بس</small></h4><div id="stMeta"></div></div></div>`;
const panel=document.getElementById("panel");const firstCard=panel.querySelector(".card");
if(firstCard)panel.insertBefore(card,firstCard);else panel.appendChild(card);
const $$=id=>document.getElementById(id);

/* ---------- ranges ---------- */
function range(){const t=new Date();t.setHours(0,0,0,0);let f,to=t;
  if(R==="0")f=t;else if(R==="1"){f=addD(t,-1);to=f}else if(R==="7")f=addD(t,-6);else if(R==="30")f=addD(t,-29);else if(R==="m")f=new Date(t.getFullYear(),t.getMonth(),1);
  else{f=new Date($$("stFrom").value||ymd(addD(t,-6)));to=new Date($$("stTo").value||ymd(t))}
  const days=Math.round((to-f)/864e5)+1;return{f:ymd(f),t:ymd(to),pf:ymd(addD(f,-days)),pt:ymd(addD(f,-1)),days}}
$$("stChips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;R=b.dataset.r;document.querySelectorAll("#stChips button").forEach(x=>x.classList.toggle("on",x===b));
  $$("stRange").classList.toggle("on",R==="c");if(R!=="c")load()});
$$("stGo").onclick=()=>load();
{const t=new Date();$$("stTo").value=ymd(t);$$("stFrom").value=ymd(addD(t,-6))}

/* ---------- load ---------- */
async function rpc(fn,args){const r=await SB.rpc(fn,Object.assign({p_pass:PASS},args||{}));if(r.error){if(r.error.code==="PGRST202"||new RegExp(fn).test(r.error.message||"")){MISSING=true}throw r.error}return r.data}
async function load(){if(MISSING)return;const g=range();FROM=g.f;TO=g.t;$$("stSub").textContent="⏳ بيحمّل…";
  try{const [a,b,fl]=await Promise.all([rpc("admin_stats",{p_from:g.f,p_to:g.t}),rpc("admin_stats",{p_from:g.pf,p_to:g.pt}),rpc("admin_stats_flags")]);
    DATA=a;PREV=b;FLAGS={};(fl||[]).forEach(x=>FLAGS[x.id]=x);draw();tagOrders();drawFlags(fl||[]);
    $$("stSub").textContent=`من ${fmtD(g.f)} لـ ${fmtD(g.t)} · مقارنة بالـ${AR(g.days)} ${g.days>1?"أيام":"يوم"} اللي قبلها${a.raw?"":" · الزوار هنا تقريبي (ملخصات يومية)"}`;}
  catch(e){if(MISSING){card.hidden=true;return}$$("stSub").textContent="ماقدرناش نجيب الإحصائيات ("+((e.message||"")+"").slice(0,60)+")"}
  health();live();meta();tour();}
const fmtD=s=>new Date(s+"T00:00").toLocaleDateString("ar-EG",{day:"numeric",month:"short"});
function delta(a,b){if(!b&&!a)return'<span class="st-d eq">—</span>';if(!b)return'<span class="st-d up">جديد</span>';const p=Math.round((a-b)/b*100);return`<span class="st-d ${p>0?"up":p<0?"dn":"eq"}">${p>0?"▲":p<0?"▼":"="} ${AR(Math.abs(p))}٪</span>`}

/* ---------- draw ---------- */
function draw(){const k=DATA.kpi,p=PREV.kpi;
  const conv=PCT(k.approved,k.visitors),pconv=PCT(p.approved,p.visitors);
  const tiles=[["زوار فريدين",N(k.visitors),delta(k.visitors,p.visitors)],["زيارات",N(k.sessions),delta(k.sessions,p.sessions)],
    ["شافوا تصميم",N(k.viewers),delta(k.viewers,p.viewers)],["تحويل زائر ← عميل",AR(conv)+"٪",delta(conv,pconv)],
    ["مبيعات مؤكدة",N(k.sales)+" ج",delta(k.sales,p.sales)],["طلبات مقبولة",N(k.approved),delta(k.approved,p.approved)],
    ["طلبات مستنية / مرفوضة",`<span style="font-size:1.05rem">${AR(k.pending)} مستنية · ${AR(k.rejected)} مرفوضة</span>`,""],["المقبول: مجهز / بنفسها",`<span style="font-size:1.05rem">${AR(k.prep_approved)} مجهز · ${AR(k.approved-k.prep_approved)} بنفسها</span>`,""]];
  $$("stK").innerHTML=tiles.map(t=>`<div><p>${t[0]}</p><b>${t[1]}</b>${t[2]}</div>`).join("")+(k.approved_no_amount?`<div style="grid-column:1/-1;background:#fff4e0"><p style="color:#8a5a00">ℹ️ ${AR(k.approved_no_amount)} طلب مقبول قديم (قبل خانة المبلغ) مش محسوب في المبيعات لأن مبلغه مش متسجل</p></div>`:"")+(k.excluded?`<div style="grid-column:1/-1;background:#f3f3f3"><p>🚫 ${AR(k.excluded)} طلب مستبعد من الأرقام دي</p></div>`:"");
  chart();funnel();sources();designs();devices();}

function chart(){const d=DATA.daily||[],box=$$("stChart"),W=Math.max(box.clientWidth||320,260),Hh=170,pad=26;
  const val=x=>METRIC==="v"?x.v:METRIC==="o"?x.o:x.s;const mx=Math.max(1,...d.map(val));
  const step=d.length>1?(W-pad*2)/(d.length-1):0,bw=Math.max(3,Math.min(22,(W-pad*2)/Math.max(d.length,1)*.6));
  const X=i=>d.length>1?pad+i*step:W/2,Y=v=>Hh-24-(v/mx)*(Hh-44);
  let s=`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="رسم الزيارات والمبيعات"><line x1="${pad}" y1="${Hh-24}" x2="${W-pad}" y2="${Hh-24}" stroke="#e2cfc4"/>`;
  if(METRIC==="v")s+=`<polyline fill="none" stroke="#a3374e" stroke-width="2.5" stroke-linejoin="round" points="${d.map((x,i)=>X(i)+","+Y(val(x))).join(" ")}"/>`+d.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(val(x))}" r="${d.length>40?1.5:3}" fill="#a3374e"/>`).join("");
  else s+=d.map((x,i)=>`<rect x="${X(i)-bw/2}" y="${Y(val(x))}" width="${bw}" height="${Hh-24-Y(val(x))}" rx="3" fill="${METRIC==="s"?"#c79a4b":"#a3374e"}"/>`).join("");
  const lab=[0,Math.floor((d.length-1)/2),d.length-1].filter((v,i,a)=>d[v]&&a.indexOf(v)===i);
  s+=lab.map(i=>`<text x="${X(i)}" y="${Hh-6}" font-size="11" fill="#8a6b6f" text-anchor="middle">${fmtD(d[i].d)}</text>`).join("");
  s+=`<text x="${W-pad}" y="12" font-size="11" fill="#8a6b6f" text-anchor="end">${N(mx)}</text></svg><div class="st-tip" id="stTip" hidden></div>`;box.innerHTML=s;
  const svg=box.querySelector("svg"),tip=$$("stTip");
  const show=ev=>{const r=svg.getBoundingClientRect(),x=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left;const i=Math.max(0,Math.min(d.length-1,Math.round(((x/r.width*W)-pad)/(step||1))));if(!d[i])return;
    tip.hidden=false;tip.style.left=(X(i)/W*100)+"%";tip.textContent=`${fmtD(d[i].d)} · ${N(d[i].v)} زائر · ${AR(d[i].o)} طلب · ${N(d[i].s)} ج`};
  svg.addEventListener("click",show);svg.addEventListener("touchstart",show,{passive:true});svg.addEventListener("mousemove",show);svg.addEventListener("mouseleave",()=>tip.hidden=true);}
$$("stMet").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;METRIC=b.dataset.m;document.querySelectorAll("#stMet button").forEach(x=>x.classList.toggle("on",x===b));if(DATA)chart()});
addEventListener("resize",()=>{if(DATA)chart()});

const FSELF=[["visit","دخلوا الموقع"],["view","شافوا تصميم"],["start","بدأوا يصمموا"],["pay","وصلوا للدفع"],["order","بعتوا الطلب بالإيصال"],["approved","اتقبل الطلب"]];
const FPREP=[["visit","فتحوا لينك الدفع"],["pay","وصلوا للدفع"],["order","رفعوا الإيصال"],["approved","اتقبل الطلب"]];
function funnel(){const steps=FTAB==="self"?FSELF:FPREP,v=DATA.funnel[FTAB]||[],top=Math.max(1,v[0]||0);
  $$("stFunnel").innerHTML=steps.map((s,i)=>{const n=+v[i]||0,prev=i?(+v[i-1]||0):0,drop=i&&prev?Math.round((prev-n)/prev*100):0;
    const click=["visit","view","start","pay"].includes(s[0]);
    return`<div class="st-row${click?" c":""}" data-st="${s[0]}"><span>${s[1]}</span><div class="bar${i>=4||(FTAB==="prep"&&i>=2)?" g":""}"><i style="width:${Math.max(n?2:0,n/top*100)}%"></i></div><span class="n">${N(n)}${i?`<small>${drop>0?"−"+AR(drop)+"٪ خرجوا":""}</small>`:""}</span></div>`}).join("")
    +`<p class="st-sub">كل مرحلة بتتحسب للي عدّى بيها فعلًا بس. «رفعوا الإيصال» و«اتقبل» من الطلبات نفسها.${FTAB==="self"?" دوسي على أي مرحلة تشوفي الزوار اللي وقفوا عندها.":""}</p>`;
  const worst=FTAB==="self"?[1,2,3,4].map(i=>({i,d:(v[i-1]||0)-(v[i]||0),p:v[i-1]?((v[i-1]-v[i])/v[i-1]):0})).filter(x=>x.d>0).sort((a,b)=>b.p-a.p)[0]:null;
  if(FTAB==="self"&&+v[3]>0){
 const paid=+v[5]||0,ordered=+v[4]||0,reached=+v[3];
 const summary=document.createElement("p");summary.className="st-sub";summary.style.cssText="padding:12px;border-radius:14px;background:#f8f1e9";
 summary.textContent="من "+AR(reached)+" وصلوا للدفع، "+AR(ordered)+" بعتوا الطلب و"+AR(paid)+" اتقبلوا."+(ordered<=reached?" نسبة إرسال الطلب للدفع "+AR(Math.round(100*ordered/reached))+"٪.":"")+" الفرق بين الأعداد مش دليل على سبب الخروج. راجعي الطلبات قيد المراجعة قبل تقييم المبيعات.";
 $("stFunnel").append(summary)}
 if(worst)$("stFunnel").insertAdjacentHTML("beforeend",`<p class="st-sub" style="color:#9b1c1c">أكبر انخفاض نسبي قبل إرسال الطلب بين «${FSELF[worst.i-1][1]}» و«${FSELF[worst.i][1]}» (${AR(Math.round(worst.p*100))}٪)</p>`);}
$$("stFt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;FTAB=b.dataset.f;document.querySelectorAll("#stFt button").forEach(x=>x.classList.toggle("on",x===b));if(DATA)funnel()});
$$("stFunnel").addEventListener("click",e=>{const r=e.target.closest(".st-row.c");if(!r)return;stage(r.dataset.st,FTAB==="prep")});
$$("stOutA").onclick=()=>stage("start",false,"بدأوا يصمموا وخرجوا قبل الدفع");
$$("stOutB").onclick=()=>stage("pay_no_order",false,"وصلوا للدفع ومارفعوش إيصال");

function sources(){const s=DATA.sources||[],camps=DATA.campaigns||[],oads=DATA.order_ads||[];
  let h=`<tr><th>المصدر</th><th>زوار</th><th>دفع</th><th>طلبات</th><th>مقبول</th><th>مبيعات</th><th>تحويل</th></tr>`;
  s.forEach(x=>{h+=`<tr data-s="${esc(x.src)}" style="cursor:pointer"><td>${SRC[x.src]||esc(x.src)} ${SRCOPEN===x.src?"▾":"▸"}</td><td class="n">${N(x.v)}</td><td class="n">${N(x.p)}</td><td class="n">${N(x.o)}</td><td class="n">${N(x.a)}</td><td class="n">${N(x.s)}</td><td class="n">${x.v?AR(PCT(x.a,x.v))+"٪":"—"}</td></tr>`;
    if(SRCOPEN===x.src){const c=camps.filter(y=>y.src===x.src),o=oads.filter(y=>y.src===x.src);
      if(!c.length&&!o.length)h+=`<tr class="st-sub2"><td colspan="7">مفيش بيانات حملة أو إعلان للمصدر ده${/ads/.test(x.src)?" (الإعلانات الحالية من غير UTM)":""}</td></tr>`;
      c.forEach(y=>h+=`<tr class="st-sub2"><td>${esc(y.camp||"—")}${y.ad?" · "+esc(y.ad):""}</td><td class="n">${N(y.v)}</td><td class="n">${N(y.p)}</td><td colspan="4"></td></tr>`);
      o.forEach(y=>h+=`<tr class="st-sub2"><td>🧾 ${esc(y.camp||"حملة؟")}${y.ad?" · إعلان "+esc(y.ad):""}</td><td></td><td></td><td class="n">${N(y.o)}</td><td class="n">${N(y.a)}</td><td class="n">${N(y.s)}</td><td></td></tr>`)}});
  $$("stSrc").innerHTML=s.length?h:`<tr><td style="padding:10px;color:#8a6b6f">لسه مفيش بيانات في الفترة دي</td></tr>`;
  $$("stUtm").innerHTML=`للحملات الجاية: حطي في إعدادات الإعلان (URL parameters) السطر ده عشان يتفرق إنستجرام عن فيسبوك ويظهر اسم الحملة والإعلان:<br><code dir="ltr" style="font-size:.72rem;word-break:break-all">utm_source={{site_source_name}}&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&campaign_id={{campaign.id}}&adset_id={{adset.id}}&ad_id={{ad.id}}</code>`;}
$$("stSrc").addEventListener("click",e=>{const r=e.target.closest("tr[data-s]");if(!r)return;SRCOPEN=SRCOPEN===r.dataset.s?null:r.dataset.s;sources()});

const fhCatalog={"blp":["blush-promise","Blush Promise"],"aib":["amore-in-bloom","Amore in Bloom"],"hsh":["rose-keepsake","Rose Keepsake"],"vlt":["velvet-letter","Velvet Letter"],"xqbh1yg":["lace-veil","Lace Veil"],"rvl":["rose-veil","Rose Veil"],"ivs":["ivory-sonata","Ivory Sonata"],"lav":["lavender-vows","Lavender Vows"],"smn":["sage-moon","Sage Moon"],"xuvqh22":["blush-garden","Blush Garden"],"rlc":["royal-lace","Royal Lace"],"mbx":["the-music-box","The Music Box"],"ghv":["golden-harvest","Golden Harvest"],"ica":["ivory-calla","Ivory Calla"],"hop":["heart-of-pearl","Heart of Pearl"],"llt":["the-lace-letter","The Lace Letter"],"bsw":["blush-swan","Blush Swan"],"yqt":["ruby-velvet","Ruby Velvet"],"tsn":["terracotta-sunset","Terracotta Sunset"],"ilr":["ivory-lace-royal","Ivory Lace Royal"],"pgt":["palace-gate","Palace Gate"],"sgm":["sage-meadow","Sage Meadow"],"sgp":["sage-amp-peony","Sage & Peony"],"bbl":["burgundy-bloom","Burgundy Bloom"],"snd":["sunset-doors","Sunset Doors"],"swp":["swan-palace","Swan Palace"],"enp":["enchanted-palace","Enchanted Palace"],"olg":["olive-grove","Olive Grove"],"sga":["sage-arch","Sage Arch"],"gdc":["golden-calla","Golden Calla"],"azl":["azure-lake","Azure Lake"],"ilt":["ivory-lantern","Ivory Lantern"],"pls":["pearl-amp-silk","Pearl & Silk"],"bhy":["blue-hydrangea","Blue Hydrangea"],"uws":["the-unwritten-story","The Unwritten Story"],"bgd":["blushing-garden","Blushing Garden"],"olv":["olive-lace","Olive Lace"],"brd":["bordeaux","Bordeaux"],"gld":["golden-scroll","Golden Scroll"],"ivy":["ivory-lily","Ivory Lily"],"swn":["once-upon-a-time","Once Upon a Time"],"bab":["rose-gate","Rose Gate"],"royal":["rose-palace","Rose Palace"],"garden":["rose-garden","Rose Garden"],"velvet":["royal-velvet","Royal Velvet"],"fyk":["satin-bow","Satin Bow"]};
function fhRank(){
 const root=$$("fhRank");if(!root)return;
 const records=(DATA.designs||[]).map(x=>{
 const item=Object.entries(fhCatalog).find(([k,v])=>[k,...v].includes(x.tpl));
 return item?{id:item[1][0],name:item[1][1],count:Number(x.a)||0}:null
 }).filter(x=>x&&x.count>0).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name));
 const top=records.filter((x,i)=>records.findIndex(y=>y.id===x.id)===i).slice(0,4);
 const title=document.createElement("b");title.textContent="الأكثر طلبًا · الطلبات المقبولة في الفترة المختارة";root.replaceChildren(title);
 if(!top.length){root.append(" — لسه مفيش مبيعات مؤكدة لتصميمات الكتالوج");return}
 const ol=document.createElement("ol");top.forEach(x=>{const li=document.createElement("li");li.textContent=x.name+" · "+N(x.count);ol.appendChild(li)});root.append(ol);
 const link=document.createElement("a");link.href="/?picks="+top.map(x=>x.id).join(",")+"#designs";link.textContent="افتحي مجموعة التصميمات من غير أرقام المبيعات";link.target="_blank";link.rel="noopener";root.append(link);
 const btn=document.createElement("button");btn.type="button";btn.textContent="نسخ ترتيب التصميمات للنشر";btn.style.cssText="display:block;margin-top:10px;padding:10px;border-radius:18px;background:#662337;color:white";btn.onclick=async()=>{const v=JSON.stringify({from:range().f,to:range().t,ids:top.map(x=>x.id)});try{await navigator.clipboard.writeText(v);btn.textContent="اتنسخ الترتيب من غير بيانات عملاء"}catch{prompt("انسخي الترتيب",v)}};root.append(btn)
}
function designs(){fhRank();const d=(DATA.designs||[]).slice().sort((a,b)=>DSORT==="conv"?(PCT(b.a,b.views)-PCT(a.a,a.views)):(+b[DSORT]||0)-(+a[DSORT]||0));
  const cols=[["tpl","التصميم"],["views","شافوه"],["starts","بدأوا"],["pays","وصلوا للدفع"],["a","اتباع"],["s","مبيعات"],["conv","تحويل"]];
  $$("stDes").innerHTML=`<tr>${cols.map(c=>`<th data-k="${c[0]}"${DSORT===c[0]?' class="on"':""}>${c[1]}</th>`).join("")}</tr>`+
    (d.length?d.map(x=>`<tr><td>${esc(x.tpl)}</td><td class="n">${N(x.views)}</td><td class="n">${N(x.starts)}</td><td class="n">${N(x.pays)}</td><td class="n">${N(x.a)}</td><td class="n">${N(x.s)}</td><td class="n">${x.views?AR(PCT(x.a,x.views))+"٪":"—"}</td></tr>`).join("")
     :`<tr><td colspan="7" style="padding:10px;color:#8a6b6f">لسه مفيش بيانات في الفترة دي</td></tr>`);}
$$("stDes").addEventListener("click",e=>{const th=e.target.closest("th");if(!th||th.dataset.k==="tpl")return;DSORT=th.dataset.k;designs()});

function bars(list,lab,top){const m=Math.max(1,...list.map(x=>+x.v||0));return list.slice(0,top||8).map(x=>`<div class="st-row"><span>${esc(lab(x.k))}</span><div class="bar"><i style="width:${(+x.v||0)/m*100}%"></i></div><span class="n">${N(x.v)}</span></div>`).join("")||`<p class="st-sub">لسه مفيش بيانات</p>`}
function devices(){$$("stDev").innerHTML=`<p class="st-sub" style="margin:0 0 2px">الأجهزة</p>${bars(DATA.devices||[],k=>DEV[k]||k)}<p class="st-sub" style="margin:10px 0 2px">المتصفحات</p>${bars(DATA.browsers||[],k=>BR[k]||k)}<p class="st-sub" style="margin:10px 0 2px">الدول</p>${bars(DATA.countries||[],k=>{if(k==="??")return"غير معروف";try{return new Intl.DisplayNames(["ar"],{type:"region"}).of(k)||k}catch(e){return k}},10)}`}

/* ---------- sheets: stage list, journey, live ---------- */
function sheet(title,html){let s=$$("stSheet");if(!s){s=document.createElement("div");s.id="stSheet";s.className="st-sheet";document.body.appendChild(s);s.addEventListener("click",e=>{if(e.target===s||e.target.closest("[data-close]"))s.remove()})}
  s.innerHTML=`<div role="dialog" aria-label="${esc(title)}"><h5>${esc(title)}<button type="button" data-close aria-label="قفل">✕</button></h5><div id="stSheetB">${html}</div></div>`;return s}
const vcard=x=>`<div class="st-v" data-vid="${esc(x.vid)}"><b>زائر ${esc(String(x.vid).slice(0,6))}</b> · ${SRC[x.src]||esc(x.src||"")} · ${DEV[x.dev]||esc(x.dev||"")}${x.cc?" · "+esc(x.cc):""}<br>
  ${x.top?"آخر خطوة: "+(STEP[x.top]||x.top):x.step?"دلوقتي: "+(STEP[x.step]||x.step):""}${x.tpl?" · "+esc(x.tpl):""}${x.page?" · "+(PAGE[x.page]||x.page):""}<br><small style="color:#8a6b6f">${x.last?"آخر نشاط "+ago(x.last):""}${x.ordered?" · 🧾 بعت طلب":""}</small></div>`;
async function stage(st,prep,title){const s=sheet(title||("وقفوا عند: "+(STEP[st]||st)),"⏳ بيحمّل…");
  try{const l=await rpc("admin_stats_stage",{p_from:FROM,p_to:TO,p_stage:st,p_prep:!!prep});
    $$("stSheetB").innerHTML=l.length?`<p class="st-sub" style="margin-top:0">${N(l.length)} زائر (مجهولين) · دوسي على أي واحد تشوفي رحلته</p>`+l.map(vcard).join(""):"<p>مفيش زوار هنا في الفترة دي</p>"}
  catch(e){$$("stSheetB").textContent="حصلت مشكلة، جربي تاني"}
  s.onclick=e=>{const v=e.target.closest(".st-v");if(v)journey(v.dataset.vid);else if(e.target===s||e.target.closest("[data-close]"))s.remove()}}
async function journey(vid){sheet("رحلة زائر "+String(vid).slice(0,6),"⏳ بيحمّل…");
  try{const j=await rpc("admin_stats_journey",{p_vid:vid});const e=j.events||[];
    let h=e.length?`<p class="st-sub" style="margin-top:0">${SRC[e[0].src]||e[0].src}${e[0].camp?" · "+esc(e[0].camp):""}${e[0].ad?" · إعلان "+esc(e[0].ad):""} · ${DEV[e[0].dev]||""} · ${BR[e[0].br]||""}${e[0].cc?" · "+esc(e[0].cc):""}</p><div class="st-tl">`+
      e.map(x=>`<div><b>${STEP[x.k]||x.k}</b>${x.t?" · "+esc(x.t):""}${x.k==="err"?" · "+esc(x.i||""):x.k==="tour"?" · "+esc((({start:"بدأت",st:"",skip:"تخطت عند",done:"خلصت",back:"رجعت من"})[(x.i||"").split(":")[0]]||"")+" "+(TSTEP[(x.i||"").split(":")[1]]||(x.i||"").split(":")[1]||"")):""}<br><small>${fmtT(x.at)} · ${PAGE[x.p]||x.p||""}</small></div>`).join("")+`</div>`:"<p>مفيش خطوات متسجلة</p>";
    (j.orders||[]).forEach(o=>h+=`<p style="margin:10px 0 0;font-size:.86rem">🧾 طلب F-${o.id} · ${o.status==="approved"?"✅ اتقبل":o.status==="rejected"?"❌ اترفض":"⏳ مستني"}${o.prep?" · مجهز":""} · ${fmtT(o.at)}</p>`);
    $$("stSheetB").innerHTML=h}catch(e){$$("stSheetB").textContent="حصلت مشكلة، جربي تاني"}}
let liveT=null;
async function live(open){try{const l=await rpc("admin_stats_live");$$("stLiveN").textContent=l.length?AR(l.length)+" على الموقع دلوقتي":"مفيش حد دلوقتي";
    if(open||$$("stSheet")&&$$("stSheet").dataset.live){const s=sheet("🟢 على الموقع دلوقتي",l.length?`<p class="st-sub" style="margin-top:0">آخر ٥ دقايق · بيتحدث كل ٣٠ ثانية</p>`+l.map(vcard).join(""):"<p>مفيش زوار دلوقتي</p>");s.dataset.live="1";
      s.onclick=e=>{const v=e.target.closest(".st-v");if(v){delete s.dataset.live;journey(v.dataset.vid)}else if(e.target===s||e.target.closest("[data-close]"))s.remove()}}}
  catch(e){$$("stLiveN").textContent="—"}}
$$("stLive").onclick=()=>live(true);


/* ---------- Meta spend (read-only; shows nothing invented) ---------- */
async function tour(){const box=$$("stTour");if(!box)return;try{const q=await SB.rpc("admin_tour",{p_pass:PASS,p_from:FROM,p_to:TO});if(q.error)throw q.error;const t=q.data;
  const st=+t.started||0,w=t.with_tour||{},o=t.without_tour||{},rw=PCT(+w.bought||0,+w.n||0),ro=PCT(+o.bought||0,+o.n||0);
  if(!st){box.innerHTML='<p class="st-sub">لسه مفيش حد استخدم الجولة في الفترة دي.</p>';return}
  const steps=(t.steps||[]).filter(x=>x.s!=="x");const hard=steps.slice().sort((a,b)=>((+b.skips||0)+(+b.exits||0))-((+a.skips||0)+(+a.exits||0))||(+b.sec||0)-(+a.sec||0))[0];
  box.innerHTML=`<div class="st-k"><div><p>استخدموا الجولة</p><b>${AR(st)}</b><span class="st-d eq">${AR(+t.auto||0)} تلقائي · ${AR(+t.manual||0)} من الزرار</span></div>
   <div><p>كمّلوها للآخر</p><b>${AR(+t.completed||0)}</b><span class="st-d eq">${AR(PCT(+t.completed||0,st))}٪</span></div>
   <div><p>تخطوها</p><b>${AR(+t.skipped||0)}</b><span class="st-d eq">${AR(PCT(+t.skipped||0,st))}٪</span></div>
   <div><p>أصعب خطوة</p><b style="font-size:1rem">${hard?esc(TSTEP[hard.s]||hard.s):"—"}</b>${hard?`<span class="st-d eq">${AR(+hard.skips||0)} تخطي · ${AR(+hard.exits||0)} وقفوا</span>`:""}</div>
   <div style="grid-column:1/-1;background:#f6f1ea"><p>نسبة الشراء (طلبات مقبولة فعلًا): مع الجولة <b style="display:inline;font-size:1rem">${AR(rw)}٪</b> (${AR(+w.bought||0)} من ${AR(+w.n||0)}) · من غيرها <b style="display:inline;font-size:1rem">${AR(ro)}٪</b> (${AR(+o.bought||0)} من ${AR(+o.n||0)})</p></div></div>
   <div class="st-scroll" style="margin-top:8px"><table class="st-t"><tr><th>الخطوة</th><th>وصلوا</th><th>تخطوا هنا</th><th>وقفوا هنا</th><th>الوقت (متوسط)</th></tr>${steps.map(x=>`<tr><td>${esc(TSTEP[x.s]||x.s)}</td><td class="n">${AR(+x.reached||0)}</td><td class="n">${AR(+x.skips||0)}</td><td class="n">${AR(+x.exits||0)}</td><td class="n">${x.sec!=null?AR(x.sec)+" ث":"—"}</td></tr>`).join("")}</table></div>
   <p class="st-sub">المقارنة مؤشر مش دليل: اللي بيكمّلوا الجولة غالبًا مهتمين أكتر من الأول. الأرقام من الزوار اللي بيتسجلوا في الإحصائيات بس، حسب اختيارات الخصوصية.</p>`}
  catch(e){box.innerHTML='<p class="st-sub">مش متاح دلوقتي</p>'}}
async function meta(){const box=$$("stMeta");try{const m=await rpc("admin_meta",{p_from:FROM,p_to:TO});
  const ads=(DATA&&DATA.sources||[]).filter(x=>/ads$/.test(x.src)&&x.src!=="google_ads"),aA=ads.reduce((a,x)=>a+(+x.a||0),0),aS=ads.reduce((a,x)=>a+(+x.s||0),0);
  if(!m.configured){box.innerHTML=`<p class="st-sub" style="font-size:.84rem;line-height:1.8">لسه مش متوصل. أول ما تحطي توكن القراءة <code>meta_ads_read_token</code> في Vault، اكتبي رقم حساب الإعلانات هنا وفعّليه. الأرقام بتتحدث كل ٦ ساعات، ومفيش أي تعديل على الحملات.</p>
    <div class="st-range on"><input id="stAct" dir="ltr" placeholder="act_123456789" value="${esc(m.ad_account||"")}"><button type="button" class="btn p" id="stActGo" style="flex:none;margin:0;padding:9px 14px">تفعيل</button></div>`;
    $$("stActGo").onclick=async()=>{const v=$$("stAct").value.trim();if(!/^act_\d{5,25}$/.test(v)){alert("اكتبي الرقم بالشكل act_123456789");return}
      try{await rpc("admin_meta_config",{p_ad_account:v,p_enabled:true});toast("✅ اتفعّل. أول أرقام هتظهر خلال ساعة");meta()}catch(e){alert("ماتسجلش")}};return}
  if(!m.has_data){box.innerHTML=`<p class="st-sub">متوصل بحساب ${esc(m.ad_account)}. ${m.error?"⚠️ آخر محاولة: "+esc(m.error):"مستنيين أول بيانات من ميتا (بتتحدث كل ٦ ساعات)."}</p>`;return}
  const sp=+m.spend||0;
  box.innerHTML=`<div class="st-k"><div><p>الإنفاق</p><b>${N(sp)} ج</b></div><div><p>مبيعات فعلية من الإعلانات</p><b>${N(aS)} ج</b><span class="st-d eq">${AR(aA)} طلب مقبول</span></div>
   <div><p>تكلفة الشراء الفعلية</p><b>${aA?N(sp/aA)+" ج":"—"}</b></div><div><p>ROAS فعلي</p><b>${sp?AR((aS/sp).toFixed(2)):"—"}</b></div>
   <div style="grid-column:1/-1;background:#f3f3f3"><p>حسب ميتا (منسوب، مش فعلي): ${N(m.meta_purchases)} شراء · ${N(m.meta_value)} ج · ROAS ${sp?AR(((+m.meta_value||0)/sp).toFixed(2)):"—"}</p></div></div>
   <div class="st-scroll" style="margin-top:8px"><table class="st-t"><tr><th>الحملة</th><th>إنفاق</th><th>شراء (ميتا)</th><th>مقبول فعلي*</th></tr>${(m.campaigns||[]).map(c=>`<tr><td>${esc(c.name||c.id)}</td><td class="n">${N(c.spend)}</td><td class="n">${N(c.meta_purchases)}</td><td class="n">${N(c.actual_orders)}</td></tr>`).join("")}</table></div>
   <p class="st-sub">* الطلبات الفعلية بتترِبط بالحملة لما يكون اللينك فيه UTM بالـcampaign_id. «حسب ميتا» هو اللي ميتا بتنسبه لنفسها، وممكن يختلف عن الفعلي.${m.error?" ⚠️ آخر تحديث فشل: "+esc(m.error):""}</p>`}
  catch(e){box.innerHTML='<p class="st-sub">مش متاح دلوقتي</p>'}}
/* ---------- alerts + database size ---------- */
async function health(){try{const h=await rpc("admin_stats_health");const a=[];
    const used=h.db_bytes/h.db_limit;const mb=x=>AR(Math.round(x/1048576))+" MB";
    $$("stDb").innerHTML=`<div class="st-meter"><i style="width:${Math.min(100,used*100)}%;background:${used>.85?"#b42318":used>.7?"#c77c00":"#1e7a3b"}"></i></div><p class="st-sub" style="margin:0">${mb(h.db_bytes)} من ${mb(h.db_limit)} (الباقة المجانية) · أكبر الجداول: ${(h.tables||[]).slice(0,4).map(t=>esc(t.t)+" "+mb(t.b)).join("، ")}</p>`;
    try{const q=await SB.rpc("admin_storage_health",{p_pass:PASS});if(q.error)throw q.error;const sh=q.data;const su=sh.total/sh.limit;
      $$("stDb").insertAdjacentHTML("beforeend",`<div class="st-meter" style="margin-top:8px"><i style="width:${Math.min(100,su*100)}%;background:${su>.85?"#b42318":su>.7?"#c77c00":"#1e7a3b"}"></i></div><p class="st-sub" style="margin:0">📁 الملفات (صور وأغاني وفيديو): ${mb(sh.total)} من ${mb(sh.limit)} · زاد ${mb(sh.added_7d)} آخر ٧ أيام · ${(sh.buckets||[]).slice(0,4).map(b=>esc(b.b)+" "+mb(b.bytes)).join("، ")}<br>🧾 الإيصالات جوه قاعدة البيانات: ${mb(sh.receipts_in_db)}<br>📶 التحميل من Supabase (Egress): الحد المجاني ٥ جيجا عادي + ٥ جيجا كاش في الشهر، ولو قربنا Supabase بتبعت إيميل وفترة سماح قبل أي إيقاف. بيبان بس في <a href="https://supabase.com/dashboard/org/_/usage#egress" target="_blank" rel="noopener">صفحة Usage</a>، بصّي عليها أول كل شهر.</p>`);
      if(su>.85)a.push(["d","📁 مساحة الملفات قربت تتملي ("+AR(Math.round(su*100))+"٪)."]);else if(su>.7)a.push(["w","📁 مساحة الملفات وصلت "+AR(Math.round(su*100))+"٪ من المجانية."]);
      const wk=sh.added_7d/sh.limit;if(wk>.1)a.push(["w","📁 الملفات زادت "+AR(Math.round(wk*100))+"٪ من المساحة المجانية في أسبوع واحد."]);
      if(sh.receipts_in_db/h.db_limit>.5)a.push(["w","🧾 الإيصالات بقت أكتر من نص مساحة قاعدة البيانات. وقت نقلها لمساحة الملفات."]);}catch(e){}
    if(used>.85)a.push(["d","🗄️ قاعدة البيانات قربت تتملي ("+AR(Math.round(used*100))+"٪). محتاجين نفضّي مساحة قبل ما الموقع يقف."]);
    else if(used>.7)a.push(["w","🗄️ قاعدة البيانات وصلت "+AR(Math.round(used*100))+"٪ من المساحة المجانية."]);
    const hr=new Date().getHours();
    if(!h.events_1h&&h.events_prev_day_same_hour>=5&&hr>=10)a.push(["w","📉 مفيش زيارات متسجلة آخر ساعة، مع إن امبارح في نفس الوقت كان فيه "+AR(h.events_prev_day_same_hour)+". اتأكدي إن الموقع والإعلانات شغالين."]);
    if(h.payers_24h>=8&&!h.orders_24h)a.push(["w","💳 "+AR(h.payers_24h)+" وصلوا للدفع آخر ٢٤ ساعة ومفيش ولا طلب. ممكن يكون فيه مشكلة في رفع الإيصال."]);
    const er=h.errors_24h||{},en=Object.values(er).reduce((x,y)=>x+y,0);if(en>=3)a.push(["w","⚠️ "+AR(en)+" مشكلة ظهرت للعملاء آخر ٢٤ ساعة وهما بيبعتوا الطلب ("+Object.keys(er).map(esc).join("، ")+")."]);
    if(h.pending_over_24h)a.push(["w","⏳ "+AR(h.pending_over_24h)+" طلب مستني موافقتك من أكتر من ٢٤ ساعة."]);
    if(h.meta_failed)a.push(["d","📣 "+AR(h.meta_failed)+" عملية شراء ماوصلتش لميتا آخر ٧ أيام."]);
    $$("stAlerts").innerHTML=a.map(x=>`<div class="st-alert ${x[0]}">${x[1]}</div>`).join("")}catch(e){}}

/* ---------- excluding orders ---------- */
function drawFlags(fl){$$("stFlags").innerHTML=fl.length?fl.map(x=>`<div class="st-row"><span>F-${x.id}</span><span style="font-size:.8rem">${esc(x.reason)}<br><small style="color:#8a6b6f">${esc(x.slug||"")} · ${fmtT(x.at)}</small></span><button type="button" class="btn g" data-inc="${x.id}" style="margin:0;padding:8px 10px;font-size:.8rem">↩️ رجّعيه</button></div>`).join(""):`<p class="st-sub">مفيش طلبات مستبعدة. من كارت أي طلب تحت دوسي «🚫 استبعاد من الإحصائيات».</p>`}
$$("stFlags").addEventListener("click",async e=>{const b=e.target.closest("[data-inc]");if(!b)return;try{await rpc("admin_stats_include",{p_order:+b.dataset.inc});toast("✅ رجع للإحصائيات");load()}catch(x){alert("حصلت مشكلة")}});
function tagOrders(){document.querySelectorAll("#orders .ord").forEach(o=>{const no=o.querySelector(".no");if(!no)return;const id=+no.textContent.replace(/\D/g,"");if(!id)return;
    let t=o.querySelector(".st-xtag");if(FLAGS[id]){if(!t){t=document.createElement("span");t.className="tag st-xtag";no.after(t)}t.textContent="🚫 مستبعد: "+FLAGS[id].reason}else if(t)t.remove();
    if(o.querySelector(".st-xbtn"))return;const b=document.createElement("button");b.type="button";b.className="btn g st-xbtn";b.style.cssText="margin-top:8px;width:100%;padding:9px;font-size:.84rem";
    b.onclick=async()=>{if(FLAGS[id]){if(!confirm("ترجّعي الطلب ده للإحصائيات؟"))return;try{await rpc("admin_stats_include",{p_order:id});toast("✅ رجع للإحصائيات");load()}catch(x){alert("حصلت مشكلة")}return}
      const r=prompt("سبب الاستبعاد (مثلًا: طلب تجريبي، مكرر لنفس العروسة):","طلب مكرر");if(!r||r.trim().length<2)return;
      try{await rpc("admin_stats_exclude",{p_order:id,p_reason:r.trim()});toast("🚫 اتشال من الإحصائيات بس (الطلب زي ما هو)");load()}catch(x){alert("حصلت مشكلة")}};
    o.appendChild(b);b.textContent=FLAGS[id]?"↩️ رجّعيه للإحصائيات":"🚫 استبعاد من الإحصائيات";});
  document.querySelectorAll("#orders .st-xbtn").forEach(b=>{const o=b.closest(".ord"),id=+(o.querySelector(".no")||{textContent:""}).textContent.replace(/\D/g,"");b.textContent=FLAGS[id]?"↩️ رجّعيه للإحصائيات":"🚫 استبعاد من الإحصائيات"})}
new MutationObserver(tagOrders).observe(document.getElementById("orders"),{childList:true});

/* ---------- export (CSV, opens in Excel) ---------- */
function csv(name,rows){const body="﻿"+rows.map(r=>r.map(v=>{v=String(v==null?"":v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(",")).join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([body],{type:"text/csv;charset=utf-8"}));a.download=`farhetna-${name}-${FROM}_${TO}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
card.addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b||!DATA)return;const x=b.dataset.x;
  if(x==="daily")csv("daily",[["day","visitors","orders","approved","sales_egp"]].concat((DATA.daily||[]).map(d=>[d.d,d.v,d.o,d.a,d.s])));
  if(x==="sources")csv("sources",[["source","campaign","ad","visitors","reached_payment","orders","approved","sales_egp"]].concat((DATA.sources||[]).map(s=>[s.src,"","",s.v,s.p,s.o,s.a,s.s]),(DATA.campaigns||[]).map(c=>[c.src,c.camp,c.ad,c.v,c.p,"","",""]),(DATA.order_ads||[]).map(c=>[c.src,c.camp,c.ad,"","",c.o,c.a,c.s])));
  if(x==="designs")csv("designs",[["design","viewers","started","reached_payment","orders","approved","sales_egp"]].concat((DATA.designs||[]).map(d=>[d.tpl,d.views,d.starts,d.pays,d.o,d.a,d.s])));
  if(x==="funnel")csv("funnel",[["journey","step","count"]].concat(FSELF.map((s,i)=>["self",s[1],DATA.funnel.self[i]]),FPREP.map((s,i)=>["prepared_link",s[1],DATA.funnel.prep[i]])));});

/* ---------- start after a real login; refresh live every 30 s ---------- */
const start=()=>{if(!panel.hidden&&PASS&&!DATA){load();clearInterval(liveT);liveT=setInterval(()=>{if(!document.hidden&&!MISSING)live()},30e3)}};
new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["hidden"]});start();
})();
