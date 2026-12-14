/* فرحتنا · رسائل مساعدة حسب المرحلة (Sales Recovery) — studio only.
   Shown at most twice per visit, never twice of the same kind, never while typing; one tap closes it for a day.
   WhatsApp opens a chat the customer sends herself. Leaving a number needs a separate, explicit consent (and is switched on only with the privacy policy). */
(function(){"use strict";
var LEADS_ON=!!window.FARHETNA_LEADS;                       /* turned on together with the privacy policy */
var WA="201280067110";
var H=location.hash||"";
try{if(sessionStorage.getItem("fp")||localStorage.getItem("farhetna_staff")==="1")return}catch(e){return}
if(/[#&](s|i|e|code|edit)=|[#&]prep\b/.test(H))return;
if(navigator.webdriver&&!window.__statsTest)return;
var PREP=/[#&]k=/.test(H);
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}}
if(+ls("fh_assist_off")>Date.now())return;
var shown=+(ss("fh_assist_n")||0),seen={};try{seen=JSON.parse(ss("fh_assist_seen")||"{}")}catch(e){}
var st=window.__fhState||{},tpl=st.tpl||null,step=st.step||"visit",lastInput=Date.now(),timer=null,payOpenAt=0,sent=false;
var NAME={visit:"لسه بتتفرج",view:"بتختار التصميم",start:"بتجهز الدعوة",pay:"في خطوة الدفع",sent:"بعتت الطلب"};

var css=document.createElement("style");css.textContent='#fhA{position:fixed;z-index:97;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom));max-width:440px;margin:0 auto;background:#fffaf4;border:1.5px solid #ead9cf;border-radius:20px;padding:14px 14px 12px;box-shadow:0 18px 40px -12px rgba(60,16,26,.35);font-size:14.5px;line-height:1.7;color:#3d2228;transform:translateY(14px);opacity:0;transition:.35s}#fhA.on{transform:none;opacity:1}#fhA b{font-size:16px;color:#6d1f2f}#fhA .x{position:absolute;top:6px;left:8px;border:0;background:none;font-size:20px;color:#9a7f84;width:36px;height:36px;cursor:pointer}#fhA .r{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}#fhA .r a,#fhA .r button{flex:1;min-width:120px;min-height:42px;border-radius:12px;border:1.5px solid #d9c3b8;background:#fff;color:#6d1f2f;font:inherit;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer;padding:6px 10px}#fhA .r .p{background:#6d1f2f;border-color:#6d1f2f;color:#fff}#fhL{position:fixed;inset:0;z-index:98;background:rgba(40,12,18,.5);display:flex;align-items:flex-end;justify-content:center}#fhL>div{background:#fffaf4;width:100%;max-width:480px;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));font-size:14.5px;color:#3d2228}#fhL h4{margin:0 0 6px;color:#6d1f2f;font-size:17px}#fhL label{display:block;font-size:13px;color:#6b4a50;margin:10px 0 4px}#fhL input,#fhL textarea{width:100%;box-sizing:border-box;border:1.5px solid #e2cfc4;border-radius:12px;padding:10px;font:inherit;font-size:16px;background:#fff}#fhL .c{display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-size:13.5px;line-height:1.6}#fhL .c input{width:22px;height:22px;flex:none;margin-top:2px}#fhL .e{color:#b42318;font-size:13px;min-height:18px;margin-top:6px}#fhL .r{display:flex;gap:8px;margin-top:8px}#fhL .r button{flex:1;min-height:46px;border-radius:12px;border:1.5px solid #d9c3b8;background:#fff;font:inherit;font-weight:700;color:#6d1f2f}#fhL .r .p{background:#6d1f2f;color:#fff;border-color:#6d1f2f}@media (prefers-reduced-motion:reduce){#fhA{transition:none}}';
document.head.appendChild(css);

var NAME_EN={visit:"just browsing",view:"choosing a design",start:"designing my invitation",pay:"at the payment step",sent:"I sent my order"};
function isEn(){return !!(window.FarhetnaLang&&FarhetnaLang.get()==="en")}
function waText(){var en=isEn(),t=en?"Hi Farhetna 🤍 I'm "+(NAME_EN[step]||"designing an invitation")+(tpl?" (design: "+tpl+")":"")+" and need help:":"أهلاً فرحتنا 🤍 أنا "+(NAME[step]||"بصمم دعوة")+(tpl?" (التصميم: "+tpl+")":"")+" ومحتاجة مساعدة:";
  var d=window.farhetnaDraftTok&&farhetnaDraftTok();if(d)t+=(en?"\nMy saved invitation: ":"\nدعوتي محفوظة هنا: ")+location.origin+location.pathname+"#d="+d;return t}
function wa(){return"https://wa.me/"+WA+"?text="+encodeURIComponent(waText())}
function helped(){try{window.farhetnaStat&&farhetnaStat("help",{tpl:tpl})}catch(e){}}
function close(perm){var a=document.getElementById("fhA");if(a)a.remove();if(perm)ls("fh_assist_off",String(Date.now()+864e5))}
function show(kind,title,text,btns){
  if(window.__fhTourOn&&kind!=="err")return;                                        /* the guided tour is already with her */
  shown=+(ss("fh_assist_n")||0);try{seen=JSON.parse(ss("fh_assist_seen")||"{}")}catch(e){}
  if(sent||shown>=2||seen[kind]||document.getElementById("fhA")||document.getElementById("fhL"))return;
  var ae=document.activeElement;if(ae&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)&&kind!=="err")return;   /* never while typing */
  seen[kind]=1;shown++;ss("fh_assist_seen",JSON.stringify(seen));ss("fh_assist_n",String(shown));
  var a=document.createElement("div");a.id="fhA";a.setAttribute("role","dialog");a.setAttribute("aria-live","polite");
  a.innerHTML='<button type="button" class="x" aria-label="قفل">×</button><b></b><div class="t"></div><div class="r"></div>';
  a.querySelector("b").textContent=title;a.querySelector(".t").textContent=text;var r=a.querySelector(".r");
  btns.forEach(function(x){var el;if(x.href){el=document.createElement("a");el.href=x.href();el.target="_blank";el.rel="noopener";el.onclick=function(){el.href=x.href();helped();setTimeout(function(){close()},300)}}
    else{el=document.createElement("button");el.type="button";el.onclick=function(){close();x.fn()}}
    if(x.p)el.className="p";el.textContent=x.t;r.appendChild(el)});
  a.querySelector(".x").onclick=function(){close(true)};document.body.appendChild(a);requestAnimationFrame(function(){a.classList.add("on")});
  setTimeout(function(){var b=document.getElementById("fhA");if(b===a)close()},45000);}
var WAB={t:"💬 اسألينا واتساب",href:wa,p:true},SAVE={t:"💾 احفظيها وكمّلي بعدين",fn:function(){window.farhetnaSaveDraftUi&&farhetnaSaveDraftUi()}},
    CALL={t:"📩 كلّمونا إنتو",fn:leadForm};
function pick(a){return a.filter(Boolean)}

/* the form: number + separate consent (only when switched on) */
function leadForm(){if(!LEADS_ON){helped();location.href=wa();return}
  var w=document.createElement("div");w.id="fhL";w.innerHTML='<div role="dialog" aria-label="نكلمك إحنا"><h4>نكلمك إحنا على واتساب 🤍</h4><div style="color:#6b4a50">سيبي رقمك وهنكلمك نكمّل دعوتك معاكي.</div>'+
    '<label for="fhP">رقم الواتساب</label><input id="fhP" type="tel" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx">'+
    '<label for="fhN">اسمك (اختياري)</label><input id="fhN" autocomplete="given-name">'+
    '<label for="fhM">محتاجة إيه؟ (اختياري)</label><textarea id="fhM" rows="2" maxlength="300"></textarea>'+
    '<div class="c"><input type="checkbox" id="fhC"><label for="fhC" style="margin:0;font-size:13.5px;color:#3d2228">أوافق إن فرحتنا تتواصل معايا على واتساب بخصوص دعوتي بس. وأقدر أطلب وقف التواصل في أي وقت.'+(window.FARHETNA_PRIVACY_URL?' <a href="'+window.FARHETNA_PRIVACY_URL+'" target="_blank" rel="noopener" style="color:#6d1f2f">سياسة الخصوصية</a>':'')+'</label></div>'+
    '<div class="e" id="fhE"></div><div class="r"><button type="button" id="fhX">رجوع</button><button type="button" class="p" id="fhS">ابعتي</button></div></div>';
  document.body.appendChild(w);w.onclick=function(e){if(e.target===w)w.remove()};w.querySelector("#fhX").onclick=function(){w.remove()};
  w.querySelector("#fhS").onclick=function(){var ph=w.querySelector("#fhP").value.replace(/\D/g,""),er=w.querySelector("#fhE");
    if(ph.length<10){er.textContent="اكتبي رقم واتساب صحيح";return}
    if(!w.querySelector("#fhC").checked){er.textContent="علّمي على الموافقة عشان نقدر نكلمك";return}
    var C=window.FARHETNA_STATS||{},body={p:{phone:ph,name:w.querySelector("#fhN").value,msg:w.querySelector("#fhM").value,consent:true,
      consent_text:w.querySelector("label[for=fhC]").textContent.trim(),vid:(window.farhetnaVid&&farhetnaVid())||null,tpl:tpl,step:step,
      price:(window.__fhState||{}).price||null,kind:(step==="pay"||step==="sent")?"pay":"help",draft:(window.farhetnaDraftTok&&farhetnaDraftTok())||null}};
    this.disabled=true;var self=this;
    fetch((C.url||"https://fjoyqftndulavcjcxaya.supabase.co")+"/rest/v1/rpc/request_help",{method:"POST",headers:{"apikey":C.key||"sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui","Content-Type":"application/json"},body:JSON.stringify(body)})
      .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})}).then(function(x){
        if(!x.ok){self.disabled=false;er.textContent=/rate/.test(JSON.stringify(x.j))?"استني شوية وجربي تاني":"حصلت مشكلة، جربي تاني أو كلمينا واتساب";return}
        try{window.farhetnaStat&&farhetnaStat("help",{tpl:tpl})}catch(e){}sent=true;
        w.firstChild.innerHTML='<h4>وصلنا 🤍</h4><div>هنكلمك على واتساب في أقرب وقت.</div><div class="r"><button type="button" class="p" id="fhOk">تمام</button></div>';
        w.querySelector("#fhOk").onclick=function(){w.remove()}}).catch(function(){self.disabled=false;er.textContent="مفيش نت؟ جربي تاني"})};}

