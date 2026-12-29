/* Refresh when the site is opened from the phone's home-screen icon (no browser bar there):
   pull the page down from the top, or tap the small ↻ button. In a normal browser this does nothing. */
(function(){
  var sa=window.navigator.standalone===true||(window.matchMedia&&(matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||matchMedia("(display-mode: minimal-ui)").matches));
  var NOBTN=document.currentScript&&document.currentScript.getAttribute("data-btn")==="0";
  if(!sa)return;
  var css=document.createElement("style");
  css.textContent="#fhPtr{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 6px);z-index:2147483000;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:#fffaf3;box-shadow:0 4px 14px rgba(60,20,30,.25);display:flex;align-items:center;justify-content:center;font:22px/1 system-ui,sans-serif;color:#6d1f2f;transform:translateY(-70px);opacity:0;pointer-events:none}"+
    "#fhPtr.go{transition:transform .2s,opacity .2s}#fhPtr.spin span{animation:fhSpin .8s linear infinite}@keyframes fhSpin{to{transform:rotate(360deg)}}"+
    "#fhBk{position:fixed;left:calc(56px + env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147482999;height:38px;padding:0 14px;border-radius:19px;border:1px solid rgba(109,31,47,.25);background:rgba(255,250,243,.92);color:#6d1f2f;font:15px/1 system-ui,sans-serif;box-shadow:0 3px 10px rgba(60,20,30,.18);cursor:pointer}"+
    "#fhRef{position:fixed;left:calc(10px + env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147482999;width:38px;height:38px;border-radius:50%;border:1px solid rgba(109,31,47,.25);background:rgba(255,250,243,.92);color:#6d1f2f;font:20px/1 system-ui,sans-serif;box-shadow:0 3px 10px rgba(60,20,30,.18);cursor:pointer}";
  document.head.appendChild(css);
  function go(){location.reload()}
  function init(){
    if(!NOBTN){var b=document.createElement("button");b.id="fhRef";b.type="button";b.setAttribute("aria-label","تحديث الصفحة");b.textContent="↻";b.onclick=go;document.body.appendChild(b);}
    /* back: there is no browser back button inside the home-screen app */
    var home=/^\/(index\.html)?$/.test(location.pathname);/* the home page has nowhere to go back to, and the button covered its buttons */
    var canBack=!home&&(history.length>1||(document.referrer&&document.referrer.indexOf(location.origin)===0));
    if(!NOBTN&&canBack){var k=document.createElement("button");k.id="fhBk";k.type="button";k.setAttribute("aria-label","رجوع");k.textContent="‹ رجوع";
      k.onclick=function(){if(history.length>1)history.back();else location.href="/"};document.body.appendChild(k)}
    var P=document.createElement("div");P.id="fhPtr";P.innerHTML="<span>↻</span>";document.body.appendChild(P);
    var y0=null,d=0,T=80,sp=P.firstChild;
    addEventListener("touchstart",function(e){if((window.scrollY||document.documentElement.scrollTop)<=0&&e.touches.length===1){y0=e.touches[0].clientY;d=0;P.classList.remove("go")}else y0=null},{passive:true});
    addEventListener("touchmove",function(e){if(y0==null)return;d=e.touches[0].clientY-y0;if(d<=0){P.style.opacity=0;return}
      var k=Math.min(d,T*1.6);P.style.opacity=Math.min(1,k/T);P.style.transform="translateY("+(k*.6-30)+"px)";sp.style.transform="rotate("+(k*3)+"deg)"},{passive:true});
    addEventListener("touchend",function(){if(y0==null)return;y0=null;P.classList.add("go");
      if(d>=T){P.classList.add("spin");P.style.transform="translateY(24px)";setTimeout(go,250)}else{P.style.opacity=0;P.style.transform="translateY(-70px)"}},{passive:true});
  }
  if(document.body)init();else document.addEventListener("DOMContentLoaded",init);
})();
