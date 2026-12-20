/* فرحتنا · designs made in the admin studio and switched on for the catalog appear here, same card as the others */
(function(){
var U="https://fjoyqftndulavcjcxaya.supabase.co/rest/v1/rpc/list_catalog_designs",K="sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}
function go(){var hd=document.querySelector("#templates .tgrid .grp");if(!hd)return;
  fetch(U,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:"{}"}).then(function(r){return r.ok?r.json():[]}).then(function(l){
    if(!l||!l.length)return;var at=hd,html="";
    l.forEach(function(x){if(!/^x[a-z0-9]{6}$/.test(x.id||""))return;var img=/^https:\/\//.test(x.img||"")?x.img:"";
      html+='<article class="tcard reveal in" data-cd="'+x.id+'">'+
        '<div class="phone">'+(img?'<img src="'+esc(img)+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async">':'')+'</div>'+
        '<h3>'+esc(x.name)+(x.new?' <span style="font-size:12px;font-weight:600;color:#fff;background:#6d3742;border-radius:12px;padding:2px 9px;vertical-align:middle">جديد</span>':'')+'</h3>'+
        (x.price?'<div style="color:#6d3742;font-weight:600;margin:-2px 0 4px" data-fg>فاخر ✦ '+ar(x.price)+' جنيه</div>':'')+
        (x.desc?'<p>'+esc(x.desc)+'</p>':'')+
        '<div class="tbtns"><a class="btn ghost" href="custom/index.html?id='+x.id+'">شاهدي التصميم</a><a class="btn solid" href="studio.html#cd='+x.id+'">اختاري التصميم ده</a></div></article>'});
    at.insertAdjacentHTML("afterend",html)}).catch(function(){})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