/* what happens on the page */
function arm(ms,fn){clearTimeout(timer);timer=setTimeout(fn,ms)}
function plan(){
  if(PREP){if(step==="pay")arm(90e3,function(){if(!sent&&payOpen())show("pay","عندك سؤال عن الدفع؟","ممكن نساعدك في التحويل أو رفع صورة الإيصال.",pick([WAB,LEADS_ON&&CALL]))});return}
  if(step==="view")arm(75e3,function(){show("view","محتارة تختاري؟ 🤍","ابدئي بأساميكم وشوفي الشكل على طول، أو قوليلنا ذوقك ونرشحلك تصميم.",pick([WAB]))});
  else if(step==="start")arm(120e3,function(){if(Date.now()-lastInput<100e3){plan();return}
    show("start","عايزة تكمّلي بعدين؟","احفظي دعوتك وكمّليها من أي جهاز، أو اسألينا لو فيه حاجة مش واضحة.",pick([SAVE,WAB]))});
  else if(step==="pay")arm(90e3,function(){if(!sent&&payOpen())show("pay","عندك سؤال عن الدفع؟","ممكن نساعدك في التحويل أو رفع صورة الإيصال، ودعوتك هتفضل محفوظة.",pick([WAB,LEADS_ON&&CALL]))});}
