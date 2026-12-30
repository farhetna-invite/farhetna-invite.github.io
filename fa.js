/* فرحتنا · marketing events — candidate for fa.js (not used by the live site until approved)
   - Meta Pixel loads for every visitor, except guests opening an invitation through the studio (#s= / #i=).
   - Allowed browser events: ViewContent, InitiateCheckout, Lead, CompleteRegistration, Contact.
     Purchase is never sent from the browser: it will be sent by the server after an admin confirms the payment.
   - Every event gets an eventID (for de-duplication with the Conversions API), currency EGP and a numeric value.
   - Ad attribution (UTM, campaign/adset/ad ids, fbclid, fbc, fbp) is remembered for 30 days and attached to the order.
   - QA pages define window.__qaLog: then nothing is loaded from Meta and every event is written to the on-screen log. */
(function(){
"use strict";
var PIXEL_ID="1645602507052286";
var QA=typeof window.__qaLog==="function";
var DAY=864e5,AKEY="farhetna_attr",SKEY="farhetna_src";
var GUEST=/[#&](s|i)=/.test(location.hash)&&(/studio/.test(location.pathname)||!!document.getElementById("tpls"));   /* guests viewing an invite are not shoppers */
/* the owner's own visits are not shoppers: an admin tab (session key) or a device switched off from the admin dashboard */
var STAFF=(function(){try{return !!sessionStorage.getItem("fp")||localStorage.getItem("farhetna_staff")==="1"}catch(e){return false}})();
if(STAFF||(!QA&&(/[?&](test|qa|e2e)=/.test(location.search)||navigator.webdriver)))GUEST=true;

function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}}
function cookie(n){var m=document.cookie.match(new RegExp("(?:^|; )"+n+"=([^;]*)"));return m?decodeURIComponent(m[1]):""}

/* ---------- ad attribution ---------- */
(function capture(){try{
  var q=new URLSearchParams(location.search),g=function(k){return (q.get(k)||"").slice(0,120)};
  var t={utm_source:g("utm_source"),utm_medium:g("utm_medium"),utm_campaign:g("utm_campaign"),utm_content:g("utm_content"),utm_term:g("utm_term"),utm_id:g("utm_id"),
         campaign_id:g("campaign_id"),adset_id:g("adset_id"),ad_id:g("ad_id"),fbclid:g("fbclid"),gclid:g("gclid")};
  var any=false;for(var k in t){if(t[k])any=true;else delete t[k]}
  var a=ls(AKEY);if(a&&Date.now()-a.last.at>30*DAY)a=null;
  if(any){
    t.at=Date.now();t.landing=location.pathname;
    try{t.ref=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
    if(t.fbclid)t.fbc="fb.1."+t.at+"."+t.fbclid;
    t.ad=!!(t.fbclid||t.gclid||/paid|cpc|cpm|ad/i.test(t.utm_medium||"")||/^(fb|facebook|ig|instagram|meta|tiktok|google|snap)/i.test(t.utm_source||""));
    a={first:(a&&a.first)||t,last:t};ls(AKEY,a);
    /* older format, still read by the studio and admin */
    ls(SKEY,{ad:t.ad,src:t.utm_source||(t.fbclid?"facebook":"google"),camp:t.utm_campaign||"",adn:t.utm_content||t.utm_term||"",at:t.at});
    return;
  }
  var old=ls(SKEY);if(old&&Date.now()-old.at<30*DAY)return;
  var r="";try{r=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
  if(r===location.hostname)return;
  ls(SKEY,{ad:false,src:r||"direct",at:Date.now()});
}catch(e){}})();
function readSrc(){var o=ls(SKEY);return o&&Date.now()-o.at<30*DAY?o:null}
window.farhetnaSource=readSrc;
/* what is saved with an order: the older summary + the full last ad touch + first touch + browser ids */
window.farhetnaAttribution=function(){
  var o=readSrc()||{},a=ls(AKEY),r={};for(var k in o)r[k]=o[k];
  if(a&&Date.now()-a.last.at<30*DAY){
    var L=a.last;["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id","campaign_id","adset_id","ad_id","fbclid","gclid","landing"].forEach(function(k){if(L[k])r[k]=L[k]});
    if(L.fbc)r.fbc=L.fbc;r.touch_at=L.at;
    if(a.first&&a.first.at!==L.at)r.first={src:a.first.utm_source||"",camp:a.first.utm_campaign||"",at:a.first.at};
  }
  var fbc=cookie("_fbc"),fbp=cookie("_fbp");if(fbc)r.fbc=fbc;if(fbp)r.fbp=fbp;
  return Object.keys(r).length?r:null;
};

/* ---------- pixel ---------- */
var queue=[],loaded=false;
function load(){
  if(loaded||!PIXEL_ID||GUEST)return;loaded=true;
  if(QA){window.fbq=function(){var a=[].slice.call(arguments);if(a[0]==="track"||a[0]==="trackCustom")__qaLog("بيكسل ← "+a[1]+"  "+JSON.stringify(a[2]||{})+"  id="+((a[3]||{}).eventID||"—"));else if(a[0]==="init")__qaLog("بيكسل init (تجريبي، مش بيتبعت)")};}
  else{!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");}
  fbq("init",PIXEL_ID);fbq("track","PageView",{},{eventID:eid("PageView")});
  queue.forEach(function(a){fbq(EXTRA[a[0]]?"trackCustom":"track",a[0],a[1],{eventID:a[2]})});queue=[];
}
function eid(ev){return ev.toLowerCase()+"-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)}
var EXTRA={InvitePreview:1,ReceiptSelected:1,InviteSummary:1,TransferDetailsClick:1,OrderSubmit:1,CheckoutIssue:1,CheckoutClosed:1,InvitationSaved:1};var ALLOWED={InvitePreview:1,ReceiptSelected:1,InviteSummary:1,TransferDetailsClick:1,OrderSubmit:1,CheckoutIssue:1,CheckoutClosed:1,InvitationSaved:1,ViewContent:1,InitiateCheckout:1,Lead:1,CompleteRegistration:1,Contact:1};   /* Purchase: server only */
function clean(d){var o={};for(var k in (d||{})){var v=d[k];if(v===undefined||v===null||v==="")continue;o[k]=v}
  if(o.value!==undefined){o.value=Math.round(+o.value)||0;if(!o.value)delete o.value}
  if(o.value!==undefined||o.content_ids)o.currency="EGP";
  if(o.content_ids&&!o.content_type)o.content_type="product";return o}
/* opt.once: skip if already sent this visit · opt.eventID: a fixed id (e.g. "lead-<slug>") */
window.farhetnaTrack=function(ev,data,opt){
  opt=opt||{};if(!ALLOWED[ev]||!PIXEL_ID||GUEST)return false;
  if(opt.once){if(ss("fa1:"+opt.once))return false;ss("fa1:"+opt.once,"1")}
  var d=clean(data),id=opt.eventID||eid(ev);
  if(loaded&&window.fbq)fbq(EXTRA[ev]?"trackCustom":"track",ev,d,{eventID:id});else queue.push([ev,d,id]);
  return true;
};
/* a finished order (Lead) ends this purchase attempt: the next real attempt can send InitiateCheckout again */
/* events the page asked for before this file loaded */
(window.__faQ||[]).splice(0).forEach(function(a){window.farhetnaTrack(a[0],a[1],a[2])});
window.farhetnaNewAttempt=function(){try{for(var i=sessionStorage.length-1;i>=0;i--){var k=sessionStorage.key(i);if(k&&/^fa1:(ic|receipt|invitepreview|flow):/.test(k))sessionStorage.removeItem(k)}}catch(e){}};

/* links marked in the HTML: data-track="ViewContent" = opening a design's live demo */
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("[data-track]");if(!a)return;
  var ev=a.getAttribute("data-track");
  if(ev==="ViewContent"){
    var card=a.closest("[class*=card],article,li,.dc")||a.parentNode,ord=card&&card.querySelector('a[href*="#t="],a[href*="#cd="]');
    var m=ord&&ord.getAttribute("href").match(/[#&](?:t|cd)=([a-z0-9]+)/),id=m?m[1]:(a.getAttribute("data-design")||"").toLowerCase().replace(/\s+/g,"-");
    var price=+(a.getAttribute("data-price")||(ord&&ord.getAttribute("data-price"))||0);
    window.farhetnaTrack("ViewContent",{content_ids:id?[id]:undefined,content_name:a.getAttribute("data-design")||undefined,value:price||undefined},{once:"vc:"+id});
  }else window.farhetnaTrack(ev,{content_name:a.getAttribute("data-design")||undefined});
},true);

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",load);else load();
})();
