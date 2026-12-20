/* فرحتنا · Microsoft Clarity (heatmaps + session recordings) on the public pages only.
   Off until ID is filled in. Loads after the page has finished, so it does not slow the page or touch the Meta pixel.
   Studio: everything the customer types or sees about her invitation is masked; only the design list stays visible. */
(function(){
  var ID="";                                   /* Clarity project id, e.g. "abc123xyz" */
  if(!ID||window.__statsTest||navigator.webdriver)return;
  var p=location.pathname;
  if(!/^\/(|index\.html|designs\.html|studio\.html)$/.test(p))return;   /* never on admin, team, designer, account or invitation pages */
  if(/studio\.html$/.test(p)){
    document.body&&document.body.setAttribute("data-clarity-mask","True");
    var t=document.getElementById("tpls");if(t)t.setAttribute("data-clarity-unmask","True");
  }
  function go(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",ID)}
  if(document.readyState==="complete")setTimeout(go,1200);else addEventListener("load",function(){setTimeout(go,1200)});
})();