function payOpen(){var m=document.getElementById("getMdl"),d=document.getElementById("getDone");return !!(m&&m.classList.contains("open")&&(!d||d.hidden))}
addEventListener("farhetna:step",function(e){var d=e.detail||{};if(d.t)tpl=d.t;
  if(d.k==="err"&&!sent&&/^(rate|net|bad_receipt|receipt|order|upload|draft)/.test(d.i||"")){clearTimeout(timer);
    setTimeout(function(){show("err","حصلت مشكلة؟ إحنا معاكي 🤍","ابعتيلنا وإحنا نكمّل الطلب معاكي، ودعوتك مش هتضيع.",pick([WAB,LEADS_ON&&CALL]))},1200);return}
  if(d.k==="sent"){sent=true;clearTimeout(timer);close();return}
  if(["view","start","pay"].indexOf(d.k)>=0){step=d.k;payOpenAt=d.k==="pay"?Date.now():payOpenAt;plan()}});
document.addEventListener("input",function(){lastInput=Date.now()},true);
/* closed the payment window without sending: one gentle offer */
(function(){var m=document.getElementById("getMdl");if(!m)return;var was=false;new MutationObserver(function(){var on=m.classList.contains("open");
  if(was&&!on&&!sent&&step==="pay"&&Date.now()-payOpenAt>8000)setTimeout(function(){show("payx","ماكملتيش الدفع؟","لو فيه حاجة وقفتك، اسألينا. ودعوتك محفوظة على الموبايل ده.",pick([WAB,!PREP&&SAVE,LEADS_ON&&CALL]))},1500);was=on}).observe(m,{attributes:true,attributeFilter:["class"]})})();
if(st.step)plan();
})();
