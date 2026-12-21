if(window.fhLang==='en'){
const dict=new Map(Object.entries({
'المسي الختم لفتح الدعوة':'Tap the seal to open','المسوا الختم لفتح الدعوة':'Tap the seal to open','اختاري هذا التصميم':'Choose this design','اسمك':'Your name','عدد الأفراد (اختياري)':'Party size (optional)','رسالة للعروسين (اختياري)':'A note for the couple (optional)','هحضر إن شاء الله':'Attending','مش هقدر أحضر':'Unable to attend','إلغاء':'Cancel','تأكيد الحضور':'Kindly reply','تواصلوا معنا':'Contact us','اضغطي لفتح الدعوة':'Tap to open','الموسيقى':'Music','تشغيل / إيقاف الموسيقى':'Toggle music','المسي الهدية':'Tap the gift','تخطي':'Skip','✓ بنفتح واتساب العروسين…':'✓ Opening WhatsApp…','✓ (تجربة) في الدعوة الحقيقية الرد بيتبعت على واتساب العروسين':'✓ Preview only. Replies are sent to the couple on WhatsApp.','اسحبي لفوق ↑':'Swipe up ↑','كلمينا على واتساب':'WhatsApp','اضغطي لفتح الدعوة ✨':'Tap to open','تجربة':'Demo','اسحبي لفوق ︿':'Swipe up ︿','بنجهّز الدعوة…':'Opening your invitation…','اسحبي للجنب ‹':'Swipe left ‹','اضغطي لفتح الدعوة 💌':'Tap to open','اسحبي للجنب ←':'Swipe left','أضيفي الموعد للتقويم':'Add to calendar'
}))
function fix(n){
if(n.nodeType===3){const t=dict.get(n.data.trim());if(t)n.data=t;return}
if(n.nodeType!==1||n.matches('script,style'))return
for(const a of ['placeholder','aria-label','title']){const t=dict.get(n.getAttribute(a));if(t)n.setAttribute(a,t)}
n.childNodes.forEach(fix)
}
fix(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(fix))).observe(document.body,{subtree:true,childList:true})
}
