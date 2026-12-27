/* فرحتنا · إحصائيات الموقع — first-party, anonymous, independent of the Meta pixel.
   Records: visit (once per session), design view, started designing, reached payment, order sent, error codes.
   Not recorded: invitation guests, the bride editing her invite, the owner's devices / admin tabs, tests, bots, EU visitors (until a consent step exists).
   No names, phones, IP addresses or cookies; one random id in localStorage. Sends in the background after the page has loaded. */
(function(){"use strict";
var C=window.FARHETNA_STATS||{},URL_=(C.url||"https://fjoyqftndulavcjcxaya.supabase.co")+"/rest/v1/rpc/track",KEY=C.key||"sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui";
var H=location.hash||"",Q=location.search||"",P=location.pathname;
function noop(){}
window.farhetnaStat=noop;
try{
  if(sessionStorage.getItem("fp")||localStorage.getItem("farhetna_staff")==="1")return;     /* owner / admin */
  if(sessionStorage.getItem("fst_stop"))return;
}catch(e){return}
if(/[#&](s|i|e|code|edit)=|[#&]prep\b/.test(H))return;                                         /* guests, bride editing, staff tools */
if(/[?&](qa|test|e2e)=/.test(Q))return;
if(navigator.webdriver&&!window.__statsTest)return;
if(/bot|crawl|spider|preview|headless|lighthouse/i.test(navigator.userAgent))return;

var page=/studio/.test(P)?"studio":/account/.test(P)?"account":/designs/.test(P)?"designs":(P==="/"||/index\.html$/.test(P))?"home":"other";
var PREP=/[#&]k=[A-Za-z0-9_-]{16,}/.test(H);
var ua=navigator.userAgent;
var dev=/ipad|tablet/i.test(ua)?"tablet":/mobi|iphone|android/i.test(ua)?"mobile":"desktop";
var os=/iphone|ipad|ipod/i.test(ua)?"ios":/android/i.test(ua)?"android":/windows/i.test(ua)?"windows":/mac os/i.test(ua)?"mac":"other";
var br=/instagram/i.test(ua)?"instagram":/FBAN|FBAV|FB_IAB/i.test(ua)?"facebook":/SamsungBrowser/i.test(ua)?"samsung":/CriOS|Chrome/i.test(ua)?"chrome":/Safari/i.test(ua)?"safari":/Firefox|FxiOS/i.test(ua)?"firefox":"other";
function rid(){var a="abcdefghijklmnopqrstuvwxyz0123456789",s="";try{var b=crypto.getRandomValues(new Uint8Array(16));for(var i=0;i<16;i++)s+=a[b[i]%36]}catch(e){for(var j=0;j<16;j++)s+=a[Math.floor(Math.random()*36)]}return s}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}}

/* where this visit came from: the ad data fa.js already keeps (30 days), else this page's referrer */
function attr(){var a={},L=null;try{var x=JSON.parse(localStorage.getItem("farhetna_attr")||"null");if(x&&x.last&&Date.now()-x.last.at<30*864e5)L=x.last}catch(e){}
  if(L){a.us=L.utm_source;a.um=L.utm_medium;a.uc=L.utm_campaign;a.ucn=L.utm_content;a.cid=L.campaign_id;a.asid=L.adset_id;a.aid=L.ad_id;a.fb=!!L.fbclid;a.g=!!L.gclid;a.ref=L.ref}
  if(!a.ref){try{var r=document.referrer?new URL(document.referrer).hostname:"";if(r&&r!==location.hostname)a.ref=r}catch(e){}}
  for(var k in a)if(a[k]===undefined||a[k]===""||a[k]===null)delete a[k];return a}

var vid=null,sid=null,ready=false,stopped=false,q=[],tpl=null,step="visit",started={},A=null,price=0;
function session(){var now=Date.now(),s=ss("fst_s"),t=+ss("fst_t")||0;if(!s||now-t>30*60e3){s=rid();ss("fst_s",s);ss("fst_ok","")}ss("fst_t",String(now));return s}
function post(body,cb){try{fetch(URL_,{method:"POST",keepalive:true,headers:{"apikey":KEY,"Content-Type":"application/json"},body:JSON.stringify({p:body})})
  .then(function(r){return r.ok?r.json():null}).then(function(j){cb&&cb(j)}).catch(function(){cb&&cb(null)})}catch(e){cb&&cb(null)}}
function stop(eu){stopped=true;q=[];ss("fst_stop","1");if(eu){try{localStorage.removeItem("fst_v");sessionStorage.removeItem("fst_s");sessionStorage.removeItem("fst_t")}catch(e){}}window.farhetnaStat=noop}
function flush(live){if(!ready||stopped)return;if(!q.length&&!live)return;
  ss("fst_t",String(Date.now()));
  var ev=q.splice(0,10),b={vid:vid,sid:sid,ev:ev,a:A,d:{dev:dev,os:os,br:br},live:{p:page,t:tpl,st:step}};if(PREP)b.prep=true;
  post(b,function(j){if(j&&j.stop)stop(j.eu)});if(q.length)setTimeout(flush,300)}
function push(k,t,extra){try{window.__fhState={tpl:tpl,step:step,price:price};window.dispatchEvent(new CustomEvent("farhetna:step",{detail:{k:k,t:t||tpl,i:extra||null}}))}catch(e){}if(stopped)return;var e={k:k,p:page};if(t)e.t=t;if(extra)e.i=extra;q.push(e);if(ready)flush()}
function begin(){
  sid=session();A=attr();
  var go=function(){vid=ls("fst_v");if(!vid||!/^[a-z0-9]{16}$/.test(vid)){vid=rid();ls("fst_v",vid)}ready=true;q.unshift({k:"visit",p:page});flush()};
  if(ss("fst_ok")==="1"){go();return}
  /* first contact of a visit: no id is created before the server says this visitor may be counted */
  post({h:true},function(j){if(!j||!j.ok){if(j&&j.stop)stop(j.eu);return}ss("fst_ok","1");go()});
}
/* studio steps arrive through the same calls that feed the pixel (but do not depend on it) */
window.farhetnaStat=function(ev,d){try{d=d||{};var t=(d.content_ids&&d.content_ids[0])||d.tpl||tpl;
  if(ev==="ViewContent"&&t){tpl=t;step="view";push("view",t)}
  else if(ev==="InitiateCheckout"&&t){tpl=t;step="pay";var key="fst_pay:"+t,attempt=(sid||session())+":"+(ss("fst_attempt")||"0");if(ss(key)!==attempt){push("pay",t);ss(key,attempt)}}
  else if(ev==="Lead"&&t){step="sent";push("sent",t);ss("fst_attempt",rid())}
  else if(ev==="err"){push("err",null,String(d.i||"x").slice(0,30))}
  else if(ev==="help"){push("help",t)}
  else if(ev==="save"&&t){push("save",t)}
  else if(ev==="tour"&&/^(start|st|skip|done|back):[a-z0-9_]{1,20}$/.test(d.i||"")){push("tour",t,d.i)}
  else if(ev==="acct"&&/^(gate|start|done|login|price|fail|reset|leave):[a-z_]{1,20}$/.test(d.i||"")){push("acct",null,d.i)}
  if(d.value)price=+d.value||price}catch(e){}};
window.farhetnaVid=function(){return vid};
/* steps that happened before this file loaded (the studio queues them) */
try{(window.__stQ||[]).splice(0).forEach(function(x){window.farhetnaStat(x[0],x[1])})}catch(e){}
if(page==="studio"){document.addEventListener("input",function(e){try{if(!tpl||started[tpl]||!e.target.closest||!e.target.closest("#builder"))return;started[tpl]=1;step="start";push("start",tpl)}catch(x){}},true)}
/* orders remember which (anonymous) browser they came from, so a visitor's path can be followed to the order */
var fa=window.farhetnaAttribution;
window.farhetnaAttribution=function(){var r=null;try{r=fa?fa():null}catch(e){}if(vid&&!stopped){r=r||{};r.vid=vid;var a=A||{};if(a.ref&&!r.ref)r.ref=a.ref}return r};
/* who is on the site now: a small heartbeat every minute while the page is visible */
setInterval(function(){if(!document.hidden)flush(true)},60e3);
document.addEventListener("visibilitychange",function(){if(!document.hidden)flush(true)});
var start=function(){setTimeout(begin,1200)};
if(document.readyState==="complete")start();else addEventListener("load",start);
})();
