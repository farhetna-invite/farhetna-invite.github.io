/* فرحتنا · A/B tests (browser side). OFF unless window.FARHETNA_AB_ON === true (set nowhere today).
   When off: no request, no storage, every visitor sees the original (version "a").
   When on: asks which experiments are running, gives this visitor one version per experiment (fixed for this browser),
   marks <html data-ab-KEY="b"> for design changes made in CSS, and tells the server once (no names, phones, IP or cookies).
   Never entered: the owner/admin, invitation guests, the bride editing, tests, bots, a visitor who chose «الضروري بس».
   Use in code: FarhetnaAB.v("key") → "a" | "b" ... (always "a" when off or not entered). */
(function(){"use strict";
var A={on:false,v:function(){return "a"},ready:Promise.resolve()};window.FarhetnaAB=A;
if(window.FARHETNA_AB_ON!==true)return;
var C=window.FARHETNA_STATS||{},BASE=(C.url||"https://fjoyqftndulavcjcxaya.supabase.co")+"/rest/v1/rpc/",KEY=C.key||"sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui";
var H=location.hash||"",Q=location.search||"";
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
try{
  if(sessionStorage.getItem("fp")||ls("farhetna_staff")==="1")return;
  var cs=null;try{cs=JSON.parse(ls("farhetna_consent")||"null")}catch(e){}if(cs&&cs.c==="essential")return;   /* privacy choice «الضروري بس»: never entered */
}catch(e){return}
if(/[#&](s|i|e|code|edit|k)=|[#&]prep\b/.test(H)||/[?&](qa|test|e2e)=/.test(Q))return;
if(navigator.webdriver&&!window.__abTest)return;
if(/bot|crawl|spider|preview|headless|lighthouse/i.test(navigator.userAgent))return;
var P=location.pathname,page=/studio/.test(P)?"studio":/designs/.test(P)?"designs":(P==="/"||/index\.html$/.test(P))?"home":"other";
var vid=ls("fst_v");if(!vid||!/^[a-z0-9]{12,24}$/.test(vid)){vid="";var a="abcdefghijklmnopqrstuvwxyz0123456789";try{var b=crypto.getRandomValues(new Uint8Array(16));for(var i=0;i<16;i++)vid+=a[b[i]%36]}catch(e){return}ls("fst_v",vid)}
function h32(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
function rpc(fn,body){return fetch(BASE+fn,{method:"POST",keepalive:true,headers:{"apikey":KEY,"Content-Type":"application/json"},body:JSON.stringify(body||{})}).then(function(r){return r.ok?r.json():null})}
var got={};
A.on=true;
A.v=function(k){return got[k]||"a"};
A.ready=rpc("ab_config").then(function(list){
  if(!Array.isArray(list))return;var send={},n=0;
  list.forEach(function(x){if(x.pg!=="any"&&x.pg!==page)return;
    var r=h32(vid+":"+x.k)*100,acc=0,pick=x.v[0];for(var i=0;i<x.v.length;i++){acc+=x.w[i];if(r<acc){pick=x.v[i];break}}
    got[x.k]=pick;document.documentElement.setAttribute("data-ab-"+x.k,pick);
    if(!ls("fab_"+x.k)){send[x.k]=pick;n++}});
  if(n)return rpc("ab_join",{p:{vid:vid,e:send}}).then(function(r){if(r&&r.ok)for(var k in send)ls("fab_"+k,send[k])});
}).catch(function(){});
})();
