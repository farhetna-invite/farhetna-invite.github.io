/* فرحتنا · account page: sign up / sign in / password reset, then back to where the visitor was going.
   Nothing personal goes to the statistics or to Meta: only step codes (gate / start / done / login / fail / leave). */
(function(){
"use strict";
var CFG={sbUrl:"https://fjoyqftndulavcjcxaya.supabase.co",sbKey:"sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui",wa:"201280067110",
  resetByEmail:false};               /* true only after Brevo SMTP is set up in Supabase (otherwise the reset e-mail would not arrive) */
var $=function(i){return document.getElementById(i)};
var Q=new URLSearchParams(location.search);
var WHY=(Q.get("why")||"menu").replace(/[^a-z_]/g,"").slice(0,20)||"menu";
var NEXT=(function(n){n=n||"/studio.html";try{var u=new URL(n,location.origin);if(u.origin!==location.origin||/^\/account\.html/.test(u.pathname))return"/studio.html";return u.pathname+u.search+u.hash}catch(e){return"/studio.html"}})(Q.get("next"));
var EN=document.documentElement.lang==="en";
var T={
  back:["رجوع","Back"],tUp:["حساب جديد","New account"],tIn:["عندي حساب","I have an account"],name:["الاسم","Name"],email:["الإيميل","Email"],
  pass:["كلمة المرور","Password"],show:["إظهار","Show"],hide:["إخفاء","Hide"],passHint:["٦ حروف أو أرقام على الأقل","At least 6 characters"],
  phone:["رقم الواتساب (اختياري)","WhatsApp number (optional)"],country:["الدولة","Country"],cc:["كود الدولة","Country code"],
  mk:["أوافق إن فريق فرحتنا يتواصل معايا على واتساب بخصوص دعوتي والعروض الجديدة. أقدر ألغي الموافقة في أي وقت، ومش لازم أوافق عشان أشتري.",
      "I agree that the Farhetna team may contact me on WhatsApp about my invitation and new offers. I can withdraw this at any time, and it is not needed to buy."],
  terms:['بإنشاء الحساب بتوافقي على <a href="/terms.html" target="_blank" rel="noopener">الشروط</a> و<a href="/privacy.html" target="_blank" rel="noopener">سياسة الخصوصية</a>.',
         'By creating an account you agree to the <a href="/terms.html" target="_blank" rel="noopener">Terms</a> and the <a href="/privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.'],
  goUp:["اعملي حسابي","Create my account"],goIn:["دخول","Sign in"],forgot:["نسيتي كلمة المرور؟","Forgot your password?"],
  resetT:["استرجاع كلمة المرور","Reset your password"],resetSub:["اكتبي إيميل حسابك، وهنبعتلك لينك تعملي منه كلمة مرور جديدة.","Type your account email and we will send you a link to set a new password."],
  rGo:["ابعتيلي اللينك","Send me the link"],rBack:["رجوع لتسجيل الدخول","Back to sign in"],newT:["كلمة مرور جديدة","New password"],nGo:["احفظي كلمة المرور","Save password"],
  help:["محتاجة أي مساعدة؟ فريق فرحتنا معاكي في كل خطوة 🤍","Need any help? The Farhetna team is with you every step 🤍"],wa:["كلّمينا على واتساب","Chat with us on WhatsApp"],
  hello:{price:["سجّلي في دقيقة وشوفي الأسعار والباقات كلها 🤍","Sign up in a minute to see all prices and packages 🤍"],
         design:["خطوة صغيرة قبل ما تبدئي تصميم دعوتك: اعملي حسابك، ودعوتك هتتحفظ فيه وتقدري ترجعيلها في أي وقت 🤍","One small step before you design your invitation: create your account so it is saved and you can come back any time 🤍"],
         start:["خطوة صغيرة قبل ما تبدئي تصميم دعوتك: اعملي حسابك، ودعوتك هتتحفظ فيه وتقدري ترجعيلها في أي وقت 🤍","One small step before you design your invitation: create your account so it is saved and you can come back any time 🤍"],
         menu:["سجّلي دخولك: احفظي دعواتك، وتابعي طلبك، وكمّلي تصميمك في أي وقت 🤍","Sign in to save your invitations, follow your order and finish your design any time 🤍"]},
  e:{name:["اكتبي اسمك","Please type your name"],email:["اكتبي إيميل صحيح","Please type a valid email"],pass:["كلمة المرور لازم تكون ٦ حروف أو أرقام على الأقل","The password needs at least 6 characters"],
     phone:["اكتبي رقم موبايل صحيح","Please type a valid mobile number"],exists:["الإيميل ده عليه حساب بالفعل. دوسي «عندي حساب» وادخلي","This email already has an account. Tap «I have an account» to sign in"],
     bad:["الإيميل أو كلمة المرور غلط","Wrong email or password"],net:["في مشكلة في الاتصال، جربي تاني بعد ثواني","Connection problem, please try again in a few seconds"],
     confirm:["بعتنالك رسالة على الإيميل، افتحيها واضغطي على اللينك وبعدين ادخلي","We sent you an email: open it, tap the link, then sign in"],
     many:["محاولات كتير ورا بعض، استني دقيقة وجربي تاني","Too many attempts, please wait a minute and try again"]},
  rOk:["لو الإيميل ده عليه حساب، هيوصلك لينك خلال دقايق. بصي كمان في الـSpam.","If this email has an account, a link will arrive in a few minutes. Please check Spam too."],
  rWa:["الاسترجاع حاليًا عن طريق واتساب: دوسي على الزرار وفريقنا هيساعدك فورًا.","Password reset is done on WhatsApp for now: tap the button and our team will help you right away."],
  saved:["اتحفظت ✅ بنرجّعك…","Saved ✅ taking you back…"]
};
function t(k){var v=T[k];return v?v[EN?1:0]:k}
function paint(){document.querySelectorAll("[data-t]").forEach(function(el){var k=el.getAttribute("data-t");if(!T[k])return;if(el.getAttribute("data-html"))el.innerHTML=t(k);else el.textContent=t(k)});
  document.querySelectorAll("[data-ta]").forEach(function(el){el.setAttribute("aria-label",t(el.getAttribute("data-ta")))});
  $("hello").textContent=(T.hello[WHY]||T.hello.menu)[EN?1:0];$("lng").textContent=EN?"ع":"EN";$("logo").textContent=EN?"Farhetna":"فرحتنا";
  document.title=EN?"Your Farhetna account":"حسابك في فرحتنا";setMode(mode);fillCountries()}
$("lng").onclick=function(){EN=!EN;try{localStorage.setItem("farhetna_lang",EN?"en":"ar")}catch(e){}document.documentElement.lang=EN?"en":"ar";document.documentElement.dir=EN?"ltr":"rtl";paint()};

/* ---------- statistics: step codes only ---------- */
var started=false,done=false,sent={};
function step(code){if(sent[code])return;sent[code]=1;try{if(window.farhetnaStat)farhetnaStat("acct",{i:code});else(window.__stQ=window.__stQ||[]).push(["acct",{i:code}])}catch(e){}}
step("gate:"+WHY);
document.addEventListener("input",function(){if(!started){started=true;step("start:"+WHY)}},true);
addEventListener("pagehide",function(){if(started&&!done)step("leave:"+WHY)});

/* ---------- countries ---------- */
var C=[["EG","مصر","Egypt","20"],["SA","السعودية","Saudi Arabia","966"],["AE","الإمارات","UAE","971"],["KW","الكويت","Kuwait","965"],["QA","قطر","Qatar","974"],
  ["BH","البحرين","Bahrain","973"],["OM","عُمان","Oman","968"],["JO","الأردن","Jordan","962"],["LB","لبنان","Lebanon","961"],["IQ","العراق","Iraq","964"],
  ["PS","فلسطين","Palestine","970"],["SY","سوريا","Syria","963"],["YE","اليمن","Yemen","967"],["LY","ليبيا","Libya","218"],["TN","تونس","Tunisia","216"],
  ["DZ","الجزائر","Algeria","213"],["MA","المغرب","Morocco","212"],["SD","السودان","Sudan","249"],["US","أمريكا","USA","1"],["CA","كندا","Canada","1"],
  ["GB","بريطانيا","UK","44"],["DE","ألمانيا","Germany","49"],["FR","فرنسا","France","33"],["IT","إيطاليا","Italy","39"],["NL","هولندا","Netherlands","31"],
  ["AU","أستراليا","Australia","61"],["TR","تركيا","Türkiye","90"],["XX","دولة تانية","Other country",""]];
var TZ={"Africa/Cairo":"EG","Asia/Riyadh":"SA","Asia/Dubai":"AE","Asia/Kuwait":"KW","Asia/Qatar":"QA","Asia/Bahrain":"BH","Asia/Muscat":"OM","Asia/Amman":"JO","Asia/Beirut":"LB",
  "Asia/Baghdad":"IQ","Asia/Gaza":"PS","Asia/Hebron":"PS","Asia/Damascus":"SY","Asia/Aden":"YE","Africa/Tripoli":"LY","Africa/Tunis":"TN","Africa/Algiers":"DZ","Africa/Casablanca":"MA",
  "Africa/Khartoum":"SD","Europe/London":"GB","Europe/Berlin":"DE","Europe/Paris":"FR","Europe/Rome":"IT","Europe/Amsterdam":"NL","Europe/Istanbul":"TR","Australia/Sydney":"AU","Australia/Melbourne":"AU"};
var cur=(function(){try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(TZ[z])return TZ[z];if(/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax)/.test(z))return"CA";if(/^America\//.test(z))return"US"}catch(e){}return"EG"})();
function fillCountries(){var s=$("country"),v=s.value||cur;s.innerHTML="";C.forEach(function(c){var o=document.createElement("option");o.value=c[0];o.textContent=c[EN?2:1];s.appendChild(o)});s.value=v}
$("country").onchange=function(){var c=C.filter(function(x){return x[0]===$("country").value})[0];if(c&&c[3])$("cc").value="+"+c[3];$("phone").placeholder=$("country").value==="EG"?"01xxxxxxxxx":""};
function mkShow(){var l=$("mk").closest("label");if(l)l.hidden=!$("phone").value.trim()}$("phone").addEventListener("input",mkShow);mkShow();
$("cc").addEventListener("input",function(){var v="+"+$("cc").value.replace(/[^\d]/g,"").slice(0,4);$("cc").value=v});
function phoneFull(){var cc=$("cc").value.replace(/\D/g,""),p=$("phone").value.replace(/[^\d]/g,"").replace(/^00/,"");
  if(cc==="20"){p=p.replace(/^20(?=1)/,"").replace(/^0/,"");if(!/^1[0125]\d{8}$/.test(p))return null}else{p=p.replace(/^0+/,"");if(p.length<6||p.length>13)return null}
  return{cc:"+"+cc,full:cc+p}}

/* ---------- modes ---------- */
var mode="up";
function setMode(m){mode=m;$("tUp").setAttribute("aria-pressed",m==="up");$("tIn").setAttribute("aria-pressed",m==="in");
  $("upOnly2").hidden=m!=="up";$("passHint").hidden=m!=="up";$("forgot").hidden=m!=="in";
  $("go").textContent=t(m==="up"?"goUp":"goIn");$("pass").autocomplete=m==="up"?"new-password":"current-password";$("err").textContent=""}
$("tUp").onclick=function(){setMode("up")};$("tIn").onclick=function(){setMode("in")};
function eye(b,i){b.onclick=function(){var s=$(i).type==="password";$(i).type=s?"text":"password";b.textContent=t(s?"hide":"show")}}
eye($("eye"),"pass");eye($("eye2"),"nPass");
$("back").href=/^\/(index\.html)?$|^\/designs/.test(NEXT.split(/[?#]/)[0])?NEXT:(document.referrer&&document.referrer.indexOf(location.origin)===0&&!/account\.html/.test(document.referrer)?document.referrer:"/");
$("wa").href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(EN?"Hello Farhetna 🤍 I need help with my account":"أهلاً فرحتنا 🤍 محتاجة مساعدة في حسابي");

/* ---------- supabase ---------- */
var SB=null;
function sb(){if(SB)return SB;if(window.supabase)SB=window.supabase.createClient(CFG.sbUrl,CFG.sbKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:"farhetna-auth",detectSessionInUrl:true}});return SB}
function ready(ms){return new Promise(function(r){var n=0;(function w(){if(sb())return r(SB);if((n+=100)>(ms||10000))return r(null);setTimeout(w,100)})()})}
function vid(){try{return(window.farhetnaVid&&farhetnaVid())||null}catch(e){return null}}
function errOf(e){var m=String((e&&(e.message||e.error_description))||e||"");
  if(/already|registered|exists/i.test(m))return"exists";if(/Invalid login|invalid_credentials|Invalid email or password/i.test(m))return"bad";
  if(/rate|too many|429/i.test(m))return"many";if(/password/i.test(m))return"pass";if(/email/i.test(m)&&/invalid/i.test(m))return"email";
  if(/fetch|network|Failed|timeout|load/i.test(m))return"net";return"net"}
function goNext(){done=true;$("go").disabled=true;setTimeout(function(){location.replace(NEXT)},350)}

$("f").addEventListener("submit",async function(ev){ev.preventDefault();var err=$("err");err.textContent="";
  var email=$("email").value.trim().toLowerCase(),pass=$("pass").value,name="",ph=null;

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return err.textContent=T.e.email[EN?1:0];
  if(pass.length<6)return err.textContent=T.e.pass[EN?1:0];
  if(mode==="up"&&$("phone").value.trim()){ph=phoneFull();if(!ph)return err.textContent=T.e.phone[EN?1:0]}
  var b=$("go");b.disabled=true;
  try{var S=await ready(10000);if(!S)throw new Error("network");var r;
    if(mode==="up"){
      var mk=!!ph&&$("mk").checked;   /* contact only with a number and a separate yes */
      var md={offers:mk};if(ph){md.phone=ph.full;md.cc=ph.cc;md.country=$("country").value}
      r=await S.auth.signUp({email:email,password:pass,options:{data:md}});
      if(r.error)throw r.error;
      if(r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&r.data.user.identities.length===0)throw new Error("already registered");
      if(!r.data.session){err.textContent=T.e.confirm[EN?1:0];b.disabled=false;return}
      try{var cp={vid:vid(),marketing:mk,marketing_text:mk?T.mk[0]:null};if(ph){cp.phone=ph.full;cp.cc=ph.cc;cp.country=$("country").value==="XX"?null:$("country").value}await S.rpc("customer_sync",{p:cp})}catch(x){}
      step("done:"+WHY);
      try{if(window.farhetnaTrack)farhetnaTrack("CompleteRegistration",{},{once:"reg"});else(window.__faQ=window.__faQ||[]).push(["CompleteRegistration",{},{once:"reg"}])}catch(x){}
    }else{
      r=await S.auth.signInWithPassword({email:email,password:pass});if(r.error)throw r.error;
      try{await S.rpc("customer_sync",{p:{vid:vid()}})}catch(x){}
      step("login:"+WHY);
    }
    goNext();
  }catch(e){var k=errOf(e);step("fail:"+k);err.textContent=T.e[k]?T.e[k][EN?1:0]:T.e.net[EN?1:0];
    if(k==="exists"){setMode("in");err.textContent=T.e.exists[EN?1:0]}
    b.disabled=false}
});

/* ---------- forgotten password ---------- */
$("forgot").onclick=function(){$("mainCard").hidden=true;$("resetCard").hidden=false;$("rEmail").value=$("email").value;$("rErr").textContent="";$("rOk").hidden=true;
  if(!CFG.resetByEmail){$("resetSub").textContent=t("rWa");$("rEmail").hidden=true;document.querySelector('label[for=rEmail]').hidden=true;$("rGo").hidden=true;
    $("wa").href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent((EN?"Hello Farhetna 🤍 I forgot my password. My account email: ":"أهلاً فرحتنا 🤍 نسيت كلمة مرور حسابي، والإيميل بتاعي: ")+$("email").value.trim());step("reset:wa")}};
$("rBack").onclick=function(){$("resetCard").hidden=true;$("mainCard").hidden=false};
$("rGo").onclick=async function(){var e=$("rEmail").value.trim().toLowerCase();$("rErr").textContent="";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))return $("rErr").textContent=T.e.email[EN?1:0];
  $("rGo").disabled=true;try{var S=await ready(10000);if(!S)throw new Error("network");
    var r=await S.auth.resetPasswordForEmail(e,{redirectTo:location.origin+"/account.html?reset=1"+(NEXT?"&next="+encodeURIComponent(NEXT):"")});if(r.error)throw r.error;
    $("rOk").textContent=t("rOk");$("rOk").hidden=false;step("reset:mail")}catch(x){var k=errOf(x);$("rErr").textContent=(T.e[k]||T.e.net)[EN?1:0]}finally{$("rGo").disabled=false}};
$("nGo").onclick=async function(){var p=$("nPass").value;$("nErr").textContent="";if(p.length<6)return $("nErr").textContent=T.e.pass[EN?1:0];
  $("nGo").disabled=true;try{var r=await SB.auth.updateUser({password:p});if(r.error)throw r.error;$("nErr").className="ok";$("nErr").textContent=t("saved");step("reset:done");goNext()}
  catch(x){var k=errOf(x);$("nErr").textContent=(T.e[k]||T.e.net)[EN?1:0];$("nGo").disabled=false}};

/* ---------- start ---------- */
paint();
ready(12000).then(function(S){if(!S)return;
  S.auth.onAuthStateChange(function(e){if(e==="PASSWORD_RECOVERY"){$("mainCard").hidden=true;$("resetCard").hidden=true;$("newCard").hidden=false}});
  if(/[?&]reset=1/.test(location.search)||/type=recovery/.test(location.hash))return;
  S.auth.getSession().then(function(r){if(r&&r.data&&r.data.session&&!started){S.rpc("customer_sync",{p:{vid:vid()}}).then(function(){},function(){});done=true;location.replace(NEXT)}}).catch(function(){})});
})();
