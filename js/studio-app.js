/* the first-screen copy (if shown) goes away the moment the real studio is built (same task, so no blank frame) */
document.querySelectorAll(".wz-pre").forEach(e=>e.remove());
(function(){
const $=id=>document.getElementById(id);
/* ===== Settings ===== */
const CFG={
  sbUrl:"https://fjoyqftndulavcjcxaya.supabase.co",
  sbKey:"sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui",
  whatsapp:"201004017383",
  price:"٢٩٩ جنيه",
  pricePremium:"٢٩٩ جنيه",
  premium:["llt","aib","lav","hsh","blp","vcl","smn","ivs","ica","hop","ghv","xqbh1yg","rlc","vlt","yqt","pgt","snd","swp","enp","rvl","olg","ivy","swn","olv","gld","lav","brd","bbl","ilr","pls","bhy","uws","bgd","mbx","sgp","sgm","ilt","tsn","azl","gdc","sga","bsw"],
  instapay:"01280067110",vcash:"01004017383",
  site:"https://farhetnainvite.com/",
  pixel:"" // رقم Meta Pixel (فيسبوك/إنستجرام) لما يبقى عندك
};
/* ads pixel (Meta) – only runs when CFG.pixel is set */
function px(ev,p,opt){try{if(window.farhetnaStat)farhetnaStat(ev,p||{});else(window.__stQ=window.__stQ||[]).push([ev,p||{}])}catch(e){}try{if(window.farhetnaTrack)return farhetnaTrack(ev,p||{},opt||{});(window.__faQ=window.__faQ||[]).push([ev,p||{},opt||{}]);}catch(e){}}
/* the price in EGP as a number (abroad visitors see local money, but orders are charged in EGP) */
function egpOf(o){const k=(o.tpl==="ssg"||o.tpl==="ssb")?"sebouStory":isRb(o.tpl)?"milestone":isKid(o.tpl)?"birthday":CFG.premium.includes(o.tpl)?"premium":"basic";if(window.FG&&FG.abroad&&FG.price)return FG.price(k)||0;return parseInt(String(priceOf(o)||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^0-9]/g,""))||0}
function evData(o){const t=SIG[o.tpl]||TPL[o.tpl]||{};return{content_type:"product",content_ids:[o.tpl],content_name:t.name||o.tpl,value:egpOf(o),currency:"EGP"}}
if(CFG.pixel&&!/[#&](i|s)=/.test(location.hash)){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",CFG.pixel);fbq("track","PageView");}
/* the database library loads on its own (async), so the page never waits for it; code that needs it at start waits with sbReady() */
let SB=null;let _sbW=[];
function sbMake(){if(SB)return SB;try{if(window.supabase)SB=window.supabase.createClient(CFG.sbUrl,CFG.sbKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:"farhetna-auth"}});}catch(e){}
  if(SB&&_sbW.length){const w=_sbW;_sbW=[];w.forEach(f=>{try{f(SB)}catch(e){}})}return SB}
function sbReady(ms){if(sbMake())return Promise.resolve(SB);return new Promise(r=>{_sbW.push(r);setTimeout(()=>r(sbMake()),ms||12000)})}
sbMake();window.addEventListener("farhetna:sb",sbMake);
if(!SB){const t0=Date.now(),iv=setInterval(()=>{if(sbMake()||Date.now()-t0>15000)clearInterval(iv)},200)}
let customFile=null;
const edit={code:null,slug:null,songUrl:null,src:null};
const RA={"rClosed": "sa/ac96fd55ad.webp", "rOpen": "sa/9c56850df4.webp", "rSeal": "sa/529faa73ee.webp", "rHero": "sa/3bba13af6c.webp", "rPaper": "sa/a77ed115a9.webp", "rVenue": "sa/5b98cee000.webp", "rTl2": "sa/c43b8fa445.webp", "rTl3": "sa/a00db94293.webp", "rRsvp": "sa/8b1b3e4dd5.webp", "rSwL": "sa/b7a2cf00da.webp", "rSwR": "sa/bba692a1b4.webp", "rNoSeal": "sa/3e5e5b9f7b.webp", "rClose": "sa/3388e02f6f.webp"};
document.querySelectorAll("[data-a]").forEach(i=>{i.loading="lazy";i.src=RA[i.dataset.a]});
const NS="http://www.w3.org/2000/svg";
const BDA={"env": "sa/8f68061575.webp", "flap": "sa/2f5356e305.webp", "base": "sa/5bd26ce878.webp", "paper": "sa/57f965a024.webp", "seal": "sa/1bbb7fee7d.webp", "card": "sa/53a3916c3f.webp", "p1": "sa/66dd8913eb.webp", "p2": "sa/dace8c362f.webp"};
$("bdBack").style.backgroundImage=$("bdFront").style.backgroundImage=`url(${BDA.base})`;$("bdCard").style.backgroundImage=`url(${BDA.card})`;$("bdFlap").querySelector(".f").style.backgroundImage=`url(${BDA.flap})`;$("bdFlap").style.setProperty("--bdFlap",`url(${BDA.flap})`);document.querySelectorAll(".bd-seal i").forEach(e=>e.style.backgroundImage=`url(${BDA.seal})`);
$("bdPaper").style.backgroundImage=`url(${BDA.paper})`;document.querySelectorAll("#brd .bd-pg").forEach(e=>{e.style.backgroundImage="none";e.style.borderImage=`url(${BDA.paper}) 160 44 fill / 86px 24px stretch`;});
const LA={"env": "sa/26ac48a725.webp", "base": "sa/b3899f4fd7.webp", "rings": "sa/b18e47c86c.webp", "acr": "sa/b04f9a5e1f.webp", "flap": "sa/76286f5e31.webp"};
$("lvBase").style.backgroundImage=`url(${LA.base})`;$("lvFlap").querySelector(".f").style.backgroundImage=`url(${LA.flap})`;$("lvRings").style.backgroundImage=`url(${LA.rings})`;
$("lvAcr").style.backgroundImage=$("lvSway").style.backgroundImage=`url(${LA.acr})`;$("lvEndBg").style.backgroundImage=`url(${LA.env})`;
const GA={"scroll": "sa/7bf7bbc6fd.webp", "arch": "sa/8e5e7be16d.webp", "cols": "sa/db8f74b003.webp", "ring": "sa/bb2b7c4f7a.webp", "ven": "sa/e3a271a8e2.webp", "ringTop": "sa/eb48604c5b.webp", "colsTop": "sa/61ade2dae0.webp"};
$("gsRoom").style.backgroundImage=$("gsCrisp").style.backgroundImage=`url(${GA.scroll})`;$("gsPaper").style.backgroundImage=$("gsRt").style.backgroundImage=$("gsRb").style.backgroundImage=`url(${GA.scroll})`;
[["gsB0","scroll"],["gsB1","arch"],["gsB3","ven"],["gsB6","ring"]].forEach(([id,k])=>$(id).style.backgroundImage=`url(${GA[k]})`);$("gsBand").style.backgroundImage=`url(${GA.colsTop})`;
const OA={"env": "sa/f567cbede6.webp", "card": "sa/3ec4920683.webp", "ven": "sa/e3a271a8e2.webp", "p1": "sa/d87f66f908.webp", "p2": "sa/912dabd43d.webp", "p3": "sa/bc9759e4af.webp"};
$("olEnv").style.backgroundImage=`url(${OA.env})`;$("olCard").style.backgroundImage=$("olHero").style.backgroundImage=`url(${OA.card})`;$("olVenBg").style.backgroundImage=`url(${OA.ven})`;
const SA={"cover": "sa/bc085f4cb0.webp", "lake": "sa/81b3ed29c6.webp", "sun": "sa/2eb77e1ff2.webp", "page": "sa/798c0e552a.webp"};
$("swCover").style.backgroundImage=`url(${SA.cover})`;$("swn").style.setProperty("--swPage",`url(${SA.page})`);$("swn").style.setProperty("--swCover",`url(${SA.cover})`);
$("swLake").style.backgroundImage=$("swVig").style.backgroundImage=`url(${SA.lake})`;$("swSun").style.backgroundImage=`url(${SA.sun})`;
const IA={"env": "sa/f7ba6bb6ed.webp", "open": "sa/e3df0a4c10.webp", "card": "sa/f3fdac23da.webp", "lace": "sa/24e7f6c447.webp", "fTR": "sa/cc6a0a2968.webp", "fBL": "sa/1681f61299.webp"};
document.querySelectorAll(".iv-fl").forEach(e=>e.style.backgroundImage=`url(${IA.env})`);$("ivOpen").style.backgroundImage=$("ivFront").style.backgroundImage=`url(${IA.open})`;
$("ivCard").style.backgroundImage=$("ivHero").style.backgroundImage=$("ivEnd").style.backgroundImage=`url(${IA.card})`;$("ivLaceB").style.backgroundImage=$("ivLaceF").style.backgroundImage=`url(${IA.lace})`;
document.querySelectorAll(".iv-cnr.tr").forEach(e=>e.style.backgroundImage=`url(${IA.fTR})`);document.querySelectorAll(".iv-cnr.bl").forEach(e=>e.style.backgroundImage=`url(${IA.fBL})`);
const FA={"env": "sa/a658a64fa8.webp", "base": "sa/a460288da1.webp", "cardA": "sa/7d69ad5a0d.webp", "cardB": "sa/d376ec3133.webp"};
$("fyBase").style.backgroundImage=`url(${FA.base})`;$("fyFlap").style.backgroundImage=`url(${FA.env})`;$("fyCard").style.backgroundImage=`url(${FA.cardA})`;
$("fyk").style.setProperty("--fyA",`url(${FA.cardA})`);$("fyk").style.setProperty("--fyB",`url(${FA.cardB})`);
const BA={"door": "sa/dd10f64903.webp", "aisle": "sa/616df59e5d.webp", "c1": "sa/e601df2f7f.webp", "c2": "sa/43e6c76ea8.webp", "c3": "sa/b1c8688ce6.webp", "c4": "sa/26c5ad3dc3.webp"};
document.querySelectorAll(".bb-half").forEach(e=>e.style.backgroundImage=`url(${BA.door})`);

/* ---------------- templates & palettes ---------------- */
const P=(bg,main,d,l,paper,ink,gold,muted)=>({bg,main,"main-d":d,"main-l":l,paper,ink,gold,muted});
const TPL={
  classic:{name:"كلاسيك فخم",opener:"env",pals:[
    P("#3d0f19","#6d1f2f","#4a121e","#8e3446","#f7efe6","#3a1a20","#c9a463","#8a6b6f"),
    P("#0e2a21","#1f4d3f","#123328","#2f6b58","#f3f0e6","#17302a","#c8a65f","#5f7a70"),
    P("#0e1529","#1f2c4d","#121b33","#33446e","#f2f0ea","#1a2236","#c9ab6b","#6a7389"),
    P("#0b0a0a","#1d1b1c","#0e0d0d","#353133","#f5f1ea","#1d1b1c","#cfae6c","#6f6a6b")]},
  floral:{name:"ورود وأزهار",opener:"doors",pals:[
    P("#f7ece9","#b9707a","#8f4f58","#e8c4c6","#fffaf8","#4b2a2e","#c79a6b","#9a7a7d"),
    P("#eef1ea","#6f8f72","#4d6b51","#c9d8c5","#fcfdfa","#2e3d30","#b9a06a","#7d8a7e"),
    P("#f1edf6","#8b74ad","#634e87","#d9cdea","#fdfbff","#3a2f4a","#c2a36f","#8a7f99")]},
  modern:{name:"مودرن بسيط",opener:"cover",pals:[
    P("#f6f3ee","#1c1c1c","#000000","#d8d2c8","#fffdf9","#1c1c1c","#a8916b","#8b857c"),
    P("#efe6da","#7a5c43","#5b4231","#d9c7b0","#faf6f0","#3b2c20","#b08a5a","#937e6a"),
    P("#eceee4","#4f5a3a","#363f27","#c9cfb6","#fbfcf7","#2a3020","#a69563","#7d8470")]},
  brd:{name:"Bordeaux",opener:"brd",pals:[
    P("#3d0d18","#5b1626","#3d0d18","#e9d6c6","#f3ebe0","#4a2a2a","#b08d57","#7a5a55")]},
  lav:{name:"Lavender",opener:"lav",pals:[
    P("#f7f3f6","#8b78a6","#5d4f70","#e3dbea","#fbf8fd","#4a4057","#b49a6a","#857a92")]},
  gld:{name:"Golden Scroll",opener:"gld",pals:[
    P("#f3e8d4","#8d6324","#6b4a18","#e9c983","#fff8e8","#6b5022","#b88f45","#9a7c48")]},
  olv:{name:"Olive Lace",opener:"olv",pals:[
    P("#ebe5d8","#4f5638","#3f4630","#c4bea5","#f6f1e3","#55573f","#8b8a6c","#7a7a5e")]},
  swn:{name:"Once Upon a Time",opener:"swn",pals:[
    P("#efe6da","#5b6c84","#46566c","#d8c8ae","#fbf8f1","#6f604c","#c9b48e","#9b8a72")]},
  ivy:{name:"Ivory Lily",opener:"ivy",pals:[
    P("#efe8de","#8f7a5c","#6e5c44","#e0d3be","#fbf8f2","#6e5c44","#bfa98a","#a08c6c")]},
  fyk:{name:"Satin Bow",opener:"fyk",pals:[
    P("#f6e6de","#c27f8b","#9a5562","#f2d6dc","#fbf1ec","#8a5a64","#c9a07a","#b9939a")]},
  bab:{name:"Rose Gate",opener:"bab",pals:[
    P("#f6eee2","#9a7444","#7a5a2c","#e6d6c0","#f6eee2","#6b5236","#b08a50","#a08a6c")]},
  royal:{name:"Rose Palace",opener:"royal",pals:[
    P("#f9e5d1","#6e1424","#4a0d18","#e6d6c0","#f9e5d1","#3b2a22","#a57a35","#5c4637")]},
  garden:{name:"Rose Garden",opener:"seal",pals:[
    P("#f4ebdf","#6e1424","#4a0d18","#e6d6c0","#f4ebdf","#5b4a3a","#a8823f","#8a7a68")]},
  velvet:{name:"Royal Velvet",opener:"photo",pals:[
    P("#2a0a10","#7a1c2e","#5a1424","#e9c9cf","#faf3eb","#3a1418","#c9a463","#8a6b6f")]},
  islamic:{name:"زخارف إسلامية",opener:"doors",pals:[
    P("#0c1630","#13224a","#0a1430","#23396f","#f6f0e1","#13224a","#d4af5f","#7a7f92"),
    P("#082820","#0f3d31","#072219","#1d5c4a","#f4efe0","#0f3d31","#d4af5f","#6c8279"),
    P("#2a0b12","#4f1422","#320b15","#742236","#f7efe2","#4f1422","#d6b066","#8b6b70")]}
};
const TRACKS=[
  {id:"design",name:"مزيكا التصميم",sub:"المقطوعة الأصلية للتصميم"},
  {id:"none",name:"من غير مزيكا"},
  {id:"hbd",name:"هابي بيرث داي",sub:"صندوق موسيقى",src:"music-hbd.mp3"},
  {id:"hbdpiano",name:"هابي بيرث داي",sub:"بيانو",src:"music-hbdpiano.mp3"},
  {id:"party",name:"حفلة مبهجة",sub:"إيقاع فرحان",src:"music-party.mp3"},
  {id:"zaffa",name:"زفة مصري",sub:"طبلة ومزمار",src:"music-zaffa.mp3"},
  {id:"zaffa2",name:"زفة سريعة",sub:"إيقاع فرح",src:"music-zaffa2.mp3"},
  {id:"oud",name:"عود شرقي",sub:"حجاز مع طبلة هادية",src:"music-oud.mp3"},
  {id:"oudsolo",name:"تقاسيم عود",sub:"نهاوند هادي",src:"music-oudsolo.mp3"},
  {id:"quran",name:"تلاوة قرآنية",sub:"آيات هادية بصوت قارئ",src:"music-quran.mp3"},
  {id:"ney",name:"ناي وعود",sub:"روحاني وهادي",src:"music-ney.mp3"},
  {id:"orient",name:"أوركسترا شرقي",sub:"كمنجات وطبلة",src:"music-orient.mp3"},
  {id:"piano",name:"بيانو رومانسي",sub:"ناعم ودافي",src:"music-piano.mp3"},
  {id:"piano2",name:"بيانو هادي",sub:"فالس رقيق",src:"music-piano2.mp3"},
  {id:"waltz",name:"الرقصة الأولى",sub:"بيانو وكمنجات",src:"music-waltz.mp3"},
  {id:"canon",name:"كانون",sub:"المقطوعة الكلاسيك للأفراح",src:"music-canon.mp3"},
  {id:"bridal",name:"مارش الزفاف",sub:"Here comes the bride",src:"music-bridal.mp3"},
  {id:"entrance",name:"دخلة ملكية",sub:"كمنجات فخمة",src:"music-entrance.mp3"},
  {id:"harp",name:"هارب حالم",sub:"ناعمة وحالمة",src:"music-harp.mp3"},
  {id:"box",name:"صندوق موسيقى",sub:"تهويدة رقيقة",src:"music-box.mp3"},
  {id:"custom",name:"ارفعي أغنيتك من موبايلك",sub:"اختاري ملف صوت من «الملفات»"}
];
/* Signature designs live in their own folders; the studio passes the couple's details to them */
const SIG={llt:{dir:"lace-letter",name:"The Lace Letter",th:"lace-letter/closed.webp",price:299},aib:{dir:"amore-in-bloom",name:"Amore in Bloom",th:"amore-in-bloom/cover.webp",price:299},lav:{dir:"lavender-vows",name:"Lavender Vows",th:"lavender-vows/cover.webp",price:299},hsh:{dir:"rose-keepsake",name:"Rose Keepsake",th:"rose-keepsake/0.webp"},rlc:{dir:"royal-lace",name:"Royal Lace",th:"custom/royal/f.webp"},bbl:{dir:"burgundy-bloom",name:"Burgundy Bloom",th:"home-t-bloom.webp"},ilr:{dir:"ivory-lace-royal",name:"Ivory Lace Royal",th:"home-t-ivoryroyal.webp"},
  pls:{dir:"pearl-silk",name:"Pearl & Silk",th:"home-t-pearl.webp"},bhy:{dir:"blue-hydrangea",name:"Blue Hydrangea",th:"home-t-hydrangea.webp"},
  uws:{dir:"unwritten-story",name:"The Unwritten Story",th:"home-t-unwritten.webp"},bgd:{dir:"blushing-garden",name:"Blushing Garden",th:"home-t-blush.webp"},
  vlt:{dir:"velvet-letter",name:"Velvet Letter",th:"velvet-letter/thumb.webp"},
  yqt:{dir:"yaqout",name:"Ruby Velvet",th:"yaqout/thumb.webp"},
  enp:{dir:"enchanted-palace",name:"Enchanted Palace",th:"enchanted-palace/thumb.webp"},
  pgt:{dir:"palace-gate",name:"Palace Gate",th:"palace-gate/thumb.webp"},
  snd:{dir:"sunset-doors",name:"Sunset Doors",th:"sunset-doors/thumb.webp"},
  swp:{dir:"swan-palace",name:"Swan Palace",th:"swan-palace/thumb.webp"},
  ica:{dir:"ivory-calla",name:"Ivory Calla",th:"ivory-calla/thumb.webp"},
  hop:{dir:"heart-of-pearl",name:"Heart of Pearl",th:"heart-of-pearl/start.jpg"},
  ghv:{dir:"golden-harvest",name:"Golden Harvest",th:"golden-harvest/thumb.webp"},
  rvl:{dir:"rose-veil",name:"Rose Veil",th:"rose-veil/4287.webp?v=6"},
  blp:{dir:"blush-promise",name:"Blush Promise",th:"blush-promise/closed.webp",price:299},
  vcl:{dir:"velvet-calla",name:"Velvet Calla",th:"velvet-calla/thumb.webp",price:299},
  smn:{dir:"sage-moon",name:"Sage Moon",th:"sage-moon/thumb.webp?v=2"},   ivs:{dir:"ivory-sonata",name:"Ivory Sonata",th:"ivory-sonata/start.webp",price:299},
  mbx:{price:399,dir:"music-box",name:"The Music Box",th:"music-box/thumb.webp?v=2"},
  sgp:{dir:"sage-peony",name:"Sage & Peony",th:"home-t-sage.webp"},
  sgm:{dir:"sage-meadow",name:"Sage Meadow",th:"home-t-meadow.webp"},
  ilt:{dir:"ivory-lantern",name:"Ivory Lantern",th:"home-t-lantern.webp"},
  tsn:{dir:"terracotta-sunset",name:"Terracotta Sunset",th:"home-t-terracotta.webp"},
  azl:{dir:"azure-lake",name:"Azure Lake",th:"home-t-azure.webp"},
  gdc:{dir:"golden-calla",name:"Golden Calla",th:"home-t-calla.webp"},
  sga:{dir:"sage-arch",name:"Sage Arch",th:"home-t-arch.webp"},
  bsw:{dir:"blush-swan",name:"Blush Swan",th:"home-t-swan.webp"},
  olg:{dir:"olive-grove",name:"Olive Grove",th:"home-t-olive.webp"},
  bdy:{dir:"birthday-balloons",name:"Balloon Party",th:"bday/t-balloons.webp"},
  bdn:{dir:"birthday-gold",name:"Golden Night",th:"bday/t-gold.webp"},
  sbg:{dir:"sebou-girl",name:"Little Bloom 🎀",th:"sebou/t-girl.webp"},
  ssg:{dir:"sebou-story-girl",name:"Sweet Story 🦋",th:"sebou/t-story-girl.webp"},
  ssb:{dir:"sebou-story-boy",name:"Sky Story 💙",th:"sebou/t-story-boy.webp"},
  sbb:{dir:"sebou-boy",name:"Little Sky 💙",th:"sebou/t-boy.webp"},
  rbw:{dir:"rabee-her",name:"Golden Spring 🌿",th:"rabee/t-her.webp"},
  rbm:{dir:"rabee-him",name:"Golden Prime ✨",th:"rabee/t-him.webp"}};
const SIG_PALS={vlt:[P("#f6e9dc","#6d1f2f","#4a0f1c","#8a2c3f","#fbf4ea","#3a1a20","#c9a463","#8a6b6f")],enp:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],yqt:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],bbl:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],
  ilr:[P("#f3ead9","#efe4d0","#d9c9ad","#f7f0e2","#fffaf2","#5a4a35","#c9a463","#8a7a62"),P("#e9eee3","#a9b996","#7f9172","#cfd9c4","#fafcf7","#3d4a34","#c9a463","#7d8a72"),P("#e7eef5","#a9c2da","#7f9bb8","#cfdcea","#f8fbfe","#2f4258","#c9a463","#7a8798"),P("#f6e7e6","#e3b9b6","#c99592","#f0d4d2","#fffafa","#5a3a38","#c9a463","#9a7a78")],
  pls:[P("#f3e3d2","#efe0cc","#d8c2a2","#f7ecdf","#fffaf2","#6f5232","#c49a58","#8f714c")],
  bhy:[P("#e7eef5","#a9c2da","#7f9bb8","#cfdcea","#f8fbfe","#2f4258","#c9a463","#7a8798"),P("#e9eee3","#a9b996","#7f9172","#cfd9c4","#fafcf7","#3d4a34","#c9a463","#7d8a72"),P("#f6e7e6","#e3b9b6","#c99592","#f0d4d2","#fffafa","#5a3a38","#c9a463","#9a7a78"),P("#f3ead9","#efe4d0","#d9c9ad","#f7f0e2","#fffaf2","#5a4a35","#c9a463","#8a7a62")],
  uws:[P("#050403","#0b0805","#000","#2a1d0c","#f7dca4","#f7dca4","#f3c46e","#a08a63")],
  bgd:[P("#eef1ea","#7d9a7a","#5d7a5a","#c9d8c5","#fbf7f3","#3d4a3a","#e3b0ae","#7d8a7e")],
  pgt:[P("#f3e6d3","#c9a463","#8a6630","#e9d6b8","#fbf5ec","#6a4e2a","#c9a463","#8e7656")],
  snd:[P("#f3e6d6","#a07d45","#7d5b2c","#e9d6b8","#fbf5ec","#5e4a33","#a07d45","#8f7a62")],
  swp:[P("#f3e2d3","#b47a7c","#9c6466","#e8c4b8","#fbf3ea","#6e5548","#b47a7c","#9a8173")],
  ica:[P("#eadfcb","#907134","#614523","#b39965","#f3ede4","#64451f","#937031","#ae9271")],
  hop:[P("#ede2d1","#435466","#425265","#ac9573","#f3f1ee","#435466","#a99a83","#aea79d")],
  ghv:[P("#eed8ac","#996b32","#674520","#c79651","#fff9ee","#58371f","#ab8249","#877364")],
  rvl:[P("#f6d3ce","#7d8857","#56603a","#e8b4b8","#fbefe6","#4a4436","#c9828a","#8a7a6c")],
  aib:[P("#f4efe8","#ae8c79","#514334","#cb8e84","#fffcf5","#984f43","#bb9853","#788974")], lav:[P("#f1eae4","#ae8c99","#473843","#cdc0d2","#fffaf7","#694f61","#bb9853","#8b7683")], hsh:[P("#f3e4d2","#bb9582","#553128","#d7aba2","#fffdf8","#61402f","#90603e","#955d5c")],blp:[P("#faf5ec","#949c80","#474d33","#d7aba2","#fffdf8","#474d33","#90603e","#955d5c")],vcl:[P("#f1e8dc","#6c6d38","#4b1420","#c9a0a6","#fffaf3","#5a2a2e","#b08d57","#5f6b32")],
  smn:[P("#f4efe2","#7f8c6a","#3d4936","#e7b8b4","#fbf8ee","#4a5541","#c9a96b","#8a957a")],   ivs:[P("#efeeeb","#ad884a","#493e36","#cfaaa8","#fbf8f2","#493e36","#83612e","#acb39c")],
  mbx:[P("#f1e7d8","#b58257","#754327","#e7b3b1","#fbf7ef","#5e382c","#c98a90","#896b56")],
  sgp:[P("#f1e7d8","#8fa58a","#4f6449","#e7b3b1","#fbf7ef","#3e463a","#c98a90","#7d8577")],
  sgm:[P("#f4efe6","#8a9a74","#4e5f45","#c9d3b8","#faf7f1","#3e4339","#a8946c","#8a8b80")],
  ilt:[P("#f4eadb","#9b7350","#7a5634","#e2d1b6","#fffdf9","#6e5844","#5d6843","#a8927a")],
  tsn:[P("#fbf7f2","#c97a52","#b8653d","#f2b48e","#fffdfa","#5c524c","#b8653d","#8d827a")],
  azl:[P("#faf8f4","#a9c6dc","#56799a","#d7e6f1","#fffdf9","#3f4852","#c9a463","#8b9097")],
  rlc:[P("#faf1ec","#681f36","#481025","#cab197","#fffaf2","#481025","#681f36","#9f7576")],
  gdc:[P("#f3eadc","#b08a4a","#8c6a32","#d6bd8a","#fffaf2","#5c4a36","#b08a4a","#8f7d66")],
  sga:[P("#f4eee3","#8a9a74","#55684a","#c9d3b8","#fbf7ef","#3f4a36","#c9a463","#7d8577")],
  bsw:[P("#f8ece9","#e2aab0","#9b5a65","#f0d2d5","#fffaf8","#5c3f44","#c9a463","#9a8285")],
  olg:[P("#f4ede1","#7d8a62","#5b6b47","#d8cfb8","#fbf7ef","#3f3a2e","#b48a4a","#7d735f")],
  bdy:[P("#fff6ef","#f6a5b8","#e0607e","#a8dcc8","#fffaf8","#5a3a63","#f3d36b","#86708c")],
  bdn:[P("#0f0c16","#211a2c","#0b0910","#e9c977","#f6e2a2","#efe6d2","#e9c977","#b9ad95")],
  sbg:[P("#fdf5f4","#efb2c1","#c4607a","#fbe6ea","#fffafa","#5a3a45","#e294a8","#8f6f78")],
  ssb:[P("#f4f9fd","#b7d3ef","#3f6f9f","#e7f0f9","#fbfdff","#2f4256","#7fa9d6","#6b7f93")],
  ssg:[P("#fdf5f4","#f7b6c8","#b8556f","#fbe6ea","#fffafa","#4a3038","#e98fa8","#8f6f78")],
  sbb:[P("#f4f9fd","#a8c8e8","#4a7aab","#e7f0f9","#fbfdff","#33465a","#86b0da","#6b7f93")],
  rbw:[P("#f5f3ea","#a9b996","#6f8a62","#e4e9dc","#fffdf7","#3b4535","#b8904a","#7a8370")],
  rbm:[P("#f2f4f8","#22365c","#1d2c48","#dae0eb","#fbfcff","#23314a","#b8904a","#6a778e")]};
/* birthday invitations (their own price and form wording) */
const BD_TPL=["bdy","bdn"];const isBd=k=>BD_TPL.includes(k);
const SB_TPL=["sbg","sbb","ssg","ssb"];const isSb=k=>SB_TPL.includes(k);const RB_TPL=["rbw","rbm"];const isRb=k=>RB_TPL.includes(k);const KID_TPL=BD_TPL.concat(SB_TPL,RB_TPL);const isKid=k=>KID_TPL.includes(k);
SIG_PALS.llt=SIG_PALS.smn;
Object.keys(SIG).forEach(k=>TPL[k]={name:SIG[k].name,opener:"ext",pals:SIG_PALS[k]});
/* designs made in the dashboard studio (folder custom/, key "x"+6): registered like a Signature design so the order, edit, preview and payment paths stay the same */
const CD_RE=/^x[a-z0-9]{6}$/;
function cdReg(k,info){if(!CD_RE.test(k||""))return false;info=info||{};const o=SIG[k]||{};SIG[k]={dir:"custom",name:info.name||o.name||"تصميم خاص",th:info.thumb||o.th||"",cd:1,price:o.price};if(k==="xuvqh22")SIG[k].th="cards/blush-garden.webp?v=1";/* same cover as the gallery */
  TPL[k]={name:SIG[k].name,opener:"ext",pals:SIG_PALS.vlt};if(info.category==="birthday"&&!BD_TPL.includes(k)){BD_TPL.push(k);KID_TPL.push(k)}if(!CFG.premium.includes(k))CFG.premium.push(k);return true}
const SIG_ALBUM=["llt","aib","lav","hsh","smn","ivs","ica","hop","ghv","xqbh1yg","vlt","yqt","olg","bbl","ilr","bhy","bgd","sgm","ilt","tsn","azl","gdc","sga","bsw"];
const HIDDEN_TPL=["classic","modern","islamic","floral"];let state={tpl:"brd",pal:0,music:"box"};
let customUrl=null;

/* ---------------- svg helpers ---------------- */
function star8(cx,cy,R,r){let p=[];for(let i=0;i<16;i++){const a=Math.PI/8*i-Math.PI/2,rr=i%2?r:R;p.push((cx+rr*Math.cos(a)).toFixed(2)+","+(cy+rr*Math.sin(a)).toFixed(2));}return p.join(" ");}
function geoTile(stroke,fill){ // islamic tile 60x60
  return `<g fill="${fill||'none'}" stroke="${stroke}" stroke-width="1"><polygon points="${star8(30,30,20,13)}"/><polygon points="${star8(30,30,10,6)}"/>
  <polygon points="${star8(0,0,20,13)}"/><polygon points="${star8(60,0,20,13)}"/><polygon points="${star8(0,60,20,13)}"/><polygon points="${star8(60,60,20,13)}"/></g>`;
}
function floralTile(c,c2){ // 80x80
  let s=`<g fill="none" stroke="${c}" stroke-width="1">`;
  for(let i=0;i<5;i++){const a=i*72;s+=`<ellipse cx="20" cy="12" rx="4" ry="8" transform="rotate(${a} 20 20)" fill="${c2}"/>`;}
  s+=`<circle cx="20" cy="20" r="3" fill="${c}"/><path d="M28 28c10 6 18 6 26 0M54 28c4 10 12 14 20 14"/>
  <ellipse cx="40" cy="31" rx="3" ry="6" transform="rotate(-50 40 31)" fill="${c2}"/><ellipse cx="66" cy="38" rx="3" ry="6" transform="rotate(60 66 38)" fill="${c2}"/>`;
  for(let i=0;i<5;i++){const a=i*72;s+=`<ellipse cx="60" cy="62" rx="3" ry="6" transform="rotate(${a} 60 68)" fill="${c2}"/>`;}
  return s+`</g>`;
}
function patternSvg(el,id,w,h,inner){
  el.innerHTML=`<defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/>`;
}
function wreath(c,c2){
  let s=`<g>`;
  for(let i=0;i<28;i++){const a=i/28*360;s+=`<ellipse cx="100" cy="22" rx="5" ry="11" transform="rotate(${a} 100 100) rotate(${i%2?35:-35} 100 22)" fill="${c2}" stroke="${c}" stroke-width=".8"/>`;}
  for(let i=0;i<6;i++){const a=i/6*360+15;let f="";for(let k=0;k<5;k++)f+=`<ellipse cx="100" cy="14" rx="4.5" ry="7" transform="rotate(${k*72} 100 21)" fill="${c}" opacity=".85"/>`;s+=`<g transform="rotate(${a} 100 100)">${f}<circle cx="100" cy="21" r="2.5" fill="#fff"/></g>`;}
  return s+`<circle cx="100" cy="100" r="62" fill="rgba(255,255,255,.85)" stroke="${c}" stroke-width="1"/></g>`;
}
function islamicMedal(g,bg){
  return `<polygon points="${star8(100,100,96,70)}" fill="${bg}" stroke="${g}" stroke-width="2"/><polygon points="${star8(100,100,84,62)}" fill="none" stroke="${g}" stroke-width="1"/><circle cx="100" cy="100" r="54" fill="none" stroke="${g}" stroke-width="1"/>`;
}

/* ---------------- builder UI ---------------- */
const d0=new Date(Date.now()+60*864e5);$("date").dataset.demo=d0.toISOString().slice(0,10);

function thumb(k){
  if(SIG[k])return `<svg class="thumb" viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice"><image href="" data-lz="${/^home-t-/.test(SIG[k].th)?"th/"+SIG[k].th:SIG[k].th}" x="0" y="-60" width="160" height="285" preserveAspectRatio="xMidYMid slice"/></svg>`;
  const p=TPL[k].pals[0];
  const art={
    classic:`<rect width="160" height="110" fill="${p.bg}"/><rect x="50" y="12" width="60" height="86" rx="4" fill="${p.main}"/><path d="M50 12l30 40 30-40" fill="${p["main-l"]}"/><circle cx="80" cy="52" r="9" fill="${p.gold}"/>`,
    floral:`<rect width="160" height="110" fill="${p.bg}"/><g transform="translate(35 10) scale(.45)">${wreath(p.main,p["main-l"])}</g>`,
    modern:`<rect width="160" height="110" fill="${p.paper}"/><text x="80" y="52" text-anchor="middle" font-family="Reem Kufi" font-size="18" fill="${p.ink}">يوسف</text><line x1="62" x2="98" y1="62" y2="62" stroke="${p.ink}"/><text x="80" y="82" text-anchor="middle" font-family="Tajawal" font-size="10" fill="${p.muted}">١٩ . ١٢ . ٢٠٢٦</text>`,
    brd:`<image href="" data-lz="${BDA.env}" x="0" y="-90" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    lav:`<image href="" data-lz="${LA.env}" x="0" y="-110" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    gld:`<image href="" data-lz="${GA.scroll}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    olv:`<image href="" data-lz="${OA.env}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    swn:`<image href="" data-lz="${SA.cover}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    ivy:`<image href="" data-lz="${IA.env}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    fyk:`<image href="" data-lz="${FA.env}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    bab:`<image href="" data-lz="${BA.door}" x="0" y="-70" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    royal:`<rect width="160" height="110" fill="#f3e6d6"/><path d="M0 0L80 58L160 0" fill="none" stroke="#e2d2bd" stroke-width="1.5"/><image href="" data-lz="${RA.rSeal}" x="52" y="27" width="56" height="56"/><text x="80" y="60" text-anchor="middle" font-family="Cormorant Garamond" font-style="italic" font-size="15" fill="#d8b46d">K&amp;S</text>`,
    garden:`<image href="" data-lz="${document.querySelector('.sl-wrap img').src}" x="0" y="-80" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    velvet:`<image href="" data-lz="${document.querySelector('.ph-wrap img').src}" x="0" y="-60" width="160" height="285" preserveAspectRatio="xMidYMid slice"/>`,
    islamic:`<rect width="160" height="110" fill="${p.main}"/><g opacity=".35">${geoTile(p.gold)}</g><g transform="translate(46 21) scale(.34)">${islamicMedal(p.gold,p.main)}</g>`
  }[k];
  return `<svg class="thumb" viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice">${art}</svg>`;
}
cdReg("xqbh1yg",{name:"Lace Veil",thumb:"cards/lace-veil-white-thumb.webp"});
["aib","lav","hsh","blp","vcl","smn","llt","ivs","ica","hop","ghv","xqbh1yg","rlc","vlt","yqt","pgt","snd","swp","enp","rvl","olg","bsw","sga","gdc","azl","tsn","ilt","sgm","mbx","sgp","bbl","ilr","pls","bhy","uws","bgd"].concat(Object.keys(TPL).filter(k=>!SIG[k]&&!HIDDEN_TPL.includes(k)),KID_TPL).forEach(k=>mkTpl(k));
$("tpls").addEventListener("click",e=>{const k=e.target.closest(".tpl")?.dataset.k;if(k&&k!==state.tpl&&!edit.slug&&!edit.code&&!PREP.tok&&window.FhDrafts?.choose(k,true)){e.stopImmediatePropagation();e.preventDefault()}},true);
function mkTpl(k,first){
  const b=document.createElement("button");b.className="tpl"+(isKid(k)?" bdt":"");b.dataset.k=k;if(isBd(k))b.dataset.g="bd";if(isSb(k))b.dataset.g="sb";if(isRb(k))b.dataset.g="rb";
  b.innerHTML=thumb(k)+`<b>${TPL[k].name}</b>`+(CFG.premium.includes(k)?`<span class="prem">فاخر ✦</span>`:"");
  b.onclick=()=>{const was=!!SIG[state.tpl];state.tpl=k;px("ViewContent",evData({tpl:k}),{once:"vc:"+k});if(k==="blp")$("kindChips").querySelector('button[data-v="حفل خطوبة"]')?.click();if(k==="swp"&&$("kind").value==="حفل زفاف")$("kind").value="حفل خطوبة";state.pal=0;if(SIG[k]&&!was)state.music="design";if(!SIG[k]&&state.music==="design")state.music="box";drawBuilder();save();};
  const grid=$("tpls");if(k==="mbx")grid.prepend(b);else if(first)grid.insertBefore(b,grid.firstElementChild?.dataset.k==="mbx"?grid.firstElementChild.nextSibling:grid.firstChild);else grid.appendChild(b);
  if(SIG[k]&&SIG[k].cd){const im=b.querySelector("image");if(im&&SIG[k].th)im.setAttribute("href",SIG[k].th)}
  return b;
}
/* public studio designs join the list; a private one opens by its link (#cd=ID) already chosen */
(function(){try{
  const url="https://fjoyqftndulavcjcxaya.supabase.co/rest/v1/rpc/",key="sb_publishable_RaxsucJi-Mlswbr0ZCQSKw_GAq79mui";
  const rpc=(f,b)=>fetch(url+f,{method:"POST",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify(b||{})}).then(r=>r.ok?r.json():null).catch(()=>null);
  const m=location.hash.match(/[#&]cd=(x[a-z0-9]{6})/);
  rpc("list_catalog_designs").then(l=>{(l||[]).forEach(x=>{if(x.price){cdReg(x.id,{name:x.name,thumb:x.img});SIG[x.id].price=x.price}});try{drawBuilder()}catch(e){}});
  rpc("list_custom_designs").then(l=>{(l||[]).slice().reverse().forEach(x=>{if(document.querySelector('.tpl[data-k="'+x.id+'"]'))return;cdReg(x.id,x);mkTpl(x.id,true)});
    if(CD_RE.test(state.tpl)&&!document.querySelector('.tpl[data-k="'+state.tpl+'"]')){rpc("custom_design_info",{p_id:state.tpl}).then(x=>{if(x){cdReg(x.id,x);mkTpl(x.id,true);drawBuilder()}})}
    if(m)rpc("custom_design_info",{p_id:m[1]}).then(x=>{if(!x)return;cdReg(x.id,x);let b=document.querySelector('.tpl[data-k="'+x.id+'"]');if(!b)b=mkTpl(x.id,true);
      state.tpl=x.id;state.pal=0;state.music="design";drawBuilder();save();try{b.scrollIntoView({block:"nearest",inline:"center"})}catch(e){}});
    else drawBuilder()});
}catch(e){}})();
TRACKS.forEach(t=>{
  const d=document.createElement("div");d.className="trk";d.dataset.k=t.id;
  d.innerHTML=`<button class="nm">${t.name}${t.sub?`<small>${t.sub}</small>`:""}</button>`+((t.id!=="none"&&t.id!=="custom"&&t.id!=="design")?`<button class="play" aria-label="اسمعي">▶</button>`:"");
  d.querySelector(".nm").onclick=()=>{if(t.id==="custom"&&(!customUrl||state.music==="custom")){$("audioFile").click();return}Music.stop();state.music=t.id;drawBuilder();save();};
  const pb=d.querySelector(".play");
  if(pb)pb.onclick=()=>{ if(Music.playing===t.id){Music.stop();}else{Music.play(t.id);} drawBuilder(); };
  $("tracks").appendChild(d);
});
/* the chosen song stays on this phone (not uploaded yet), so leaving and coming back keeps it */
function songDb(){return new Promise((res,rej)=>{try{const q=indexedDB.open("farhetna_song",1);q.onupgradeneeded=()=>q.result.createObjectStore("s");q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}})}
function songKeep(f){songDb().then(db=>{const t=db.transaction("s","readwrite");t.objectStore("s").put({b:f,n:f.name||"",ty:f.type||""},"cur")}).catch(()=>{})}
function songBack(){if(state.music!=="custom"||customUrl)return;
  songDb().then(db=>new Promise(res=>{const q=db.transaction("s").objectStore("s").get("cur");q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)})).then(v=>{
    if(!v||!v.b||customUrl||edit.code||state.music!=="custom")return;let f=v.b;try{if(!(f instanceof File))f=new File([f],v.n||"song.mp3",{type:v.ty||f.type||""})}catch(e){}
    customFile=f;customUrl=URL.createObjectURL(f);$("upName").textContent="✔ "+(v.n||"أغنيتك");try{drawBuilder()}catch(e){}}).catch(()=>{})}
$("audioFile").onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  /* no "accept" filter: iPhone greys out audio files saved without an extension, so the file is checked here instead */
  const u=URL.createObjectURL(f),a=new Audio();a.preload="metadata";
  a.onloadedmetadata=()=>{if(customUrl&&/^blob:/.test(customUrl))URL.revokeObjectURL(customUrl);customUrl=u;customFile=f;edit.songUrl=null;$("upName").textContent="✔ "+f.name;songKeep(f);Music.stop();state.music="custom";drawBuilder();save();};
  a.onerror=()=>{URL.revokeObjectURL(u);e.target.value="";$("uploadBox").classList.add("show");$("upName").textContent="الملف ده مش أغنية أو مش بيشتغل، جربي ملف mp3 أو m4a";};
  a.src=u;
};
let bdMode=null;
const WEDTRK=["zaffa","zaffa2","bridal","entrance","waltz","orient","oudsolo","ney"],BDTRK=["hbd","hbdpiano","party"];
function applyMode(){const g=isBd(state.tpl)?"bd":isSb(state.tpl)?"sb":isRb(state.tpl)?"rb":"wed",on=g!=="wed";
  document.querySelectorAll(".tpl").forEach(b=>b.hidden=(b.dataset.g||"wed")!==g);
  document.querySelectorAll(".trk").forEach(d=>{const k=d.dataset.k;if(WEDTRK.includes(k))d.hidden=on;if(BDTRK.includes(k))d.hidden=g!=="bd"});
  if(g!=="bd"&&BDTRK.includes(state.music))state.music=SIG[state.tpl]?"design":"box";
  if(on&&WEDTRK.includes(state.music))state.music="design";
  if(g===bdMode)return;const prev=bdMode;bdMode=g;document.body.classList.toggle("bdmode",on);
  const X={bd:{hd:"دعوة عيد ميلاد تفاعلية بلينك واحد، تتبعت لكل الضيوف",st2:"صاحب عيد الميلاد",gr:"الاسم",br:"هيكمّل كام سنة؟ (اختياري)",ven:"مكان الحفلة",dr:"ملاحظة للبس أو الثيم (اختياري)",ph:"صور صاحب عيد الميلاد",hero:"الصورة الرئيسية (بتظهر في أول الدعوة)",alb:"صور حلوة (لحد ٤ صور)",bph:"مثلًا ٥",kind:"عيد ميلاد",
        prog:"5:00 م - استقبال الضيوف\n6:30 م - قطع التورتة\n7:00 م - فتح الهدايا",n1:"ليلى",n2:"٥",intro:"وجودكم هو أحلى هدية 🎁\nمستنيينكم نحتفل سوا"},
    sb:{hd:"دعوة سبوع تفاعلية بلينك واحد، تتبعت لكل الضيوف",st2:"البيبي",gr:"اسم البيبي",br:"بنت / ابن مين؟ (اختياري) – زي: بنت أحمد ومنى",ven:"مكان السبوع",dr:"ملاحظة للبس (اختياري)",ph:"صور البيبي",hero:"صورة البيبي (بتظهر في أول الدعوة)",alb:"صور حلوة (لحد ٤ صور)",bph:"بنت أحمد ومنى",kind:"سبوع",
        prog:"6:00 م - استقبال الضيوف\n6:30 م - دق الهون والغربال\n7:00 م - زفة الشموع\n7:30 م - توزيع الحلويات",n1:"وتين",n2:"بنت أحمد ومنى",intro:"جت الدنيا تنوّرها 🎀\nوعايزين نحتفل بيها مع أغلى الناس في سبوعها"},
    rb:{hd:"دعوة عيد ميلاد فاخرة بلينك واحد، تتبعت لكل الضيوف",st2:"صاحب / صاحبة عيد الميلاد",gr:"الاسم",br:"السن (رقم) – زي ٤٥",ven:"مكان الحفلة",dr:"ملاحظة للبس (اختياري)",ph:"صور من رحلة العمر",hero:"صورة (اختياري)",alb:"صور من سنين مختلفة (لحد ٤ صور)",bph:"٤٥",kind:"عيد ميلاد",
        prog:"8:00 م - الاستقبال\n8:30 م - لحظة المفاجأة\n9:00 م - العشاء\n10:00 م - التورتة والشموع",n1:"هند",n2:"٤٥",intro:"بكل الود ندعوكم لمشاركتها فرحتها"},
    wed:{hd:"اختاري تصميمك، ضيفي تفاصيل فرحك، وشاركيها مع حبايبك بلينك واحد.",st2:"العرسان",gr:"اسم العريس",br:"اسم العروسة",ven:"اسم القاعة / المكان",dr:"ملاحظة للبس (اختياري)",ph:"صوركم وقصتكم",hero:"الصورة الرئيسية (بتظهر أول ما الباب يتفتح)",alb:"ألبوم صوركم (لحد ٤ صور)",bph:"اكتبي اسم العروسة هنا",kind:"حفل زفاف",
        prog:"7:00 م - استقبال الضيوف\n8:00 م - دخول العروسين\n10:00 م - العشاء"}}[g];
  const T=(id,v)=>{const e=$(id);if(e)e.textContent=v};
  T("hdSub",X.hd);{const h=X.hd||"",w=!/عيد ميلاد|سبوع/.test(h);T("h7T",/سبوع/.test(h)?"دعوة سبوع تليق بأحلى بيبي":/عيد ميلاد/.test(h)?"دعوة عيد ميلاد تفرّح قلبهم":"دعوة فرح تليق بحكايتكم");const pb=document.querySelector(".p7 b");if(pb)pb.hidden=!w;}T("st2",X.st2);T("lGroom",X.gr);T("lBride",X.br);T("lVenue",X.ven);T("lDress",X.dr);T("stPh",X.ph);T("lHero",X.hero);T("lAlb",X.alb);
  document.querySelectorAll(".wedOnly").forEach(e=>e.hidden=on);
  ["mono","poem","closing"].forEach(id=>{$(id).hidden=on});$("story").hidden=on&&g!=="rb";const sl=document.querySelector('label[for="story"]');if(sl){sl.hidden=on&&g!=="rb";sl.classList.toggle("wedOnly",g!=="rb");sl.textContent=g==="rb"?"كلمة من القلب ليها / ليه (اختياري)":"قصتكم (كلمتين عنكم)"}
  const pr=$("pBride")&&$("pBride").closest(".row");if(pr)pr.hidden=on&&g!=="rb";const pgw=$("pGroom")&&$("pGroom").parentElement;if(pgw)pgw.hidden=g==="rb";const pbl=document.querySelector('label[for="pBride"]');if(pbl)pbl.textContent=g==="rb"?"التوقيع – من مين؟ (زي: ولادك كريم وسلمى)":"أهل العروسة";
  $("surpWrap").hidden=g!=="rb";
  $("bride").placeholder=X.bph;$("groom").placeholder="اكتبي "+X.gr+" هنا";$("groom").dataset.demo=X.n1||"يوسف";$("bride").dataset.demo=X.n2||"مريم";$("bride").inputMode=(g==="bd"||g==="rb")?"numeric":"text";$("program").placeholder=X.prog;
  if(on){$("kind").value=X.kind;
    const defs=[["يوسف","مريم"],["ليلى","٥"],["وتين","بنت أحمد ومنى"],["هند","٤٥"]];if(defs.some(d=>$("groom").value===d[0]&&$("bride").value===d[1])){$("groom").value=X.n1;$("bride").value=X.n2}
    if(/العروسين|عروس|تجمع قلبين|خطوبتنا|عقد قراننا|ليلة الحنة|أحلى هدية|تنوّرها|لمشاركتها فرحتها/.test($("intro").value)||!$("intro").value.trim())$("intro").value=X.intro;
    if($("venue").value==="قاعة الياسمين")$("venue").value="";}
  else if(["عيد ميلاد","سبوع"].includes($("kind").value)){$("kind").value="حفل زفاف"}}
function updNote(){{const b=$("p7Price");if(b){const P=priceOf({tpl:state.tpl}),E=document.documentElement.lang==="en";b.textContent=E?String(P).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace("جنيه","EGP"):P}}const n=$("pNote");if(!n)return;let ed=false;try{ed=!!edit.code}catch(e){}
  const en=document.documentElement.lang==="en",pr=priceOf({tpl:state.tpl});n.hidden=ed;
  n.textContent=en?String(pr).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace("جنيه","EGP")+" once · see it free before you pay":pr+" مرة واحدة · تشوفيها ببلاش قبل ما تدفعي";}
new MutationObserver(()=>{try{updNote()}catch(e){}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
function drawBuilder(){{const w=$("hlWrap");if(w)w.hidden=state.tpl!=="vlt"}
  {const il=$("invLang"),auto=il.querySelector('[value="auto"]');if(auto){auto.disabled=auto.hidden=!dualLang(state.tpl);if(auto.disabled&&il.value==="auto")il.value=document.documentElement.lang==="en"?"en":"ar";if(!auto.disabled&&!il.dataset.set)il.value="auto"}}
  {const g=isBd(state.tpl)?"bd":isSb(state.tpl)?"sb":isRb(state.tpl)?"rb":"wed";$("ilWrap").hidden=false;$("cdxWrap").hidden=!CD_RE.test(state.tpl||"");$("colWrap").hidden=true} /* per design, not only when the group changes */
  try{updNote()}catch(e){}
  document.querySelectorAll(".tpl").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===state.tpl));
  const pals=$("pals");pals.innerHTML="";
  TPL[state.tpl].pals.forEach((p,i)=>{const s=document.createElement("button");s.className="sw";
    s.style.background=`linear-gradient(135deg,${p.main} 50%,${p.gold} 50%)`;s.setAttribute("aria-pressed",i===state.pal);
    s.setAttribute("aria-label","لون "+(i+1));s.onclick=()=>{state.pal=i;drawBuilder();save();};pals.appendChild(s);});
  document.querySelectorAll(".trk").forEach(d=>{d.setAttribute("aria-pressed",d.dataset.k===state.music);
    const pb=d.querySelector(".play");if(pb)pb.textContent=Music.playing===d.dataset.k?"■":"▶";});
  $("uploadBox").classList.toggle("show",state.music==="custom");$("babBox").hidden=!["bab","fyk","ivy","swn","olv","gld","lav","brd"].concat(SIG_ALBUM,KID_TPL).includes(state.tpl);$("iltExtra").hidden=!["ilt","olg"].includes(state.tpl);$("secBox").hidden=state.tpl!=="olg";$("tsnExtra").hidden=state.tpl!=="tsn";$("azlExtra").hidden=state.tpl!=="azl";$("sgaExtra").hidden=state.tpl!=="sga";$("ivyBox").hidden=isKid(state.tpl)||!["ivy","swn","olv","gld","lav","brd"].concat(Object.keys(SIG)).includes(state.tpl);applyMode();document.querySelectorAll('.trk[data-k="design"]').forEach(d=>d.hidden=!SIG[state.tpl]);
  const dp=$("dressPick");dp.innerHTML="";state.dress=state.dress||[];
  DRESS.forEach(c=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.setAttribute("aria-pressed",state.dress.includes(c));b.setAttribute("aria-label","لون");
    b.onclick=()=>{const i=state.dress.indexOf(c);if(i>=0)state.dress.splice(i,1);else state.dress.push(c);drawBuilder();save();};dp.appendChild(b);});
}

/* ---------------- data ---------------- */
const OL_KEYS=["olDress","olProg","olCd","olMap","olRsvp"];
const HIDE_KEYS=[...OL_KEYS,"cd","map","rsvp","extra","fx"];
const FIELDS=["rsvpNote","bism","groom","bride","kind","intro","date","time","venue","addr","map","wa","program","dressNote","notes","gift","mono","poem","closing","story","pBride","pGroom","brideEn","groomEn","venueEn","dressEn","witnesses","band","ipay","ipayName","ipayLink","dressLadies","dressGents","cdFx","cdScr","cdCol","heroLabel"];
/* ---- garden art helpers ---- */
function gFlower(x,y,r,c){let s="";for(let k=0;k<6;k++){const a=k*60*Math.PI/180;s+=`<ellipse cx="${(x+Math.cos(a)*r*.55).toFixed(1)}" cy="${(y+Math.sin(a)*r*.55).toFixed(1)}" rx="${r*.55}" ry="${r*.42}" transform="rotate(${k*60} ${(x+Math.cos(a)*r*.55).toFixed(1)} ${(y+Math.sin(a)*r*.55).toFixed(1)})" fill="${c}" opacity=".92"/>`;}
  return s+`<circle cx="${x}" cy="${y}" r="${r*.42}" fill="${c}" stroke="rgba(150,80,70,.25)"/><circle cx="${x}" cy="${y}" r="${r*.18}" fill="rgba(170,110,80,.5)"/>`;}
function gRose(x,y,r,c1,c2){let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c2}"/>`;
  for(let k=0;k<7;k++){const a=k/7*Math.PI*2;s+=`<ellipse cx="${(x+Math.cos(a)*r*.62).toFixed(1)}" cy="${(y+Math.sin(a)*r*.62).toFixed(1)}" rx="${r*.5}" ry="${r*.36}" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${(x+Math.cos(a)*r*.62).toFixed(1)} ${(y+Math.sin(a)*r*.62).toFixed(1)})" fill="${c1}" opacity=".85"/>`;}
  s+=`<circle cx="${x}" cy="${y}" r="${r*.55}" fill="${c2}"/><path d="M${x-r*.35} ${y}q${r*.35} ${-r*.5} ${r*.7} 0q${-r*.35} ${r*.38} ${-r*.7} 0" fill="${c1}"/><path d="M${x-r*.2} ${y-r*.05}q${r*.2} ${-r*.25} ${r*.4} 0" stroke="${c1}" stroke-width="${r*.07}" fill="none"/>`;return s;}
function gLeaf(x,y,l,a,c){return `<path d="M${x} ${y}q${l*.5} ${-l*.35} ${l} 0q${-l*.5} ${l*.35} ${-l} 0z" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;}
function gCluster(x,y,sc,flip){const f=flip?-1:1;let s="";
  for(let i=0;i<9;i++)s+=gLeaf(x+f*(i*9-30)*sc,y+(i%3*10-6)*sc,26*sc,(flip?180:0)+(i*23-80),i%2?"#9fb08f":"#b9c6a7");
  s+=gRose(x,y,22*sc,"#e2a5a0","#f1cbc4")+gRose(x+f*30*sc,y+14*sc,17*sc,"#efc9b5","#f8e2d5")+gRose(x-f*24*sc,y+18*sc,15*sc,"#f0d5c8","#faece4");
  s+=gFlower(x+f*48*sc,y-6*sc,9*sc,"#fbf3ea")+gFlower(x-f*40*sc,y-12*sc,8*sc,"#fbf3ea")+gFlower(x+f*12*sc,y-26*sc,7*sc,"#f6e3d6");
  for(let i=0;i<10;i++)s+=`<circle cx="${(x+f*(i*7-30)*sc).toFixed(1)}" cy="${(y-30*sc-(i%3)*6*sc).toFixed(1)}" r="${2.2*sc}" fill="#fffaf2"/>`;return s;}
function gHeroSvg(){ // original illustrated arch scene (placeholder until a real image is added)
  let s=`<svg viewBox="0 0 400 820" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs>
  <radialGradient id="gl" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#f3e6d2"/><stop offset="1" stop-color="#e3cfb3"/></radialGradient>
  <linearGradient id="col" x1="0" x2="1"><stop offset="0" stop-color="#e8d9c2"/><stop offset=".5" stop-color="#f7eedf"/><stop offset="1" stop-color="#dcc8ab"/></linearGradient></defs>
  <rect width="400" height="820" fill="url(#gl)"/>
  <path d="M40 820V250A160 160 0 0 1 360 250V820" fill="none" stroke="#e3d2b8" stroke-width="10"/>
  <path d="M58 820V256A142 142 0 0 1 342 256V820" fill="none" stroke="#efe2cd" stroke-width="3"/>
  <rect x="0" y="180" width="40" height="640" fill="url(#col)"/><rect x="360" y="180" width="40" height="640" fill="url(#col)"/>
  <rect x="-4" y="170" width="48" height="14" fill="#e5d4ba"/><rect x="356" y="170" width="48" height="14" fill="#e5d4ba"/>`;
  for(let i=0;i<14;i++){const t=i/13,a=Math.PI*(1-t),x=200+Math.cos(a)*160,y=250-Math.sin(a)*160;s+=gLeaf(x,y,22,a*57+40,i%2?"#a9b996":"#c4cfb2");if(i%3==0)s+=gFlower(x,y+6,8,"#f2d3c9");}
  for(let i=0;i<6;i++){s+=`<path d="M${30+i*4} ${190+i*30}q-14 20 0 40" stroke="#9fb08f" fill="none"/>`+gLeaf(30,210+i*48,18,120,"#b4c3a1")+gLeaf(370,210+i*48,18,60,"#b4c3a1");}
  s+=`<ellipse cx="200" cy="700" rx="230" ry="50" fill="#efe1cc" opacity=".8"/>`;
  s+=gCluster(60,745,1.25,false)+gCluster(340,745,1.25,true)+gCluster(30,560,.8,false)+gCluster(370,560,.8,true)+gCluster(110,120,.7,false)+gCluster(290,120,.7,true);
  for(let i=0;i<22;i++)s+=`<circle cx="${(Math.random()*400).toFixed(0)}" cy="${(Math.random()*820).toFixed(0)}" r="${(Math.random()*1.6+.6).toFixed(1)}" fill="#fff" opacity="${(Math.random()*.6+.3).toFixed(2)}"/>`;
  return s+`</svg>`;}
function tearPath(fill,top){let d=top?"M0 22":"M0 0",x=0;d+=top?" L0 12":" L0 10";while(x<400){x+=6+Math.random()*10;d+=` L${x.toFixed(0)} ${(top?8:6)+Math.random()*8}`;}d+=top?" L400 22Z":" L400 0Z";return `<path d="${d}" fill="${fill}"/>`;}
const EMBOSS=encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 150 150'><g fill='none' stroke-width='1.1'><g stroke='#fffaf2'><path d='M20 130c10-30 30-40 40-70s25-35 40-40'/><path d='M40 100c-12-4-16-14-10-20 8 4 12 12 10 20zM55 75c-12-2-17-11-12-18 8 3 12 10 12 18zM72 50c-10-4-13-12-8-17 7 4 10 10 8 17z'/><circle cx='105' cy='18' r='8'/><path d='M98 18c-5-7 2-13 7-6 5-7 12-1 7 6'/><path d='M110 95c8 6 18 6 24 0M118 110c4-8 14-10 20-6'/><circle cx='125' cy='70' r='5'/></g><g stroke='rgba(170,140,110,.28)' transform='translate(1 1)'><path d='M20 130c10-30 30-40 40-70s25-35 40-40'/><path d='M40 100c-12-4-16-14-10-20 8 4 12 12 10 20zM55 75c-12-2-17-11-12-18 8 3 12 10 12 18zM72 50c-10-4-13-12-8-17 7 4 10 10 8 17z'/><circle cx='105' cy='18' r='8'/><path d='M110 95c8 6 18 6 24 0M118 110c4-8 14-10 20-6'/><circle cx='125' cy='70' r='5'/></g></g></svg>`);
let gArtDone=false;
const COR="sa/0b58d57b93.webp";document.querySelectorAll("[data-cor]").forEach(i=>{i.loading="lazy";i.src=COR});
const HERO="sa/f947b8e06b.webp",ROSE="sa/3ca57caa79.webp";
const DRESS=["#9db39b","#e8b4b8","#c3b1e1","#a7c7e7","#f5c9a8","#f3e5c0","#7a1c2e","#1f2c4d","#d4af5f","#1d1b1c"];
function dualLang(k){return ["vlt","ghv","swp","rvl","bsw","rlc","bbl","xqbh1yg","olv"].includes(k)}
function collect(){const o={tpl:state.tpl,pal:state.pal,music:state.music,dress:state.dress||[],photos:{hero:PH.hero||null,album:PH.album.slice()}};if(state.tpl==="mbx")o.photos={hero:null,album:[],box:lid?{...lid}:null};FIELDS.forEach(f=>o[f]=$(f).value.trim());if(edit.code&&edit.slug&&$("guestNameBox")&&!$("guestNameBox").hidden){const n=$("guestNameInput").value.trim().toLowerCase();if(n)o.guestName=n}if(o.tpl!=="llt"||!o.rsvpNote)delete o.rsvpNote;if(state.tpl==="xqbh1yg"&&(!edit.slug||edit.laceVersion===6))o.laceVersion=6;o.hide=HIDE_KEYS.filter(k=>(state.tpl==="olv"||!OL_KEYS.includes(k))&&!$("h_"+k).checked);o.surprise=$("surp").checked;const sel=$("invLang");o.invLang=sel.value||"ar";if(sel.dataset.manual==="1"&&sel.value!=="auto")o.langChosen=true;if(state.sepN!=null)o.sepN=state.sepN;if(state.sepS!=null)o.sepS=state.sepS;o.edv=1;
if(dualLang(o.tpl)){
o.langAuto=sel.value==="auto";const names=o.bride+" "+o.groom;
if(o.langAuto)o.invLang=/[ء-ي]/.test(names)?"ar":/[a-z]/i.test(names)||o.brideEn&&o.groomEn?"en":document.documentElement.lang==="en"?"en":"ar";
if(o.invLang==="en"&&o.intro.trim()===$("intro").defaultValue.trim()&&/^بكل الحب والفرح/.test(o.intro))o.intro="";
}if(state.look&&(Object.keys(state.look.t||{}).length||Object.keys(state.look.s||{}).length||Object.keys(state.look.b||{}).length||Object.keys(state.look.h||{}).length||(state.look.hs||[]).length||(state.look.add||[]).length||Object.keys(state.look.te||{}).length||(state.look.af||[]).length||(state.look.ord||[]).length))o.look=state.look;return o;}
function fill(o){setLid(o.tpl==="mbx"?o.photos?.box:null);state.sepN=o.sepN!=null?o.sepN:null;state.sepS=o.sepS!=null?o.sepS:null;try{window.__fhSepSync&&__fhSepSync()}catch(e){}FIELDS.forEach(f=>{if(o[f]!=null)$(f).value=o[f];else if(f==="rsvpNote")$(f).value="";});HIDE_KEYS.forEach(k=>{$("h_"+k).checked=!(o.hide||[]).includes(k)});$("surp").checked=!!o.surprise;$("invLang").dataset.manual=o.langChosen?"1":"";if(o.invLang){$("invLang").value=o.langAuto?"auto":o.invLang;$("invLang").dataset.set="1"}cdReg(o.tpl);if(TPL[o.tpl]){state.tpl=o.tpl;state.pal=o.pal||0;}if(o.music)state.music=o.music;state.dress=o.dress||[];state.look=o.look||null;if(o.photos){PH.hero=o.photos.hero||null;PH.album=(o.photos.album||[]).slice(0,4);drawPhotos();}}
function save(){if(window.FhDrafts?.pending)return;try{const o=collect();if(o.tpl==="mbx"){if(!/^https:/.test(o.photos.box?.src||""))o.photos.box=null}else o.photos={hero:/^http/.test(PH.hero||"")?PH.hero:null,album:PH.album.filter(u=>/^http/.test(u))};if(window.FhDrafts)FhDrafts.save(o);else localStorage.setItem("da3wati2",JSON.stringify(o))}catch(e){}}
FIELDS.forEach(f=>$(f).addEventListener("input",save));HIDE_KEYS.forEach(k=>$("h_"+k).addEventListener("change",save));$("surp").addEventListener("change",save);$("invLang").addEventListener("change",function(){$("invLang").dataset.manual="1";$("invLang").dataset.set="1";save()});setTimeout(function(){var il=$("invLang");var sl="";try{sl=localStorage.getItem("farhetna_lang")}catch(x){}if(!il.dataset.set&&sl==="en"&&!dualLang(state.tpl)){il.value="en";save()}},0);$("bism").addEventListener("change",save);
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/")))));
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2800);}

/* ---------------- music engine (original, synthesized) ---------------- */
const ICON_ON='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="17.5" cy="16" r="2.8"/></svg>',ICON_OFF='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const Music={ctx:null,master:null,playing:null,timer:null,el:null,
  init(){if(this.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.55;
    const rev=this.ctx.createConvolver(),len=this.ctx.sampleRate*2.2,buf=this.ctx.createBuffer(2,len,this.ctx.sampleRate);
    for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
    rev.buffer=buf;this.rev=rev;const wet=this.ctx.createGain();wet.gain.value=.35;
    this.master.connect(this.ctx.destination);this.master.connect(rev);rev.connect(wet);wet.connect(this.ctx.destination);},
  note(type,f,t,dur,vol){const c=this.ctx,g=c.createGain(),o=c.createOscillator();
    if(type==="box"){o.type="sine";const o2=c.createOscillator(),g2=c.createGain();o2.type="sine";o2.frequency.value=f*4.01;g2.gain.value=.12;o2.connect(g2);g2.connect(g);o2.start(t);o2.stop(t+dur);}
    else if(type==="piano"){o.type="triangle";const o2=c.createOscillator(),g2=c.createGain();o2.type="sine";o2.frequency.value=f*2;g2.gain.value=.25;o2.connect(g2);g2.connect(g);o2.start(t);o2.stop(t+dur);}
    else if(type==="oud"){o.type="sawtooth";const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(f*6,t);lp.frequency.exponentialRampToValueAtTime(f*1.2,t+.4);o.connect(lp);lp.connect(g);}
    else if(type==="pad"){o.type="sine";}
    else if(type==="doum"||type==="tak"||type==="riq"){this.drum(type,t,vol);return;}
    else if(type==="mizmar"){o.type="sawtooth";const bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f*2.2;bp.Q.value=1.4;
      const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=6;lg.gain.value=f*.012;lfo.connect(lg);lg.connect(o.frequency);lfo.start(t);lfo.stop(t+dur+.05);o.connect(bp);bp.connect(g);}
    o.frequency.value=f;if(type!=="oud"&&type!=="mizmar")o.connect(g);g.connect(this.master);
    const atk=type==="pad"?.8:.005;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.start(t);o.stop(t+dur+.05);},
  hz(m){return 440*Math.pow(2,(m-69)/12);},
  drum(type,t,vol){const c=this.ctx,g=c.createGain();g.connect(this.master);
    if(type==="doum"){const o=c.createOscillator();o.type="sine";o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(55,t+.25);o.connect(g);
      g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.start(t);o.stop(t+.45);return;}
    if(!this.nb){const n=c.sampleRate*.5,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.nb=b;}
    const s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();
    if(type==="tak"){f.type="bandpass";f.frequency.value=2600;f.Q.value=1.2;const o=c.createOscillator();o.type="triangle";o.frequency.value=420;const og=c.createGain();og.gain.setValueAtTime(vol*.6,t);og.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(og);og.connect(this.master);o.start(t);o.stop(t+.1);
      g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);}
    else{f.type="highpass";f.frequency.value=6500;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);}
    s.connect(f);f.connect(g);s.start(t);s.stop(t+.15);},
  seq:{
    box:{bpm:84,bar(i){const ch=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]][i%4];
      const mel=[[76,79,77,76,74,72,74,76],[76,72,69,72,76,77,76,74],[72,74,76,77,79,77,76,72],[74,71,67,71,74,76,74,72]][i%4];
      let n=[];ch.forEach((m,k)=>n.push(["box",m,k*.5,1.6,.12]));ch.forEach((m,k)=>n.push(["box",m,2+k*.5,1.6,.1]));
      mel.forEach((m,k)=>n.push(["box",m+12,k*.5,1.2,.09]));return n;}},
    piano:{bpm:66,bar(i){const ch=[[53,60,65,69,72],[50,57,62,65,69],[46,53,58,62,65],[48,55,60,64,67]][i%4];
      const mel=[[81,79,77],[77,76,74],[74,72,70],[72,74,76]][i%4];
      let n=[["piano",ch[0]-12,0,3.8,.16],["pad",ch[1],0,4,.04],["pad",ch[3],0,4,.03]];
      [1,2,3,4,3,2].forEach((k,j)=>n.push(["piano",ch[k],j*.66,2.2,.08]));
      mel.forEach((m,k)=>n.push(["piano",m,k*1.33,2,.11]));return n;}},
    bridal:{bpm:72,bar(i){ // Wagner "Bridal Chorus" (1850, public domain) – arranged
      const M=[[[67,0,1],[72,1,1.5],[72,2.5,.5],[72,3,1]],[[67,0,1],[74,1,1.5],[71,2.5,.5],[72,3,1]],[[67,0,1],[72,1,1],[77,2,1.5],[77,3.5,.5]],[[76,0,.5],[74,.5,.5],[72,1,.5],[71,1.5,.5],[72,2,1],[74,3,1]]][i%4];
      const C=[[48,55,64],[43,50,59],[41,53,57],[43,50,55]][i%4];
      let n=[["pad",C[0],0,4,.05],["pad",C[2],0,4,.03],["piano",C[0]-12,0,3.5,.13],["piano",C[1],2,1.8,.06]];
      M.forEach(([m,b,d])=>{n.push(["piano",m,b,d*1.6+.4,.15]);n.push(["box",m+12,b,d+.6,.04]);});return n;}},
    zaffa:{bpm:116,bar(i){ // original zaffa-style groove: maqsum on darbuka + riq + mizmar phrase (maqam rast-ish)
      let n=[];const D=v=>["doum",0,0,0,v],T=v=>["tak",0,0,0,v];
      [[0,"doum",.5],[.5,"tak",.28],[1.5,"tak",.3],[2,"doum",.45],[3,"tak",.3],[3.5,"tak",.22]].forEach(([b,ty,v])=>n.push([ty,60,b,.3,v]));
      for(let k=0;k<8;k++)n.push(["riq",60,k*.5,.1,k%2?.05:.09]);if(i%2)n.push(["riq",60,3.75,.1,.06]);
      const sc=[62,64,65,67,69,71,72,74];
      const ph=[[4,4,5,4,3,2,3,4],[2,3,4,3,2,1,2,2],[4,5,6,7,6,5,4,4],[3,2,1,2,1,0,0,0]][i%4];
      const rh=[0,.5,1,1.5,2,2.5,3,3.5];if(i>=4)ph.forEach((d,k)=>n.push(["mizmar",sc[d],rh[k],.45,.07]));
      n.push(["pad",50,0,4,.03]);return n;}},
    oud:{bpm:92,bar(i){ // D hijaz: D Eb F# G A Bb C D
      const sc=[62,63,66,67,69,70,72,74];
      const ph=[[0,1,2,3,4,3,2,1],[2,3,4,5,4,3,2,2],[4,5,6,7,6,5,4,3],[3,2,1,2,1,0,0,0]][i%4];
      const rh=[0,.5,.75,1,1.5,2,2.5,3];
      let n=[["pad",50,0,4,.05],["pad",57,0,4,.03],["oud",38,0,.9,.18],["oud",45,2,.9,.14]];
      ph.forEach((d,k)=>n.push(["oud",sc[d],rh[k],.7,.16]));
      if(i%2)n.push(["oud",sc[ph[7]],3.5,.6,.1]);return n;}}
  },
  unlock(){ // iPhone: let sound play even when the silent switch is on
    try{if(navigator.audioSession)navigator.audioSession.type="playback";}catch(e){}
    if(!this.silent){
      const sr=8000,n=sr/2,buf=new ArrayBuffer(44+n*2),v=new DataView(buf),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};
      w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
      v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
      this.silent=new Audio(URL.createObjectURL(new Blob([buf],{type:"audio/wav"})));this.silent.loop=true;this.silent.setAttribute("playsinline","");}
    this.silent.play().catch(()=>{});
  },
  play(id){this.stop();this.unlock();
    if(id==="custom"){if(!customUrl)return;this.el=new Audio(customUrl);this.el.loop=true;this.el.play().catch(()=>{});this.playing=id;return;}
    const tk=TRACKS.find(t=>t.id===id);
    if(tk&&tk.src){this.playing=id;const el=new Audio(tk.src);el.loop=true;el.preload="auto";el.setAttribute("playsinline","");this.el=el;
      el.onerror=()=>{if(this.el!==el)return;this.el=null;if(this.seq[id])this.playSeq(id);};el.play().catch(()=>{});return;}
    this.playSeq(id);},
  playSeq(id){if(!this.seq[id])return;this.init();if(!this.ctx)return;this.ctx.resume();
    this.playing=id;const s=this.seq[id],beat=60/s.bpm,barLen=beat*4;let bar=0,next=this.ctx.currentTime+.1;
    const sched=()=>{while(next<this.ctx.currentTime+1.2){s.bar(bar).forEach(([ty,m,b,d,v])=>this.note(ty,this.hz(m),next+b*beat,d,v));next+=barLen;bar++;}};
    sched();this.timer=setInterval(sched,300);},
  stop(){clearInterval(this.timer);this.timer=null;if(this.silent)this.silent.pause();if(this.el){this.el.pause();this.el=null;}
    if(this.master&&this.ctx){const old=this.master;old.gain.setTargetAtTime(0,this.ctx.currentTime,.15);
      this.master=this.ctx.createGain();this.master.gain.value=.55;
      this.master.connect(this.ctx.destination);this.master.connect(this.rev);
      setTimeout(()=>{try{old.disconnect()}catch(e){}},800);}
    this.playing=null;}
};

/* ---------------- invitation render ---------------- */
let timer,cur=null;
function applyPalette(o){
  const t=TPL[o.tpl]||TPL.classic,p=t.pals[o.pal]||t.pals[0],inv=$("invite");
  inv.dataset.tpl=TPL[o.tpl]?o.tpl:"classic";
  Object.entries(p).forEach(([k,v])=>inv.style.setProperty("--"+k,v));
  document.documentElement.style.setProperty("--main",p.main);document.documentElement.style.setProperty("--gold",p.gold);
  return {t,p};
}
function render(o){
  const {t,p}=applyPalette(o),tpl=$("invite").dataset.tpl;
  const first=s=>(s||"").trim().charAt(0);
  const ini=(first(o.groom)+" "+first(o.bride)).trim();
  // envelope
  $("sealTxt").textContent=ini;
  $("letter").innerHTML="";[o.groom,"&",o.bride].forEach((x,i)=>{const e=document.createElement("div");e.textContent=x||"";if(i==1){e.style.color=p.gold;e.style.fontSize="1.1rem";}$("letter").appendChild(e);});
  const emb=encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='none' stroke='#fff' stroke-width='1'><circle cx='30' cy='30' r='9'/><path d='M30 21c4-8 12-8 12 0-8 2-12 0-12 0zM30 39c-4 8-12 8-12 0 8-2 12 0 12 0zM21 30c-8-4-8-12 0-12 2 8 0 12 0 12zM39 30c8 4 8 12 0 12-2-8 0-12 0-12z'/><path d='M60 60c10-20 30-20 40-10M80 100c10-10 20-10 30 0M0 90c15-5 25-20 20-35'/><circle cx='90' cy='90' r='5'/></g></svg>`);
  document.querySelectorAll(".emboss").forEach(e=>e.style.backgroundImage=`url("data:image/svg+xml,${emb}")`);
  // doors
  if(tpl==="floral"){patternSvg($("patL"),"fl1",80,80,floralTile(p["main-l"],p.paper));patternSvg($("patR"),"fl2",80,80,floralTile(p["main-l"],p.paper));$("medalSvg").innerHTML=wreath(p.main,p["main-l"]);}
  else{patternSvg($("patL"),"gl1",60,60,geoTile(p.gold));patternSvg($("patR"),"gl2",60,60,geoTile(p.gold));$("patL").style.opacity=$("patR").style.opacity=".35";$("medalSvg").innerHTML=islamicMedal(p.gold,p.main);}
  if(tpl==="floral"){$("patL").style.opacity=$("patR").style.opacity="1";}
  $("medalTxt").innerHTML="";[o.groom,"&",o.bride].forEach((x,i)=>{const e=document.createElement("div");e.textContent=x||"";if(i==1){e.style.fontSize="1.2rem";e.style.color=p.gold;}$("medalTxt").appendChild(e);});
  // bg pattern & star
  patternSvg($("bgpat"),"bgp",60,60,geoTile(p.gold));
  $("starTop").innerHTML=`<polygon points="${star8(50,50,46,34)}" fill="${p.paper}" stroke="${p.gold}" stroke-width="2"/><polygon points="${star8(50,50,30,22)}" fill="${p.gold}" opacity=".25"/>`;
  // details
  $("dGroom").textContent=o.groom||"";$("dBride").textContent=o.bride||"";
  $("dIntro").textContent=o.intro||"";$("dKind").textContent=o.kind||"";
  const when=new Date(`${o.date||"2026-12-19"}T${o.time||"19:00"}`),L="ar-EG";
  $("dWeekday").textContent=when.toLocaleDateString(L,{weekday:"long"});
  $("dDay").textContent=when.toLocaleDateString(L,{day:"numeric"});
  $("dMonth").textContent=when.toLocaleDateString(L,{month:"long"});
  $("dYear").textContent=when.toLocaleDateString(L,{year:"numeric"});
  $("dTime").textContent="الساعة "+when.toLocaleTimeString(L,{hour:"numeric",minute:"2-digit"});
  $("covNames").innerHTML="";[o.groom,"و",o.bride].forEach(x=>{const e=document.createElement("div");e.textContent=x||"";$("covNames").appendChild(e);});
  $("covNames").children[1].style.cssText="font-family:Tajawal;font-weight:300;font-size:1.2rem;color:"+p.muted;
  $("covDate").textContent=when.toLocaleDateString(L,{day:"numeric"})+" . "+when.toLocaleDateString(L,{month:"numeric"})+" . "+when.toLocaleDateString(L,{year:"numeric"});
  $("dVenue").textContent=o.venue||"";$("dAddr").textContent=o.addr||"";
  $("dMap").href=o.map||("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()));
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,""),end=new Date(when.getTime()+4*36e5);
  $("dCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`${o.kind||"فرح"} ${o.groom} و${o.bride}`)+`&dates=${fmt(when)}/${fmt(end)}&location=`+encodeURIComponent(((o.venue||"")+"، "+(o.addr||"")));
  const wa=(o.wa||"").replace(/\D/g,"");$("rsvpSec").style.display=wa?"":"none";
  $("rsvpForm").onsubmit=e=>{e.preventDefault();
    const nm=$("rName").value.trim();if(!nm){$("rName").focus();return;}
    const yes=document.querySelector('input[name="att"]:checked').value==="yes";
    let t=yes?`أهلاً 🤍 أنا ${nm}، وبأكد حضوري ${o.kind||"الفرح"} ${o.groom} و${o.bride} إن شاء الله`:`أهلاً 🤍 أنا ${nm}، للأسف مش هقدر أحضر ${o.kind||"الفرح"} ${o.groom} و${o.bride}، ألف مبروك`;
    const msg=$("rMsg").value.trim();if(msg)t+="\n\n"+msg;
    const a=document.createElement("a");a.href=`https://wa.me/${wa}?text=`+encodeURIComponent(t);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();};
  // program
  const prog=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean);
  $("progSec").style.display=prog.length?"":"none";$("dProg").innerHTML="";
  prog.forEach(line=>{const m=line.split(/\s+[-–—]\s+/);const d=document.createElement("div");d.className="tl";
    const b=document.createElement("b"),sp=document.createElement("span");
    if(m.length>1){b.textContent=m[0];sp.textContent=m.slice(1).join(" - ");}else{sp.textContent=line;}
    d.append(b,sp);$("dProg").appendChild(d);});
  // dress
  const dr=o.dress||[];$("dressSec").style.display=(dr.length||o.dressNote)?"":"none";
  $("dDressNote").textContent=o.dressNote||"";$("dDress").innerHTML="";
  dr.forEach(c=>{const i=document.createElement("i");i.style.background=c;$("dDress").appendChild(i);});
  // notes
  $("notesSec").style.display=o.notes?"":"none";$("dNotes").textContent=o.notes||"";
  // velvet bg & dust
  $("invite").style.setProperty("--velvet",tpl==="velvet"?`url("sa/f93f4ed9c0.jpg")`:"none");
  const du=$("dust");du.innerHTML="";
  if(tpl==="velvet")for(let k=0;k<26;k++){const i=document.createElement("i");i.style.left=Math.random()*100+"%";i.style.top=(60+Math.random()*50)+"%";
    i.style.animationDuration=(6+Math.random()*8)+"s";i.style.animationDelay=(-Math.random()*10)+"s";du.appendChild(i);}
  if(tpl==="garden")renderGarden(o,when,L);
  if(tpl==="royal")renderRoyal(o);
  if(tpl==="bab")renderBab(o);
  if(tpl==="fyk")renderFyk(o);
  if(tpl==="ivy")renderIvy(o);
  if(tpl==="swn")renderSwn(o);
  if(tpl==="olv")renderOlv(o);
  if(tpl==="gld")renderGld(o);
  if(tpl==="lav")renderLav(o);
  if(tpl==="brd")renderBrd(o);
  clearInterval(timer);
  const tick=()=>{let s=Math.max(0,(when-new Date())/1000|0);const n=v=>v.toLocaleString(L);
    $("cD").textContent=n(s/86400|0);$("cH").textContent=n(s%86400/3600|0);$("cM").textContent=n(s%3600/60|0);$("cS").textContent=n(s%60);
    if(tpl==="garden"){const z=v=>String(v).padStart(2,"0");$("gD").textContent=z(s/86400|0);$("gH").textContent=z(s%86400/3600|0);$("gM").textContent=z(s%3600/60|0);$("gS").textContent=z(s%60);}};
  tick();timer=setInterval(tick,1000);
  return t.opener;
}
function renderGarden(o,when,L){
  const first=s=>(s||"").trim().charAt(0);
  $("slIni").innerHTML="";const a1=document.createElement("span"),a2=document.createElement("small"),a3=document.createElement("span");
  a1.textContent=first(o.groom);a2.textContent="&";a3.textContent=first(o.bride);$("slIni").append(a1,a2,a3);
  const ds=when.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"2-digit"}).replace(/\//g,".");
  $("slDate").textContent=ds;$("gDate").textContent=ds;
  if(!gArtDone){$("gArt").innerHTML=`<img alt="" src="${HERO}">`;
    $("t1").innerHTML=tearPath("#efe3d3",true);$("t2").innerHTML=tearPath("#efe3d3",false);$("t3").innerHTML=tearPath("#f4ebdf",false);$("t4").innerHTML=tearPath("#f4ebdf",false);gArtDone=true;}
  const pe=$("gPetals");if(!pe.children.length)for(let k=0;k<14;k++){const i=document.createElement("i");i.style.left=Math.random()*100+"%";
    i.style.animationDuration=(9+Math.random()*9)+"s";i.style.animationDelay=(-Math.random()*16)+"s";i.style.transform=`scale(${.7+Math.random()*.7})`;pe.appendChild(i);}
  $("gGroom").textContent=o.groom||"";$("gBride").textContent=o.bride||"";
  $("gIntro").textContent=o.intro||"";$("gEnd").textContent=(o.groom||"")+" و"+(o.bride||"");
  // timeline
  const prog=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean);
  $("gProgSec").style.display=prog.length?"":"none";$("gTl").innerHTML=`<img class="rose" id="gRose" alt="" src="${ROSE}">`;
  prog.forEach(line=>{const m=line.split(/\s+[-–—]\s+/);const r=document.createElement("div");r.className="row";
    const t=document.createElement("div"),d=document.createElement("div"),e=document.createElement("div");t.className="t";d.className="d";e.className="e";
    if(m.length>1){t.textContent=m[0];e.textContent=m.slice(1).join(" - ");}else e.textContent=line;
    r.append(e,d,t);$("gTl").appendChild(r);});
  // place
  $("gVenue").textContent=o.venue||"";$("gAddr").textContent=o.addr||"";
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim());
  $("gMapF").src=`https://www.google.com/maps?q=${q}&output=embed`;
  $("gMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  $("gCal").href=$("dCal").href;
  // dress / gift / notes
  const dr=o.dress||[];$("gDressBox").style.display=(dr.length||o.dressNote)?"":"none";
  $("gDressNote").textContent=o.dressNote||"";$("gSw").innerHTML="";dr.forEach(c=>{const i=document.createElement("i");i.style.background=c;$("gSw").appendChild(i);});
  $("gGiftBox").style.display=o.gift?"":"none";$("gGift").textContent=o.gift||"";
  $("gDressSec").style.display=(dr.length||o.dressNote||o.gift)?"":"none";
  $("gNotesSec").style.display=o.notes?"":"none";$("gNotes").textContent=o.notes||"";
  // rsvp: move the shared form into garden
  const wa=(o.wa||"").replace(/\D/g,"");$("gRsvpSec").style.display=wa?"":"none";
  $("gRsvpHost").appendChild($("rsvpForm"));$("gRsvpHost").classList.remove("open");
}
$("gSealBtn").onclick=()=>$("gRsvpHost").classList.toggle("open");
// scroll effects (reveal + moving rose)
const io=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.15}):null;
document.querySelectorAll(".reveal-up").forEach(el=>io?io.observe(el):el.classList.add("in"));
$("invite").addEventListener("scroll",()=>{const tl=$("gTl"),r=$("gRose");if(!tl||!r||!$("gdn").classList.contains("show"))return;
  const b=tl.getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh*.55-b.top)/Math.max(1,b.height)));r.style.top=(p*100)+"%";},{passive:true});
/* ---------- royal template ---------- */
let rTimer=null;
const toAr=(n,pad)=>Number(n).toLocaleString("ar-EG",{minimumIntegerDigits:pad||1,useGrouping:false});
function cairoTime(dateStr,timeStr){ // wall-clock in Africa/Cairo -> Date
  const [Y,Mo,D]=(dateStr||"2027-05-23").split("-").map(Number),[h,mi]=(timeStr||"20:00").split(":").map(Number);
  const guess=Date.UTC(Y,Mo-1,D,h,mi),tz="Africa/Cairo";
  const off=t=>{try{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(t)).map(x=>[x.type,x.value]));
    return Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute,+p.second)-t;}catch(e){return 2*3600e3;}};
  let t=guess-off(guess);t=guess-off(t);return new Date(t);}
function arClock(timeStr){const [h,m]=(timeStr||"20:00").split(":").map(Number);const h12=(h%12)||12;
  const part=h<12?"صباحًا":(h<17?"ظهرًا":"مساءً");return `الساعة ${toAr(h12)}:${toAr(m,2)} ${part}`;}
function monoParts(o){const m=(o.mono||"").trim();const first=s=>(s||"").trim().charAt(0);
  if(m){const sp=m.split(/\s*[&+و]\s*/);return {lat:true,a:sp[0]||m,b:sp[1]||""};}
  return {lat:false,a:first(o.groom),b:first(o.bride)};}
function fillMono(el,mp){el.innerHTML="";el.className=el.className.replace(/\b(lat|ar)\b/g,"").trim()+" "+(mp.lat?"lat":"ar");
  const a=document.createElement("span"),amp=document.createElement("small"),b=document.createElement("span");
  a.textContent=mp.a;amp.textContent="&";b.textContent=mp.b;mp.b?el.append(a,amp,b):el.append(a);}
function fitLine(el,len,max){el.style.fontSize=Math.min(max,86/(Math.max(len,8)*.5)).toFixed(2)+"cqw";}
function renderRoyal(o){
  const mp=monoParts(o);fillMono($("rlMono"),mp);fillMono($("rhMono"),mp);
  $("rhG").textContent=o.groom||"";$("rhB").textContent=o.bride||"";$("rhKind").textContent=o.kind||"";
  const nl=Math.max((o.groom||"").length+(o.bride||"").length,6);$("rhG").parentNode.style.fontSize=Math.min(12,72/(nl*.55+2)).toFixed(2)+"cqw";
  // poem
  const def="لعلها دعوة صعدت إلى السماء\nفأجابها الله بلقاء لم يكن صدفة\nولعلها أرواح كتب لها أن تلتقي\nلتكمل معًا ما تبقى من العمر";
  const lines=((o.poem||"").trim()||def).split("\n").map(x=>x.trim()).filter(Boolean).slice(0,6);
  $("rPoem").innerHTML="";const maxL=Math.max(...lines.map(l=>l.length));
  lines.forEach(l=>{const p=document.createElement("p");p.className="reveal-up";p.textContent=l;fitLine(p,maxL,7.1);$("rPoem").appendChild(p);io&&io.observe(p);});
  // date & countdown (Cairo)
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  $("rcDay").textContent=target.toLocaleDateString("ar-EG",{weekday:"long",...tz});
  $("rcDate").textContent=target.toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric",...tz});
  $("rcTime").textContent=arClock(o.time);
  clearInterval(rTimer);$("rcBox").hidden=false;$("rcDone").hidden=true;
  const tick=()=>{let s=Math.floor((target-Date.now())/1000);
    if(s<=0){$("rcBox").hidden=true;$("rcDone").hidden=false;clearInterval(rTimer);return;}
    const set=(id,v)=>{const el=$(id),t=toAr(v,2);if(el.textContent===t)return;el.textContent=t;el.classList.remove("flip");void el.offsetWidth;el.classList.add("flip");
      const box=el.parentNode;box.classList.add("pulse");setTimeout(()=>box.classList.remove("pulse"),600);};
    set("rcD",Math.floor(s/86400));s%=86400;set("rcH",Math.floor(s/3600));s%=3600;set("rcM",Math.floor(s/60));set("rcS",s%60);};
  tick();rTimer=setInterval(tick,1000);
  // venue
  $("rvName").textContent=o.venue||"";$("rvName").style.fontSize=Math.min(7.2,70/Math.max((o.venue||"").length*.5,4)).toFixed(2)+"cqw";
  $("rvAddr").textContent=o.addr||"";$("rvTime").textContent=arClock(o.time);
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim());
  $("rvMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  // timeline (2 or 3 events)
  const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,3);
  $("rTl").style.display=ev.length?"":"none";$("rTlBg").src=ev.length>2?RA.rTl3:RA.rTl2;
  const tops=[[37.4,6.5],[52.6,6.6],[67.9,6.7]];$("rTlItems").innerHTML="";
  ev.forEach((line,i)=>{const m=line.split(/\s+[-–—]\s+/);const d=document.createElement("div");d.className="rt-item reveal-up";
    d.style.top=tops[i][0]+"%";d.style.height=tops[i][1]+"%";d.style.transitionDelay=(i*.6)+"s";
    const st=document.createElement("strong"),sp=document.createElement("span");
    if(m.length>1){st.textContent=m.slice(1).join(" - ");sp.textContent="الساعة "+m[0];}else st.textContent=line;
    fitLine(st,st.textContent.length,5.4);d.append(st,sp);$("rTlItems").appendChild(d);io&&io.observe(d);});
  // rsvp
  const wa=(o.wa||"").replace(/\D/g,"");$("rRsvp").style.display=wa?"":"none";
  document.querySelectorAll(".rr-opt").forEach(b=>b.setAttribute("aria-pressed","false"));$("rrSub").disabled=true;$("rrStatus").textContent="";
  $("rrForm").dataset.wa=wa;$("rrForm").dataset.who=`${o.kind||"الفرح"} ${o.groom} و${o.bride}`;
  // closing
  $("rcText").textContent=(o.closing||"").trim()||"فكونوا بالقرب، لتشهدوا معنا\nبداية فصلنا الأجمل،\nوتكتمل بوجودكم فرحة العمر.";
  $("rcG").textContent=o.groom||"";$("rcB").textContent=o.bride||"";
}
document.querySelectorAll(".rr-opt").forEach(b=>b.onclick=()=>{document.querySelectorAll(".rr-opt").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("rrSub").disabled=false;$("rrStatus").textContent="";});
$("rrForm").onsubmit=e=>{e.preventDefault();const sel=document.querySelector('.rr-opt[aria-pressed="true"]');if(!sel)return;
  const nm=$("rrName").value.trim();if(!nm){$("rrStatus").textContent="من فضلك اكتب اسمك أولًا";$("rrName").focus();return;}
  const f=$("rrForm"),yes=sel.dataset.v==="yes";
  const t=yes?`السلام عليكم 🤍\nأنا ${nm}، وبإذن الله سأكون حاضرًا ${f.dataset.who}.`:`السلام عليكم 🤍\nأنا ${nm}، وللأسف لن أتمكن من حضور ${f.dataset.who}. ألف مبروك!`;
  const a=document.createElement("a");a.href=`https://wa.me/${f.dataset.wa}?text=`+encodeURIComponent(t);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();
  $("rrStatus").textContent="تم فتح واتساب لإرسال ردّك، اضغط إرسال هناك لإتمامه.";};
$("opRoyal").addEventListener("click",function(){if(this.classList.contains("s1"))return;startMusic();
  [[0,"s1"],[900,"s2"],[3900,"s3"],[4900,"s4"]].forEach(([t,c])=>setTimeout(()=>this.classList.add(c),t));reveal(5000,"opRoyal");});

/* ---------- bab template (photos + door) ---------- */
const PH={hero:null,album:[]};
let lid=null,lidJob=null,lidRefresh=()=>{};
function setLid(value){lid=value||null;lidRefresh()}
function drawPhotos(){
  if(PH.hero){$("bHeroPrev").src=PH.hero;$("bHeroPrev").hidden=false;$("bHeroTxt").textContent="✔ اضغطي لو عايزة تغيّريها";}else{$("bHeroPrev").hidden=true;$("bHeroTxt").textContent="📷 اختاري صورة لكم";}
  if(state.tpl==="hsh"){$("bHeroTxt").textContent=PH.hero?"تغيير الصورة أو الفيديو":"اختاري صورة أو فيديو للبرواز";if(/\.(mp4|mov|webm)$/i.test(PH.hero||"")){$("bHeroPrev").hidden=true;$("bHeroTxt").textContent="✓ تم رفع الفيديو · اضغطي للتغيير"}}const g=$("bAlbPrev");g.innerHTML="";PH.album.forEach((u,i)=>{const d=document.createElement("div");d.style.backgroundImage=`url("${u}")`;const x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","امسحي");x.onclick=e=>{e.preventDefault();PH.album.splice(i,1);drawPhotos();};d.appendChild(x);if(state.tpl==="hsh"&&i){const b=document.createElement("button");b.type="button";b.style.cssText="bottom:0;top:auto;left:0;right:auto";b.textContent="↗";b.title="نقل الصورة للأمام";b.onclick=()=>{[PH.album[i],PH.album[i-1]]=[PH.album[i-1],PH.album[i]];drawPhotos();save()};d.append(b)}g.appendChild(d);});
  $("bAlbTxt").textContent=PH.album.length?`✔ ${PH.album.length} صور (اضغطي لإضافة المزيد)`:"🖼️ اختاري الصور";}
function shrinkPhoto(f,m){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  const sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.8));};im.src=r.result;};r.readAsDataURL(f);});}
$("bHeroIn").onchange=async e=>{const f=e.target.files[0];if(!f)return;$("bHeroTxt").textContent="بتتجهز…";if(state.tpl==="hsh"&&f.type.startsWith("video/")){e.target.value="";if(f.size>20*1024*1024){drawPhotos();return toast("اختاري فيديو أقل من ٢٠ ميجابايت")}if(!confirm("هيتم رفع الفيديو على رابط متاح للي معاه الرابط. متابعة؟"))return drawPhotos();try{let url=await lookUpload(f,f.type);if(state.tpl==="hsh"){PH.hero=url;save()}}catch{toast("تعذر رفع الفيديو، جربي MP4 أصغر")};drawPhotos();return}try{PH.hero=await shrinkPhoto(f,1400);}catch(err){toast("الصورة دي مش شغالة، جربي واحدة تانية");}drawPhotos();e.target.value="";};
$("bAlbIn").onchange=async e=>{const fs=[...e.target.files].slice(0,4-PH.album.length);if(!fs.length){toast("الألبوم بياخد ٤ صور بس");return;}
  $("bAlbTxt").textContent="بتتجهز…";let failed=0;for(const f of fs){try{PH.album.push(await shrinkPhoto(f,1100));}catch(err){failed++}}drawPhotos();if(failed)toast("تعذّر تجهيز "+failed+" من الصور. جرّبي رفعها بصيغة JPG");e.target.value="";};
async function uploadPhotos(slug){
  const up=async(u,i)=>{if(!u||/^http/.test(u))return u;const b=await (await fetch(u)).blob();const path=`${slug}/${Date.now()}-${i}.jpg`;
    const r=await SB.storage.from("photos").upload(path,b,{contentType:"image/jpeg",upsert:false});if(r.error)throw new Error("photo");return SB.storage.from("photos").getPublicUrl(path).data.publicUrl;};
  if(state.tpl==="mbx"){if(lidJob)await lidJob;let photo=lid;if(photo){const url=await up(photo.src,0);if(photo!==lid)throw Error("photo changed");photo.src=url;lidRefresh()}return}
  if(!["bab","fyk","ivy","swn","olv","gld","lav","brd"].concat(SIG_ALBUM,KID_TPL).includes(state.tpl))return;
  PH.hero=await up(PH.hero,0);for(let i=0;i<PH.album.length;i++)PH.album[i]=await up(PH.album[i],i+1);}
function babGarland(el){let s="";
  const cr=(x,y,r)=>gRose(x,y,r,"#efe6d4","#fbf7ef"),bl=(x,y,r)=>gFlower(x,y,r,"#fffdf8");
  for(let i=0;i<26;i++){const x=20+i*14.4,y=48+Math.sin(i*.7)*10;s+=gLeaf(x,y,22,(i%2?-30:200)+i*7,i%2?"#a9b996":"#c3cfae");}
  [[200,46,20],[160,54,15],[240,54,15],[110,50,12],[290,50,12],[60,46,10],[340,46,10]].forEach(([x,y,r])=>s+=cr(x,y,r));
  for(let i=0;i<16;i++)s+=bl(30+i*23,30+(i%3)*8,5);el.innerHTML=s;}
function babHeart(el){
  const d="M150 262 C60 200 8 150 8 92 C8 42 46 12 88 12 C118 12 140 30 150 52 C160 30 182 12 212 12 C254 12 292 42 292 92 C292 150 240 200 150 262Z";
  const p=document.createElementNS(NS,"path");p.setAttribute("d",d);el.innerHTML="";el.appendChild(p);const L=p.getTotalLength();let s=`<path d="${d}" fill="none" stroke="#8b6b45" stroke-width="2.2" opacity=".55"/>`;
  for(let i=0;i<70;i++){const t=i/70*L,a=p.getPointAtLength(t),b=p.getPointAtLength((t+2)%L),ang=Math.atan2(b.y-a.y,b.x-a.x)*57.3;
    s+=gLeaf(a.x,a.y,16,ang+(i%2?40:-40),i%3?"#a9b996":"#c4cfb2");}
  [[0],[.12],[.25],[.38],[.5],[.62],[.75],[.88]].forEach(([f],k)=>{const a=p.getPointAtLength(f*L);s+=k%2?gFlower(a.x,a.y,7,"#fffdf8"):gRose(a.x,a.y,11,"#efe6d4","#fbf7ef");});
  el.innerHTML=s;}
function babSign(el,evs){
  const n=Math.max(evs.length,1);let s=`<rect x="140" y="20" width="18" height="300" rx="3" fill="#7b5634"/><rect x="146" y="20" width="4" height="300" fill="#8e6741" opacity=".6"/>`;
  evs.forEach((e,i)=>{const y=50+i*(220/Math.max(n,3)),left=i%2===0,w=150;
    const x=left?150-w+10:148,pts=left?`${x},${y} ${x+w},${y} ${x+w},${y+42} ${x},${y+42} ${x-16},${y+21}`:`${x},${y} ${x+w},${y} ${x+w+16},${y+21} ${x+w},${y+42} ${x},${y+42}`;
    s+=`<g class="pl ${left?"b":"a"}" style="transition-delay:${.3+i*.35}s"><polygon points="${pts}" fill="#8a6038" stroke="#6b4626" stroke-width="2"/><path d="M${x+6} ${y+14}h${w-12}M${x+6} ${y+29}h${w-20}" stroke="#7a5230" stroke-width="1" opacity=".5"/>
      <text x="${x+w/2+(left?-6:6)}" y="${y+28}" text-anchor="middle" font-family="Aref Ruqaa" font-size="${e.length>12?15:19}" fill="#fbecd0">${e.replace(/[<&>]/g,"")}</text></g>`;});
  s+=gRose(149,24,16,"#efe6d4","#fbf7ef")+gRose(130,30,11,"#efe6d4","#fbf7ef")+gRose(168,30,11,"#efe6d4","#fbf7ef");
  for(let i=0;i<8;i++)s+=gLeaf(110+i*10,34+(i%2)*6,18,i%2?20:160,"#a9b996");
  s+=gRose(140,312,14,"#efe6d4","#fbf7ef")+gFlower(162,316,8,"#fffdf8")+gFlower(122,318,7,"#fffdf8");
  el.innerHTML=s;}
let bTimer=null;
function renderBab(o){
  fillMono($("bbMono"),monoParts(o));
  const ph=o.photos||{},hero=ph.hero||BA.aisle,alb=(ph.album||[]).filter(Boolean);
  $("bbBehind").style.backgroundImage=`url("${hero}")`;$("bbHeroBg").style.backgroundImage=`url("${hero}")`;
  $("bbEndBg").style.backgroundImage=`url("${BA.aisle}")`;
  $("bbG").textContent=o.groom||"";$("bbB").textContent=o.bride||"";$("bbHN").textContent=(o.groom||"")+" & "+(o.bride||"");$("bbKind").textContent=o.kind||"";
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  $("bbDate").textContent=target.toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric",...tz});
  const du=$("bbDust");if(!du.children.length)for(let k=0;k<22;k++){const i=document.createElement("i");i.style.left=Math.random()*100+"%";i.style.animationDuration=(7+Math.random()*8)+"s";i.style.animationDelay=(-Math.random()*12)+"s";i.style.transform=`scale(${.5+Math.random()})`;du.appendChild(i);}
  const story=(o.story||"").trim()||"كل حكاية حب ليها بداية، وحكايتنا بدأت بصدفة جميلة بقت أحلى حاجة حصلتلنا.\nالنهارده قلوبنا مليانة فرحة، وجاهزين نبدأ أجمل فصل في حياتنا مع بعض.\nويسعدنا تكونوا جنبنا في اليوم ده، لأن فرحتنا ماتكملش غير بيكم.";
  $("bbStory").textContent=story;
  $("bbPhoto").style.display=alb[0]?"":"none";if(alb[0])$("bbPhoto").style.backgroundImage=`url("${alb[0]}")`;
  babGarland($("bbGarl1"));babGarland($("bbGarl2"));babHeart($("bbHeartSvg"));
  $("bbParSec").style.display=(o.pBride||o.pGroom)?"":"none";$("bbPB").textContent=o.pBride||"";$("bbPG").textContent=o.pGroom||"";
  clearInterval(bTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));
    $("bbD").textContent=toAr(Math.floor(s/86400));s%=86400;$("bbH").textContent=toAr(Math.floor(s/3600));s%=3600;$("bbM").textContent=toAr(Math.floor(s/60));$("bbS").textContent=toAr(s%60);};
  tick();bTimer=setInterval(tick,1000);
  const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,4).map(l=>{const m=l.split(/\s+[-–—]\s+/);return m.length>1?{t:m[0],n:m.slice(1).join(" - ")}:{t:"",n:l};});
  babSign($("bbSign"),ev.length?ev.map(e=>e.n):[o.kind||"الفرح"]);$("bbSign").classList.remove("in");io&&io.observe($("bbSign"));
  const imgs=[BA.c2,BA.c1,BA.c3,BA.c4];$("bbEvents").innerHTML="";
  ev.forEach((e,i)=>{const c=document.createElement("div");c.className="bb-ev reveal-up";const h=document.createElement("h3");h.textContent=e.n;
    const im=document.createElement("div");im.className="im";im.style.backgroundImage=`url("${imgs[i%4]}")`;const m=document.createElement("div");m.className="meta";
    m.textContent=(e.t?"الساعة "+e.t+" · ":"")+(target.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",...tz}));c.append(h,im,m);$("bbEvents").appendChild(c);io&&io.observe(c);});
  $("bbVenueIm").style.backgroundImage=`url("${BA.c2}")`;
  $("bbVenue").textContent=o.venue||"";$("bbAddr").textContent=o.addr||"";$("bbWhen").textContent=target.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",...tz})+" · "+arClock(o.time);
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim());
  $("bbMapF").src=`https://www.google.com/maps?q=${q}&output=embed`;$("bbMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;$("bbCal").href=$("dCal").href;
  $("bbAlbSec").style.display=alb.length?"":"none";$("bbAlb").innerHTML="";$("bbAlb").classList.toggle("odd",alb.length%2===1);
  alb.forEach(u=>{const d=document.createElement("div");d.className="reveal-up";d.style.backgroundImage=`url("${u}")`;$("bbAlb").appendChild(d);io&&io.observe(d);});
  const dr=o.dress||[];let mood="";
  if(o.dressNote||dr.length)mood+=`<div><b style="color:#8a6a3c">الدريس كود</b><br><span class="dn"></span><div class="sw">${dr.map(c=>`<i style="background:${c}"></i>`).join("")}</div></div>`;
  if(o.gift)mood+=`<div class="bb-note gf"></div>`;if(o.notes)mood+=`<div class="bb-note nt"></div>`;
  $("bbMoodSec").style.display=mood?"":"none";$("bbMood").innerHTML=mood;
  const dn=$("bbMood").querySelector(".dn");if(dn)dn.textContent=o.dressNote||"";const gf=$("bbMood").querySelector(".gf");if(gf)gf.textContent=o.gift;const nt=$("bbMood").querySelector(".nt");if(nt)nt.textContent=o.notes;
  const wa=(o.wa||"").replace(/\D/g,"");$("bbRsvpSec").style.display=wa?"":"none";$("bRsvpHost").appendChild($("rsvpForm"));
  $("bbClose").textContent=(o.closing||"").trim()||"مستنيينكم تنوّروا فرحتنا\nوتكونوا جزء من أحلى يوم في عمرنا";
  $("bbEndN").textContent=(o.groom||"")+" & "+(o.bride||"");
}
$("opBab").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();this.classList.add("open");reveal(3300,"opBab");});

/* ---------- fyonka template ---------- */
let fTimer=null;
const fyIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.3}):null;
document.querySelectorAll(".fy-pg").forEach(p=>fyIO?fyIO.observe(p):p.classList.add("in"));
function renderFyk(o){
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  document.querySelectorAll(".fy-pg").forEach(p=>p.classList.remove("in"));
  const ph=(o.photos||{}).hero;$("fyPh").style.display=ph?"":"none";if(ph)$("fyPh").style.backgroundImage=`url("${ph}")`;
  $("fyG").textContent=o.groom||"";$("fyB").textContent=o.bride||"";
  $("fyWith").textContent=(o.pBride||o.pGroom)?"بحضور أهاليهم":"مع أهاليهم";
  $("fyIntro").textContent=(o.intro||"").trim()||"يتشرفون بدعوتكم لمشاركتهم فرحتهم";
  $("fyWd").textContent=target.toLocaleDateString("ar-EG",{weekday:"long",...tz});
  $("fyDn").textContent=target.toLocaleDateString("ar-EG",{day:"numeric",...tz});
  $("fyMy").textContent=target.toLocaleDateString("ar-EG",{month:"long",year:"numeric",...tz});
  $("fyTime").textContent=arClock(o.time);$("fyVenue").textContent=[o.venue,o.addr].filter(Boolean).join("، ");
  $("fyVn").textContent=o.venue||"";$("fyAddr").textContent=o.addr||"";
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim());
  $("fyMapF").src=`https://www.google.com/maps?q=${q}&output=embed`;$("fyMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;$("fyCal").href=$("dCal").href;
  const wa=(o.wa||"").replace(/\D/g,"");$("fyRsvpBox").style.display=wa?"":"none";$("fRsvpHost").appendChild($("rsvpForm"));
  $("fyClose").textContent=(o.closing||"").trim()||"بكل حب ودعوات،\nمن عائلتينا";$("fyEnd").textContent=(o.groom||"")+" & "+(o.bride||"");
  const pe=$("fyPetals");if(!pe.children.length)for(let k=0;k<12;k++){const i=document.createElement("i");i.style.left=Math.random()*100+"%";i.style.animationDuration=(10+Math.random()*10)+"s";i.style.animationDelay=(-Math.random()*18)+"s";i.style.transform=`scale(${.6+Math.random()*.6})`;pe.appendChild(i);}
  clearInterval(fTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));
    $("fyD").textContent=toAr(Math.floor(s/86400));s%=86400;$("fyH").textContent=toAr(Math.floor(s/3600));s%=3600;$("fyM").textContent=toAr(Math.floor(s/60));$("fyS").textContent=toAr(s%60);};
  tick();fTimer=setInterval(tick,1000);
}
$("opFyk").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();this.classList.add("open");
  setTimeout(()=>this.classList.add("s2"),1300);setTimeout(()=>this.classList.add("s3"),3000);reveal(4300,"opFyk");});

/* ---------- Ivory Lily (English) ---------- */
let iTimer=null;
const ivIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.25}):null;
document.querySelectorAll("#ivy .iv-sec,#ivHero").forEach(p=>ivIO?ivIO.observe(p):p.classList.add("in"));
const EN_N=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
function enTime(t){const [h,m]=(t||"19:00").split(":").map(Number),h12=(h%12)||12,per=h<12?"in the morning":h<17?"in the afternoon":"in the evening";
  const w=EN_N[h12];return (m===0?`at ${w} o'clock`:m===30?`at half past ${w}`:m===15?`at quarter past ${w}`:`at ${h12}:${String(m).padStart(2,"0")}`)+" "+per;}
function scratch(tile){const cv=tile.querySelector("canvas");tile.classList.remove("done");
  const r=tile.getBoundingClientRect(),W=Math.max(80,r.width||88),H=Math.max(80,r.height||96),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext("2d");c.scale(dpr,dpr);c.globalCompositeOperation="source-over";
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#c9b07a");g.addColorStop(.35,"#efdcab");g.addColorStop(.55,"#b8975b");g.addColorStop(.8,"#e6cf98");g.addColorStop(1,"#a8874d");
  c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle="rgba(255,245,215,.35)";c.lineWidth=1;
  for(let k=0;k<6;k++){c.beginPath();c.arc(W/2,H/2,8+k*9,0,Math.PI*2);c.stroke();}
  c.fillStyle="rgba(120,90,40,.35)";c.font="20px serif";c.textAlign="center";c.fillText("✦",W/2,H/2+7);
  c.globalCompositeOperation="destination-out";let down=false,n=0,last=null;
  const pt=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];};
  const draw=p=>{c.beginPath();c.lineWidth=26;c.lineCap="round";if(last){c.moveTo(last[0],last[1]);c.lineTo(p[0],p[1]);c.stroke();}c.arc(p[0],p[1],13,0,Math.PI*2);c.fill();last=p;
    if(++n%8===0){const d=c.getImageData(0,0,cv.width,cv.height).data;let cl=0;for(let i=3;i<d.length;i+=32)if(d[i]===0)cl++;if(cl/(d.length/32)>.45){tile.classList.add("done");checkDone();}}};
  cv.onpointerdown=e=>{down=true;last=null;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);draw(pt(e));if(!Music.playing&&cur&&cur.music&&cur.music!=="none"){}};
  cv.onpointermove=e=>{if(down)draw(pt(e));};cv.onpointerup=cv.onpointercancel=()=>{down=false;last=null;};}
function checkDone(){if(document.querySelectorAll(".iv-tile.done").length===3)$("ivHint").textContent="save the date ♡";}
let ivAlbFiles=[];
function ivAlbDraw(){const g=$("ivAlbG");g.innerHTML="";ivAlbFiles.forEach((f,i)=>{const d=document.createElement("div");d.style.backgroundImage=`url(${f.u})`;if(f.st)d.className=f.st;
    if(!f.st){const b=document.createElement("button");b.type="button";b.textContent="×";b.setAttribute("aria-label","Remove");b.onclick=()=>{ivAlbFiles.splice(i,1);ivAlbDraw();};d.appendChild(b);}g.appendChild(d);});
  $("ivAlbPick").querySelector("b").textContent=ivAlbFiles.length?`${ivAlbFiles.length} photo${ivAlbFiles.length>1?"s":""} selected · add more`:"Choose photos";}
function ivAlbInit(B,G){ivAlbFiles=[];ivAlbDraw();$("ivAlbSec").classList.remove("ok");$("ivAlbErr").textContent="";$("ivAlbName").value="";
  $("ivAlbIn").onchange=async e=>{const fs=[...e.target.files];e.target.value="";$("ivAlbErr").textContent="";
    for(const f of fs){if(ivAlbFiles.length>=10){$("ivAlbErr").textContent="Up to 10 photos at a time · ١٠ صور بس كل مرة";break;}
      try{ivAlbFiles.push({u:await shrinkPhoto(f,1600)});}catch(err){}}ivAlbDraw();};
  $("ivAlbMore").onclick=()=>{ivAlbFiles=[];ivAlbDraw();$("ivAlbSec").classList.remove("ok");};
  $("ivAlbSend").onclick=async()=>{const btn=$("ivAlbSend"),err=$("ivAlbErr"),nm=$("ivAlbName").value.trim();err.textContent="";
    if(!nm){err.textContent="Please write your name · اكتب اسمك";return;}if(!ivAlbFiles.length){err.textContent="Please choose at least one photo · اختار صورة";return;}
    if(btn.dataset.busy)return;btn.dataset.busy=1;const old=btn.textContent;let ok=0;
    try{for(let i=0;i<ivAlbFiles.length;i++){const f=ivAlbFiles[i];if(f.st==="dn"){ok++;continue;}f.st="up";ivAlbDraw();btn.textContent=`SENDING ${i+1} / ${ivAlbFiles.length}…`;
        if(INV_SLUG&&SB){const b=await (await fetch(f.u)).blob();const path=`guests/${INV_SLUG}/${Date.now()}-${Math.random().toString(36).slice(2,10)}.jpg`;
          const r=await SB.storage.from("photos").upload(path,b,{contentType:"image/jpeg",upsert:false});if(r.error)throw r.error;
          const a=await SB.rpc("add_guest_photo",{p_slug:INV_SLUG,p_name:nm.slice(0,60),p_path:path});if(a.error)throw a.error;}
        else await new Promise(r=>setTimeout(r,450));
        f.st="dn";ok++;ivAlbDraw();}
      $("ivAlbOkT").textContent=`${nm}, your ${ok} photo${ok>1?"s were":" was"} sent to ${B} & ${G} 🤍`;$("ivAlbSec").classList.add("ok");}
    catch(e){err.textContent=(ok?`${ok} sent. `:"")+"Something went wrong, please try again · حصلت مشكلة، جرّب تاني";ivAlbFiles.forEach(f=>{if(f.st==="up")f.st="";});ivAlbDraw();}
    finally{btn.textContent=old;delete btn.dataset.busy;}};}
function renderIvy(o){
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";
  const mp=(o.mono||"").trim()||((B.charAt(0)+"&"+G.charAt(0)));$("ivMono").textContent=mp.replace(/\s/g,"");
  const mon=target.toLocaleDateString("en-US",{month:"long",...tz}),day=target.toLocaleDateString("en-US",{day:"numeric",...tz}),yr=target.toLocaleDateString("en-US",{year:"numeric",...tz});
  const venue=(o.venueEn||"").trim()||[o.venue,o.addr].filter(Boolean).join(", ");
  const fillTx=root=>{root.innerHTML=`<div class="iv-cap rv">You are invited to<br>the wedding of</div><div class="iv-sc nm rv" data-k="b"></div><div class="amp rv">&amp;</div><div class="iv-sc nm rv" data-k="g"></div>
      <div class="iv-dl rv"><span data-k="mon"></span><b data-k="day"></b><span data-k="yr"></span></div>
      <div class="iv-cap rv" data-k="tm"></div><div class="iv-cap rv" data-k="vn" style="margin-top:10px"></div><div class="iv-cap rv" data-k="dc" style="margin-top:10px"></div>`;const q=k=>root.querySelector(`[data-k="${k}"]`);
    q("b").textContent=B;q("g").textContent=G;q("mon").textContent=mon.toUpperCase();q("day").textContent=day;q("yr").textContent=yr;
    q("tm").textContent=enTime(o.time);q("vn").textContent=venue;q("dc").textContent=(o.dressEn||"").trim()?"Dress code: "+o.dressEn.trim():"";
    root.querySelectorAll(".rv").forEach(e=>e.classList.remove("rv"));};
  fillTx($("ivCardTx"));const h=$("ivHero");h.innerHTML=`<div class="iv-cap rv">You are invited to<br>the wedding of</div><div class="iv-sc nm rv" data-k="b"></div><div class="amp rv">&amp;</div><div class="iv-sc nm rv" data-k="g"></div>
      <div class="iv-dl rv"><span data-k="mon"></span><b data-k="day"></b><span data-k="yr"></span></div>
      <div class="iv-cap rv" data-k="tm"></div><div class="iv-cap rv" data-k="vn" style="margin-top:10px"></div><div class="iv-cap rv" data-k="dc" style="margin-top:10px"></div>`;fillTx(h);h.querySelectorAll(".iv-cap,.iv-sc,.amp,.iv-dl").forEach(e=>e.classList.add("rv"));
  const nl=Math.max(B.length,G.length);document.querySelectorAll("#ivy .nm,#ivCardTx .nm").forEach(e=>e.style.fontSize=(nl>9?2.6:3.4)+"rem");
  $("ivDd").textContent=day;$("ivMm").textContent=mon;$("ivYy").textContent=yr;$("ivHint").textContent="gently scratch each tile ✦";
  setTimeout(()=>document.querySelectorAll(".iv-tile").forEach(scratch),60);
  $("ivCdDate").textContent=(mon+" "+day+", "+yr).toUpperCase();
  clearInterval(iTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("ivD").textContent=Math.floor(s/86400);s%=86400;$("ivH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("ivM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("ivS").textContent=String(s%60).padStart(2,"0");};
  tick();iTimer=setInterval(tick,1000);
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  $("ivCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+4*36e5))}&location=`+encodeURIComponent(venue);
  $("ivVn").textContent=(o.venueEn||"").trim()||o.venue||"";$("ivAd").textContent=(o.venueEn||"").trim()?"":(o.addr||"").toUpperCase();
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue);
  $("ivMapF").src=`https://www.google.com/maps?q=${q}&output=embed`;$("ivMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const ph=o.photos||{},alb=[ph.hero,...(ph.album||[])].filter(Boolean).slice(0,3);$("ivMemSec").style.display=alb.length?"":"none";$("ivMem").innerHTML="";
  alb.forEach(u=>{const d=document.createElement("div");d.style.backgroundImage=`url("${u}")`;$("ivMem").appendChild(d);});
  const wa=(o.wa||"").replace(/\D/g,"");$("ivRsvpSec").style.display=wa?"":"none";
  document.querySelectorAll(".iv-opt button").forEach(b=>b.setAttribute("aria-pressed","false"));$("ivErr").textContent="";
  ivAlbInit(B,G);$("ivSend").onclick=()=>{const nm=$("ivName").value.trim(),sel=document.querySelector('.iv-opt button[aria-pressed="true"]');
    if(!nm){$("ivErr").textContent="Please write your name";return;}if(!sel){$("ivErr").textContent="Please choose if you'll attend";return;}
    let t=sel.dataset.v==="yes"?`Hello 🤍 This is ${nm}. I'll be there to celebrate the wedding of ${B} & ${G}, in sha Allah!`:`Hello 🤍 This is ${nm}. Sorry, I can't make it to the wedding of ${B} & ${G}. Congratulations!`;
    const m=$("ivMsg").value.trim();if(m)t+="\n\n"+m;window.open(`https://wa.me/${wa}?text=`+encodeURIComponent(t),"_blank");$("ivErr").textContent="WhatsApp opened, tap send to finish ♡";};
  $("ivEndN").textContent=(B+" & "+G).toUpperCase();
  document.querySelectorAll("#ivy .iv-sec,#ivHero").forEach(p=>p.classList.remove("in"));
}
document.querySelectorAll(".iv-opt button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".iv-opt button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("ivErr").textContent="";});
$("opIvy").addEventListener("click",function(){if(this.classList.contains("s1"))return;startMusic();
  [[0,"s1"],[1300,"s2"],[1900,"s3"],[4200,"s4"]].forEach(([t,c])=>setTimeout(()=>this.classList.add(c),t));
  reveal(6000,"opIvy");setTimeout(()=>{document.querySelectorAll(".iv-tile").forEach(scratch);},6200);});

/* ---------- Once Upon a Time (storybook) ---------- */
let wTimer=null,swI=0,swBusy=false,swAuto=null;
const swSl=()=>[...document.querySelectorAll("#swn .sw-sl")];
function swDots(){const n=$("swNav");n.innerHTML="";swSl().forEach((_,i)=>{const d=document.createElement("i");if(i===swI)d.className="on";n.appendChild(d);});}
function swShow(i,mode){const sl=swSl();if(i<0||i>=sl.length||swBusy)return;const curEl=sl[swI],nx=sl[i];
  clearTimeout(swAuto);$("swHint").style.opacity=0;
  const done=()=>{sl.forEach(x=>x.className=x.className.replace(/\b(on|under|flip|fadein|sw-close)\b/g,"").trim());nx.classList.add("on");swI=i;swBusy=false;swDots();
    if(i===sl.length-1)$("swHint").style.opacity=0;else setTimeout(()=>{if(swI===i)$("swHint").style.opacity=1;},3500);
    if(i===0)swAuto=setTimeout(()=>swZoom(),5200);};
  if(mode==="flip"&&i>swI){swBusy=true;nx.classList.add("under");nx.classList.remove("on");curEl.classList.remove("on");curEl.classList.add("flip");
    void nx.offsetWidth;nx.classList.add("on");setTimeout(done,1250);}
  else if(mode==="close"){swBusy=true;curEl.classList.remove("on");nx.classList.add("on","sw-close");setTimeout(done,1800);}
  else{swBusy=true;curEl.classList.remove("on");nx.classList.add("fadein","on");setTimeout(done,900);}}
function swZoom(){if(swI!==0||swBusy)return;swBusy=true;$("swVig").classList.add("zoom");setTimeout(()=>{swBusy=false;swShow(1,"fade");setTimeout(()=>$("swVig").classList.remove("zoom"),1200);},2500);}
function swNext(){if(swI===0)return swZoom();let n=swI+1;const last=swSl().length-1;if(swSl()[n]&&swSl()[n].dataset.skip)n++;if(n>last)return;swShow(n,n===last?"close":"flip");}
function swPrev(){if(swI>0)swShow(swI-1,"fade");}
$("swn").addEventListener("click",e=>{if(e.target.closest("a,button,input,textarea"))return;const r=$("swn").getBoundingClientRect();(e.clientX-r.left)>r.width*.35?swNext():swPrev();});
let swX=null;$("swn").addEventListener("touchstart",e=>{swX=e.touches[0].clientX;},{passive:true});
$("swn").addEventListener("touchend",e=>{if(swX==null)return;const dx=e.changedTouches[0].clientX-swX;swX=null;if(Math.abs(dx)>50){e.preventDefault();dx<0?swNext():swPrev();}});
$("swAgain").onclick=()=>{swBusy=false;swShow(0,"fade");};
document.querySelectorAll(".sw-opt button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".sw-opt button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("swErr").textContent="";});
function renderSwn(o){
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";
  const mon=target.toLocaleDateString("en-US",{month:"short",...tz}),day=target.toLocaleDateString("en-US",{day:"numeric",...tz}),yr=target.toLocaleDateString("en-US",{year:"numeric",...tz});
  $("swCB").textContent=B;$("swCG").textContent=G;$("swB1").textContent=B;$("swG1").textContent=G;
  $("swCD").textContent=`${day} ${mon.toUpperCase()} ${yr}`;$("swEnd").textContent=`${B} & ${G} · ${day} ${mon} ${yr}`;
  const fs=Math.max(B.length,G.length)>9?2.3:3.1;$("swCB").style.fontSize=$("swCG").style.fontSize=fs+"rem";
  $("swWd").textContent=target.toLocaleDateString("en-US",{weekday:"long",...tz});$("swDate").textContent=`${day} ${mon} ${yr}`;
  const pr=(o.program||"").split("\n").map(x=>x.trim()).filter(x=>x&&/^[\x00-\x7F•·]+$/.test(x));
  const [h,m]=(o.time||"19:00").split(":").map(Number),t12=`${(h%12)||12}:${String(m).padStart(2,"0")} ${h<12?"AM":"PM"}`;
  $("swProg").innerHTML="";(pr.length?pr:["Ceremony · "+t12]).forEach((l,k)=>{if(k)$("swProg").appendChild(document.createElement("br"));$("swProg").append(l);});
  const venue=(o.venueEn||"").trim()||o.venue||"";$("swVn").textContent=venue.split(",")[0];$("swAd").textContent=(o.venueEn||"").includes(",")?o.venueEn.split(",").slice(1).join(",").trim():(o.venueEn?"":(o.addr||""));
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue);$("swMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  $("swCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+4*36e5))}&location=`+encodeURIComponent(venue);
  const dc=(o.dressEn||"").trim();$("swDcL").style.display=$("swDc").style.display=dc?"":"none";$("swDc").textContent=dc;
  $("swNote").textContent="Your presence is the greatest gift.\nWe can't wait to share this day with you.";$("swNote").style.whiteSpace="pre-line";
  const ph=(o.photos||{}).hero;$("swVig2").style.backgroundImage=`url("${ph||SA.sun}")`;$("swVig2").style.backgroundPosition=ph?"center":"50% 70%";
  const wa=(o.wa||"").replace(/\D/g,"");document.querySelector('#swn .sw-sl[data-i="4"]').dataset.skip=wa?"":"1";
  $("swSend").onclick=()=>{const nm=$("swName").value.trim(),sel=document.querySelector('.sw-opt button[aria-pressed="true"]');
    if(!nm){$("swErr").textContent="Please write your name";return;}if(!sel){$("swErr").textContent="Please choose a reply";return;}
    let t=sel.dataset.v==="yes"?`Hello 🤍 This is ${nm}. I joyfully accept the invitation to the wedding of ${B} & ${G}!`:`Hello 🤍 This is ${nm}. I regretfully can't attend the wedding of ${B} & ${G}. Congratulations!`;
    const mm=$("swMsg").value.trim();if(mm)t+="\n\n"+mm;if(wa)window.open(`https://wa.me/${wa}?text=`+encodeURIComponent(t),"_blank");$("swErr").textContent="WhatsApp opened, tap send ♡";};
  const pe=$("swPetals");if(!pe.children.length)for(let k=0;k<16;k++){const i=document.createElement("i");i.style.left=(Math.random()*110)+"%";i.style.animationDuration=(9+Math.random()*9)+"s";i.style.animationDelay=(-Math.random()*16)+"s";pe.appendChild(i);}
  const sp=$("swSpark");if(!sp.children.length)for(let k=0;k<24;k++){const i=document.createElement("i");i.style.left=(66+Math.random()*24)+"%";i.style.top=(52+Math.random()*40)+"%";i.style.animationDelay=(-Math.random()*2.4)+"s";i.style.animationDuration=(1.6+Math.random()*2)+"s";sp.appendChild(i);}
  clearInterval(wTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("swD").textContent=Math.floor(s/86400);s%=86400;$("swH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("swM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("swS").textContent=String(s%60).padStart(2,"0");};
  tick();wTimer=setInterval(tick,1000);
  swSl().forEach(x=>x.className=x.className.replace(/\b(on|under|flip|fadein|sw-close)\b/g,"").trim());$("swVig").classList.remove("zoom");swI=0;swBusy=false;clearTimeout(swAuto);swDots();
}
$("opSwn").addEventListener("click",function(){if(this.classList.contains("s0"))return;startMusic();this.classList.add("s0");
  $("swn").classList.add("show");swSl()[0].classList.add("on");$("invite").scrollTop=0;
  setTimeout(()=>this.classList.add("s1"),700);setTimeout(()=>{this.classList.remove("active");swAuto=setTimeout(()=>swZoom(),5200);},2700);});

/* ---------- Olive Lace ---------- */
let oTimer=null;
const olIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.2}):null;
document.querySelectorAll("#olv .ol-sec,#olVenIm").forEach(p=>olIO?olIO.observe(p):p.classList.add("in"));
function olTear(el,fill,top){let d=top?"M0 26 L0 14":"M0 0 L0 12",x=0;while(x<400){x+=4+Math.random()*9;d+=` L${x.toFixed(1)} ${(top?6:4)+Math.random()*12}`;}d+=top?" L400 26Z":" L400 0Z";el.innerHTML=`<path d="${d}" fill="${fill}"/>`;}
function olTears(){document.querySelectorAll("#olv .ol-tear").forEach(e=>e.remove());
  const add=(sec,where,fill)=>{const v=document.createElementNS(NS,"svg");v.setAttribute("viewBox","0 0 400 26");v.setAttribute("preserveAspectRatio","none");v.setAttribute("class","ol-tear "+where);olTear(v,fill,where==="top");
    if(where==="top")sec.parentNode.insertBefore(v,sec);else sec.parentNode.insertBefore(v,sec.nextSibling);};
  document.querySelectorAll("#olv .ol-sec").forEach(sec=>{const f=getComputedStyle(sec).backgroundColor;const pr=sec.previousElementSibling,nx=sec.nextElementSibling;
    if(pr&&!pr.classList.contains("ol-sec"))add(sec,"top",f);if(nx&&!nx.classList.contains("ol-sec"))add(sec,"bot",f);});}
const DRESSN={"#9db39b":"sage","#e8b4b8":"blush","#c3b1e1":"lavender","#a7c7e7":"sky blue","#f5c9a8":"peach","#f3e5c0":"champagne","#7a1c2e":"burgundy","#1f2c4d":"navy","#d4af5f":"gold","#1d1b1c":"black"};
function olBrush(c){return `<svg viewBox="0 0 150 34" aria-hidden="true"><path d="M6 20 C20 8,40 6,70 9 S120 6,144 13 C146 18,140 24,128 25 S80 30,50 28 S12 30,6 24Z" fill="${c}"/><path d="M14 14 C40 10,90 10,138 14" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/><path d="M20 24 C60 26,100 24,132 21" stroke="rgba(0,0,0,.08)" stroke-width="2" fill="none"/></svg>`;}
function oliveVisibility(o){
  const hide=o.hide||[];
  for(const [key,id] of [["olDress","olDcSec"],["olProg","olProgSec"],["olCd","olCdSec"],["olRsvp","olRsvpSec"]]){
    $(id).style.display=hide.includes(key)||(key==="olRsvp"&&!/\d/.test(o.wa||""))?"none":"";
  }
  $("olMap").parentElement.style.display=hide.includes("olMap")?"none":"";
}
function renderOlv(o){
if(!o.invLang&&o.bride==="\u064a\u0627\u0633\u0645\u064a\u0646"&&o.groom==="\u0639\u0644\u064a"&&o.date==="2027-08-14"){try{const lang=new URLSearchParams(location.search).get("lang")||localStorage.getItem("farhetna_lang");if(["ar","en"].includes(lang))o={...o,invLang:lang}}catch{}}
const arOl=o.invLang==="ar"||(o.invLang!=="en"&&/[ء-ي]/.test(o.groom+o.bride));
for(const el of [$("olv"),$("opOlv")]){el.lang=arOl?"ar":"en";el.querySelectorAll(".ol-ar,#olIntroAr,.ol-opt small").forEach(x=>x.style.display=arOl?"":"none");el.querySelectorAll(".ol-cap:not([data-k]),h2,#olIntro").forEach(x=>x.style.display=arOl?"none":"")}
if(arOl)o={...o,groom:o.groom||o.groomEn,bride:o.bride||o.brideEn,venue:o.venue||o.venueEn,groomEn:"",brideEn:"",venueEn:"",dressEn:""};else if(o.invLang==="en")o={...o,bride:o.brideEn||o.bride,groom:o.groomEn||o.groom};
document.querySelector("#opOlv .ol-tap").textContent=arOl?"اضغط على الختم":"Tap the seal to open";
document.querySelector("#olv .ol-scroll").textContent=arOl?"مرّر للأسفل ⌄":"Scroll ⌄";
document.querySelectorAll("#olv .ol-opt button").forEach((el,i)=>el.textContent=(arOl?["سأحضر","أعتذر"]:["I'll be there","Can't make it"])[i]);
document.querySelectorAll("#olv .wk span").forEach((el,i)=>el.textContent=(arOl?["اثن","ثلا","أرب","خمي","جمع","سبت","أحد"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"])[i]);
document.querySelector("#olv .ol-quote").textContent=arOl?"قلبان، وبيت واحد، وعمر من الحب":"Two hearts, one home, and a lifetime of love.";
document.querySelector("#olDcSec p:last-child").textContent=arOl?"نرجو تجنّب اللون الأبيض":"We kindly ask you to avoid white";

  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  function fullName(main,en){
    main=(main||"").trim(); en=(en||"").trim();
    return main.split(/\s+/).length>en.split(/\s+/).length?main:en||main;
  }
  const B=fullName(o.bride,o.brideEn),G=fullName(o.groom,o.groomEn);
  const dd=target.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric",...tz}).replace(/\//g," · ");
  ["olCtx","olCtx2"].forEach(id=>{const r=$(id);r.querySelector('[data-k="b"]').textContent=B;r.querySelector('[data-k="g"]').textContent=G;r.querySelector('[data-k="d"]').textContent=dd;
    r.querySelectorAll(".ol-scr[data-k]").forEach(e=>{
      const ar=/[\u0600-\u06ff]/.test(e.textContent);
      e.dir="auto";e.style.fontFamily=ar?"Amiri,serif":"";
      e.style.lineHeight=ar?"1.3":"";
      e.style.fontSize=ar?"min(2rem,7vw,"+(100/Math.max(1,e.textContent.length))+"vw)":(Math.max(B.length,G.length)>9?2.2:2.8)+"rem";
    });});
  $("olIntro").textContent="We are delighted to share with you the most important day of our lives. It would mean the world to us to celebrate it surrounded by the people we love.";
  $("olIntroAr").textContent=(o.intro||"").trim()||"يسعدنا أن نشارككم أجمل أيام عمرنا، ووجودكم معانا هو اللي هيكمّل فرحتنا";
  $("olMn").textContent=target.toLocaleDateString("en-US",{month:"long",year:"numeric",...tz}).toUpperCase();
  const dyN=+target.toLocaleDateString("en-US",{day:"numeric",...tz}),wd=(new Date(target.toLocaleString("en-US",tz)).getDay()+6)%7,dy=$("olDy");dy.innerHTML="";
  const last=new Date(Date.UTC(+target.toLocaleDateString("en-US",{year:"numeric",...tz}),+target.toLocaleDateString("en-US",{month:"numeric",...tz}),0)).getUTCDate();
  for(let k=0;k<7;k++){const n=dyN-wd+k,sp=document.createElement("span");if(n>=1&&n<=last){sp.textContent=n;if(n===dyN){sp.className="x";sp.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 44 44"><path d="M22 4 C34 3,42 12,41 23 C40 35,30 41,20 40 C9 39,3 31,4 21 C5 11,13 5,25 5"/></svg>');}}dy.appendChild(sp);}
  const ph=o.photos||{},user=[ph.hero,...(ph.album||[])].filter(Boolean);
  $("olP1").style.backgroundImage=`url("${user[0]||OA.p1}")`;$("olP2").style.backgroundImage=`url("${user[1]||OA.p2}")`;$("olP3").style.backgroundImage=`url("${user[2]||OA.p3}")`;
  const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–—·]\s+/);return m.length>1?{t:m[0],n:m.slice(1).join(" - ")}:{t:"",n:l};});
  const DEF=[["17:00","Welcome of guests","استقبال الضيوف"],["18:00","Ceremony","كتب الكتاب"],["19:30","Dinner","العشاء"],["21:00","First dance","أول رقصة"],["23:00","Farewell","الختام"]];
  $("olTl").innerHTML="";(ev.length?ev.map(e=>[e.t,e.n,""]):DEF).forEach((r,k)=>{const d=document.createElement("div");d.className="r";d.style.transitionDelay=(.4+k*.3)+"s";
    const t=document.createElement("div");t.className="t";t.textContent=r[0];const dot=document.createElement("div");dot.className="d";const e=document.createElement("div");e.className="e";
    const b=document.createElement("b");b.textContent=arOl&&r[2]?r[2]:r[1];e.appendChild(b);d.append(t,dot,e);$("olTl").appendChild(d);});
  const venue=(o.venueEn||"").trim()||o.venue||"";$("olVn").textContent=venue.split(",")[0];$("olAd").textContent=(o.venueEn||"").includes(",")?o.venueEn.split(",").slice(1).join(",").trim():[o.venue&&o.venueEn?o.venue:"",o.addr].filter(Boolean).join(" · ");
  $("olWhen").textContent=target.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",...tz})+" · "+enTime(o.time);
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue);$("olMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  $("olCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+4*36e5))}&location=`+encodeURIComponent(venue);
  $("olDcTx").textContent=(o.dressEn||"").trim()||(o.dressNote||"").trim()||"We would be delighted if you support the palette of our day";
  const cols=(o.dress&&o.dress.length?o.dress.map(c=>[c,DRESSN[c]||""]):[["#4f5638","olive"],["#c9c0a0","sand"],["#efe8d8","cream"]]);
  $("olSw").innerHTML="";cols.forEach(([c,n],k)=>{const d=document.createElement("div");d.className="s";d.innerHTML=olBrush(c);d.querySelector("svg").style.transitionDelay=(.5+k*.35)+"s";const sp=document.createElement("span");sp.textContent=arOl?"":n;d.appendChild(sp);$("olSw").appendChild(d);});
  const wa=(o.wa||"").replace(/\D/g,"");oliveVisibility(o);
  document.querySelectorAll(".ol-opt button").forEach(b=>b.setAttribute("aria-pressed","false"));$("olErr").textContent="";
  $("olSend").onclick=()=>{const nm=$("olName").value.trim(),sel=document.querySelector('.ol-opt button[aria-pressed="true"]');
    if(!nm){$("olErr").textContent="Please write your name · اكتب اسمك";return;}if(!sel){$("olErr").textContent="Please choose · اختار ردك";return;}
    let t=sel.dataset.v==="yes"?`Hello 🤍 أنا ${nm}، بأكد حضوري فرح ${B} & ${G} إن شاء الله`:`Hello 🤍 أنا ${nm}، للأسف مش هقدر أحضر فرح ${B} & ${G}، ألف مبروك`;
    if(!arOl)t="Hello, I’m "+nm+". "+(sel.dataset.v==="yes"?"I’ll be joining you!":"Sadly I can’t attend.")+" Congratulations, "+B+" & "+G+"!";
    const m=$("olMsg").value.trim();if(m)t+="\n\n"+m;window.open(`https://wa.me/${wa}?text=`+encodeURIComponent(t),"_blank");$("olErr").textContent=arOl?"اضغط إرسال في واتساب":"Tap Send in WhatsApp";};
  let fourth=$("olP4");
  if(!fourth&&user.length>4){
    const wrap=document.createElement("div");wrap.className="ol-ph";wrap.dataset.px="";wrap.style.height="72vh";
    fourth=document.createElement("div");fourth.id="olP4";fourth.className="im";wrap.appendChild(fourth);$("olRsvpSec").before(wrap);
  }
  if(fourth){fourth.parentNode.style.display=user.length>4?"":"none";fourth.style.backgroundImage=user.length>4?`url("${user[3]}")`:"";}
  $("olEnd").style.backgroundImage=`url("${user[4]||user[3]||user[0]||OA.p1}")`;
  const sign=$("olSign");sign.textContent=`${B} & ${G}`;sign.dir="auto";
  sign.style.fontSize=sign.textContent.length>17?"min(2rem,6vw)":"";
  clearInterval(oTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("olD").textContent=Math.floor(s/86400);s%=86400;$("olH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("olM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("olS").textContent=String(s%60).padStart(2,"0");};
  tick();oTimer=setInterval(tick,1000);
  if(arOl){
$("olMn").textContent=target.toLocaleDateString("ar-EG",{month:"long",year:"numeric",...tz});
$("olWhen").textContent=target.toLocaleString("ar-EG",{weekday:"long",day:"numeric",month:"long",hour:"numeric",minute:"2-digit",...tz});
$("olDcTx").textContent=o.dressNote||"يسعدنا أن تشاركونا ألوان ليلتنا";
}else if(o.intro)$("olIntro").textContent=o.intro;
$("olMap").textContent=arOl?"الاتجاهات على الخريطة":"View on map";$("olCal").textContent=arOl?"أضيفوا الموعد للتقويم":"Save the date";
$("olName").placeholder=arOl?"اسمك":"Your name";$("olMsg").placeholder=arOl?"كلمة للعرسان":"A wish for us";$("olSend").textContent=arOl?"إرسال الرد":"Send reply";
document.querySelectorAll("#olv .ol-cd small").forEach((el,i)=>el.textContent=(arOl?["يوم","ساعة","دقيقة","ثانية"]:["Days","Hours","Minutes","Seconds"])[i]);
  olTears();document.querySelectorAll("#olv .ol-sec,#olVenIm").forEach(p=>p.classList.remove("in"));$("opOlv").classList.remove("ol-in");
}
document.querySelectorAll(".ol-opt button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".ol-opt button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("olErr").textContent="";});
$("invite").addEventListener("scroll",()=>{if(!$("olv").classList.contains("show"))return;const vh=innerHeight;
  document.querySelectorAll("#olv [data-px] .im").forEach(im=>{const r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const p=(r.top+r.height/2-vh/2)/vh;im.style.transform=`translateY(${(p*-9).toFixed(2)}%)`;});},{passive:true});
$("opOlv").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();this.classList.add("open");
  setTimeout(()=>this.classList.add("ol-in"),1900);reveal(5200,"opOlv");});

/* ---------- Bordeaux ---------- */
let bTimer2=null,bdN=1;
const bdIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.25}):null;
document.querySelectorAll("#brd .bd-pg,#brd .bd-ph,#brd .bd-end").forEach(p=>bdIO?bdIO.observe(p):p.classList.add("in"));
(function(){let f="";const R=(x,y,r,a,b)=>gRose(x,y,r,a,b);
  for(let i=0;i<14;i++){const x=40+i*16,y=52+Math.sin(i*.9)*12;f+=gLeaf(x,y,24,(i%2?-35:205)+i*6,i%3?"#8f7f6e":"#b0a28c");}
  f+=R(150,46,22,"#6e1a2c","#a3394f")+R(112,54,15,"#c97b84","#e8bcc0")+R(190,54,16,"#8a2238","#b8566a")+R(78,50,10,"#e3b7b9","#f3dcdc")+R(224,50,10,"#c97b84","#ead0d2");
  for(let i=0;i<9;i++)f+=`<circle cx="${60+i*22}" cy="${26+(i%3)*7}" r="2.2" fill="#a3394f" opacity=".6"/>`;$("bdFlor").innerHTML=f;
  let w=`<ellipse class="ring" cx="150" cy="200" rx="128" ry="180"/><ellipse class="ring" cx="150" cy="200" rx="120" ry="172" style="stroke-width:.7;opacity:.6;transition-delay:.4s"/>`;
  for(let k=0;k<26;k++){const t=k/26*Math.PI*2,x=150+128*Math.cos(t),y=200+180*Math.sin(t),d=(1.4+k*.09).toFixed(2);
    w+=`<g class="fl" style="transition-delay:${d}s">`+(k%3===0?gFlower(x,y,7,"#f3e6d3"):gLeaf(x,y,14,t*57.3+(k%2?50:-50),"#c9a86a"))+`</g>`;}
  $("bdWreath").innerHTML=w;})();
$("bdMinus").onclick=()=>{bdN=Math.max(1,bdN-1);$("bdCnt").textContent=bdN;};$("bdPlus").onclick=()=>{bdN=Math.min(10,bdN+1);$("bdCnt").textContent=bdN;};
document.querySelectorAll(".bd-seg button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".bd-seg button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("bdCntR").style.display=b.dataset.v==="no"?"none":"";$("bdErr").textContent="";});
$("bdEdit").onclick=()=>$("bdP5").classList.remove("ok");$("bdTop").onclick=()=>$("invite").scrollTo({top:0,behavior:"smooth"});
function renderBrd(o){
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";
  $("bdPhW").style.display=([((o.photos||{}).hero),...(((o.photos||{}).album)||[])].filter(Boolean).length>2)?"":"none";$("bdPnA").textContent=$("bdCnA").textContent=B;$("bdPnB").textContent=$("bdCnB").textContent=G;$("bdNa").textContent=B;$("bdNb").textContent=G;["bdNa","bdNb"].forEach(id=>$(id).style.fontSize=Math.max(B.length,G.length)>8?"clamp(3.2rem,15vw,4rem)":"");
  $("bdNar").textContent=(o.bride&&o.groom)?`${o.bride} و ${o.groom}`:"";
  const ph=o.photos||{},user=[ph.hero,...(ph.album||[])].filter(Boolean);$("bdPh0").style.backgroundImage=`url("${user[0]||BDA.p1}")`;$("bdPh1").style.backgroundImage=`url("${user[1]||BDA.p2}")`;$("bdPh2").style.backgroundImage=`url("${user[2]||user[0]||BDA.p1}")`;
  $("bdMon").textContent=target.toLocaleDateString("en-US",{month:"long",...tz}).toUpperCase();$("bdWd").textContent=target.toLocaleDateString("en-US",{weekday:"long",...tz}).toUpperCase();
  $("bdDay").textContent=target.toLocaleDateString("en-US",{day:"numeric",...tz});$("bdYr").textContent=target.toLocaleDateString("en-US",{year:"numeric",...tz});
  const [hh,mm]=(o.time||"19:00").split(":").map(Number);$("bdTm").textContent=`AT ${(hh%12)||12}:${String(mm).padStart(2,"0")} ${hh<12?"AM":"PM"}`;
  $("bdDateAr").textContent=target.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric",...tz});
  const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–—·]\s+/);return m.length>1?[m[1],"",m[0]]:[l,"",""];});
  const DEF=[["GUESTS ARRIVAL","استقبال الضيوف","7:00 PM"],["THE COUPLE'S ENTRANCE","دخول العروسين","8:00 PM"],["DINNER","العشاء","9:00 PM"],["CAKE & FIRST DANCE","التورتة وأول رقصة","10:30 PM"],["FAREWELL","الختام","12:00 AM"]];
  $("bdTl").innerHTML="";(ev.length?ev:DEF).forEach((r,k)=>{const d=document.createElement("div");d.className="r rv";d.style.transitionDelay=(.6+k*.25)+"s";
    const b=document.createElement("b");b.textContent=r[0];d.appendChild(b);if(r[1]){const sp=document.createElement("span");sp.textContent=r[1];d.appendChild(sp);}if(r[2]){const i=document.createElement("i");i.textContent=r[2];d.appendChild(i);}$("bdTl").appendChild(d);});
  const venue=(o.venueEn||"").trim()||o.venue||"";$("bdVn").textContent=venue.split(",")[0];$("bdAd").textContent=(o.venueEn||"").includes(",")?o.venueEn.split(",").slice(1).join(",").trim():(o.addr||"");$("bdAdAr").textContent=[o.venue,o.addr].filter(Boolean).join("، ");
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue);$("bdMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");$("bdCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+5*36e5))}&location=`+encodeURIComponent(venue);
  const cols=(o.dress&&o.dress.length?o.dress:["#5b1626","#c97b84","#b8a39a"]);$("bdHearts").innerHTML=cols.map(c=>`<svg viewBox="0 0 30 28"><path d="M15 27C5 19 1 13.5 1 8.5 1 4.3 4.3 1 8.3 1c2.9 0 5.2 1.6 6.7 4 1.5-2.4 3.8-4 6.7-4C25.7 1 29 4.3 29 8.5 29 13.5 25 19 15 27z" fill="${c}"/></svg>`).join("");
  $("bdDc").textContent=(o.dressEn||"").trim()||(o.dressNote||"").trim()||"Formal attire · ملابس رسمية";
  const gm=(o.gift||"").match(/\d[\d\s-]{6,}\d/);$("bdGiftS").style.display=o.gift?"":"none";$("bdGift").textContent=o.gift||"";$("bdPayR").style.display=gm?"":"none";if(gm)$("bdPayN").textContent=gm[0];
  $("bdCopy").onclick=async()=>{try{await navigator.clipboard.writeText(gm[0].replace(/\D/g,""));$("bdCopy").textContent="COPIED ✓";}catch(e){}};
  const wa=(o.wa||"").replace(/\D/g,"");$("bdP5").style.display=wa?"":"none";$("bdP5").classList.remove("ok");bdN=1;$("bdCnt").textContent="1";
  $("bdSend").onclick=()=>{const nm=$("bdName").value.trim(),sel=document.querySelector('.bd-seg button[aria-pressed="true"]');$("bdName").classList.remove("bad");
    if(!nm){$("bdErr").textContent="Please write your name · اكتب اسمك";$("bdName").classList.add("bad");$("bdName").focus();return;}if(!sel){$("bdErr").textContent="Please choose your reply · اختار ردك";return;}
    const yes=sel.dataset.v==="yes";let t=yes?`السلام عليكم 🤍\nأنا ${nm}، وبأكد حضوري فرح ${B} & ${G} إن شاء الله\nعدد الضيوف: ${bdN}`:`السلام عليكم 🤍\nأنا ${nm}، وللأسف مش هقدر أحضر فرح ${B} & ${G}. ألف مبروك!`;
    const m=$("bdMsg").value.trim();if(m)t+="\n\n"+m;const url=`https://wa.me/${wa}?text=`+encodeURIComponent(t);const w=window.open(url,"_blank");if(!w)location.href=url;
    $("bdOkT").textContent=yes?`Thank you, ${nm} ♡ we can't wait to see you`:`Thank you, ${nm} ♡ you'll be missed`;$("bdP5").classList.add("ok");};
  $("bdEN").textContent=`${B} & ${G}`;$("bdED").textContent=target.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric",...tz}).replace(/\//g," · ");$("bdP0d").textContent=$("bdED").textContent;
  clearInterval(bTimer2);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("bdD").textContent=Math.floor(s/86400);s%=86400;$("bdH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("bdM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("bdS").textContent=String(s%60).padStart(2,"0");};
  tick();bTimer2=setInterval(tick,1000);
  document.querySelectorAll("#brd .bd-pg,#brd .bd-ph,#brd .bd-end").forEach(p=>{if(p.id!=="bdP0")p.classList.remove("in");});
}
$("opBrd").addEventListener("click",function(){if(this.classList.contains("s0"))return;startMusic();this.classList.add("s0");
  setTimeout(()=>this.classList.add("s1"),700);setTimeout(()=>this.classList.add("s2"),1900);setTimeout(()=>this.classList.add("s3"),4200);
  setTimeout(()=>this.classList.add("s4"),6900);setTimeout(()=>this.classList.add("s45"),8100);setTimeout(()=>{$("brd").classList.add("show");$("invite").scrollTop=0;},8700);
  setTimeout(()=>this.classList.add("s5"),8900);setTimeout(()=>this.classList.remove("active","s0","s1","s2","s3","s4","s45","s5"),10200);});
/* ---------- Lavender ---------- */
let lTimer=null,lvO=null,lvN=1;
const lvIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{root:$("invite"),threshold:.3}):null;
lvIO?lvIO.observe($("lvEnd")):$("lvEnd").classList.add("in");
$("lvAgain").onclick=()=>$("invite").scrollTo({top:0,behavior:"smooth"});
const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function lvOpen(kind){const o=lvO;if(!o)return;const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const venue=(o.venueEn||"").trim()||o.venue||"",q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue),mapU=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const wd=target.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric",...tz}),t12=(()=>{const [h,m]=(o.time||"19:00").split(":").map(Number);return `${(h%12)||12}:${String(m).padStart(2,"0")} ${h<12?"AM":"PM"}`;})();
  let h="";const box=$("lvBox");box.classList.remove("ok");
  if(kind==="loc"){const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");const cal="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+5*36e5))}&location=`+encodeURIComponent(venue);
    h=`<div class="lv-cap">The venue · مكان الحفل</div><div class="lv-h">${esc(venue.split(",")[0])}</div><div class="lv-t" style="font-style:italic">${esc((o.venueEn||"").includes(",")?o.venueEn.split(",").slice(1).join(",").trim():(o.addr||""))}</div><div class="lv-ar">${esc([o.venue,o.addr].filter(Boolean).join("، "))}</div><div class="lv-rule"></div><div class="lv-t">${esc(wd)} · ${t12}</div>
      <iframe class="lv-map" loading="lazy" title="Map" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="lv-btn" target="_blank" rel="noopener" href="${esc(mapU)}">OPEN IN GOOGLE MAPS</a><a class="lv-btn ln" target="_blank" rel="noopener" href="${esc(cal)}">ADD TO CALENDAR</a>`;}
  else if(kind==="tl"){const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–—·]\s+/);return m.length>1?[m[0],m.slice(1).join(" - "),""]:["",l,""];});
    const DEF=[["7:00 PM","Guests arrival","استقبال الضيوف"],["8:00 PM","The couple's entrance","دخول العروسين"],["9:00 PM","Dinner","العشاء"],["10:30 PM","Cake & first dance","التورتة وأول رقصة"],["12:00 AM","Farewell","الختام"]];
    h=`<div class="lv-cap">The celebration · برنامج الحفل</div><div class="lv-h">Our Program</div><div class="lv-rule"></div><div class="lv-tl">`+(ev.length?ev:DEF).map(r=>`<div class="r"><div class="tm">${esc(r[0])}</div><div class="n">${esc(r[1])}${r[2]?`<small>${esc(r[2])}</small>`:""}</div></div>`).join("")+`</div>`;}
  else if(kind==="guide"){const dc=(o.dressEn||"").trim()||(o.dressNote||"").trim()||"Formal · soft pastel tones";
    const items=[[`Please arrive by ${t12}`,`يرجى الحضور قبل الموعد بقليل`],[`Dress code: ${dc}`,`الدريس كود: ألوان هادية، ونرجو تجنّب الأبيض`],["Kindly confirm your attendance","نرجو تأكيد الحضور من زر الحضور"],["Enjoy every moment with us","استمتعوا معانا بكل لحظة"]];
    (o.notes||"").split("\n").map(x=>x.trim()).filter(Boolean).forEach(n=>items.push([n,""]));
    h=`<div class="lv-cap">Guest manual · دليل الضيف</div><div class="lv-h">A few notes</div><div class="lv-rule"></div><div class="lv-chk">`+items.map(([a,b])=>`<div><span>${esc(a)}${b?`<small>${esc(b)}</small>`:""}</span></div>`).join("")+`</div>`+
      (o.gift?`<div class="lv-rule"></div><div class="lv-cap">A gift for the couple · هدية للعرسان</div><div class="lv-t" style="margin-top:6px">${esc(o.gift)}</div>`+((o.gift.match(/\d[\d\s-]{6,}\d/)||[])[0]?`<div class="lv-pay"><span>${esc(o.gift.match(/\d[\d\s-]{6,}\d/)[0])}</span><button class="lv-btn ln" style="width:auto;min-height:40px;margin:0;padding:0 16px" id="lvCopy">COPY</button></div>`:""):"");}
  else if(kind==="rsvp"){const wa=(o.wa||"").replace(/\D/g,"");lvN=1;
    h=`<div class="lv-f"><div style="text-align:center"><div class="lv-cap">Kindly reply · تأكيد الحضور</div><div class="lv-h">Will you join us?</div></div>
      <label>Full name <span>الاسم</span></label><input id="lvName" autocomplete="name"><label>Phone <span>الموبايل</span></label><input id="lvPhone" type="tel" inputmode="tel" autocomplete="tel">
      <label>Attendance <span>الحضور</span></label><div class="lv-seg"><button type="button" data-v="yes" aria-pressed="false">Joyfully accept<small>هحضر بإذن الله</small></button><button type="button" data-v="no" aria-pressed="false">Regretfully decline<small>مش هقدر</small></button></div>
      <div id="lvCntR"><label>Guests <span>عدد الضيوف</span></label><div class="lv-step"><button type="button" id="lvMinus">−</button><b id="lvCnt">1</b><button type="button" id="lvPlus">+</button></div></div>
      <label>A note for us <span>كلمة للعرسان</span></label><textarea id="lvMsg"></textarea><div class="lv-err" id="lvErr" role="alert"></div><button class="lv-btn" id="lvSend">SEND REPLY · إرسال</button></div>
      <div class="lv-ok"><div class="lv-h" id="lvOkH">See you there</div><div class="lv-t" id="lvOkT" style="font-style:italic"></div><div class="lv-ar">ردّك جاهز على واتساب، اضغط إرسال هناك 🤍</div><button class="lv-btn ln" id="lvEdit">EDIT REPLY · تعديل</button></div>`;
    $("lvBody").innerHTML=h;
    box.querySelectorAll(".lv-seg button").forEach(b=>b.onclick=()=>{box.querySelectorAll(".lv-seg button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("lvCntR").style.display=b.dataset.v==="no"?"none":"";$("lvErr").textContent="";});
    $("lvMinus").onclick=()=>{lvN=Math.max(1,lvN-1);$("lvCnt").textContent=lvN;};$("lvPlus").onclick=()=>{lvN=Math.min(10,lvN+1);$("lvCnt").textContent=lvN;};
    $("lvEdit").onclick=()=>box.classList.remove("ok");
    $("lvSend").onclick=()=>{const nm=$("lvName").value.trim(),sel=box.querySelector('.lv-seg button[aria-pressed="true"]');$("lvName").classList.remove("bad");
      if(!nm){$("lvErr").textContent="Please write your name · اكتب اسمك";$("lvName").classList.add("bad");$("lvName").focus();return;}if(!sel){$("lvErr").textContent="Please choose your reply · اختار ردك";return;}
      const yes=sel.dataset.v==="yes",ph=$("lvPhone").value.trim();let t=yes?`السلام عليكم 🤍\nأنا ${nm}، وبأكد حضوري فرح ${B} & ${G} إن شاء الله\nعدد الضيوف: ${lvN}`:`السلام عليكم 🤍\nأنا ${nm}، وللأسف مش هقدر أحضر فرح ${B} & ${G}. ألف مبروك!`;
      if(ph)t+=`\nموبايل: ${ph}`;const m=$("lvMsg").value.trim();if(m)t+="\n\n"+m;const url=`https://wa.me/${wa}?text=`+encodeURIComponent(t);const w=window.open(url,"_blank");if(!w)location.href=url;
      $("lvOkH").textContent=yes?"See you there":"Thank you";$("lvOkT").textContent=yes?`Thank you, ${nm}. Your reply is ready in WhatsApp, just tap send.`:`Thank you, ${nm}. We'll miss you.`;box.classList.add("ok");};
    $("lvSheet").classList.add("open");return;}
  $("lvBody").innerHTML=h;const cp=$("lvCopy");if(cp)cp.onclick=async()=>{const n=o.gift.match(/\d[\d\s-]{6,}\d/)[0].replace(/\D/g,"");try{await navigator.clipboard.writeText(n);cp.textContent="COPIED ✓";}catch(e){cp.textContent=n;}};
  $("lvSheet").classList.add("open");}
document.querySelectorAll(".lv-ic").forEach(b=>b.onclick=()=>lvOpen(b.dataset.s));
$("lvX").onclick=()=>$("lvSheet").classList.remove("open");$("lvSheet").addEventListener("click",e=>{if(e.target===$("lvSheet"))$("lvSheet").classList.remove("open");});
function renderLav(o){lvO=o;
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";
  const mono=(o.mono||"").trim(),mp=mono?mono.split(/\s*[&+و]\s*/):[B.charAt(0),G.charAt(0)];
  $("lvMono").innerHTML=`${esc((mp[0]||"").toUpperCase())}<small>♡</small>${esc((mp[1]||"").toUpperCase())}`;$("lvSealT").textContent=(mp[0]||"").toUpperCase()+(mp[1]||"").toUpperCase();
  $("lvNmB").textContent=B;$("lvNmG").textContent=G;["lvNmB","lvNmG"].forEach(id=>$(id).style.fontSize=Math.max(B.length,G.length)>9?"clamp(2.3rem,min(11vw,6svh),3rem)":"");$("lvNmAr").textContent=(o.bride&&o.groom)?`${o.bride} و ${o.groom}`:"";
  $("lvMon").textContent=target.toLocaleDateString("en-US",{month:"long",...tz}).toUpperCase();$("lvDay").textContent=target.toLocaleDateString("en-US",{day:"2-digit",...tz});$("lvYr").textContent=target.toLocaleDateString("en-US",{year:"numeric",...tz});
  $("lvTime").textContent=(()=>{const [h,m]=(o.time||"19:00").split(":").map(Number);return `${(h%12)||12}:${String(m).padStart(2,"0")} ${h<12?"AM":"PM"}`;})()+" · "+target.toLocaleDateString("en-US",{weekday:"long",...tz});$("lvEndN").textContent=`${B} & ${G}`;$("lvEndMono").innerHTML=$("lvMono").innerHTML;
  const ep=$("lvEp");if(!ep.children.length)for(let k=0;k<6;k++){const i=document.createElement("i");i.style.left=(Math.random()*100)+"%";i.style.animationDuration=(14+Math.random()*8)+"s";i.style.animationDelay=(-Math.random()*20)+"s";ep.appendChild(i);}
  $("lvIcons").querySelector('[data-s="rsvp"]').style.display=(o.wa||"").replace(/\D/g,"")?"":"none";
  $("lvSheet").classList.remove("open");
  clearInterval(lTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("lvD").textContent=Math.floor(s/86400);s%=86400;$("lvH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("lvM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("lvS").textContent=String(s%60).padStart(2,"0");};
  tick();lTimer=setInterval(tick,1000);$("lvEnd").classList.remove("in");
}
$("opLav").addEventListener("click",function(){if(this.classList.contains("s0"))return;startMusic();this.classList.add("s0");
  setTimeout(()=>this.classList.add("s1"),350);setTimeout(()=>this.classList.add("s2"),2700);setTimeout(()=>this.classList.add("s3"),3700);
  setTimeout(()=>{$("lav").classList.add("show");$("invite").scrollTop=0;},7000);setTimeout(()=>this.classList.add("s4"),7200);
  setTimeout(()=>{this.classList.remove("active","s0","s1","s2","s3","s4");},8900);});
/* ---------- Golden Scroll ---------- */
let gTimer=null,gsN=1;
const gsIO=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");if(!e.target.dataset.w&&e.target.querySelector(".gs-veil")){e.target.dataset.w=1;e.target.classList.add("wp");}}}),{root:$("invite"),threshold:.22}):null;
document.querySelectorAll("#gld .gs-sc,#gld .gs-ph,#gld .gs-ven,#gld .gs-end").forEach(p=>gsIO?gsIO.observe(p):p.classList.add("in"));
$("gsMinus").onclick=()=>{gsN=Math.max(1,gsN-1);$("gsCount").textContent=gsN;};$("gsPlus").onclick=()=>{gsN=Math.min(10,gsN+1);$("gsCount").textContent=gsN;};
$("gsTop").onclick=()=>$("invite").scrollTo({top:0,behavior:"smooth"});
function renderGld(o){
  const target=cairoTime(o.date,o.time),tz={timeZone:"Africa/Cairo"};
  const B=(o.brideEn||"").trim()||o.bride||"",G=(o.groomEn||"").trim()||o.groom||"";
  const mono=(o.mono||"").trim(),mp=mono?mono.split(/\s*[&+و]\s*/):[B.charAt(0),G.charAt(0)];
  $("gsMono").textContent=(mp[0]||"")+"&"+(mp[1]||"");
  const d2=target.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"numeric",...tz}).replace(/\//g," · ");
  ["gsTxt","gsTxt2"].forEach(id=>{const r=$(id);r.querySelector('[data-k="a"]').textContent=(mp[0]||"").toUpperCase();r.querySelector('[data-k="z"]').textContent=(mp[1]||"").toUpperCase();r.querySelector('[data-k="nm"]').textContent=`${B} & ${G}`;r.querySelector('[data-k="dt"]').textContent=d2;});
  $("gsB").textContent=B;$("gsG").textContent=G;$("gsNmAr").textContent=(o.bride&&o.groom)?`${o.bride} و ${o.groom}`:"";
  const long=Math.max(B.length,G.length)>8;["gsB","gsG"].forEach(id=>$(id).style.fontSize=long?"clamp(2.5rem,12vw,3.4rem)":"");
  const wd=target.toLocaleDateString("en-US",{weekday:"long",...tz}),dm=target.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric",...tz});
  $("gsDt").textContent=`${wd} · ${dm}`;
  const venue=(o.venueEn||"").trim()||o.venue||"";$("gsVn0").textContent=venue.split(",")[0]+" · "+enTime(o.time).replace(/^at /,"");
  $("gsDate").textContent=d2.replace(/ · /g,".");$("gsWd").textContent=`${wd}, ${enTime(o.time).replace(/^at /,"")}`;$("gsDateAr").textContent=target.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric",...tz});
  $("gsVn").textContent=venue.split(",")[0];$("gsAd").textContent=(o.venueEn||"").includes(",")?o.venueEn.split(",").slice(1).join(",").trim():(o.addr||"");
  $("gsHotel").textContent=[o.venue,o.addr].filter(Boolean).join("، ");$("gsVD").textContent=target.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric",...tz});$("gsVT").textContent=(()=>{const [h,m]=(o.time||"19:00").split(":").map(Number);return `${(h%12)||12}:${String(m).padStart(2,"0")} ${h<12?"AM":"PM"}`;})();
  const q=encodeURIComponent(((o.venue||"")+" "+(o.addr||"")).trim()||venue);$("gsMapF").src=`https://www.google.com/maps?q=${q}&output=embed`;$("gsMap").href=o.map||`https://www.google.com/maps/search/?api=1&query=${q}`;
  const fmt=dt=>dt.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  $("gsCal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(`Wedding of ${B} & ${G}`)+`&dates=${fmt(target)}/${fmt(new Date(target.getTime()+5*36e5))}&location=`+encodeURIComponent(venue);
  const ph=o.photos||{},user=[ph.hero,...(ph.album||[])].filter(Boolean);
  $("gsP1").style.backgroundImage=`url("${user[0]||OA.p1}")`;$("gsP2").style.backgroundImage=`url("${user[1]||OA.p2}")`;$("gsB7").style.backgroundImage=`url("${user[2]||GA.cols}")`;
  const ev=(o.program||"").split("\n").map(x=>x.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–—·]\s+/);return m.length>1?[m[0],m.slice(1).join(" - "),""]:["",l,""];});
  const DEF=[["7:00 PM","Guests arrival","استقبال الضيوف"],["8:00 PM","The couple's entrance","دخول العروسين"],["9:00 PM","Dinner","العشاء"],["10:30 PM","Cake & first dance","التورتة وأول رقصة"],["12:00 AM","Farewell","الختام"]];
  $("gsTl").innerHTML="";(ev.length?ev:DEF).forEach(r=>{const d=document.createElement("div");d.className="r";const tm=document.createElement("div");tm.className="tm";{const m=String(r[0]).match(/^(\d{1,2}:\d{2})\s*([AP]M)?$/i);if(m){tm.textContent=m[1];if(m[2]){const sm=document.createElement("small");sm.textContent=m[2].toUpperCase();tm.appendChild(sm);}}else tm.textContent=r[0];}const n=document.createElement("div");n.className="n";n.textContent=r[1];if(r[2]){const sm=document.createElement("small");sm.textContent=r[2];n.appendChild(sm);}d.append(tm,n);$("gsTl").appendChild(d);});
  $("gsDc").textContent=(o.dressEn||"").trim()||"Black Tie";$("gsDcTx").textContent=(o.dressNote||"").trim()||"Soft champagne, warm neutrals and timeless black";
  const cols=(o.dress&&o.dress.length?o.dress.map(c=>[c,DRESSN[c]||""]):[["#e6d6b8","champagne"],["#cbbfae","taupe"],["#2b2723","black"]]);
  $("gsSw").innerHTML="";cols.forEach(([c,n])=>{const d=document.createElement("div");const i=document.createElement("i");i.style.background=c;const sp=document.createElement("span");sp.textContent=n;d.append(i,sp);$("gsSw").appendChild(d);});
  const wa=(o.wa||"").replace(/\D/g,"");$("gsS6").style.display=wa?"":"none";
  gsN=1;$("gsCount").textContent="1";document.querySelectorAll(".gs-seg button").forEach(b=>b.setAttribute("aria-pressed","false"));$("gsErr").textContent="";
  $("gsSend").onclick=()=>{const nm=$("gsName").value.trim(),sel=document.querySelector('.gs-seg button[aria-pressed="true"]');
    $("gsName").classList.remove("bad");
    if(!nm){$("gsErr").textContent="Please write your name · اكتب اسمك";$("gsName").classList.add("bad");$("gsName").focus();return;}if(!sel){$("gsErr").textContent="Please choose your reply · اختار ردك";return;}
    const yes=sel.dataset.v==="yes",phn=$("gsPhone").value.trim();
    let t=yes?`السلام عليكم 🤍\nأنا ${nm}، وبأكد حضوري فرح ${B} & ${G} إن شاء الله\nعدد الضيوف: ${gsN}`:`السلام عليكم 🤍\nأنا ${nm}، وللأسف مش هقدر أحضر فرح ${B} & ${G}. ألف مبروك!`;
    if(phn)t+=`\nموبايل: ${phn}`;const m=$("gsMsg").value.trim();if(m)t+="\n\n"+m;const url=`https://wa.me/${wa}?text=`+encodeURIComponent(t);const w=window.open(url,"_blank");if(!w)location.href=url;
    $("gsErr").textContent="";$("gsDoneH").textContent=yes?"See you there":"Thank you";$("gsDoneT").textContent=yes?`Thank you, ${nm}. Your reply is ready in WhatsApp, just tap send.`:`Thank you, ${nm}. We'll miss you, your message is ready in WhatsApp.`;
    $("gsDoneA").textContent="ردّك جاهز على واتساب، اضغط إرسال هناك 🤍";document.querySelector("#gsS6 .gs-card").classList.add("ok");};
  $("gsAgain").onclick=()=>document.querySelector("#gsS6 .gs-card").classList.remove("ok");document.querySelector("#gsS6 .gs-card").classList.remove("ok");
  $("gsEB").textContent=B;$("gsEG").textContent=G;$("gsEndD").textContent=d2;
  const fl=$("gsFall");if(!fl.children.length)for(let k=0;k<8;k++){const i=document.createElement("i");i.className=k%3?"p":"g";i.style.left=(Math.random()*100)+"%";i.style.animationDuration=(16+Math.random()*10)+"s";i.style.animationDelay=(-Math.random()*24)+"s";fl.appendChild(i);}
  clearInterval(gTimer);const tick=()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));$("gsD").textContent=Math.floor(s/86400);s%=86400;$("gsH").textContent=String(Math.floor(s/3600)).padStart(2,"0");s%=3600;$("gsM").textContent=String(Math.floor(s/60)).padStart(2,"0");$("gsS").textContent=String(s%60).padStart(2,"0");};
  tick();gTimer=setInterval(tick,1000);
  document.querySelectorAll("#gld .gs-sc,#gld .gs-ph,#gld .gs-ven,#gld .gs-end").forEach(p=>{p.classList.remove("in","wp");delete p.dataset.w;});$("gsS0").classList.add("in");$("opGld").classList.remove("gs-show");
}
document.querySelectorAll(".gs-seg button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".gs-seg button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("gsCntRow").style.display=b.dataset.v==="no"?"none":"";$("gsErr").textContent="";});
let gsRaf=0;$("invite").addEventListener("scroll",()=>{if(!$("gld").classList.contains("show")||gsRaf)return;gsRaf=requestAnimationFrame(()=>{gsRaf=0;const vh=innerHeight;
  document.querySelectorAll("#gld .gs-sc>.bg,#gld .gs-ph>.bg").forEach(bg=>{const r=bg.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const p=(r.top+r.height/2-vh/2)/vh;bg.style.transform=`translate3d(0,${(p*-3).toFixed(2)}%,0)`;});});},{passive:true});
$("opGld").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();this.classList.add("open");
  const fl=$("gsFall");this.appendChild(fl);setTimeout(()=>this.classList.add("gs-show"),3400);
  setTimeout(()=>{$("gld").insertBefore(fl,$("gld").firstChild);},8000);reveal(7900,"opGld");});
function sigOpen(o,fromBuilder){
  const languagePart=o.langChosen&&/^(ar|en)$/.test(o.invLang)?"&fl="+o.invLang:"";
  const d=Object.assign({},o);if(INV_SLUG)d._slug=INV_SLUG;else if(edit.slug&&CD_RE.test(d.tpl||""))d._slug=edit.slug;/* edit link: preview the version her invitation uses */if(d.music==="custom"&&!d.songUrl&&edit.songUrl)d.songUrl=edit.songUrl;if(fromBuilder&&d.music==="custom"&&!d.songUrl&&customUrl)d.songUrl=customUrl;
  if(fromBuilder){try{sessionStorage.setItem("farhetna_preview",JSON.stringify(d))}catch(e){toast("الصور كبيرة على المعاينة، جربي صور أقل");return}
    let ov=$("sigView");if(!ov){ov=document.createElement("div");ov.id="sigView";ov.innerHTML='<iframe title="معاينة الدعوة" allow="autoplay"></iframe><button type="button" class="sigBack">→ رجوع للتعديل</button>';document.body.appendChild(ov);
      ov.querySelector(".sigBack").onclick=()=>{document.body.classList.remove("fl-editing");ov.classList.remove("on");ov.querySelector("iframe").src="about:blank";document.body.style.overflow=""};}
    ov.querySelector("iframe").src=(o.tpl==="xqbh1yg"&&o.laceVersion===6?"custom/lace-veil-v6.html?v=white11":SIG[o.tpl].dir+"/index.html")+"#k=preview"+languagePart;ov.classList.add("on");document.body.style.overflow="hidden";return;}
  const j=JSON.stringify(d),b=btoa(unescape(encodeURIComponent(j))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  location.replace((o.tpl==="xqbh1yg"&&o.laceVersion===6?"custom/lace-veil-v6.html":SIG[o.tpl].dir+"/index.html")+"?t="+Math.floor(Date.now()/60000)+"#d="+b+languagePart);
}
/* ===== المحرر المباشر: العروسة تدوس على أي كلام في الدعوة وتغيّره (كلام/خط/لون/حجم) ===== */
const LK={t:{},s:{}},LKF={};let lkEd=null,lkRun=null;
const LK_FIELDS=["groom","bride","groomEn","brideEn","mono","intro","venue","addr","venueEn","closing","poem","bism","notes","dressNote","gift","story","kind"];
function lookChanged(l,ch){state.look=l;if(ch&&FIELDS.includes(ch.field)&&$(ch.field)){$(ch.field).value=ch.value;try{$(ch.field).dispatchEvent(new Event("input",{bubbles:true}))}catch(e){}}
  /* "saved" is said only once the edit is really kept: read back on this phone, or confirmed by the server */
  const T=m=>{if(typeof toast==="function")toast(m)};if(edit.code)window.__fhDirty=true;
  let okLocal=false;try{save();const back=JSON.parse(localStorage.getItem("da3wati2")||"null");const want=JSON.stringify({t:l.t||{},s:l.s||{},h:l.h||{}}),got=back&&back.look?JSON.stringify({t:back.look.t||{},s:back.look.s||{},h:back.look.h||{}}):JSON.stringify({t:{},s:{},h:{}});okLocal=want===got}catch(e){okLocal=false}
  if(edit.code||(typeof PREP!=="undefined"&&PREP&&PREP.id)){T(okLocal?"✏️ اتعدّل · دوسي «💾 حفظ التعديلات» في آخر الدعوة عشان يوصل للضيوف":"⚠️ التعديل ماتحفظش، جربي تاني");return}
  if(dTok()){clearTimeout(window.__lkSv);T("⏳ بنحفظ التعديل…");window.__lkSv=setTimeout(async()=>{try{await saveDraft();T("✓ اتحفظ التعديل · هتلاقيه من أي جهاز")}catch(e){T("⚠️ التعديل ماتحفظش، اتأكدي من النت وجربي تاني")}},700);return}
  T(okLocal?"✓ اتحفظ التعديل على الموبايل ده · لو هتكمّلي من جهاز تاني دوسي «💾 احفظي دعوتك»":"⚠️ التعديل ماتحفظش على الموبايل ده، دوسي «💾 احفظي دعوتك» عشان يتحفظ");}
function liveLook(o,fromBuilder){const L=window.FarhetnaLook;if(!L)return;const root=$("invite");
  root.querySelectorAll("[data-fl-classic]").forEach(x=>x.removeAttribute("data-fl-classic"));
 const group=$(({royal:"ryl",garden:"gdn"})[o.tpl]||(["brd","lav","gld","olv","ivy","fyk","bab"].includes(o.tpl)?o.tpl:"details"));
 if(group&&root.contains(group)){group.dataset.flClassic="1";Array.from(group.children).forEach(x=>{if(x.matches("div,section,article")&&!x.matches(".opening,.opener,#cover,[data-fl-fixed]")&&getComputedStyle(x).position!=="fixed"&&(x.textContent.trim()||x.querySelector("img")))x.dataset.flSec="1"})}
 const src=o.look||{};LK.t=Object.assign({},src.t||{});LK.s=Object.assign({},src.s||{});LK.b=Object.assign({},src.b||{});LK.h=Object.assign({},src.h||{});LK.hs=(src.hs||[]).slice();LK.add=(src.add||[]).slice();LK.ord=(src.ord||[]).slice();LK.te=Object.assign({},src.te||{});LK.af=(src.af||[]).slice();try{Object.defineProperty(LK,"__hide",{value:(o.hide||[]).filter(k=>k==="cd"||k==="map"||k==="rsvp"),enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__fields",{value:Object.fromEntries(["intro","story","poem","dressNote","gift","notes","closing"].filter(k=>typeof o[k]==="string"&&o[k].trim()).map(k=>[k,o[k]])),enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__lang",{value:o.invLang==="en"?"en":"ar",enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__native",{value:true,enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__toggle",{value:!fromBuilder,enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__namemap",{value:Object.fromEntries([[o.groom,o.groomEn],[o.bride,o.brideEn],[o.venue,o.venueEn]].filter(x=>x[0]&&x[1]&&x[0]!==x[1]&&o.invLang==="en").map(x=>[x[0].trim(),x[1].trim()])),enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__sep",{value:{n:o.sepN,s:o.sepS},enumerable:false,writable:true,configurable:true});Object.defineProperty(LK,"__names",{value:[o.groom,o.bride,o.groomEn,o.brideEn].filter(Boolean),enumerable:false,writable:true,configurable:true})}catch(e){}
  Object.keys(LKF).forEach(k=>delete LKF[k]);LK_FIELDS.forEach(k=>{if(typeof o[k]==="string"&&o[k].trim())LKF[k]=o[k]});
  if(!lkRun)lkRun=L.watch(root,LK);else lkRun();
  if(fromBuilder){if(!lkEd)lkEd=L.editor(root,LK,{fields:LKF,upload:lookUpload,onChange:lookChanged,onSave:saveEditsNow,canSave:canSaveEdits,onMode:v=>document.body.classList.toggle("fl-editing",v)});lkEd.show(true);}else if(lkEd)lkEd.show(false);}
async function lookUpload(blob,type){if(!SB)await sbReady(8000);if(!SB)throw new Error("offline");const ext=/video/.test(type)?(/quicktime/.test(type)?"mov":/webm/.test(type)?"webm":"mp4"):"jpg";
  const path=`looks/${Date.now()}-${Math.random().toString(36).slice(2,10)}.${ext}`;const r=await SB.storage.from("photos").upload(path,blob,{contentType:type,upsert:false});
  if(r.error)throw r.error;return SB.storage.from("photos").getPublicUrl(path).data.publicUrl;}
/* «💾 حفظ التعديلات» inside the preview: the bride's invitation is saved on the server, on the same guest link.
   "Saved" is said only after the server has it: the saved invitation is read back and compared. */
function canSaveEdits(){return !!edit.code}
function confirmSavedText(sent,stored){
 if(["ord","hs"].some(k=>JSON.stringify(sent.look?.[k]||[])!==JSON.stringify(stored?.look?.[k]||[])))return false;
 if(!stored)return false;
 const cleaned=x=>String(x??"").trim();
 if(!["guestName","notes","closing","rsvpNote","intro","invLang"].every(k=>cleaned(sent[k])===cleaned(stored[k])))return false;
 return ["t","te"].every(k=>Object.entries(sent.look?.[k]||{}).every(([key,v])=>stored.look?.[k]?.[key]===v));
}
async function saveEditsNow(){
  if(!edit.code)return{ok:false,msg:"احفظي دعوتك الأول من الاستوديو"};
  try{
    if(!SB)await sbReady(8000);if(!SB)return{ok:false,msg:"مفيش نت، جربي تاني"};
    const code=edit.code;
    const chk=await SB.rpc("check_code",{p_code:code,p_slug:null});if(chk.error)throw chk.error;
    const r=chk.data||"";if(!r.startsWith("edit:"))return{ok:false,msg:"الكود مش شغال، افتحي دعوتك تاني بالكود"};
    const slug=r.slice(5);
    if(edit.stamp){let now=null;try{const st=await SB.rpc("invite_stamp",{p_code:code});if(!st.error)now=st.data||null}catch(e){}
      if(now&&now!==edit.stamp&&!confirm("في تعديلات أحدث اتحفظت لدعوتك من جهاز أو صفحة تانية بعد ما فتحتي هنا.\nلو حفظتي دلوقتي، التعديلات الأحدث دي هتتمسح.\n\nدوسي «إلغاء» وافتحي دعوتك تاني بالكود، أو «موافق» عشان تحفظي اللي قدامك."))return{ok:false,msg:"ماحفظناش 🤍 افتحي دعوتك تاني بالكود عشان تشوفي آخر تعديلات"}}
    await uploadSong(slug);await uploadPhotos(slug);
    const data=payload(collect());
    const sv=await SB.rpc("save_invite",{p_code:code,p_slug:slug,p_data:data});if(sv.error)throw sv.error;
    edit.slug=sv.data||slug;
    /* read it back: what guests will get must be what she sees */
    const g=await SB.rpc("get_invite",{p_slug:edit.slug});if(g.error||!g.data)throw new Error("verify");
    const pick=o=>{const l=(o&&o.look)||{};return JSON.stringify({t:l.t||{},s:l.s||{},h:l.h||{},hs:l.hs||[],add:(l.add||[]).length,b:Object.keys(l.b||{}).length,venue:o&&o.venue,music:o&&o.music})};
    if(data.tpl==="mbx"&&["src","x","y","zoom"].some(k=>g.data.photos?.box?.[k]!==data.photos?.box?.[k]))throw Error("verify");
    if(!confirmSavedText(data,g.data)||pick(g.data)!==pick(data))throw new Error("verify");
    try{const st=await SB.rpc("invite_stamp",{p_code:code});if(!st.error)edit.stamp=st.data||null}catch(e){}
    window.__fhDirty=false;try{toast("تم حفظ تعديلاتك بنجاح 🤍")}catch(e){}
    return{ok:true}
  }catch(e){try{console.warn("FHSAVE "+((e&&(e.message||e.code))||e))}catch(_){}try{toast("⚠️ التعديلات ماتحفظتش، اتأكدي من النت وجربي تاني")}catch(_){}return{ok:false,msg:"ماتحفظش، اتأكدي من النت وجربي تاني"}}}
window.farhetnaSaveEdits=saveEditsNow;
/* leaving with edits that are only in the preview */
addEventListener("beforeunload",e=>{if(window.__fhDirty&&edit.code){e.preventDefault();e.returnValue="";return ""}});
addEventListener("message",e=>{if(e.origin!==location.origin)return;const d=e.data;if(!d||!d.fl)return;
  if(d.fl===8){if(d.kind==="can"){e.source.postMessage({fl:9,id:d.id,can:canSaveEdits()},location.origin);return}
    saveEditsNow().then(r=>e.source.postMessage(Object.assign({fl:9,id:d.id},r),location.origin));return}
  if(d.fl===3){lookUpload(d.blob,d.type).then(url=>e.source.postMessage({fl:4,id:d.id,url},location.origin)).catch(()=>e.source.postMessage({fl:4,id:d.id},location.origin));return}
  if(d.fl===2){document.body.classList.toggle("fl-editing",!!d.on);return}lookChanged(d.look,d.change);});
function showInvite(o,fromBuilder){
  if(!fromBuilder){try{const fl=(location.hash.match(/[#&]fl=(en|ar)/)||[])[1];if(fl){o={...o,invLang:fl,langAuto:false};if(fl==="en"){o.groomEn=o.groomEn||o.groom;o.brideEn=o.brideEn||o.bride}}}catch(e){}}
  cdReg(o.tpl);
  if(SIG[o.tpl]){sigOpen(o,fromBuilder);return}
  Music.stop();cur=o;
  const op=render(o);
  if(o.tpl!=="garden"&&o.tpl!=="bab"&&o.tpl!=="fyk")$("rsvpSec").appendChild($("rsvpForm"));
  $("gdn").classList.remove("show");$("ryl").classList.remove("show");$("bab").classList.remove("show");$("fyk").classList.remove("show");$("ivy").classList.remove("show");$("swn").classList.remove("show");$("olv").classList.remove("show");$("gld").classList.remove("show");$("lav").classList.remove("show");$("brd").classList.remove("show");$("opBrd").classList.remove("s0","s1","s2","s3","s4","s45","s5");if(o.tpl!=="brd")clearInterval(bTimer2);$("opLav").classList.remove("s0","s1","s2","s3","s4");if(o.tpl!=="lav")clearInterval(lTimer);$("opGld").classList.remove("open","gs-show");if(o.tpl!=="gld")clearInterval(gTimer);$("opOlv").classList.remove("open","ol-in");if(o.tpl!=="olv")clearInterval(oTimer);$("opSwn").classList.remove("s0","s1");if(o.tpl!=="swn")clearInterval(wTimer);clearTimeout(swAuto);$("opIvy").classList.remove("s1","s2","s3","s4");if(o.tpl!=="ivy")clearInterval(iTimer);$("opFyk").classList.remove("s2","s3");if(o.tpl!=="fyk")clearInterval(fTimer);if(o.tpl!=="royal")clearInterval(rTimer);if(o.tpl!=="bab")clearInterval(bTimer);
  $("opRoyal").classList.remove("s1","s2","s3","s4");document.querySelectorAll(".reveal-up").forEach(e=>e.classList.remove("in"));
  ["opEnv","opDoors","opCover","opPhoto","opSeal","opRoyal","opBab","opFyk","opIvy","opSwn","opOlv","opGld","opLav","opBrd"].forEach(id=>{const e=$(id);e.classList.remove("active","open");});
  $("env").classList.remove("open","gone");
  $({env:"opEnv",doors:"opDoors",cover:"opCover",photo:"opPhoto",seal:"opSeal",royal:"opRoyal",bab:"opBab",fyk:"opFyk",ivy:"opIvy",swn:"opSwn",olv:"opOlv",gld:"opGld",lav:"opLav",brd:"opBrd"}[op]).classList.add("active");
  $("details").classList.remove("show");
  liveLook(o,fromBuilder);
  $("backBtn").hidden=!fromBuilder;$("demoTag").hidden=!fromBuilder;$("muteBtn").classList.remove("show","on");
  document.body.classList.add("inviting");$("invite").scrollTop=0;
}
function startMusic(){
  const m=cur&&cur.music;if(!m||m==="none")return;
  if(m==="custom"&&!customUrl)return;
  Music.play(m);$("muteBtn").classList.add("show","on");$("muteBtn").innerHTML=ICON_ON;
}
function reveal(delay,openerId){
  setTimeout(()=>{$(cur&&cur.tpl==="garden"?"gdn":cur&&cur.tpl==="royal"?"ryl":cur&&cur.tpl==="bab"?"bab":cur&&cur.tpl==="fyk"?"fyk":cur&&cur.tpl==="ivy"?"ivy":cur&&cur.tpl==="olv"?"olv":cur&&cur.tpl==="gld"?"gld":cur&&cur.tpl==="lav"?"lav":cur&&cur.tpl==="brd"?"brd":"details").classList.add("show");$("invite").scrollTop=0;},delay);
  setTimeout(()=>$(openerId).classList.remove("active"),delay+400);
}
$("env").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();
  this.classList.add("open");setTimeout(()=>this.classList.add("gone"),1700);reveal(2300,"opEnv");});
$("opDoors").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();
  this.classList.add("open");reveal(1100,"opDoors");});
$("opPhoto").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();
  this.classList.add("open");reveal(1500,"opPhoto");});
$("opSeal").addEventListener("click",function(){if(this.classList.contains("open"))return;startMusic();
  this.classList.add("open");reveal(2600,"opSeal");});
$("covBtn").addEventListener("click",()=>{const c=$("opCover");if(c.classList.contains("open"))return;startMusic();
  c.classList.add("open");reveal(500,"opCover");});
$("muteBtn").onclick=()=>{const b=$("muteBtn");if(Music.playing){Music.stop();b.classList.remove("on");b.innerHTML=ICON_OFF;}else{startMusic();}};
$("backBtn").onclick=()=>{if(lkEd)lkEd.show(false);Music.stop();clearInterval(timer);clearInterval(rTimer);clearInterval(bTimer);clearInterval(fTimer);clearInterval(iTimer);clearInterval(wTimer);clearInterval(oTimer);clearInterval(gTimer);clearInterval(lTimer);clearInterval(bTimer2);document.body.classList.remove("inviting");drawBuilder();};

$("waLead").addEventListener("click",function(){
  const sg=SIG[state.tpl],nm=sg?sg.name:((TPL[state.tpl]||{}).name||"");
  const src=edit.src||(window.farhetnaSource&&window.farhetnaSource());
  const ref=src&&src.ad?`\n\n— ref: إعلان${src.camp?" · "+src.camp:""}`:(src&&src.src==="invite"?"\n\n— ref: من دعوة":"");
  this.href=`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(`أهلاً فرحتنا 🤍\nعجبني تصميم «${nm}» وعايزة أعرف تفاصيل أكتر.\nالمعاينة: ${CFG.site}studio.html#t=${state.tpl}${ref}`)}`;
});

/* ===== help: common answers + WhatsApp with where she is ===== */
(function(){
  const ov=$("hlp");
  function where(){
    if($("getMdl").classList.contains("open"))return "خطوة الطلب والدفع";
    const hs=[...document.querySelectorAll("section.card h2")].filter(h=>h.offsetParent);let cur="";
    hs.forEach(h=>{if(h.getBoundingClientRect().top<innerHeight*.55)cur=h.textContent.replace(/^[\d١-٩✦]+/,"").replace(/\(.*\)/,"").trim()});
    return cur||"أول الصفحة";}
  function waHref(){
    const sg=SIG[state.tpl],nm=sg?sg.name:((TPL[state.tpl]||{}).name||"");
    const m=`أهلاً فرحتنا 🤍\nمحتاجة مساعدة وأنا بصمّم دعوتي.\nالتصميم: ${nm}\nواقفة عند: ${where()}${edit.code?"\nكود التعديل: "+edit.code:""}\n\nسؤالي: `;
    return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(m)}`;}
  const act=document.querySelector(".actions");
  function fit(){if(act)document.documentElement.style.setProperty("--actH",(innerHeight-act.getBoundingClientRect().top)+"px")}
  addEventListener("resize",fit);addEventListener("scroll",fit,{passive:true});setTimeout(fit,300);
  $("hlpBtn").onclick=()=>{$("hlpWa").href=waHref();ov.classList.add("open");};
  $("hlpWa").addEventListener("click",()=>{$("hlpWa").href=waHref();});
  $("hlpX").onclick=()=>ov.classList.remove("open");
  ov.addEventListener("click",e=>{if(e.target===ov)ov.classList.remove("open");});
})();
$("previewBtn").onclick=()=>{const o=collect();
  let demo=false;
  ["groom","bride","venue","date","time"].forEach(id=>{const d=$(id).dataset.demo;if(!o[id]&&d){o[id]=d;demo=true;}});
  if(!o.groom||(!o.bride&&!/اختياري/.test(($("lBride")||{}).textContent||""))){toast("اكتبي اسم العريس والعروسة الأول");return;}
  if(demo)setTimeout(()=>toast("دي معاينة بأسامي تجريبية، اكتبي تفاصيلك تحت ✏️"),400);
  if(o.music==="custom"&&!customUrl)toast("لسه ما اخترتيش ملف الأغنية");
  Music.stop();drawBuilder();showInvite(o,true);stage("InvitePreview");};
/* ---------------- get link / save (Supabase) ---------------- */
const slugOk=v=>/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(v);
const MSG={bad_code:"الكود ده مش صحيح، اتأكدي منه",bad_slug:"اسم اللينك لازم يكون ٣ حروف على الأقل، إنجليزي وأرقام و - بس",slug_taken:"اسم اللينك ده محجوز، جربي اسم تاني",too_big:"البيانات كتير، قللي الكلام شوية",net:"في مشكلة في الاتصال، جربي تاني"};
function openM(id){$(id).classList.add("open");}
function closeM(id){$(id).classList.remove("open");}
document.querySelectorAll(".mdl").forEach(m=>{m.addEventListener("click",e=>{if(e.target===m||e.target.hasAttribute("data-close"))m.classList.remove("open");});});
/* printable QR card for the invitation (uses the album card drawer) */
function loadJs(u){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function qrCard(o,link,slug){const b=$("qrCardBtn"),t0=b.textContent;b.textContent="بنجهّز الكارت…";b.disabled=true;
  try{if(!window.FarhetnaQR)await loadJs("memories/qr.js");if(!window.FMCard)await loadJs("memories/card.js");
    const cv=document.createElement("canvas");
    await FMCard.draw(cv,{groom:o.groom,bride:o.bride,date:o.date,url:link,style:"ivory",
      top:"Y o u ' r e   i n v i t e d",head:"يسعدنا حضوركم فرحنا 💌",line1:"امسحوا الكود بكاميرا الموبايل وافتحوا الدعوة",line2:"📍 الميعاد والمكان والخريطة جوه الدعوة",foot:"دعوة فرحتنا"});
    const blob=await new Promise(r=>cv.toBlob(r,"image/png"));const name="farhetna-qr-"+(slug||"card")+".png";
    const f=new File([blob],name,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"كارت QR"});return}catch(e){if(e&&e.name==="AbortError")return}}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
    toast("الكارت اتحمّل 🖨️ اطبعيه وحطيه على الترابيزات أو في المدخل");
  }catch(e){toast("ما قدرناش نجهّز الكارت، جرّبي تاني")}finally{b.textContent=t0;b.disabled=false}}
function waLink(t){return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t)}`;}
function errOf(e){const m=(e&&(e.message||e.details||""))+"";try{if(window.farhetnaStat)farhetnaStat("err",{i:Object.keys(MSG).find(k=>m.includes(k))||("net:"+m.replace(/[^A-Za-z_ :.-]/g,"").slice(0,40))})}catch(_){}for(const k in MSG)if(m.includes(k))return MSG[k];return MSG.net;}
function payload(o){if(o.guestName&&!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(o.guestName))throw Error("bad_slug");const d=Object.assign({},o);const src=edit.src||(window.farhetnaAttribution?window.farhetnaAttribution():(window.farhetnaSource&&window.farhetnaSource()));if(src)d._src=src;if(d.music==="custom"){d.songUrl=edit.songUrl||null;if(!d.songUrl)d.music="piano";}return d;}
let receiptData=null,useCode=false,receiptSeq=0;
function setMode(code){useCode=code;resetReminder();if($("cartSummary"))checkoutSummary(collect());$("orderBox").hidden=code;$("codeBox").hidden=!code;
  $("saveBtn").textContent=edit.code?"حفظ التعديلات 💾":(code?"تفعيل ونشر الدعوة 💌":"تأكيد الطلب");}
$("haveCode").onclick=()=>setMode(true);$("noCode").onclick=()=>{setMode(false);if(!edit.code&&!PREP.tok)px("InitiateCheckout",evData(collect()),{once:"ic:"+state.tpl})};
/* outside Egypt: the abroad price (charged in EGP) */
if(window.FG&&FG.abroad){CFG.price=FG.label("basic");CFG.pricePremium=FG.label("premium");}
function priceOf(o){if(o.tpl==="ssg"||o.tpl==="ssb")return window.FG&&FG.abroad?FG.label("sebouStory"):"١٩٩ جنيه";if(isRb(o.tpl))return window.FG&&FG.abroad?FG.label("milestone"):"٢٤٩ جنيه";if(isKid(o.tpl))return window.FG&&FG.abroad?FG.label("birthday"):"١٤٩ جنيه";const cp=SIG[o.tpl]&&SIG[o.tpl].price;if(cp&&!(window.FG&&FG.abroad))return String(cp).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d])+" جنيه";/* a catalog design shows the price set for it in the admin */
  return CFG.premium.includes(o.tpl)?CFG.pricePremium:CFG.price;}
$("linkBtn").onclick=()=>{const o=collect();
  if(!o.groom||(!o.bride&&!/اختياري/.test(($("lBride")||{}).textContent||""))){toast("اكتبي اسم العريس والعروسة الأول");return;}
  if(!o.date){toast("اختاري تاريخ المناسبة الأول 📅");$("date").scrollIntoView({behavior:"smooth",block:"center"});return;}
  /* editing an invitation she already has is not a new checkout: nothing to Meta, nothing to the stats */
  
  $("getForm").hidden=false;$("getDone").hidden=true;$("getErr").textContent="";
  $("payPrice").textContent=priceOf(o);$("payNum").textContent=CFG.instapay;
  if(window.FG&&FG.abroad){const k=CFG.premium.includes(o.tpl)?"premium":"basic",pp=$("payPrice");
    const row=pp.closest(".stp");
    if(!$("fgCard")){const d=document.createElement("div");d.id="fgCard";d.className="stp";d.style.cssText="font-size:13px;opacity:.85";
      d.innerHTML='💳 بتدفعي من برا مصر؟ الدفع بالكارت جاي قريب. لحد ما يتفعّل، <a href="https://wa.me/201004017383" target="_blank" rel="noopener" style="text-decoration:underline">كلّمينا على واتساب</a> ونظبطلك الدفع.';
      pp.closest(".stp").insertAdjacentElement("beforebegin",d)}}
  if(edit.code){$("getMdlT").textContent="حفظ التعديلات";$("slugWrap").hidden=true;$("codeIn").value=edit.code;$("orderBox").hidden=true;$("codeBox").hidden=true;
    $("getSub").textContent="لينك المشاركة بعد الحفظ: "+namedGuestLink(edit.slug,o.guestName);$("saveBtn").textContent="حفظ التعديلات 💾";useCode=true;}
  else{$("slugWrap").hidden=false;$("getSub").textContent="الخطوة ٣ من ٣ · اكتبي بياناتك وحوّلي بإحدى الطريقتين وارفعي الإيصال.";setMode(false);restoreCheckout(o);leadGate();checkoutSummary(o);save();}
  openM("getMdl");if(!edit.code&&!PREP.tok&&!useCode&&!/[#&?]code\b/.test(location.hash+location.search))px("InitiateCheckout",evData(o),{once:"ic:"+o.tpl});rememberCheckout();};
/* ===== «عرايس ماكمّلوش الدفع»: before the payment methods, one field: her WhatsApp number.
   Saved as «لسه مادفعتش» with her design and a link back to her invitation; it turns «دفعت» on the server by itself
   when her order (receipt) arrives. No Meta event here: InitiateCheckout / Purchase stay exactly as they were. ===== */
const LEAD_KEY="farhetna_lead_ph";
function leadPh(v){try{if(v===undefined)return sessionStorage.getItem(LEAD_KEY)||"";sessionStorage.setItem(LEAD_KEY,v)}catch(e){return""}}
function leadNorm(v){let d=String(v||"").replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[۰-۹]/g,c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/\D/g,"");
  if(/^20(1\d{9})$/.test(d))d="0"+d.slice(2);if(/^0020(1\d{9})$/.test(d))d="0"+d.slice(4);return d}
function checkoutKey(o){return "fh.checkout2."+o.tpl}
function rememberCheckout(){
 if(edit.code||PREP.tok||useCode||$("getForm").hidden||!$("getMdl").classList.contains("open"))return;
 try{const o=collect();sessionStorage.setItem(checkoutKey(o),JSON.stringify({time:Date.now(),name:$("nameIn").value,phone:$("phoneIn").value,slug:$("slugIn").value,receipt:!!receiptData}))}catch{}
}
function restoreCheckout(o){
 if(edit.code||PREP.tok)return;
 let d;try{d=JSON.parse(sessionStorage.getItem(checkoutKey(o)));if(!d||Date.now()-d.time>7200000){sessionStorage.removeItem(checkoutKey(o));d=null}}catch{}
 if(d){$("nameIn").value=d.name||"";$("phoneIn").value=d.phone||"";if(d.slug)$("slugIn").value=d.slug;
 if(d.receipt&&!receiptData)$("rcptTxt").textContent="ارفعي الإيصال تاني لحماية خصوصيتك، من غير ما تحوّلي تاني"}
}
function stage(event,reason){
 if(edit.code||PREP.tok||useCode||NO_COUNT||/[?&](test|e2e)=/.test(location.search))return;
 const o={tpl:state.tpl},data=evData(o);
 if(reason)data.stage=reason;
 px(event,data,{once:"flow:"+o.tpl+":"+event+":"+(reason||"")})
}
function checkoutSummary(o){
 const wrap=$("cartSummary");if(!wrap)return;
 wrap.hidden=!!(edit.code||PREP.tok||useCode);
 if(wrap.hidden)return;
 $("cartPrice").textContent=priceOf(o);
 $("summaryDesign").textContent=evData(o).content_name;
 $("summaryNames").textContent=[o.groom,o.bride].filter(Boolean).join(" · ");
 $("summaryDate").textContent=o.date;
}
function leadGate(){resetReminder();
  $("getMdlT").textContent="تأكيد الطلب";
  const field=$("slugIn");
  if(!field.value)field.value="invite-"+Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>n.toString(16).padStart(2,"0")).join("");
const f=$("getForm"),done=leadPh();
  {f.classList.remove("lead-on");$("leadBox").hidden=true;if(!$("phoneIn").value)$("phoneIn").value=done||"";}
}
const contact=$("phoneIn");
contact.autocomplete="tel";
contact.addEventListener("change",()=>{
  const raw=contact.value.trim(),d=leadNorm(raw);
  contact.value=raw.startsWith("+")&&!/^01\d{9}$/.test(d)?"+"+d:d;
  rememberCheckout();
});
function reminderAllowed(){return !edit.code&&!PREP.tok&&!useCode&&(!NO_COUNT||/[?&]test=1/.test(location.search))}
function resetReminder(){
 const box=$("reminderBox");if(!box)return;
 box.hidden=!reminderAllowed();box.open=false;
 $("reminderConsent").checked=false;$("reminderNote").textContent="";
}
contact.addEventListener("input",resetReminder);
async function requestReminder(){
 const b=$("reminderGo"),note=$("reminderNote"),ph=leadNorm(contact.value),check=$("reminderConsent");
 if(!reminderAllowed()||b.disabled)return;
 if(!/^01[0125]\d{8}$/.test(ph)){note.textContent="اكتبي رقم واتساب مصري صحيح الأول.";return}
 if(!check.checked){note.textContent="علّمي على الموافقة لو حابة التذكير.";return}
 if(/[?&](test|qa|e2e)=/.test(location.search)){note.textContent="تجربة فقط، ما اتسجلش تذكير.";return}
 const o=collect(),stamp="fh.remind:"+o.tpl;
 try{if(Date.now()-Number(sessionStorage.getItem(stamp))<86400000){note.textContent="تم طلب التذكير. تقدري تكمّلي طلبك عادي.";return}}catch{}
 const valid=()=>reminderAllowed()&&check.checked&&leadNorm(contact.value)===ph&&state.tpl===o.tpl&&!$("getForm").hidden&&$("getMdl").classList.contains("open");
 b.disabled=true;note.textContent="بنحفظ دعوتك…";
 try{
 const saved=await saveDraft(true);
 if(!valid()||!saved.token||!/^[A-Za-z0-9_-]{16,40}$/.test(saved.token))throw Error();
 const vid=window.farhetnaVid?.()||null;
 const row=await SB.rpc("save_pay_lead",{p_phone:ph,p_tpl:o.tpl,p_link:saved.link,p_vid:vid});
 if(row.error||!valid())throw Error();
 const r=await SB.rpc("request_help",{p:{phone:ph,name:"",msg:"طلب تذكير واحد على واتساب لاستكمال الدعوة",consent:true,consent_text:check.labels[0].textContent.trim(),vid,tpl:o.tpl,step:"pay",price:egpOf(o),kind:"pay",draft:saved.token}});
 if(r.error||r.data===false||r.data?.ok===false)throw Error();
 try{sessionStorage.setItem(stamp,String(Date.now()))}catch{}
 if(valid()){note.textContent="تم طلب التذكير. تقدري تكمّلي طلبك عادي.";check.checked=false}
 }catch{note.textContent="ماقدرناش نأكد التذكير. تقدري تكمّلي الطلب عادي."}
 finally{b.disabled=false}
}
$("slugIn").addEventListener("input",e=>{e.target.value=e.target.value.toLowerCase().replace(/[\s_]+/g,"-").replace(/[^a-z0-9-]/g,"");});
function shrinkImage(file){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  const m=1100,sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);let q=.75,d=c.toDataURL("image/jpeg",q);while(d.length>600000&&q>.35){q-=.1;d=c.toDataURL("image/jpeg",q);}res(d);};im.src=r.result;};r.readAsDataURL(file);});}
$("rcptIn").onchange=async e=>{const f=e.target.files[0];if(!f)return;const seq=++receiptSeq;receiptData=null;$("rcptPrev").hidden=true;$("rcptLbl").classList.remove("ok");$("rcptTxt").textContent="بيتجهز…";
  try{const nextReceipt=await shrinkImage(f);if(seq!==receiptSeq)return;receiptData=nextReceipt;rememberCheckout();if(!PREP.tok&&!edit.code&&!useCode&&!/[?&]test=1/.test(location.search))px("ReceiptSelected",evData(collect()),{once:"receipt:"+state.tpl});$("rcptPrev").src=receiptData;$("rcptPrev").hidden=false;$("rcptTxt").textContent="✓ الصورة جاهزة، اضغطي تأكيد الطلب لإرسالها";$("rcptLbl").classList.add("ok");}
  catch(err){if(seq!==receiptSeq)return;receiptData=null;stage("CheckoutIssue","receipt_read");$("rcptTxt").textContent="الصورة دي مش شغالة، جربي سكرين شوت تاني";}};
async function uploadSong(slug){
  const o=collect();if(!(o.music==="custom"&&customFile))return;
  const nm=(customFile.name||"").toLowerCase(),tp=(customFile.type||"").toLowerCase();
  let ext=(nm.match(/\.(mp3|m4a|aac|wav|ogg|opus|mp4|mov|caf|amr|3gp)$/)||[])[1]||(/mpeg|mp3/.test(tp)?"mp3":/mp4|m4a|aac|quicktime/.test(tp)?"m4a":/ogg|opus/.test(tp)?"ogg":/wav/.test(tp)?"wav":"mp3");
  if(ext==="mp4"||ext==="mov"||ext==="3gp")ext="m4a";
  /* the name can lie (an .mp3 that is really m4a, as WhatsApp/converters often make): look at the file itself */
  try{const h=new Uint8Array(await customFile.slice(0,12).arrayBuffer()),tag=String.fromCharCode(...h.slice(4,8)),head=String.fromCharCode(...h.slice(0,4));
    if(tag==="ftyp")ext="m4a";else if(head==="OggS")ext="ogg";else if(head==="RIFF")ext="wav";else if(head==="ID3"||(h[0]===0xFF&&(h[1]&0xE0)===0xE0))ext="mp3";}catch(e){}
  /* a clean, standard audio type (iPhone/WhatsApp files often come as audio/x-m4a, video/mp4 or no type at all) */
  const type={mp3:"audio/mpeg",m4a:"audio/mp4",aac:"audio/aac",wav:"audio/wav",ogg:"audio/ogg",opus:"audio/ogg",caf:"audio/x-caf",amr:"audio/amr"}[ext]||"audio/mpeg";
  const path=`${slug||"song"}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.${ext}`;
  let last=null;
  const tries=[...new Set([type,customFile.type,"audio/mp3","audio/x-m4a","audio/mp4","audio/mpeg","application/octet-stream"].filter(Boolean))].map(ct=>["songs",ct]);
  for(const [bucket,ct] of tries){
    try{const up=await SB.storage.from(bucket).upload(path,customFile,{contentType:ct,upsert:false});
      if(!up.error){edit.songUrl=SB.storage.from(bucket).getPublicUrl(path).data.publicUrl;customFile=null;return;}
      last=last||up.error;}catch(e){last=last||e;}
  }
  const er=new Error("song");er.detail=((last&&(last.message||last.error||last.statusCode))||"")+"";throw er;}
function namedGuestLink(slug,name){
 return CFG.site+(/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(name||"")?name+"/"+(/^invite-[a-f0-9]{12}$/.test(slug)?slug.slice(7):"~"+slug):slug);
}
function showLinkEditor(d){
 const root=$("guestNameBox"),field=$("guestNameInput");
 if(!root){edit.guestName=d.guestName||"";return}root.hidden=false;field.value=d.guestName||"";
 root.open=false;
 function refresh(){
 const name=field.value.trim().toLowerCase();
 const ok=!name||/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(name);
 $("guestNamePreview").textContent=ok?namedGuestLink(edit.slug,name):"اكتبي من ٣ لـ٤٠ حرف إنجليزي أو رقم، والشرطة بين الكلمات بس";
 $("guestNameSave").disabled=!ok;
 field.setAttribute("aria-invalid",String(!ok));
 }
 field.oninput=()=>{field.value=field.value.toLowerCase().replace(/\s+/g,"-");refresh()};
 $("guestNameSave").onclick=()=>{field.value=field.value.trim().toLowerCase();refresh();if(!$("guestNameSave").disabled)$("linkBtn").click()};
 refresh();
}
function shareNames(o){return !isKid(o.tpl||state.tpl)&&o.groom&&o.bride?"\n"+(o.order==="bride"?[o.bride,o.groom]:[o.groom,o.bride]).join(" & "):""}
function showDone(slug,code,orderNo){
  $("afterAlbum")?.remove();
  if(!PREP.tok&&orderNo){
   try{sessionStorage.removeItem(checkoutKey(collect()));sessionStorage.removeItem(LEAD_KEY)}catch{}
   if(!isKid(state.tpl)&&!(window.FG&&FG.abroad)){
    const n=document.createElement("details");n.id="afterAlbum";n.style.cssText="margin:20px 0 8px;padding:14px;border-radius:16px;background:#fff9ef;font-size:14px;line-height:1.8";
    n.innerHTML='<summary style="cursor:pointer">حابة تجمعي صور ضيوفك؟ ♡</summary><p>ألبوم الذكريات إضافة اختيارية بـ٢٤٩ جنيه. ضيوفك يرفعوا الصور والفيديوهات بكارت QR. طلب دعوتك اتبعت ومش محتاج أي دفع إضافي لتفعيله بعد مراجعة التحويل.</p><a href="/memories/" target="_blank" rel="noopener">شوفي فكرة الألبوم</a> · ';
    const a=document.createElement("a");a.textContent="اسألي عن الإضافة على واتساب";a.href="https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("حابة أعرف خطوات إضافة ألبوم الذكريات بـ٢٤٩ جنيه لطلب F-"+orderNo);a.target="_blank";a.rel="noopener";n.append(a);$("getDone").append(n)
   }
  }
  ++receiptSeq;receiptData=null;$("rcptIn").value="";$("rcptPrev").hidden=true;$("rcptPrev").removeAttribute("src");$("rcptLbl").classList.remove("ok");$("rcptTxt").textContent="اختاري صورة التحويل";
  const o=collect(),link=namedGuestLink(slug,o.guestName);if(!orderNo&&edit.code)showLinkEditor(o);
  $("qrCardBtn").onclick=()=>qrCard(o,link,slug);
  $("finalLink").textContent=link;
  $("shareFinal").href=`https://wa.me/?text=${encodeURIComponent(`يسعدنا دعوتكم لـ${o.kind||"فرحنا"} 🤍${shareNames(o)}\n${link}`)}`;
  $("privCode").textContent=code;
  $("privWa").href=`https://wa.me/?text=${encodeURIComponent(`🔒 كود تعديل دعوتي من فرحتنا (متبعتهوش لحد):\n${code}\n\nللتعديل:\n${CFG.site}studio.html#e=${code}\n\nلينك الدعوة للضيوف:\n${link}`)}`;
  $("orderNo").hidden=!orderNo;$("pendNote").hidden=!orderNo;if(orderNo)$("orderNo").innerHTML=`رقم طلبك: <b>F-${orderNo}</b>`;
  $("getForm").hidden=true;$("getDone").hidden=false;}
$("saveBtn").onclick=async()=>{
  if(PREP.tok&&!PREP.staff&&!edit.code)return prepSubmit();
  const btn=$("saveBtn"),err=$("getErr");err.textContent="";
  if(!SB)await sbReady(8000);if(!SB){err.textContent=MSG.net;return;}
  const o=collect(),slug=edit.code?null:$("slugIn").value.trim();
  if(!edit.code&&!slugOk(slug)){err.textContent=MSG.bad_slug;return;}
  const viaOrder=!edit.code&&!useCode;
  const code=$("codeIn").value.trim().toUpperCase();
  if(viaOrder){if(!receiptData){err.textContent="ارفعي صورة التحويل الأول";return;}
    if($("nameIn").value.trim().length<2){err.textContent="اكتبي اسمك";$("nameIn").focus();return;}
    const ph=$("phoneIn").value.replace(/\D/g,"");if(ph.length<10){err.textContent="اكتبي رقم موبايلك";return;}}
  else if(code.length<6){err.textContent="اكتبي كود التفعيل";return;}
  btn.disabled=true;const old=btn.textContent;btn.textContent="بيتحفظ…";
  try{
    if(viaOrder){
      stage("OrderSubmit");
      await uploadSong(slug);await uploadPhotos(slug);
      const args={p_slug:slug,p_data:payload(collect()),p_receipt:receiptData,p_phone:$("phoneIn").value.trim(),p_price:priceOf(o)};
      let r=await SB.rpc("create_order",Object.assign({p_name:$("nameIn").value.trim()},args));
      for(let t=0;t<2&&r.error&&/fetch|network|load failed|timeout|aborted/i.test((r.error.message||"")+" "+(r.error.details||""));t++){await new Promise(z=>setTimeout(z,2500));r=await SB.rpc("create_order",Object.assign({p_name:$("nameIn").value.trim()},args));if(r.error&&/slug_taken/.test(r.error.message||"")){try{sessionStorage.setItem("farhetna_try",slug)}catch(x){}}}
      if(r.error&&(r.error.code==="PGRST202"||/function|p_name/i.test(r.error.message||"")))r=await SB.rpc("create_order",args); // older database without the name field
      if(r.error)throw r.error;
      edit.laceVersion=state.tpl==="xqbh1yg"?6:null;edit.code=r.data.code;edit.slug=r.data.slug;receiptData=null;
      showDone(r.data.slug,r.data.code,r.data.order);px("Lead",evData(o),{eventID:"lead-"+r.data.slug,once:"lead:"+r.data.slug});if(window.farhetnaNewAttempt)farhetnaNewAttempt();
    }else{
      const chk=await SB.rpc("check_code",{p_code:code,p_slug:slug});
      if(chk.error)throw chk.error;
      const r=chk.data||"";
      if(r==="bad_code"||r==="bad_slug"||r==="slug_taken")throw new Error(r);
      const finalSlug=r.startsWith("edit:")?r.slice(5):slug;
      /* someone saved this invitation from another phone after it was opened here: never write over it without asking */
      if(edit.code&&edit.stamp){let now=null;try{const st=await SB.rpc("invite_stamp",{p_code:code});if(!st.error)now=st.data||null}catch(e){}
        if(now&&now!==edit.stamp&&!confirm("في تعديلات أحدث اتحفظت لدعوتك من جهاز أو صفحة تانية بعد ما فتحتي هنا.\nلو حفظتي دلوقتي، التعديلات الأحدث دي هتتمسح.\n\nالأحسن: دوسي «إلغاء» وافتحي دعوتك تاني بالكود عشان تشوفي آخر نسخة.\nتحفظي برضه؟"))throw new Error("stale");}
      await uploadSong(finalSlug);await uploadPhotos(finalSlug);
      const sentData=payload(collect());
      const sv=await SB.rpc("save_invite",{p_code:code,p_slug:finalSlug,p_data:sentData});
      if(sv.error)throw sv.error;
      if(edit.code){
       const checkSaved=await SB.rpc("get_invite",{p_slug:sv.data||finalSlug});
       if(checkSaved.error||!confirmSavedText(sentData,checkSaved.data)){
        $("getErr").textContent="ماقدرناش نتأكد إن آخر تعديل اتحفظ. سيبي الصفحة مفتوحة وراجعي اللينك أو كلمينا.";return;
       }
      }
      window.__fhDirty=false;
      edit.laceVersion=state.tpl==="xqbh1yg"?6:null;edit.code=code;edit.slug=sv.data;try{const st=await SB.rpc("invite_stamp",{p_code:code});if(!st.error)edit.stamp=st.data||null}catch(e){}
      showDone(sv.data,code,null);
    }
    $("linkBtn").textContent="حفظ التعديلات 💾";try{updNote()}catch(e){}
  }catch(e){const m=(e&&e.message)||"";
    /* the order may have reached us before the connection dropped: a retry then says "link taken" — tell her it probably went through, instead of letting her send it again under another name */
    let tried=null;try{tried=sessionStorage.getItem("farhetna_try")}catch(x){}
    if(viaOrder&&/slug_taken/.test(m+((e&&e.details)||""))&&tried===slug){err.innerHTML='غالبًا طلبك وصلنا فعلًا قبل ما النت يقطع 🤍 ماتبعتيهوش تاني باسم لينك تاني. ابعتيلنا على <a href="https://wa.me/201004017383?text='+encodeURIComponent("أهلاً فرحتنا 🤍 بعت طلب باسم اللينك "+slug+" والنت قطع، ممكن تأكدولي وصل؟")+'" target="_blank" rel="noopener">واتساب</a> ونأكدلك في دقايق.';return}
    if(viaOrder&&/fetch|network|load failed|timeout|aborted|canceling statement/i.test(m+" "+((e&&e.details)||"")))try{sessionStorage.setItem("farhetna_try",slug)}catch(x){}
    err.textContent=m==="stale"?"ماحفظناش 🤍 افتحي دعوتك تاني بالكود عشان تشوفي آخر نسخة، وبعدين عدّلي.":m==="photo"?"الصور ماترفعتش، جربي تاني أو صور أقل":m==="song"?("الأغنية ماترفعتش 😕 جربي تاني، ولو فضلت كده ابعتيلنا صورة الرسالة دي على واتساب"+(e.detail?" ("+e.detail+")":"")):m.includes("bad_receipt")?"صورة التحويل مش واضحة، جربي سكرين شوت تاني":errOf(e);}
  finally{btn.disabled=false;btn.textContent=old;}
};
if($("copyVc"))$("copyVc").onclick=async()=>{try{await navigator.clipboard.writeText(CFG.vcash);$("copyVc").textContent="اتنسخ ✅";setTimeout(()=>$("copyVc").textContent="نسخ",1500);}catch(e){toast("اضغطي مطوّل على الرقم وانسخيه");}};
$("copyNum").onclick=async()=>{try{await navigator.clipboard.writeText(CFG.instapay);$("copyNum").textContent="اتنسخ ✅";setTimeout(()=>$("copyNum").textContent="نسخ",1500);}catch(e){toast("اضغطي مطوّل على الرقم وانسخيه");}};
$("copyFinal").onclick=async()=>{const b=$("copyFinal");try{await navigator.clipboard.writeText($("finalLink").textContent);toast("اتنسخ اللينك ✅");b.textContent="اتنسخ ✅";setTimeout(()=>b.textContent="انسخي اللينك",1800);}catch(e){toast("اضغطي مطوّل على اللينك وانسخيه");}};
$("viewFinal").onclick=()=>{closeM("getMdl");Music.stop();drawBuilder();showInvite(collect(),true);};
/* ===== prepared invites: staff tools (#prep) and the customer payment link (#k=…) ===== */
const PREP={tok:null,state:null,price:0,ver:0,firstVer:null,id:null,staff:false,look:false};
const AKEY=(()=>{try{return sessionStorage.getItem("fp")||""}catch(e){return""}})();
/* this device never counts as a customer: an admin tab, or a device the admin switched off in the dashboard */
const NO_COUNT=(()=>{try{return !!AKEY||localStorage.getItem("farhetna_staff")==="1"}catch(e){return !!AKEY}})();
const ARN=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
function prepPing(kind){if(NO_COUNT||!PREP.tok||!SB)return;try{SB.rpc("prep_event",{p_token:PREP.tok,p_kind:kind}).then(()=>{},()=>{})}catch(e){}}
function prepLoad(d){edit.laceVersion=d.laceVersion;fill(d);edit.src=null;edit.songUrl=d.songUrl||null;if(edit.songUrl){try{customUrl=edit.songUrl;$("upName").textContent="✔ الأغنية محفوظة"}catch(e){}}drawBuilder();}
function prepBox(html){let b=$("prepMsg");if(!b){b=document.createElement("div");b.id="prepMsg";
  b.style.cssText="position:fixed;inset:0;z-index:90;background:rgba(40,12,18,.55);display:flex;align-items:center;justify-content:center;padding:20px";document.body.appendChild(b)}
  b.innerHTML='<div style="background:#fffaf4;border-radius:22px;padding:26px 20px;max-width:380px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3);font-size:16px;line-height:1.8;color:#3d2228">'+html+'</div>';return b}
const WA_HELP=t=>`<a class="btn primary" style="display:inline-flex;margin-top:14px;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t)}">💬 كلّمينا واتساب</a>`;

/* ---------- customer: open the payment step straight away ---------- */
function prepFab(){let f=$("prepFab");if(!f){f=document.createElement("button");f.id="prepFab";f.type="button";f.textContent="💳 الدفع ورفع صورة التحويل";
  f.style.cssText="position:fixed;z-index:85;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom));padding:14px 22px;border:0;border-radius:99px;font:inherit;font-weight:700;font-size:16px;color:#fff8ef;background:linear-gradient(180deg,#7d2236,#5a1424);box-shadow:inset 0 0 0 1.5px #d9b46e,0 12px 26px -8px rgba(90,20,36,.7);white-space:nowrap";
  f.onclick=prepPay;document.body.appendChild(f);
  new MutationObserver(()=>{f.hidden=PREP.state!=="ready"||$("getMdl").classList.contains("open")}).observe($("getMdl"),{attributes:true,attributeFilter:["class"]})}
  f.hidden=PREP.state!=="ready";}
function prepPriceUi(){$("payPrice").textContent=ARN(PREP.price)+" جنيه";}
function prepPay(){if(PREP.state!=="ready")return;
  if(PREP.firstVer===null)PREP.firstVer=PREP.ver;
  const o=collect();
  /* a prepared invitation is a deal already agreed on WhatsApp, not an ad checkout: own stats only, nothing to Meta */
  try{if(window.farhetnaStat)farhetnaStat("InitiateCheckout",Object.assign(evData(o),{value:PREP.price}));else(window.__stQ=window.__stQ||[]).push(["InitiateCheckout",Object.assign(evData(o),{value:PREP.price})])}catch(e){}
  $("getForm").hidden=false;$("getDone").hidden=true;$("getErr").textContent="";setMode(false);
  $("haveCode").hidden=true;$("slugWrap").hidden=false;
  $("getSub").textContent="دعوتك جاهزة ✨ حوّلي المبلغ، وارفعي صورة التحويل، واللينك بيتجهّز تلقائيًا.";
  if(!$("slugIn").value&&PREP.slug)$("slugIn").value=PREP.slug;leadGate();
  prepPriceUi();$("payNum").textContent=CFG.instapay;
  let pv=$("prepLook");if(!pv){pv=document.createElement("button");pv.type="button";pv.id="prepLook";pv.className="btn ghost";pv.style.cssText="width:100%;margin:4px 0 10px";pv.textContent="👀 شوفي دعوتك كاملة قبل الدفع";
    pv.onclick=()=>{closeM("getMdl");prepPing("preview");Music.stop();drawBuilder();showInvite(collect(),true)};$("orderBox").prepend(pv)}
  openM("getMdl");prepPing("pay");}
async function prepRefresh(){if(PREP.state!=="ready"||!PREP.tok)return;
  try{const r=await SB.rpc("get_prepared",{p_token:PREP.tok});const d=r.data||{};
    if(d.state&&d.state!=="ready"){PREP.state=d.state;prepFab();if(d.state==="ordered")return;closeM("getMdl");prepBox("⛔ اللينك ده مبقاش شغال."+WA_HELP("أهلاً فرحتنا 🤍 لينك الدفع بتاع دعوتي مبقاش شغال"));return}
    if(d.ver!==PREP.ver){const old=PREP.price;PREP.ver=d.ver;PREP.price=d.price;prepLoad(d.data);prepPriceUi();
      let n=$("prepNew");if(!n){n=document.createElement("div");n.id="prepNew";n.style.cssText="background:#fff4e0;color:#8a5a00;border-radius:12px;padding:10px;margin:0 0 10px;font-size:14.5px;line-height:1.7";$("orderBox").prepend(n)}
      n.textContent="⚠️ السعر اتحدث: "+ARN(d.price)+" جنيه (كان "+ARN(old)+"). لو كنتي حوّلتي قبل التحديث، ارفعي الإيصال عادي وهنراجعه معاكي.";}
  }catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&PREP.tok&&!PREP.staff)prepRefresh()});
async function prepSubmit(){
  const btn=$("saveBtn"),err=$("getErr");err.textContent="";
  const slug=$("slugIn").value.trim();
  if(!slugOk(slug)){err.textContent=MSG.bad_slug;return}
  if(!receiptData){err.textContent="ارفعي صورة التحويل الأول";return}
  if($("nameIn").value.trim().length<2){err.textContent="اكتبي اسمك";$("nameIn").focus();return}
  if($("phoneIn").value.replace(/\D/g,"").length<10){err.textContent="اكتبي رقم موبايلك";return}
  btn.disabled=true;const old=btn.textContent;btn.textContent="بيتبعت…";
  try{
    const src=window.farhetnaAttribution?window.farhetnaAttribution():(window.farhetnaSource&&window.farhetnaSource());
    const r=await SB.rpc("create_prep_order",{p_token:PREP.tok,p_ver:PREP.firstVer===null?PREP.ver:PREP.firstVer,p_name:$("nameIn").value.trim(),
      p_slug:slug,p_receipt:receiptData,p_phone:$("phoneIn").value.trim(),p_src:src||null});
    if(r.error)throw r.error;
    edit.laceVersion=state.tpl==="xqbh1yg"?6:null;edit.code=r.data.code;edit.slug=r.data.slug;receiptData=null;PREP.state="ordered";prepFab();
    showDone(r.data.slug,r.data.code,r.data.order);
    if(r.data.price_changed){const pn=$("pendNote");pn.textContent="⏳ وصلنا طلبك. السعر كان اتحدث لـ "+ARN(r.data.price)+" جنيه وإنتي بتدفعي، فهنراجع المبلغ اللي وصلنا ونكلمك لو فيه فرق.";}
    const o=collect();px("Lead",Object.assign(evData(o),{value:PREP.price}),{eventID:"lead-"+r.data.slug,once:"lead:"+r.data.slug});if(window.farhetnaNewAttempt)farhetnaNewAttempt();
  }catch(e){const m=(e&&(e.message||e.details||""))+"";
    err.textContent=m.includes("prep_ordered")?"الطلب ده اتبعت قبل كده ✅ هنراجعه ونكلمك":m.includes("prep_expired")||m.includes("prep_cancelled")||m.includes("prep_missing")?"اللينك ده مبقاش شغال، كلّمينا واتساب":
      m.includes("bad_receipt")?"صورة التحويل مش واضحة، جربي سكرين شوت تاني":m.includes("rate")?"محاولات كتير، استني شوية وجربي":errOf(e);
    if(m.includes("prep_ordered")){PREP.state="ordered";prepFab()}}
  finally{btn.disabled=false;btn.textContent=old;}}
async function prepCustomer(tok){
  PREP.tok=tok;await sbReady();if(!SB){prepBox("في مشكلة في الاتصال، جربي تاني بعد شوية");return}
  let d;try{const r=await SB.rpc("get_prepared",{p_token:tok});if(r.error)throw r.error;d=r.data||{}}catch(e){prepBox("في مشكلة في الاتصال، افتحي اللينك تاني بعد شوية 🙏");return}
  PREP.state=d.state;
  if(d.state==="ordered"){prepBox("<b style='font-size:20px'>طلبك وصلنا ✅</b><br>بنراجع التحويل، ودعوتك هتتفعّل في أقرب وقت."+WA_HELP("أهلاً فرحتنا 🤍 بعت طلب دعوتي من لينك الدفع وعايزة أتابع"));return}
  if(d.state!=="ready"){prepBox((d.state==="expired"?"⏰ لينك الدفع ده انتهت صلاحيته.":"⛔ اللينك ده مش شغال.")+"<br>كلّمينا ونبعتلك لينك جديد."+WA_HELP("أهلاً فرحتنا 🤍 لينك الدفع بتاع دعوتي مش شغال"));return}
  PREP.price=d.price;PREP.ver=d.ver;PREP.slug=d.slug||"";
  prepLoad(d.data);
  $("linkBtn").onclick=prepPay;            /* every "share / pay" button leads to THIS order, never to a normal one */
  prepPing("open");prepFab();setTimeout(prepPay,350);}

/* ---------- staff: prepare, save, copy the payment link, preview ---------- */
async function prepStaff(id,look){
  if(AKEY)await sbReady();if(!AKEY||!SB){prepBox("🔒 الصفحة دي للأدمن بس. افتحيها من لوحة الأدمن بعد الدخول.");return}
  let ok=false;try{const r=await SB.rpc("admin_session_ok",{p_pass:AKEY});ok=r.data===true}catch(e){}
  if(!ok){prepBox("🔒 جلسة الأدمن انتهت. ادخلي الأدمن تاني وافتحي «تجهيز دعوة» من هناك.");return}
  PREP.staff=true;PREP.id=id||null;
  try{if(!id&&localStorage.getItem("farhetna_prep_of")){localStorage.removeItem("farhetna_prep_of");if(localStorage.getItem("da3wati2")&&!confirm("فيه بيانات دعوة متكتبة على الموبايل ده.\nتكمّلي بيها في الدعوة الجديدة؟\n\n(إلغاء = نبدأ دعوة فاضية)")){localStorage.removeItem("da3wati2");location.reload();return}}}catch(e){}
  const meta={price:egpOf(collect())||0,name:"",phone:"",note:"",slug:""};
  if(id){try{const r=await SB.rpc("admin_prep_get",{p_pass:AKEY,p_id:id});if(r.error)throw r.error;const g=r.data;
      prepLoad(g.data);Object.assign(meta,{price:g.price,name:g.name||"",phone:g.phone||"",note:g.note||"",slug:g.slug||""});PREP.tok=g.token;PREP.state=g.status;
      try{localStorage.setItem("farhetna_prep_of",String(id))}catch(e){}}
    catch(e){prepBox("ماقدرناش نفتح الدعوة دي");return}
    if(look){Music.stop();drawBuilder();showInvite(collect(),true);}}
  const css=document.createElement("style");css.textContent=`#prepBar{position:fixed;z-index:88;top:0;left:0;right:0;background:#3d1520;color:#fff;padding:8px 10px calc(8px);box-shadow:0 6px 20px rgba(0,0,0,.25);font-size:14px}
#prepBar .r{max-width:560px;margin:0 auto;display:flex;gap:6px;flex-wrap:wrap;align-items:center}#prepBar b{flex:1 1 100%;font-size:13px;color:#f3d995}
#prepBar button{flex:1;min-width:0;border:0;border-radius:10px;padding:9px 6px;font:inherit;font-size:13.5px;font-weight:700;background:#f8e2a6;color:#3a1309}
#prepBar button.g{background:rgba(255,255,255,.12);color:#fff}#prepSet{display:none;max-width:560px;margin:8px auto 0;gap:6px;grid-template-columns:1fr 1fr}#prepSet.on{display:grid}
#prepSet label{font-size:12px;color:#f3d995}#prepSet input{width:100%;padding:8px;border-radius:9px;border:0;font:inherit;font-size:16px}#prepSet .w{grid-column:1/-1}
body.prep-staff{padding-top:96px}`;document.head.appendChild(css);
  const bar=document.createElement("div");bar.id="prepBar";
  bar.innerHTML=`<div class="r"><b id="pbT"></b><button id="pbSave">💾 حفظ</button><button id="pbCopy">📋 نسخ لينك الدفع</button><button class="g" id="pbLook">👀 معاينة</button><button class="g" id="pbSet">⚙️ السعر والعميلة</button></div>
<div id="prepSet"><div><label>السعر المتفق عليه (جنيه)</label><input id="pbPrice" type="number" inputmode="numeric" min="1"></div><div><label>اسم اللينك (اختياري)</label><input id="pbSlug" dir="ltr" placeholder="omar-malika" autocapitalize="off"></div>
<div><label>اسم العميلة</label><input id="pbName"></div><div><label>موبايلها</label><input id="pbPhone" type="tel" dir="ltr"></div><div class="w"><label>ملاحظة ليكي</label><input id="pbNote"></div></div>`;
  document.body.appendChild(bar);document.body.classList.add("prep-staff");
  const T=()=>{$("pbT").textContent=(PREP.id?"✏️ تعديل دعوة مجهزة":"✨ تجهيز دعوة لعميلة")+(PREP.tok?" · اللينك جاهز":" · لسه ما اتحفظتش")+(PREP.state&&PREP.state!=="ready"?" · ⛔ مش قابلة للتعديل":"")};T();
  $("pbPrice").value=meta.price||"";$("pbSlug").value=meta.slug;$("pbName").value=meta.name;$("pbPhone").value=meta.phone;$("pbNote").value=meta.note;
  if(!id)$("prepSet").classList.add("on");
  $("pbSet").onclick=()=>$("prepSet").classList.toggle("on");
  $("pbSlug").addEventListener("input",e=>{e.target.value=e.target.value.toLowerCase().replace(/[\s_]+/g,"-").replace(/[^a-z0-9-]/g,"")});
  $("pbLook").onclick=()=>{Music.stop();drawBuilder();showInvite(collect(),true)};
  const linkOf=t=>location.origin+location.pathname+"#k="+t;
  let saving=null;async function save(){if(saving)return saving;saving=save1().finally(()=>{saving=null});return saving}
  async function save1(){const b=$("pbSave"),t0=b.textContent;
    const o=collect(),price=parseInt($("pbPrice").value,10);
    if(!o.groom){toast("اكتبي الأسامي الأول");return false}
    if(!(price>0&&price<=100000)){$("prepSet").classList.add("on");toast("اكتبي السعر المتفق عليه");$("pbPrice").focus();return false}
    const sl=$("pbSlug").value.trim();if(sl&&!slugOk(sl)){$("prepSet").classList.add("on");toast(MSG.bad_slug);return false}
    b.disabled=true;b.textContent="⏳ بيتحفظ…";
    try{const folder="p-"+Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join("");
      await uploadSong(folder);await uploadPhotos(folder);
      const d=payload(collect());delete d._src;
      const r=await SB.rpc("admin_prep_save",{p_pass:AKEY,p_id:PREP.id,p_data:d,p_slug:sl||null,p_price:price,p_name:$("pbName").value,p_phone:$("pbPhone").value,p_note:$("pbNote").value});
      if(r.error)throw r.error;
      PREP.id=r.data.id;PREP.tok=r.data.token;PREP.state="ready";try{localStorage.setItem("farhetna_prep_of",String(PREP.id))}catch(e){}
      history.replaceState(null,"",location.pathname+"#prep="+PREP.id);T();$("prepSet").classList.remove("on");toast("✅ اتحفظت · اللينك ما بيتغيرش لو عدّلتي");return true}
    catch(e){const m=(e&&e.message)||"";toast(m==="photo"?"الصور ماترفعتش، جربي تاني":m==="song"?"الأغنية ماترفعتش، جربي تاني":m.includes("not_editable")?"الدعوة دي اتطلبت أو اتلغت، ومينفعش تتعدّل":m.includes("denied")?"جلسة الأدمن انتهت، ادخلي تاني":m.includes("bad_slug")?MSG.bad_slug:"ماتحفظتش 😕 جربي تاني");return false}
    finally{b.disabled=false;b.textContent=t0}}
  $("pbSave").onclick=save;
  $("pbCopy").onclick=async()=>{if(!(await save()))return;const u=linkOf(PREP.tok);
    try{await navigator.clipboard.writeText(u);toast("✅ اتنسخ لينك الدفع، ابعتيه للعميلة")}catch(e){prompt("انسخي لينك الدفع:",u)}};
  $("linkBtn").onclick=()=>$("pbCopy").click();}

/* ---------- start ---------- */
(function(){const h=location.hash;
  const k=h.match(/[#&]k=([A-Za-z0-9_-]{16,40})/);const p=h.match(/[#&]prep(?:=(\d+))?(?:&|$)/);
  if(p)setTimeout(()=>prepStaff(p[1]?+p[1]:null,/[#&]look\b/.test(h)),200);
  else if(k)setTimeout(()=>prepCustomer(k[1]),200);})();
/* ===== saved drafts: continue later from any device (secret link), and the customer's account lists ===== */
const DTOK_KEY="farhetna_draft_tok";
function dTok(v){try{if(v===undefined)return localStorage.getItem(DTOK_KEY)||"";if(v)localStorage.setItem(DTOK_KEY,v);else localStorage.removeItem(DTOK_KEY)}catch(e){return""}}
function draftLink(t){return location.origin+location.pathname+"#d="+t}
async function saveDraft(snapshot=false){snapshot=snapshot===true;
  if(!SB)await sbReady(8000);if(!SB)throw new Error("offline");const o=collect();if(!o.tpl)throw new Error("tpl");
  const folder="d-"+Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join("");
  await uploadSong(folder);await uploadPhotos(folder);
  const d=payload(collect());delete d._src;
  let st="";try{st=window.farhetnaWzCur?farhetnaWzCur():""}catch(e){}
  const r=await SB.rpc("save_draft",{p_token:snapshot?null:dTok()||null,p_data:d,p_step:st||null,p_vid:(window.farhetnaVid&&farhetnaVid())||null});
  if(r.error)throw r.error;if(!snapshot)dTok(r.data.token);
  try{window.farhetnaStat&&farhetnaStat("save",{tpl:o.tpl})}catch(e){}
  return{token:r.data.token,link:draftLink(r.data.token)};}
window.farhetnaSaveDraft=saveDraft;
window.farhetnaDraftTok=()=>dTok();
function draftSheet(res){const b=prepBox(`<b style="font-size:19px">💾 دعوتك اتحفظت</b><br><span style="font-size:14.5px;color:#6b4a50">من اللينك ده تكمّلي من أي موبايل أو كمبيوتر، لحد ٦٠ يوم.${USER?" ولقيتيها كمان في «حسابي».":""}</span>
  <div dir="ltr" style="margin:12px 0;padding:10px;border-radius:12px;background:#f6ede8;font-size:12.5px;word-break:break-all">${res.link.replace(/[<>&"]/g,"")}</div>
  <button type="button" class="btn primary" id="dCopy" style="width:100%">📋 انسخي اللينك</button>
  <a class="btn ghost" style="display:flex;justify-content:center;margin-top:8px;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("دعوتي على فرحتنا 💌 أكمّلها من هنا: "+res.link)}">💬 ابعتيه لنفسك على واتساب</a>
  <button type="button" class="editcode" id="dClose" style="margin:12px auto 0">رجوع لدعوتي</button>`);
  b.querySelector("#dCopy").onclick=async()=>{try{await navigator.clipboard.writeText(res.link);toast("✅ اتنسخ")}catch(e){prompt("انسخي اللينك:",res.link)}};
  b.querySelector("#dClose").onclick=()=>b.remove();b.onclick=e=>{if(e.target===b)b.remove()};}
async function saveDraftUi(){try{toast("⏳ بنحفظ دعوتك…");draftSheet(await saveDraft())}
  catch(e){const m=(e&&e.message)||"";toast(m==="tpl"?"اختاري تصميم الأول":m==="photo"?"الصور ماترفعتش، جربي تاني":m.includes("rate")?"استني شوية وجربي تاني":"ماتحفظتش 😕 جربي تاني");
    /* the reason goes with the report (a short code only), so the admin page shows why a save failed */
    try{const c=(e&&e.code?String(e.code):"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,10);const why=m==="tpl"?"":m==="photo"?"photo":m==="offline"?"offline":/rate/i.test(m)?"rate":/fetch|network|load failed|timeout|aborted/i.test(m)?"net":/song|audio/i.test(m)?"song":/storage|bucket|object/i.test(m)?"storage":c?"db-"+c:"other";
      if(why&&window.farhetnaStat)farhetnaStat("err",{i:"draft:"+why})}catch(_){}}}
window.farhetnaSaveDraftUi=saveDraftUi;
/* a quiet "save and continue later" line at the end of the design steps (not for guests, staff tools or payment links) */
(function(){const h=location.hash;if(/[#&](s|i|e|k)=|[#&]prep\b/.test(h))return;
  const b=$("builder");if(!b)return;const p=document.createElement("p");p.id="draftLine";p.style.cssText="text-align:center;margin:14px 0 6px;font-size:14px";
  p.innerHTML='<button type="button" class="editcode" style="margin:0 auto">💾 احفظي دعوتك وكمّليها بعدين من أي جهاز</button>';p.querySelector("button").onclick=saveDraftUi;b.appendChild(p);})();
/* open a saved draft: studio.html#d=… */
(async function(){const m=location.hash.match(/[#&]d=([A-Za-z0-9_-]{16,40})/);if(!m)return;await sbReady();if(!SB)return;
  try{const r=await SB.rpc("get_draft",{p_token:m[1]});const d=r.data||{};
    if(d.missing){toast("اللينك ده خلص أو مش موجود 😕");return}
    prepLoad(d.data);dTok(m[1]);history.replaceState(null,"",location.pathname);
    setTimeout(()=>{try{if(d.step&&window.farhetnaWzGo)farhetnaWzGo(d.step)}catch(e){}toast("رجعتلك دعوتك ✨ كمّلي من مكان ما وقفتي")},400);
  }catch(e){toast("ماقدرناش نفتح دعوتك، جربي تاني")}})();
/* account: orders with payment status + saved drafts, under the existing invitations list */
(function(){const mdl=$("acctMdl");if(!mdl)return;const ST={pending:"⏳ بنراجع التحويل",approved:"✅ اتدفع",rejected:"❌ التحويل ماوصلش"};
  async function more(){if(!USER||!SB)return;let box=$("acctMore");if(!box){box=document.createElement("div");box.id="acctMore";$("myList").after(box)}
    box.innerHTML="";const sec=(t)=>{const h=document.createElement("h4");h.style.cssText="margin:16px 0 6px;color:#6d1f2f;font-size:15px";h.textContent=t;box.appendChild(h)};
    try{const [o,d]=await Promise.all([SB.rpc("my_orders"),SB.rpc("my_drafts")]);
      if((o.data||[]).length){sec("طلباتي والدفع");o.data.forEach(x=>{const r=document.createElement("div");r.className="minv";const t=document.createElement("div");t.className="t";
        const b=document.createElement("b");b.textContent="طلب F-"+x.id+(x.price?" · "+x.price+" جنيه":"");const s=document.createElement("span");s.className="st "+(x.status==="approved"?"active":x.status==="rejected"?"disabled":"pending");s.textContent=ST[x.status]||x.status;t.append(b,s);
        const l=document.createElement("div");l.className="l";l.textContent=CFG.site+x.slug;r.append(t,l);box.appendChild(r)})}
      if((d.data||[]).length){sec("دعوات لسه بتتجهز");d.data.forEach(x=>{const r=document.createElement("div");r.className="minv";const t=document.createElement("div");t.className="t";
        const b=document.createElement("b");b.textContent=((x.groom||"")+(x.bride?" و"+x.bride:""))||"دعوة من غير أسامي";const s=document.createElement("span");s.className="st pending";s.textContent="مسودة";t.append(b,s);
        const a=document.createElement("a");a.className="editcode";a.style.cssText="display:inline-block;margin-top:6px;text-decoration:none";a.href=draftLink(x.token);a.textContent="كمّلي ✨";
        a.onclick=e=>{e.preventDefault();location.href=draftLink(x.token);location.reload()};r.append(t,a);box.appendChild(r)})}
      const sv=document.createElement("p");sv.style.cssText="text-align:center;margin-top:10px";sv.innerHTML='<button type="button" class="editcode" style="margin:0 auto">💾 احفظي الدعوة اللي بتعمليها دلوقتي في حسابك</button>';
      sv.querySelector("button").onclick=()=>{closeM("acctMdl");saveDraftUi()};box.appendChild(sv);
    }catch(e){}}
  new MutationObserver(()=>{if(mdl.classList.contains("open"))more()}).observe(mdl,{attributes:true,attributeFilter:["class"]});})();
/* receipt / photo problems are recorded as codes only (no image, no personal data) */
(function(){const r=$("rcptTxt");if(!r)return;new MutationObserver(()=>{if(/مش شغالة/.test(r.textContent)){try{window.farhetnaStat&&farhetnaStat("err",{i:"receipt_read"})}catch(e){}}}).observe(r,{childList:true,characterData:true,subtree:true})})();

$("editCodeBtn").onclick=()=>{$("editErr").textContent="";openM("editMdl");};if(location.hash==="#edit")setTimeout(()=>{try{$("editCodeBtn").click()}catch(e){}},400);
$("loadBtn").onclick=()=>loadCode($("editCodeIn").value);
async function loadCode(raw){
  const code=(raw||"").trim().toUpperCase(),err=$("editErr");err.textContent="";
  if(code.length<6){err.textContent="اكتبي كود التفعيل";return;}
  if(!SB)await sbReady(8000);if(!SB){err.textContent=MSG.net;return;}
  const btn=$("loadBtn");btn.disabled=true;
  try{const r=await SB.rpc("load_by_code",{p_code:code});if(r.error)throw r.error;
    if(!r.data){const c=await SB.rpc("check_code",{p_code:code,p_slug:null});
      err.textContent=(c.data==="bad_code")?MSG.bad_code:"الكود ده لسه ما اتفعّلش. اعملي دعوتك واضغطي «شاركي الدعوة» واكتبيه هناك";return;}
    const d=r.data.data||{};edit.laceVersion=d.laceVersion;fill(d);edit.src=d._src||null;edit.code=code;edit.slug=r.data.slug;showLinkEditor(d);edit.songUrl=d.songUrl||null;$("gpBox").hidden=false;$("gpBtn").hidden=$("gpWrap").hidden=!["ivy","sgm"].includes(d.tpl);$("vcBtn").hidden=$("vcWrap").hidden=d.tpl!=="sgm";["gpWrap","rsWrap","vcWrap"].forEach(id=>{$(id).innerHTML="";delete $(id).dataset.open;});
    if(edit.songUrl){customUrl=edit.songUrl;$("upName").textContent="✔ أغنيتك محفوظة";}
    edit.stamp=null;try{const st=await SB.rpc("invite_stamp",{p_code:code});if(!st.error)edit.stamp=st.data||null}catch(e){}
    drawBuilder();closeM("editMdl");toast("اتفتحت دعوتك، عدّلي واضغطي «حفظ التعديلات» 💌");
    $("linkBtn").textContent="حفظ التعديلات 💾";try{updNote()}catch(e){}
  }catch(e){err.textContent=errOf(e);}finally{btn.disabled=false;}
}


/* ---------------- accounts ---------------- */
/* the customer's own row for the admin «العملاء» list (name / phone / consent only from what they typed; step codes in the statistics never carry them) */
function stA(p){try{if(window.farhetnaStat)farhetnaStat("acct",p);else(window.__stQ=window.__stQ||[]).push(["acct",p])}catch(e){}}
function custSync(p){try{if(!SB)return;p=Object.assign({},p||{});try{p.vid=(window.farhetnaVid&&farhetnaVid())||null}catch(e){}SB.rpc("customer_sync",{p:p}).then(()=>{},()=>{})}catch(e){}}
let USER=null,afterAuth=null,authMode="up";
function setAuthMode(m){authMode=m;$("tabUp").setAttribute("aria-pressed",m==="up");$("tabIn").setAttribute("aria-pressed",m==="in");
  $("upBox").hidden=m!=="up";$("offersRow").hidden=m!=="up";$("forgotRow").hidden=m!=="in";$("authErr").textContent="";
  $("authGo").textContent=m==="up"?"اعملي حسابي":"دخول";$("aPass").autocomplete=m==="up"?"new-password":"current-password";}
$("tabUp").onclick=()=>setAuthMode("up");$("tabIn").onclick=()=>setAuthMode("in");
$("forgotWa").href=waLink("أهلاً فرحتنا 🤍 نسيت باسورد حسابي، الإيميل بتاعي هو: ");
function openAuth(msg,then){afterAuth=then||null;$("authSub").textContent=msg||"سجّلي دخول عشان دعوتك تتحفظ في حسابك وتقدري ترجعيلها في أي وقت";setAuthMode(authMode);openM("authMdl");}
function showUser(){const n=USER&&((USER.user_metadata||{}).name||USER.email||"");
  $("acctTxt").textContent=USER?("حسابي · "+String(n).split(" ")[0]):"تسجيل الدخول";$("acctBtn").querySelector(".av").textContent=USER?(String(n).trim().charAt(0)||"👤"):"👤";}
const AERR=m=>m.includes("already")?"الإيميل ده عليه حساب، اضغطي «عندي حساب»":m.includes("Invalid login")?"الإيميل أو الباسورد غلط":m.includes("Password")||m.includes("password")?"الباسورد لازم يكون ٦ حروف أو أرقام على الأقل":m.includes("valid email")||m.includes("invalid")?"اكتبي إيميل صحيح":m.includes("confirm")?"الإيميل محتاج تأكيد، شوفي رسالة في الإيميل بتاعك":MSG.net;
$("authGo").onclick=async()=>{const err=$("authErr");err.textContent="";if(!SB)await sbReady(8000);if(!SB){err.textContent=MSG.net;return;}
  const email=$("aEmail").value.trim(),pass=$("aPass").value;
  if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent="اكتبي إيميل صحيح";return;}
  if(pass.length<6){err.textContent="الباسورد لازم يكون ٦ حروف أو أرقام على الأقل";return;}
  const b=$("authGo");b.disabled=true;
  try{let r;
    if(authMode==="up"){const name=$("aName").value.trim(),phone=$("aPhone").value.replace(/[^\d+]/g,"");
      if(name.length<2){err.textContent="اكتبي اسمك";return;}if(phone.replace(/\D/g,"").length<10){err.textContent="اكتبي رقم موبايلك";return;}
      r=await SB.auth.signUp({email,password:pass,options:{data:{name,phone,offers:$("aOffers").checked}}});
      if(r.error)throw r.error;if(!r.data.session){err.textContent="بعتنالك رسالة على الإيميل، افتحيها واضغطي على اللينك وبعدين ادخلي";return;}
      px("CompleteRegistration",{},{once:"reg"});custSync({name,phone,terms:true,marketing:$("aOffers").checked,marketing_text:$("aOffers").checked?"ابعتولي العروض والتصميمات الجديدة على الإيميل والواتساب":null});stA({i:"done:studio"});if(!$("phoneIn").value)$("phoneIn").value=phone;}
    else{r=await SB.auth.signInWithPassword({email,password:pass});if(r.error)throw r.error;custSync({});stA({i:"login:studio"});}
    USER=r.data.user;showUser();closeM("authMdl");toast("أهلاً بيكي 🤍");
    if(afterAuth){const f=afterAuth;afterAuth=null;f();}
  }catch(e){err.textContent=AERR((e&&e.message)||"");}finally{b.disabled=false;}};
const STN={active:"شغّالة ✅",pending:"قيد المراجعة ⏳",disabled:"مقفولة"};
async function openAccount(){if(!USER){openAuth(null,openAccount);return;}
  const md=USER.user_metadata||{};$("acctHi").textContent="فرحتي · أهلاً "+(md.name||"")+" 🤍";$("acctMail").textContent=USER.email||"";
  const box=$("myList");box.innerHTML='<p class="note" style="text-align:center">بنجيب دعواتك…</p>';openM("acctMdl");
  try{const r=await SB.rpc("my_invites");if(r.error)throw r.error;box.innerHTML="";
    if(!(r.data||[]).length){box.innerHTML='<p class="note" style="text-align:center;padding:10px">لسه ما عملتيش دعوات، يلا نعمل أول واحدة 💌</p>';return;}
    r.data.forEach(x=>{const d=document.createElement("div");d.className="minv";
      const t=document.createElement("div");t.className="t";const b=document.createElement("b");b.textContent=`${x.groom||""} و${x.bride||""}`;
      const st=document.createElement("span");st.className="st "+(x.status||"active");st.textContent=STN[x.status]||STN.active;t.append(b,st);
      const l=document.createElement("div");l.className="l";l.textContent=CFG.site+x.slug;
      const a=document.createElement("div");a.className="a";const e=document.createElement("button");e.className="e";e.textContent="عدّلي ✏️";
      e.onclick=()=>{closeM("acctMdl");$("editCodeIn").value=x.code||"";loadCode(x.code);};
      const w=document.createElement("a");w.className="w";w.target="_blank";w.rel="noopener";w.textContent="شاركي لينك الدعوة";
      w.href=`https://wa.me/?text=${encodeURIComponent("يسعدنا دعوتكم 🤍"+shareNames(x)+"\n"+CFG.site+x.slug)}`;const gp=document.createElement("button");gp.className="g";gp.textContent="صور الضيوف 📸";a.append(e,w);
      const gw=document.createElement("div");gw.className="gpw";gp.onclick=()=>loadGuestPhotos(x.slug,gw,gp);
      if(x.tpl==="ivy")a.appendChild(gp);
      a.style.cssText="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px";
      const action=(label,fn)=>{const el=document.createElement("button");el.className="e";el.type="button";el.textContent=label;el.onclick=fn;a.append(el)};
      action("نسخ اللينك",async()=>{try{await navigator.clipboard.writeText(l.textContent);toast("اتنسخ اللينك")}catch{prompt("انسخي اللينك",l.textContent)}});
      const detail=document.createElement("div");detail.hidden=true;
      const view=document.createElement("a");view.href=CFG.site+encodeURIComponent(x.slug);view.target="_blank";view.rel="noopener";view.className="g";view.textContent="افتحي الدعوة";a.append(view);
      if(x.status==="active"){const review=document.createElement("a");review.href="/#feedback";review.className="g";review.target="_blank";review.rel="noopener";review.textContent="قيّمي تجربتك";a.append(review)}
      if(x.code){
        if(!x.status||x.status==="active"){
 action("تعديل اسم اللينك",async()=>{closeM("acctMdl");await loadCode(x.code);if(edit.slug===x.slug){const panel=$("guestNameBox");panel.open=true;panel.scrollIntoView({block:"center"});$("guestNameInput").focus()}});
 SB.rpc("get_invite",{p_slug:x.slug}).then(res=>{if(!res.data?.guestName)return;const url=namedGuestLink(x.slug,res.data.guestName);l.textContent=url;view.href=url;w.href="https://wa.me/?text="+encodeURIComponent("يسعدنا دعوتكم 🤍"+shareNames(x)+"\n"+url)}).catch(()=>{});
 }
 action("ردود الحضور",async()=>{detail.hidden=!detail.hidden;if(detail.hidden)return;
          detail.textContent="بنحمّل الردود…";
          try{const res=await SB.rpc("rsvps_by_code",{p_code:x.code});if(res.error)throw res.error;
          if(res.data?.length)rsdRender(detail,res.data,esc2);else detail.textContent="لسه مفيش ردود"}catch{detail.textContent="تعذر تحميل الردود، جربي تاني"}});
        if(!isKid(x.tpl)&&(!x.status||x.status==="active"))action("كارت QR",async()=>{try{const res=await SB.rpc("load_by_code",{p_code:x.code});if(res.error||!res.data?.data)throw Error();await qrCard(res.data.data,namedGuestLink(x.slug,res.data.data.guestName),x.slug)}catch{toast("تعذر تجهيز الكارت")}});
      }
      d.append(t,l,a,gw,detail);
      function dateLine(date){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Africa/Cairo"}).format(new Date()),days=Math.round((Date.parse(date)-Date.parse(today))/86400000);
 const when=document.createElement("p");when.style.cssText="text-align:center;padding:8px;background:#f9f2eb;border-radius:12px";
 when.textContent=days>0?"فاضل "+days.toLocaleString("ar-EG")+" يوم على مناسبتكم":days===0?"النهارده يومكم 🤍":date;
 t.after(when)
}
if(x.date)dateLine(x.date);
else if(x.code&&x.status==="active"){action("ميعاد المناسبة",async ev=>{const btn=ev.currentTarget;btn.disabled=true;
try{const res=await SB.rpc("load_by_code",{p_code:x.code});if(!res.data?.data?.date)throw Error();dateLine(res.data.data.date);btn.remove()}catch{btn.disabled=false;toast("تعذّر تحميل الميعاد")}})}box.appendChild(d);});
  }catch(e){box.innerHTML='<p class="err" style="text-align:center">في مشكلة في الاتصال، جربي تاني</p>';}}
async function loadGuestPhotos(slug,gw,btn){if(gw.dataset.open){gw.innerHTML="";delete gw.dataset.open;return;}gw.dataset.open=1;
  gw.innerHTML='<p class="note" style="text-align:center">بنجيب الصور…</p>';
  try{const r=await SB.rpc("my_guest_photos",{p_slug:slug});if(r.error)throw r.error;const rows=r.data||[];btn.textContent=`صور الضيوف (${rows.length}) 📸`;
    if(!rows.length){gw.innerHTML='<p class="note" style="text-align:center;padding:8px">لسه محدش رفع صور</p>';return;}
    gw.innerHTML='<p class="note" style="text-align:center">دوسي على أي صورة عشان تفتحيها وتحفظيها</p>';const g=document.createElement("div");g.className="gpg";
    rows.forEach(p=>{const u=SB.storage.from("photos").getPublicUrl(p.path).data.publicUrl;const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";
      a.style.backgroundImage=`url("${u}")`;const n=document.createElement("span");n.textContent=p.name||"";a.appendChild(n);g.appendChild(a);});gw.appendChild(g);}
  catch(e){gw.innerHTML='<p class="err" style="text-align:center">في مشكلة في الاتصال، جربي تاني</p>';}}
$("acctBtn").onclick=()=>USER?openAccount():openAuth(null,openAccount);
/* guest replies and voice wishes with the edit code */
const esc2=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$("rsBtn").onclick=async()=>{const w=$("rsWrap"),btn=$("rsBtn");if(w.dataset.open){w.innerHTML="";delete w.dataset.open;return;}w.dataset.open=1;w.innerHTML='<p class="note" style="text-align:center">بنجيب الردود…</p>';
  try{const r=await SB.rpc("rsvps_by_code",{p_code:edit.code});if(r.error)throw r.error;const rows=r.data||[];
    btn.textContent=`ردود الحضور (${rows.length}) ✅`;if(!rows.length){w.innerHTML='<p class="note" style="text-align:center;padding:8px">لسه محدش رد</p>';return;}
    rsdRender(w,rows,esc2);}
  catch(e){w.innerHTML='<p class="err" style="text-align:center">في مشكلة في الاتصال، جربي تاني</p>';}};
function rsdRender(w,rows,esc){
  var yes=rows.filter(function(x){return x.attending}),no=rows.length-yes.length,ppl=yes.reduce(function(a,x){return a+(x.guests||1)},0);
  var pct=rows.length?Math.round(yes.length*100/rows.length):0,C=2*Math.PI*46;
  var AD="٠١٢٣٤٥٦٧٨٩";function ar(n){return String(n).replace(/\d/g,function(d){return AD[d]})}
  function dt(s){try{var d=new Date(s);return d.toLocaleDateString("ar-EG",{day:"numeric",month:"long"})+"، "+d.toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"})}catch(e){return""}}
  w.innerHTML='<div class="rsd"><div class="rsd-sum"><div class="rsd-ring"><svg viewBox="0 0 112 112"><defs><linearGradient id="rsdG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#617556"/><stop offset="1" stop-color="#c2a468"/></linearGradient></defs><circle class="bg" cx="56" cy="56" r="46"/><circle class="fg" cx="56" cy="56" r="46" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg><div><b>'+ar(pct)+'٪</b><span>هيحضروا</span></div></div>'+
    '<div class="rsd-st"><div class="y"><span>هيحضروا</span><b>'+ar(yes.length)+'</b></div><div class="p"><span>عدد الأفراد</span><b>'+ar(ppl)+'</b></div><div class="n"><span>معتذرين</span><b>'+ar(no)+'</b></div></div></div>'+
    '<div class="rsd-tools"><div class="rsd-tabs" role="group" aria-label="فلترة الردود"><button type="button" data-f="all" aria-pressed="true">الكل<i>'+ar(rows.length)+'</i></button><button type="button" data-f="y" aria-pressed="false">هيحضروا<i>'+ar(yes.length)+'</i></button><button type="button" data-f="n" aria-pressed="false">معتذرين<i>'+ar(no)+'</i></button></div>'+
    '<label class="rsd-q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input type="search" placeholder="دوّري باسم الضيف" aria-label="دوّري باسم الضيف"></label></div><ul class="rsd-list"></ul></div>';
  const exportBtn=document.createElement("button");exportBtn.type="button";exportBtn.className="editcode";exportBtn.textContent="تحميل قائمة الضيوف CSV";
  exportBtn.onclick=()=>{
    const cell=v=>{let s=String(v??"").replace(/[\r\n\t]/g," ");if(/^\s*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
    const content=[["الاسم","الحضور","العدد","الرسالة"],...rows.map(r=>[r.name,r.attending?"حضور":"اعتذار",r.attending?r.guests||1:0,r.note])].map(r=>r.map(cell).join(",")).join("\r\n");
    const link=document.createElement("a");link.href=URL.createObjectURL(new Blob(["\uFEFF"+content],{type:"text/csv;charset=utf-8"}));link.download="Farhetna-guests.csv";w.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)};
  w.append(exportBtn);
  var list=w.querySelector(".rsd-list"),f="all",q="";
  function paint(){var r=rows.filter(function(x){return(f==="all"||(f==="y")===!!x.attending)&&(!q||String(x.name||"").toLowerCase().indexOf(q)>-1)});
    if(!r.length){list.innerHTML='<li class="rsd-empty">مفيش ردود هنا</li>';return}
    list.innerHTML=r.map(function(x,i){var n=String(x.name||"ضيف").trim();return '<li class="rsd-it'+(x.attending?"":" no")+'" style="animation-delay:'+Math.min(i*40,400)+'ms"><div class="rsd-h"><span class="rsd-av">'+esc(n.charAt(0))+'</span><span class="rsd-nm">'+esc(n)+'</span><span class="rsd-bd">'+(x.attending?"هيحضر":"معتذر")+'</span></div>'+
      (x.attending?'<div class="rsd-g">'+(x.guests==2?"فردين":x.guests>2?ar(x.guests)+" أفراد":"فرد واحد")+'</div>':'')+(x.note?'<div class="rsd-msg">'+esc(x.note)+'</div>':'')+(x.created_at?'<div class="rsd-dt">'+dt(x.created_at)+'</div>':'')+'</li>'}).join("")}
  w.querySelectorAll(".rsd-tabs button").forEach(function(b){b.onclick=function(){f=b.dataset.f;w.querySelectorAll(".rsd-tabs button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});paint()}});
  w.querySelector(".rsd-q input").oninput=function(e){q=e.target.value.trim().toLowerCase();paint()};
  paint();requestAnimationFrame(function(){requestAnimationFrame(function(){var fg=w.querySelector(".rsd-ring .fg");if(fg)fg.style.strokeDashoffset=C*(1-pct/100)})});
}

$("vcBtn").onclick=async()=>{const w=$("vcWrap"),btn=$("vcBtn");if(w.dataset.open){w.innerHTML="";delete w.dataset.open;return;}w.dataset.open=1;w.innerHTML='<p class="note" style="text-align:center">بنجيب الرسايل…</p>';
  try{const r=await SB.rpc("voices_by_code",{p_code:edit.code});if(r.error)throw r.error;const rows=r.data||[];btn.textContent=`رسايل الضيوف الصوتية (${rows.length}) 🎙️`;
    if(!rows.length){w.innerHTML='<p class="note" style="text-align:center;padding:8px">لسه محدش بعت رسالة</p>';return;}
    w.innerHTML=`<ul class="rsl vcl">${rows.map(x=>`<li><b>${esc2(x.name)}</b><audio controls preload="none" src="${esc2(SB.storage.from("songs").getPublicUrl(x.path).data.publicUrl)}"></audio></li>`).join("")}</ul>`;}
  catch(e){w.innerHTML='<p class="err" style="text-align:center">في مشكلة في الاتصال، جربي تاني</p>';}};
/* guest album photos with the edit code (no account needed) */
$("gpBtn").onclick=async()=>{const gw=$("gpWrap"),btn=$("gpBtn");if(gw.dataset.open){gw.innerHTML="";delete gw.dataset.open;return;}gw.dataset.open=1;
  gw.innerHTML='<p class="note" style="text-align:center">بنجيب الصور…</p>';
  try{const r=await SB.rpc("guest_photos_by_code",{p_code:edit.code});if(r.error)throw r.error;const rows=r.data||[];btn.textContent=`صور الضيوف (${rows.length}) 📸`;
    if(!rows.length){gw.innerHTML='<p class="note" style="text-align:center;padding:8px">لسه محدش رفع صور</p>';return;}
    gw.innerHTML='<p class="note" style="text-align:center">دوسي على أي صورة عشان تفتحيها وتحفظيها</p>';const g=document.createElement("div");g.className="gpg";
    rows.forEach(p=>{const u=SB.storage.from("photos").getPublicUrl(p.path).data.publicUrl;const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";
      a.style.backgroundImage=`url("${u}")`;const n=document.createElement("span");n.textContent=p.name||"";a.appendChild(n);g.appendChild(a);});gw.appendChild(g);}
  catch(e){gw.innerHTML='<p class="err" style="text-align:center">في مشكلة في الاتصال، جربي تاني</p>';}};
/* start over: an empty invitation (clears the draft kept on this phone) */
function freshStart(){if(!confirm((window.FarhetnaLang?FarhetnaLang.t:String)("هتمسحي كل الكلام والصور اللي في الصفحة وتبدئي دعوة جديدة فاضية. الدعوات اللي اتبعتت قبل كده مش هتتأثر. تكمّلي؟")))return;
  try{window.FhDrafts?.clear();localStorage.removeItem("da3wati2");sessionStorage.removeItem(LEAD_KEY);Object.keys(sessionStorage).filter(k=>k.startsWith("fh.checkout2.")).forEach(k=>sessionStorage.removeItem(k));sessionStorage.removeItem("farhetna_preview");sessionStorage.removeItem("wz_step")}catch(e){}location.replace(location.pathname)}
$("freshBtn").onclick=freshStart;
(function(){let d=null;try{d=JSON.parse(localStorage.getItem("da3wati2")||"null")}catch(e){}
  const has=!!(d&&((d.groom||"").trim()||(d.bride||"").trim()||(d.photos&&(d.photos.hero||(d.photos.album||[]).length))))||/[#&](p|s|c)=/.test(location.hash);
  if(has){$("freshBtn").hidden=false;document.querySelector(".frSep").hidden=false}})();
$("newInvBtn").onclick=()=>{closeM("acctMdl");$("guestNameBox").hidden=true;edit.code=null;edit.slug=null;edit.songUrl=null;edit.src=null;$("slugIn").value="";$("linkBtn").textContent="شاركي الدعوة 💌";try{updNote()}catch(e){}window.scrollTo({top:0,behavior:"smooth"});toast("اختاري التصميم وابدئي 💌");};
$("logoutBtn").onclick=async()=>{try{await SB.auth.signOut();}catch(e){}USER=null;showUser();closeM("acctMdl");toast("خرجتي من حسابك");};
sbReady().then(()=>{if(SB&&!/[#&](i|s)=/.test(location.hash)){SB.auth.getSession().then(r=>{USER=r.data&&r.data.session?r.data.session.user:null;showUser();if(new URLSearchParams(location.search).get("my")==="1"&&!location.hash)openAccount();if(USER){try{if(!sessionStorage.getItem("fh_cs")){sessionStorage.setItem("fh_cs","1");setTimeout(()=>custSync({}),4000);stA({i:"price:studio"})}}catch(e){}}}).catch(()=>{});
  SB.auth.onAuthStateChange((ev,ses)=>{USER=ses?ses.user:null;showUser();});}});
/* ---------------- boot ---------------- */
let INV_SLUG=null;let data=null;const h=location.hash.match(/[#&]i=([^&]+)/)||location.search.match(/[?&]i=([^&]+)/);
if(h){try{data=dec(h[1]);}catch(e){}}
const sm=location.hash.match(/[#&]s=([a-z0-9-]+)/i)||location.search.match(/[?&]s=([a-z0-9-]+)/i);
if(!data&&sm){
  let ld=document.getElementById("bootLd");if(!ld){ld=document.createElement("div");ld.className="loading-inv";ld.innerHTML="💌<div>بنجهّز الدعوة…</div>";document.body.appendChild(ld);}
  (async()=>{try{await sbReady();if(!SB)throw 0;let r=await SB.rpc("get_invite",{p_slug:sm[1].toLowerCase()});if(r.error){await new Promise(z=>setTimeout(z,900));r=await SB.rpc("get_invite",{p_slug:sm[1].toLowerCase()});}
      if(r.error||!r.data)throw 0;const d=r.data;
      if(d._disabled){ld.innerHTML="💌<div>الدعوة دي مش متاحة حاليًا</div><small>كلّم صاحب الدعوة</small>";return;}
      if(d._pending){ld.innerHTML="💌<div>الدعوة قيد التجهيز</div><small>هتكون جاهزة خلال وقت قصير، جرّب تفتحها تاني بعد شوية 🤍</small>";return;}if(d.songUrl)customUrl=d.songUrl;INV_SLUG=sm[1].toLowerCase();if(!SIG[d.tpl])ld.remove();showInvite(d,false);}
    catch(e){ld.innerHTML="💌<div>الدعوة دي مش موجودة</div><small>اتأكد من اللينك أو كلّم صاحب الدعوة</small>";}})();
}
else if(data){showInvite(data,false);}
else{const dest=location.hash.match(/^#(?:t|cd)=([a-z0-9]+)(?:&col=[a-z0-9]+)?$/);if(dest&&(TPL[dest[1]]||CD_RE.test(dest[1]))&&!edit.slug&&!PREP.tok)window.FhDrafts?.choose(dest[1]);try{const s=JSON.parse(localStorage.getItem("da3wati2")||"null");if(s)fill(s);if(dest&&!window.FhDrafts?.pending){const hint=JSON.parse(sessionStorage.getItem("fhQuizNames"));sessionStorage.removeItem("fhQuizNames");if(hint&&hint.target===location.hash&&Date.now()<hint.until&&!s?.groom&&!s?.bride&&!s?.venue&&!s?.date){$("groom").value=hint.groom;$("bride").value=hint.bride;setTimeout(save,0)}}}catch(e){}setTimeout(songBack,0);{const pm=location.hash.match(/[#&]p=([A-Za-z0-9_-]+)/);if(pm){try{fill(dec(pm[1]));save();history.replaceState(null,"",location.pathname+location.hash.replace(/[#&]p=[A-Za-z0-9_-]+/,"").replace(/^&/,"#"));}catch(e){}}}{const cm=location.hash.match(/[#&]col=(pk|bl|ch|nd|bp)\b/);if(cm&&$("cdCol"))$("cdCol").value=cm[1];}const tm=location.hash.match(/[#&]t=([a-z0-9]+)/);if(tm&&TPL[tm[1]]){state.tpl=tm[1];if(state.tpl==="blp")$("kind").value="حفل خطوبة";state.pal=0;if(SIG[tm[1]])state.music="design";}
  if(/[#&]bd\b/.test(location.hash)&&!isBd(state.tpl)){state.tpl="bdy";state.pal=0;state.music="design";}
  if(/[#&]rb\b/.test(location.hash)){const w=/[#&]rb=him/.test(location.hash)?"rbm":/[#&]rb=her/.test(location.hash)?"rbw":(isRb(state.tpl)?state.tpl:"rbw");if(w!==state.tpl){state.tpl=w;state.pal=0;state.music="design";}}
  if(/[#&]sb\b/.test(location.hash)){const w=/[#&]sb=boy/.test(location.hash)?"sbb":/[#&]sb=girl/.test(location.hash)?"sbg":/[#&]sb=story/.test(location.hash)?"ssg":(isSb(state.tpl)?state.tpl:"sbg");if(w!==state.tpl){state.tpl=w;state.pal=0;state.music="design";}}if(HIDDEN_TPL.includes(state.tpl)){state.tpl="brd";state.pal=0;}drawBuilder();
  const em=location.hash.match(/[#&]e=([A-Za-z0-9]+)/);
  if(em){$("editCodeIn").value=em[1].toUpperCase();openM("editMdl");loadCode(em[1]);}}
/* middle button: jump to the details until she starts typing them */
(function(){const B=$("detBtn");if(!B)return;let touched=false;
try{touched=!!localStorage.getItem("da3wati2")}catch(e){}
const isEd=()=>{try{return !!edit.code}catch(e){return false}};
function sync(){B.hidden=touched||isEd();}
B.onclick=()=>{const g=$("groom"),c=g.closest("section");c.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>{try{g.focus({preventScroll:true});g.select()}catch(e){}},650);};
const mark=()=>{if(!touched){touched=true;sync();}};
FIELDS.forEach(f=>{const el=$(f);if(el){el.addEventListener("input",mark);el.addEventListener("change",mark);}});
setInterval(()=>{if(!B.hidden&&isEd())sync();},1500);
sync();})();
/* simpler studio: relevant fields, collapsed design grid, short music list, done-for-you link */
(function(){
  const POEM=["royal"],CLOSE=["llt","blp","smn","royal","bab","fyk","sga","bsw","pgt","snd","mbx","sgp","rvl"];
  let draft=false;try{draft=!!localStorage.getItem("da3wati2")}catch(e){}
  let gridOpen=!(draft||/[#&]t=/.test(location.hash)),trkAll=false;
  const tg=$("tplToggle"),grid=$("tpls"),tm=$("trkMore"),tr=$("tracks");
  function rel(){const t=state.tpl;
    [["poem",POEM],["closing",CLOSE]].forEach(([id,L])=>{const show=L.includes(t)&&!$(id).hidden;const lb=$(id).parentElement.querySelector('label[for="'+id+'"]');
      const off=!show;$(id).style.display=off?"none":"";if(lb)lb.style.display=off?"none":"";});
    grid.classList.toggle("coll",!gridOpen);tg.hidden=gridOpen;
    const library=[...tr.querySelectorAll(".trk")].filter(d=>!["custom","design","none"].includes(d.dataset.k));
    const selected=library.find(d=>d.dataset.k===state.music);
    library.forEach(d=>d.classList.add("more"));
    tr.classList.toggle("all",trkAll);tm.hidden=!library.some(d=>!d.hidden);
    tm.setAttribute("aria-expanded",String(trkAll));
    tm.textContent="مكتبة فرحتنا"+(selected?" · "+selected.querySelector(".nm").firstChild.textContent:"")+(trkAll?" ▴":" ▾");
    const sub=tr.querySelector('[data-k="custom"] small');
    if(sub)sub.textContent=customUrl&&state.music!=="custom"?"استخدمي ملفك السابق أو غيّريه":"اختاري ملف صوت من «الملفات»";
  }
  tr.prepend(tr.querySelector('[data-k="custom"]'),$("uploadBox"),tr.querySelector('[data-k="design"]'),tr.querySelector('[data-k="none"]'),tm);
  $("upName").setAttribute("role","status");
    const db=drawBuilder;drawBuilder=function(){db.apply(this,arguments);try{rel()}catch(e){}};
  grid.addEventListener("click",e=>{if(e.target.closest(".tpl")&&gridOpen){gridOpen=false;setTimeout(()=>{rel();grid.closest("section").scrollIntoView({behavior:"smooth",block:"start"});},0);}});
  tg.onclick=()=>{gridOpen=true;rel();};
  tm.onclick=()=>{trkAll=!trkAll;if(!trkAll)Music.stop();rel();};
  const dl=$("dfyLink");dl.addEventListener("click",()=>{const nm=(TPL[state.tpl]||{}).name||"";
    const m="أهلاً فرحتنا 🤍\nعايزة تعملولي الدعوة.\nالتصميم: "+nm+"\nاسم العريس:\nاسم العروسة:\nالمناسبة (فرح / خطوبة / كتب كتاب):\nالتاريخ والساعة:\nالقاعة والعنوان:\nلينك اللوكيشن (لو موجود):";
    dl.href="https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(m);});
  rel();
})();
/* occasion chips + date/time hints */
(function(){const sel=$("kind"),box=$("kindChips");
  const INTRO={"حفل زفاف":"بكل الحب والفرح، نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر، لنحتفل معًا ببداية حكاية جديدة تجمع قلبين على المودة والرحمة.\nحضوركم يسعد قلوبنا، ومشاركتكم تجعل فرحتنا أجمل وأكمل. 🤍",
    "حفل خطوبة":"بقلوب يملؤها الفرح، نتشرف بدعوتكم لمشاركتنا فرحة خطوبتنا، أولى خطوات حكايتنا معًا، على أمل أن يجمعنا الله دائمًا على خير.\nوجودكم معنا يزيد فرحتنا جمالًا. 🤍",
    "عقد قران":"بسم الله وعلى بركة الله، نتشرف بدعوتكم لحضور عقد قراننا، لنبدأ معًا ميثاقًا يجمعنا على المودة والرحمة.\nحضوركم ودعواتكم أغلى ما يزيّن هذه اللحظة. 🤍",
    "حفل حنة":"قبل الليلة الكبيرة، تحلو السهرة بوجودكم… ندعوكم لمشاركتنا ليلة الحنة، ليلة فرح وضحك وذكريات لا تُنسى.\nتعالوا نفرح سوا ونكمّل البهجة بيكم. 🌸"};
  const isDef=v=>{v=(v||"").trim();return !v||Object.values(INTRO).some(t=>t.trim()===v)||/يتشرف أهل العروسين/.test(v);};
  function setIntro(){const t=INTRO[sel.value];if(t&&isDef($("intro").value)){$("intro").value=t;try{save()}catch(e){}}}
  if(state.tpl==="blp" && sel.value==="حفل خطوبة")setIntro();
  [...sel.options].slice(0,4).forEach(op=>{const b=document.createElement("button");b.type="button";b.textContent=op.textContent;b.dataset.v=op.value;
    b.onclick=()=>{sel.value=op.value;setIntro();sel.dispatchEvent(new Event("input",{bubbles:true}));sel.dispatchEvent(new Event("change",{bubbles:true}));sync();};box.appendChild(b);});
  function sync(){box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===sel.value));}
  ["date","time"].forEach(id=>{const i=$(id),w=i.parentElement;const f=()=>w.classList.toggle("empty",!i.value);["input","change","blur"].forEach(e=>i.addEventListener(e,f));f();setTimeout(f,500);});
  const db=drawBuilder;drawBuilder=function(){db.apply(this,arguments);try{sync();["date","time"].forEach(id=>$(id).parentElement.classList.toggle("empty",!$(id).value))}catch(e){}};
  sync();setTimeout(()=>{sync();setIntro();},500);})();
/* ===== Step-by-step studio (beta) ===== */
(function(){
const B=$("builder");if(!B)return;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const IC={
 txt:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
 mus:'<svg viewBox="0 0 24 24"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
 dress:'<svg viewBox="0 0 24 24"><path d="M9 3l3 3 3-3M9 3L7.5 8 10 9.5 6 21h12l-4-11.5L16.5 8 15 3"/></svg>',
 prog:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
 rsvp:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.5 9.5"/></svg>',
 ph:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="2.5"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6l1.5-2.5h4L15.5 6"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19V6.5h-19zM12 6.5V20"/></svg>',
 set:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>',
 en:'<b style="font-family:Georgia,serif;font-size:13px;color:#6d1f2f">EN</b>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>'};
/* take a field + its label (or its wrapper inside a .row) */
function take(id){const f=$(id);if(!f)return [];
  const w=f.closest(".row>div");if(w)return [w];
  const lb=B.querySelector('label[for="'+id+'"]');const d=f.closest(".dtw")||f;return lb?[lb,d]:[d];}
function put(box,...ids){ids.forEach(id=>{(typeof id==="string"?take(id):[id]).forEach(n=>n&&box.appendChild(n))});return box}
function tagReq(id,req){const lb=B.querySelector('label[for="'+id+'"]')||($(id)&&$(id).closest(".row>div")&&$(id).closest(".row>div").querySelector("label"));
  if(!lb||lb.querySelector(".rq"))return;const t=lb.textContent.replace(/\s*\((اختياري)\)\s*/,"").trim();lb.textContent=t;lb.appendChild(el("em","rq"+(req?"":" op"),req?"مطلوب":"اختياري"));}
function acc(k,title,sub,badge){const d=el("details","ac");d.dataset.k=k;
  d.innerHTML='<summary><span class="ic">'+IC[k]+'</span><span class="t"><b>'+title+'</b><small>'+sub+'</small></span><em class="bd '+(badge==="auto"?"auto":badge==="rec"?"rec":"op")+'">'+(badge==="auto"?"مختارة تلقائيًا":badge==="rec"?"مقترح ✦":"اختياري")+'</em><i class="chev">▾</i></summary><div class="in"></div>';
  return d}
const IN=d=>d.querySelector(".in");

/* ---------- shell ---------- */
const STEPS=["tpl","s1","s2","s3","s4"],LBL=["بيانات الدعوة","المعاينة","الدفع"];
window.farhetnaWzGo=st=>{if(STEPS.includes(st))go(st)};window.farhetnaWzCur=()=>cur;
const top=el("div","wz-top",'<button type="button" class="wz-back" id="wzHome">‹ <span>التصميمات</span></button><b>فرحتنا</b><a class="wz-help" href="https://wa.me/'+CFG.whatsapp+'" target="_blank" rel="noopener" aria-label="مساعدة"><svg viewBox="0 0 24 24"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6z"/></svg></a>');
const prog=el("div","wz-prog",'<div class="bars">'+LBL.map(()=>"<i></i>").join("")+'</div><div class="lbl">'+LBL.map(t=>"<span>"+t+"</span>").join("")+"</div>");
const mini=el("div","wz-mini",'<button type="button" class="mh"><span class="th"></span><span class="tx"><small><span id="wzTn"></span> · معاينة تقريبية</small><b id="wzNm" class="ph">أساميكم هتظهر هنا</b><small id="wzDt"></small></span><span class="tg" id="wzTg">كبّري ▾</span></button><div class="mb"><span class="big"></span><p><b>معاينة تقريبية</b><br>بتوريكي أساميكم وتفاصيلكم وإنتي بتكتبي.<br>الدعوة النهائية <b>بالحركات والمزيكا</b> هتشوفيها في خطوة «شوفي دعوتك» ✨</p></div>');
const steps={};STEPS.forEach(s=>{steps[s]=el("section","wz-step");steps[s].dataset.s=s});
const head=(s,k,h,p)=>steps[s].appendChild(el("div","wz-h",'<div class="k">'+k+'</div><h1>'+h+'</h1><p>'+p+'</p>'));
const bot=el("div","wz-bot",'<div class="r"><button type="button" class="wz-prev" id="wzPrev">→ السابق</button><button type="button" class="wz-next" id="wzNext">التالي</button></div><div class="sv"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>كل اللي بتكتبيه بيتحفظ تلقائي</div>');

/* ---------- step 0: design ---------- */
const tplSec=$("tpls").closest("section");
head("tpl","ابدئي من هنا","اختاري التصميم","تقدري تغيّريه بعدين في أي وقت");
steps.tpl.appendChild(tplSec);
const lk=B.querySelector(".lk7");if(lk)steps.tpl.appendChild(lk);

/* ---------- step 1 ---------- */
head("s1","الخطوة ١ من ٣","اصنعي دعوتك","اكتبي أساميكم وميعاد ومكان المناسبة");{const b=document.createElement("button");b.type="button";b.className="wz-fresh";b.textContent="🧹 ابدئي دعوة جديدة فاضية";b.onclick=()=>freshStart();steps.s1.querySelector(".wz-h").appendChild(b)}
const s1=el("div","wz-body");steps.s1.appendChild(s1);
const kl=B.querySelector('label[for="kind"]');s1.appendChild(kl);s1.appendChild($("kindChips"));s1.appendChild($("kind"));s1.appendChild($("ilWrap"));const linkPanel=document.createElement("details");linkPanel.id="guestNameBox";linkPanel.hidden=true;linkPanel.style.cssText="margin:14px 0;background:#fffaf4;border-radius:16px;padding:12px;border:1px solid #d9bfb2";linkPanel.innerHTML='<summary style="cursor:pointer;color:#742139;font-weight:bold">تعديل اسم اللينك</summary><label for="guestNameInput">اسم لينك المشاركة بالإنجليزي</label><input id="guestNameInput" dir="ltr" maxlength="40" autocapitalize="off" placeholder="your-names"><div style="overflow-wrap:anywhere;margin:10px 0" dir="auto" id="guestNamePreview" aria-live="polite"></div><small>الجزء الأخير ثابت عشان يميّز دعوتك. اللينك القديم هيفضل شغال. امسحي الاسم للرجوع للأصلي.</small><button type="button" class="btn primary" id="guestNameSave">متابعة لحفظ التعديلات</button>';s1.appendChild(linkPanel);if(edit.code)showLinkEditor(edit);s1.appendChild($("hlWrap"));
const nameRow=$("groom").closest(".row");s1.appendChild(nameRow);
const enAcc=acc("en","الأسامي بالإنجليزي","بتظهر لما الضيف يختار English","op");enAcc.querySelector(".ic").innerHTML=IC.en;
const ivy=$("ivyBox");const enNames=$("brideEn").closest(".row");IN(enAcc).appendChild(enNames);put(IN(enAcc),"mono");
s1.appendChild(enAcc);put(s1,$("surpWrap"),$("colWrap"),$("cdxWrap"));

/* ---------- step 2 ---------- */
head("s2","الخطوة ٢ من ٤ · فاضل خطوتين على دعوتك","تفاصيل اليوم","إمتى وفين؟ عشان ضيوفك يوصلولكم بسهولة");
const s2=el("div","wz-body");steps.s2.appendChild(s2);
s2.appendChild($("date").closest(".row"));put(s2,"venue","addr");
const mapAcc=acc("pin","لينك اللوكيشن على الخريطة","جوجل ماب بضغطة للضيوف","op");put(IN(mapAcc),"map");
IN(mapAcc).appendChild(el("p","hint","من جوجل ماب: دوسي على مكان القاعة ← <b>مشاركة</b> ← <b>نسخ الرابط</b>، والصقيه هنا."));s2.appendChild(mapAcc);
const venEnAcc=acc("en","اسم القاعة بالإنجليزي","للنسخة الإنجليزي من الدعوة","op");venEnAcc.querySelector(".ic").innerHTML=IC.en;put(IN(venEnAcc),"venueEn");s2.appendChild(venEnAcc);

/* ---------- step 3 ---------- */
head("s3","الخطوة ٣ من ٤ · فاضل خطوة وتشوفي دعوتك","لمستكم","ضيفي اللي يعجبك… أو كمّلي على طول");
steps.s3.appendChild(el("div","wz-note",'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.6L19.5 10l-5.7 1.6L12 17l-1.8-5.4L4.5 10l5.7-1.4z"/></svg>كل حاجة هنا اختيارية، والدعوة جاهزة من غيرها'));
const s3=el("div","wz-grp");steps.s3.appendChild(s3);
const aTxt=acc("txt","نصوص الدعوة","مكتوبة حسب المناسبة · تقدري تعدّليها","auto");put(IN(aTxt),"intro","poem","closing",$("sgaExtra"));
const mus=$("tracks").closest("section");const aMus=acc("mus","المزيكا","مزيكا التصميم أو أغنيتك انتي","auto");[...mus.children].filter(c=>c.tagName!=="H2").forEach(c=>IN(aMus).appendChild(c));
const aDress=acc("dress","الدريس كود","ألوان اللبس اللي تحبيها لضيوفك","rec");put(IN(aDress),$("h_olDress").closest("label"),B.querySelector('#dressPick').previousElementSibling,$("dressPick"),"dressNote",$("azlExtra"),"dressEn");
const aProg=acc("prog","برنامج الفرح","المواعيد والفقرات بالترتيب","op");put(IN(aProg),$("h_olProg").closest("label"),"program",$("iltExtra"));
const aRsvp=acc("rsvp","تأكيد الحضور","الردود بتوصلك على واتساب","rec");put(IN(aRsvp),$("lltReply"),$("h_olRsvp").closest("label"),"wa",$("h_rsvp").closest("label"),$("h_extra").closest("label"));
const bab=$("babBox");const aPh=acc("ph","صوركم وقصتكم","صوركم بتظهر جوه الدعوة","op");[...bab.children].filter(c=>c.tagName!=="H2"&&!/Extra$/.test(c.id)).forEach(c=>IN(aPh).appendChild(c));
const lidPanel=acc("lid","صورتكم على غطاء العلبة","صورة ثابتة في إطار دهبي مع نفس الرقصة","op");
document.body.appendChild(lidPanel);lidPanel.querySelector(".ic").textContent="♡";
IN(lidPanel).innerHTML='<label class="phup"><input type="file" accept="image/*" id="lidFile" hidden><span id="lidLabel">اختاري صورتكم</span></label><div id="lidControls" hidden><div style="width:210px;max-width:95%;aspect-ratio:3/2;border-radius:50%;overflow:hidden;margin:12px auto;border:4px double #b18950"><img id="lidSample" alt="معاينة صورتكم" style="display:block;width:100%;height:100%;object-fit:cover"></div><div id="lidSliders"></div><button type="button" id="lidRemove" style="display:block;background:none;border:0;color:#852b39;padding:10px;margin:auto">إزالة الصورة</button></div><small>الصورة هتظهر لكل شخص معاه لينك الدعوة. احفظي التعديلات بعد ما تخلصي.</small>';
for(const [key,name] of [["x","يمين وشمال"],["y","فوق وتحت"],["zoom","تكبير"]]){
const label=document.createElement("label"),range=document.createElement("input");label.textContent=name;range.type="range";range.dir="ltr";range.min=key==="zoom"?100:0;range.max=key==="zoom"?200:100;range.id="lid"+key;range.style.width="100%";range.oninput=()=>{if(lid){lid[key]=+range.value;lidRefresh()}};label.append(range);$("lidSliders").append(label)}
lidRefresh=()=>{let im=$("lidSample");$("lidControls").hidden=!lid;$("lidLabel").textContent=lid?"تغيير الصورة":"اختاري صورتكم";if(!lid){im.removeAttribute("src");return}if(im.getAttribute("src")!==lid.src)im.src=lid.src;let pos=lid.x+"% "+lid.y+"%";im.style.objectPosition=im.style.transformOrigin=pos;im.style.transform="scale("+lid.zoom/100+")";for(let k of ["x","y","zoom"])$("lid"+k).value=lid[k]};lidRefresh();
$("lidFile").onchange=async e=>{let input=e.target,file=input.files[0];if(!file)return;input.value="";input.disabled=true;$("lidLabel").textContent="بنجهز الصورة…";let job=shrinkPhoto(file,1200).then(src=>{if(lidJob===job)setLid({src,x:50,y:50,zoom:100})});lidJob=job;try{await job}catch(e){toast("الصورة ما اتفتحتش، جربي صورة تانية")}finally{input.disabled=false;lidJob=null;lidRefresh()}};
$("lidRemove").onclick=()=>{if(!lidJob)setLid(null)};
const aGift=acc("gift","الهدايا","ملاحظة أو إنستاباي للهدايا","op");put(IN(aGift),"gift",$("tsnExtra"));
const aSet=acc("set","ملاحظات وإعدادات العرض","ملاحظات للضيوف، العد التنازلي، الخريطة","op");put(IN(aSet),$("h_olMap").closest("label"),$("h_olCd").closest("label"),"notes",$("h_cd").closest("label"),$("h_map").closest("label"),$("fxSw"));
[lidPanel,aTxt,aMus,aDress,aRsvp,aProg,aPh,aGift,aSet].forEach(a=>s3.appendChild(a));
["dressNote","map","wa","gift","venueEn","mono","program","notes","story","dressEn"].forEach(id=>tagReq(id,false));

/* ---------- step 4 ---------- */
head("s4","الخطوة ٢ من ٣","شوفي دعوتك","افتحيها زي ما ضيوفك هيشوفوها بالظبط");
steps.s4.appendChild(el("button","wz-cover",'<span class="img"></span><span class="go"><i>'+IC.play+'</i>افتحي دعوتك كاملة</span>'));
steps.s4.appendChild(el("p","wz-cap","دي صورة الغلاف بس. <b>الدعوة الحقيقية بالحركات والمزيكا</b> بتفتح لما تدوسي."));
const sum=el("div","wz-sum");steps.s4.appendChild(sum);
steps.s4.appendChild(el("p","wz-cap","تقدري تعدّلي أي حاجة دلوقتي قبل ما تأكدي. وبعد النشر، بتعدّلي بـ<b>كود التعديل</b> اللي هيوصلك، واللينك بيفضل زي ما هو."));

const extras=acc("set","كل التعديلات المتاحة","افتحي أي بند لتعديله، وبعدها شوفي المعاينة","op");
extras.id="studioExtras";
IN(extras).append(enAcc,venEnAcc,s3);
s1.append(...s2.children);
const formatting=acc("set","تنسيق الأسماء","الفواصل بين الأسماء وحروف الختم","op");
IN(formatting).id="fhFormatFields";
IN(extras).append(formatting);
const sheet=document.createElement("dialog");
sheet.id="fhSheet";sheet.setAttribute("aria-labelledby","fhSheetTitle");
sheet.innerHTML='<header><button type="button" aria-label="إغلاق">×</button><strong id="fhSheetTitle"></strong><button type="button">رجوع</button></header><div class="sheetScroll"><div class="sheetList"></div></div><button type="button" class="sheetDone">حفظ الاختيار ✓</button>';
const [dismiss,returnList,done]=sheet.querySelectorAll("button"),sheetBody=sheet.querySelector(".sheetScroll"),sheetList=sheet.querySelector(".sheetList");
const panels=[lidPanel,aPh,aMus,aDress,aTxt,aRsvp,aProg,aGift,aSet,enAcc,venEnAcc,formatting];
sheetBody.append(extras);s1.append(sheet);
let pageY=0,oldOverflow="",opener;
function closeSheet(){
 if(!sheet.open)return;
 if(aMus.open)Music.stop();sheet.close();document.documentElement.style.overflow=oldOverflow;
 extras.open=false;panels.forEach(a=>a.open=false);
 sheet.querySelectorAll(".fh-hint").forEach(n=>n.remove());
 opener?.focus({preventScroll:true});window.scrollTo(0,pageY);
}
const sayings={
"حفل زفاف":["نبدأ عمرًا معًا، ويسعدنا أن تكونوا معنا في أول ليلة منه. ندعوكم لحفل زفافنا.","لنا في كل وجهٍ منكم ذكرى، ونحب أن نجمعها كلّها في ليلة زفافنا.","على المودّة والرحمة نبدأ بيتنا، ومعكم نحتفل بزفافنا.","ننتظر لحظة نلتفت فيها حولنا، فنرى كل من نحب في ليلة زفافنا. شاركونا فرحتنا.","دعونا نحفظ من يوم زفافنا ضحكاتكم، ونحمل معنا إلى بيتنا دعواتكم."],
"حفل خطوبة":["لكل حكاية بداية، واخترنا أن نروي أول سطر من حكايتنا معكم. شاركونا فرحة خطوبتنا.","قلنا نعم، وبقي أن نسمعها فرحةً في أصواتكم. ندعوكم لحفل خطوبتنا.","بين أهلنا وأحبّتنا نعلن خطوبتنا، ونخطو معًا أولى خطوات العمر.","وعدٌ صغير بحياةٍ كاملة، وفرحة نحب أن نعيشها معكم. ننتظركم في خطوبتنا.","في يوم خطوبتنا، نحب أن تكونوا أول من يبارك لنا هذه البداية."],
"عقد قران":["على بركة الله نعقد قراننا، ويسعدنا أن تشهدوا ميثاقنا وتباركوا بدايتنا.","في يومٍ نكتب فيه اسمينا معًا، نرجو أن تحيط بنا دعواتكم. شاركونا عقد قراننا.","نجتمع على خير، ونبدأ على خير، وندعوكم لحضور عقد قراننا.","نسأل الله أن يجعل بيننا مودّة ورحمة، ويشرّفنا حضوركم عقد قراننا.","بقلوبٍ مطمئنة نخطو إلى العهد، ومع أحبّتنا نحتفل بعقد قراننا."],
"حفل حنة":["قبل الزفاف بليلة من الفرح، ننتظركم لنحتفل معًا بالحنّة.","ليلة الحنّة تحلو باللّمّة، وأحلى ما فيها ضحكاتكم.","نقش الحنّة يزول، وتبقى ذكرى ليلتنا معكم. شاركونا الفرحة.","تعالوا نملأ ليلة الحنّة غناءً وضحكًا وحكايات.","بين الورد والحنّة، ننتظركم في ليلة من ليالي العمر."],
"عيد ميلاد":["سنة جديدة تبدأ بشمعة وضحكة منكم. شاركونا عيد الميلاد.","نحتفل بعامٍ مضى وأمنياتٍ تنتظرنا. يسعدنا حضوركم عيد الميلاد.","أجمل هدية في عيد الميلاد أن نجتمع بمن نحب. ننتظركم.","لنجعل من عيد الميلاد ذكرى نضحك كلما تذكّرناها.","تعالوا نضيء الشموع ونحتفل بعيد الميلاد معًا."],
"سبوع":["كبرت عيلتنا، وزادت فرحتنا. شاركونا السبوع.","صوت صغير ملأ بيتنا حياة. ننتظركم في السبوع.","أسبوع من الحب، وعمر من الدعوات. يسعدنا حضوركم السبوع.","ندعوكم للاحتفال بأصغر فرد في عيلتنا في يوم السبوع.","أول فرحة نحتفل بها مع صغيرنا، نحب أن تكون معكم. تنوّرونا في السبوع."]
};
const introField=IN(aTxt).querySelector("#intro"),choices=document.createElement("details"),familyBtn=document.createElement("button");
choices.className="fhWords";choices.innerHTML="<summary>اختاري من عبارات جاهزة</summary><div></div>";introField.before(choices);
familyBtn.type="button";familyBtn.className="fhFamily";
let familyRow=IN(aPh).querySelector("#pBride")?.closest(".row")||$("pBride")?.closest(".row")||document.createElement("div");
function familyOpen(open){
 familyRow.classList.toggle("familyClosed",!open);
 familyBtn.textContent=open?"طيّ خانات الأهل −":"إضافة أسماء الأهل +";
 familyBtn.setAttribute("aria-expanded",String(open));
}
familyBtn.onclick=()=>familyOpen(familyRow.classList.contains("familyClosed"));
function prepareWords(panel){
 choices.open=false;
 const items=sayings[isRb(state.tpl)?"":isBd(state.tpl)?"عيد ميلاد":isSb(state.tpl)?"سبوع":$("kind").value];
 choices.hidden=!items||!available(introField);
 const list=choices.querySelector("div");list.replaceChildren();
 if(panel===aTxt&&items)items.forEach(line=>{
 const b=document.createElement("button");b.type="button";b.textContent=line;
 b.onclick=()=>{introField.value=line;introField.dispatchEvent(new Event("input",{bubbles:true}));introField.dispatchEvent(new Event("change",{bubbles:true}));choices.open=false;save();choices.querySelector("summary").focus({preventScroll:true});sheetBody.scrollTop=0};
 list.append(b)});
 for(const id of ["poem","closing"]){
 const field=$(id),lb=IN(aTxt).querySelector('label[for="'+id+'"]');
 if(lb){lb.hidden=field.hidden||field.style.display==="none";if(id==="closing")lb.textContent="كلمة الختام (اختياري)"}
 }
 familyBtn.remove();familyRow= $("pBride")?.closest(".row")||familyRow;familyRow.classList.remove("familyClosed","familyStack");
 if(panel.contains(familyRow)&&available(familyRow)&&!isRb(state.tpl)){
 familyRow.before(familyBtn);familyRow.classList.add("familyStack");familyOpen(!!($("pBride").value.trim()||$("pGroom").value.trim()));
 }
}
function showSheet(panel,fromList=false){
 if(!sheet.open){
 pageY=window.scrollY;opener=document.activeElement;oldOverflow=document.documentElement.style.overflow;
 sheet.showModal();document.documentElement.style.overflow="hidden";
 }
 const menu=panel===extras;
 if($("trkMore").getAttribute("aria-expanded")==="true")$("trkMore").click();
 sheet.querySelector("strong").textContent=menu?"إضافات أخرى":panel.querySelector(".t b").textContent;
 returnList.hidden=menu||!fromList;done.hidden=menu;sheetList.hidden=!menu;
 sheet.querySelectorAll(".fh-hint").forEach(n=>n.remove());
 extras.open=!menu;
 panels.forEach(a=>{a.open=a===panel;a.classList.toggle("sheetOff",a!==panel)});
 if(menu){
 sheetList.replaceChildren();
 panels.filter(a=>available(a)&&(a!==formatting||available($("sepBox")))).forEach(a=>{
 const b=document.createElement("button");b.type="button";b.textContent=a.querySelector(".t b").textContent;
 b.onclick=()=>showSheet(a,true);sheetList.append(b);
 });
 }
 prepareWords(panel);dismiss.focus({preventScroll:true});sheetBody.scrollTop=0;
}
returnList.onclick=()=>showSheet(extras);
dismiss.onclick=closeSheet;
done.onclick=()=>{save();closeSheet()};
sheet.oncancel=e=>{e.preventDefault();closeSheet()};
sheet.onclick=e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)closeSheet()};
const shortcuts=el("div","fh-shortcuts");
const guide=document.createElement("details");
guide.className="fh-guide";
guide.innerHTML='<summary>محتاجة مساعدة؟</summary><div></div><p role="status"></p>';
nameRow.after(shortcuts,guide);
const questions=guide.querySelector("div"),answer=guide.querySelector("p");
function available(node){
 if(!node||!s1.contains(node))return false;
 for(let n=node;n&&n!==s1;n=n.parentElement)if(n.hidden||n.classList.contains("fh-nos")||n.style.display==="none")return false;
 return true;
}
function explain(msg){
 answer.textContent=msg;
 answer.scrollIntoView({block:"nearest"});
}
function showField(node,msg){
 if(!available(node)){explain("الاختيار ده مش متاح في التصميم الحالي. تقدري تجربي تصميم تاني أو تسألينا على واتساب من «مساعدة» فوق.");return}
 const target=panels.find(a=>a===node||a.contains(node));
 if(target)showSheet(target);if(node===familyRow)familyOpen(true);
 guide.open=false;
 for(let n=node;n&&n!==s1;n=n.parentElement)if(n.tagName==="DETAILS")n.open=true;
 requestAnimationFrame(()=>{
 const focus=node.tagName==="DETAILS"?node.querySelector("summary"):node.querySelector("input")||node;
 if(!(node.tagName==="DETAILS"?node:focus).getClientRects().length){closeSheet();guide.open=true;explain("الخيار ده مش ظاهر في التصميم الحالي. اسألينا من «مساعدة» فوق.");return}
 const anchor=node.tagName==="DETAILS"?IN(node):node;
 s1.querySelectorAll(".fh-hint").forEach(n=>n.remove());
 const hint=document.createElement("div");hint.className="fh-hint";hint.setAttribute("role","status");hint.textContent=msg;
 const back=document.createElement("button");back.type="button";back.textContent="سؤال تاني؟";back.onclick=()=>{closeSheet();hint.remove();guide.open=true;guide.querySelector("summary").focus();guide.scrollIntoView({block:"center"})};hint.append(back);
 if(anchor===node)node.before(hint);else anchor.prepend(hint);
 hint.scrollIntoView({block:"center"});
 });
}
function question(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>{answer.textContent="";fn()};questions.append(b)}
question("إزاي أضيف صورنا؟",()=>showField(available(lidPanel)?lidPanel:aPh,available(lidPanel)?"اختاري صورتكم لغطاء العلبة، وبعدها راجعي المعاينة.":"دوسي على مكان الصورة واختاريها من موبايلك، وبعدها راجعي المعاينة."));
question("إزاي أغيّر الأغنية؟",()=>showField(aMus,"دوسي «ارفعي أغنيتك من موبايلك» أو اختاري مقطوعة من مكتبة فرحتنا."));
question("ينفع أضيف أسماء الأهل؟",()=>showField($("pBride").closest(".row"),"اكتبي أسماء الأهل في الخانات دي وراجعي ترتيبهم في المعاينة."));
question("ينفع أشيل قسم؟",()=>{
 const rows=[...s1.querySelectorAll('label.sw2')].filter(l=>available(l)&&l.querySelector('input[id^="h_"]:not(:disabled)')&&l.id!=="fxSw");
 explain(rows.length?"اختاري البند عشان تروحي لزر إظهاره أو إخفائه.":"مفيش أزرار إخفاء متاحة هنا. اسألينا عن القسم اللي عايزة تشيليه من «مساعدة» فوق.");
 rows.forEach(l=>{const b=document.createElement("button");b.type="button";b.textContent=l.textContent.trim();b.onclick=()=>showField(l,"اقفلي الزر ده لإخفاء البند، وشغّليه تاني لو حابة ترجّعيه.");answer.append(b)});
});
question("إزاي أستلم دعوتي؟",()=>explain("كمّلي البيانات واضغطي «شوفي دعوتك». بعد المعاينة اختاري «متابعة للدفع»، وارفعي صورة التحويل وأكدي الطلب. احتفظي باللينك وكود التعديل. الدعوة بتتفعّل بعد مراجعة التحويل، والتعديل متاح لحد يوم الفرح."));
guide.ontoggle=()=>{if(!guide.open)answer.textContent=""};

let lastKeys="";
function quickEdit(){if(guide.dataset.tpl!==state.tpl){guide.dataset.tpl=state.tpl;guide.open=false;answer.textContent="";s1.querySelectorAll(".fh-hint").forEach(n=>n.remove())}
 const list=[[lidPanel,"صورة الغطاء"],[aPh,state.tpl==="hsh"?"صورة أو فيديو":"الصور"],[aMus,"المزيكا"],[aDress,"الدريس كود"],[aTxt,"نصوص الدعوة"],[extras,"إضافات أخرى"]].filter(([a])=>!a.hidden&&!a.classList.contains("fh-nos"));
 const key=state.tpl+":"+list.map(x=>x[1]).join("/");
 if(key===lastKeys)return;
 lastKeys=key;
 shortcuts.textContent="";
 const tip=document.createElement("small");tip.textContent="اختياري · دوسي على اللي حابة تغيّريه في التصميم ده";shortcuts.append(tip);
 list.forEach(([a,label])=>{
 const b=document.createElement("button");b.type="button";b.textContent=label;
 b.setAttribute("aria-haspopup","dialog");b.onclick=()=>showSheet(a);
 shortcuts.append(b)});
 const order=document.createElement("button");order.type="button";order.style.cssText="width:100%;font-weight:bold;min-height:44px";order.textContent="↕ ترتيب صفحات الدعوة";
 order.onclick=()=>{
 const o=collect();for(const id of ["groom","bride","venue","date","time"])if(!o[id])o[id]=$(id).dataset.demo||"";
 if(!o.groom)o.groom="العريس";if(!o.bride)o.bride="العروسة";
 Music.stop();drawBuilder();showInvite(o,true);
 let tries=0;const wait=setInterval(()=>{
 if(++tries>90){clearInterval(wait);toast("افتحي عدّلي على الدعوة ثم ترتيب الصفحات");return}
 const ov=$("sigView"),d=ov?.classList.contains("on")?ov.querySelector("iframe")?.contentDocument:document;
 const open=d?.getElementById("flBtn"),pages=d?.getElementById("flMhd");
 if(!pages||!open||d.querySelector("#cdMain:empty"))return;
 clearInterval(wait);if(!open.classList.contains("on"))open.click();pages.click()
 },150)
 };shortcuts.append(order);
}
tagReq("addr",false);
prog.querySelectorAll(".bars,.lbl").forEach(e=>e.style.gridTemplateColumns="repeat(3,1fr)");

const wrap=el("div","wz");wrap.append(top,prog,mini,...STEPS.map(s=>steps[s]));
B.insertBefore(wrap,B.firstChild);document.body.appendChild(bot);document.body.classList.add("wz-on");
/* old pieces we no longer show (kept in the DOM so nothing breaks) */
[ivy,bab,$("secBox"),mus,$("groom").closest("section"),$("date").closest("section"),$("intro")&&$("program").closest("section")].forEach(s=>{if(s&&s.tagName==="SECTION"&&!wrap.contains(s))s.classList.add("wz-old")});
B.querySelectorAll(":scope>section.card").forEach(s=>{if(!wrap.contains(s))s.classList.add("wz-old")});

/* ---------- visibility follows the template ---------- */
const H=(e,v)=>{if(e&&e.hidden!==!!v)e.hidden=!!v};
let visQ=0;function visSoon(){if(visQ)return;visQ=requestAnimationFrame(()=>{visQ=0;vis()})}
function vis(){const tp=state.tpl;H($("lltReply"),tp!=="llt");["groom","date","time","venue"].forEach(i=>tagReq(i,true));tagReq("bride",!/اختياري/.test(($("lBride")||{}).textContent||""));
  const en=!ivy.hidden,mOn=!$("mono").hidden;
  H(enAcc,!en&&!mOn);H(enNames,!en);H(venEnAcc,!en);take("dressEn").forEach(n=>H(n,!en));
  const et=en?"الأسامي بالإنجليزي":"حروف الختم بالإنجليزي",es=en?"بتظهر لما الضيف يختار English":"زي K&S · بتتكتب على الختم";if(enAcc.querySelector(".t b").textContent!==et){enAcc.querySelector(".t b").textContent=et;enAcc.querySelector(".t small").textContent=es}
  H(aPh,bab.hidden);$("bHeroIn").accept=tp==="hsh"?"image/*,video/mp4,video/quicktime,video/webm":"image/*";if(tp==="hsh"){if($("bHeroTxt").textContent==="📷 اختاري صورة لكم")$("bHeroTxt").textContent="اختاري صورة أو فيديو للبرواز";const row=$("pBride").closest(".row");if(row&&row.hidden)row.hidden=false;}if(tp==="blp"){const row=$("pBride").closest(".row");if(row&&row.hidden)row.hidden=false}H(lidPanel,tp!=="mbx");
  ["olDress","olProg"].forEach(k=>H($("h_"+k).closest("label"),tp!=="olv"));
  H(aDress,tp!=="olv"&&!["dressPick","dressNote","dressLadies","dressEn"].some(i=>{const e=$(i);return e&&!e.hidden&&!e.closest("[hidden]")}));
  [...aSet.querySelectorAll(".sw2"),...aRsvp.querySelectorAll(".sw2")].forEach(l=>H(l,l.querySelector("input[id^=h_ol]")?tp!=="olv":$("secBox").hidden));H($("fxSw"),tp!=="enp");
  /* boxes a design does not show: hidden here so the bride never fills something guests won't see (review 25 Dec 2026) */
  {const NS={par:["vcl","azl","bbl","bgd","bhy","bsw","ghv","hop","ilr","ivs","rbm","rbw","sga","sgm","tsn","yqt"],
     notes:["vcl","azl","bbl","bgd","bhy","blp","enp","gdc","ilr","ilt","ivs","pls","rlc","rvl","sgm","swp","tsn","vlt","yqt"],
     prog:["vcl","enp","gdc","hop","snd","swp","tsn"],
     gift:["vcl","llt","azl","bbl","bgd","bhy","blp","bsw","enp","gdc","hop","hsh","ica","ilr","ilt","ivs","mbx","olg","pgt","pls","rbm","rbw","rlc","rvl","sga","sgm","sgp","smn","snd","swp","yqt"]};
   const nx=(e,k)=>{if(e)e.classList.toggle("fh-nos",NS[k].includes(tp))};
   nx($("pBride")&&$("pBride").closest(".row"),"par");nx($("notes")&&($("notes").closest("label")||$("notes")),"notes");nx(aProg,"prog");nx(aGift,"gift");
   /* Blush Promise has no photos box (where the parents' names live), so its parents' names move to the text box */
   {const pr=$("pBride")&&$("pBride").closest(".row");if(pr){if(!pr.__home)pr.__home=[pr.parentElement,pr.nextSibling];const mv=tp==="blp";
     if(mv&&pr.parentElement!==IN(aTxt))IN(aTxt).appendChild(pr);else if(!mv&&pr.parentElement!==pr.__home[0])pr.__home[0].insertBefore(pr,pr.__home[1]&&pr.__home[1].parentElement===pr.__home[0]?pr.__home[1]:null);if(mv)pr.hidden=false}}}
  quickEdit();const lb=$("lBride")&&$("lBride").textContent||"",bo=/اختياري/.test(lb)?"1":"";if($("bride").dataset.opt!==bo)$("bride").dataset.opt=bo;
  const tn=(TPL[tp]&&TPL[tp].name)||"";$("wzTn").textContent=tn;
  let src="";if(SIG[tp])src=SIG[tp].th;else{const t=document.querySelector('#tpls .tpl[aria-pressed="true"]');const im=t&&t.querySelector("image");if(im)src=im.getAttribute("data-lz")||im.getAttribute("href");else if(t&&t.querySelector("svg"))src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(t.querySelector("svg")))}
  const bg=src?'url("'+src+'")':"";wrap.querySelectorAll(".wz-mini .th,.wz-mini .big,.wz-cover .img").forEach(e=>{if(e.style.backgroundImage!==bg)e.style.backgroundImage=bg});
  live();}
new MutationObserver(visSoon).observe(B,{subtree:true,attributes:true,attributeFilter:["hidden","aria-pressed"]});

/* ---------- live mini preview ---------- */
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
function fmtD(v){if(!v)return"";const[y,m,d]=v.split("-");const M=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];return AR(+d)+" "+M[m-1]+" "+AR(y)}
function fmtT(v){if(!v)return"";let[h,mi]=v.split(":");h=+h;const pm=h>=12;h=h%12||12;return AR(h)+(mi!=="00"?":"+AR(mi):"")+(pm?" مساءً":" صباحًا")}
function live(){const g=$("groom").value.trim(),b=$("bride").value.trim(),n=$("wzNm");
  if(g||b){n.textContent=b&&!$("bride").dataset.opt?(g||"…")+" & "+(b||"…"):(g||"…");n.classList.remove("ph")}else{n.textContent="أساميكم هتظهر هنا";n.classList.add("ph")}
  $("wzDt").textContent=[fmtD($("date").value),fmtT($("time").value),$("venue").value.trim()].filter(Boolean).join(" · ");}
$("wzTg").parentNode.onclick=()=>{const o=mini.classList.toggle("open");$("wzTg").textContent=o?"صغّري ▴":"كبّري ▾"};
B.addEventListener("input",()=>{live();check()});B.addEventListener("change",()=>{live();check()});

/* ---------- navigation ---------- */
let cur="s1";
function need(s){if(s==="s1"){const r=[$("groom")];if(!$("bride").dataset.opt)r.push($("bride"));return r.concat(["date","time","venue"].map($).filter(e=>e&&e.offsetParent!==null))}
  return[]}
function okStep(s){return need(s).every(e=>e.value.trim())}
const NEXT={tpl:"التالي: حكايتكم",s1:"التالي: تفاصيل اليوم",s2:"التالي: لمستكم",s3:"التالي: شوفي دعوتك",s4:"عجبتك؟ أكدي طلبك 💌"};
function check(){const ok=okStep(cur),nb=$("wzNext");if(cur==="s1"){const m=need(cur).find(e=>!e.value.trim());const label=m?"كمّلي "+({groom:"الاسم الأول",bride:"الاسم التاني",date:"تاريخ المناسبة",time:"الساعة",venue:"مكان المناسبة"}[m.id]||"البيانات"):"شوفي دعوتك";if(nb.textContent!==label)nb.textContent=label}nb.classList.toggle("dis",!ok);nb.setAttribute("aria-disabled",String(!ok))}
function go(s,noScroll){
  const jump=s==="s2"?$("date"):s==="s3"?extras:null;
  if(jump){s="s1";if(jump===extras)requestAnimationFrame(()=>showSheet(extras))}
  cur=s;STEPS.forEach(k=>steps[k].hidden=k!==s);const i=s==="tpl"?0:s==="s4"?2:1;
  prog.hidden=s==="tpl";mini.hidden=s==="tpl"||s==="s4";$("wzHome").style.visibility=s==="tpl"?"hidden":"";
  prog.querySelectorAll(".bars i").forEach((b,j)=>b.className=j<i-1?"done":j===i-1?"on":"");
  prog.querySelectorAll(".lbl span").forEach((b,j)=>{b.className=j<i-1?"done":j===i-1?"on":"";b.textContent=LBL[j]+(j<i-1?" ✓":"")});
  $("wzPrev").hidden=s==="tpl"||s==="s1";$("wzNext").textContent=s==="s1"?"شوفي دعوتك":s==="s4"?(edit.code?"حفظ التعديلات": "متابعة للدفع · "+priceOf(collect())):NEXT[s];$("wzNext").classList.toggle("go",s==="s4");
  if(s==="s4"){buildSum();if(!edit.code&&!PREP.tok&&!TEST)stage("InviteSummary")}try{sessionStorage.setItem("wz_step",s)}catch(e){}check();vis();if(!noScroll)scrollTo(0,0);if(jump)requestAnimationFrame(()=>jump.scrollIntoView({block:"center"}));}
$("wzNext").onclick=()=>{if(!okStep(cur)){const e=need(cur).find(x=>!x.value.trim());if(e){need(cur).filter(x=>!x.value.trim()).forEach(x=>showErr(x,"الخانة دي مطلوبة"));e.scrollIntoView({block:"center",behavior:"smooth"})}return}
  if(cur==="s4"){$("linkBtn").click();return}go(cur==="tpl"?"s1":"s4")};
$("wzPrev").onclick=()=>go("s1");
$("wzHome").onclick=()=>go("tpl");
$("tpls").addEventListener("click",e=>{if(e.target.closest(".tpl")&&cur==="tpl")setTimeout(()=>go("s1"),250)});
function showErr(inp,m){const box=inp.closest(".dtw")||inp;let e=box.nextElementSibling;if(!e||!e.classList.contains("ferr")){e=el("div","ferr");box.insertAdjacentElement("afterend",e)}
  e.textContent="⚠ "+m;inp.classList.add("bad");const clr=()=>{e.remove();inp.classList.remove("bad");inp.removeEventListener("input",clr);inp.removeEventListener("change",clr)};inp.addEventListener("input",clr);inp.addEventListener("change",clr)}

/* ---------- step 4 summary ---------- */
function buildSum(){const o=collect(),tn=(TPL[o.tpl]&&TPL[o.tpl].name)||"";const nm=[o.groom,o.bride].filter(Boolean).join(" & ");
  const ex=[aMus,aRsvp,aDress,aProg,aPh,aGift].filter(a=>!a.hidden&&[...IN(a).querySelectorAll("input,textarea")].some(i=>i.type!=="checkbox"&&i.type!=="file"&&i.value.trim())).map(a=>a.querySelector(".t b").textContent);
  const row=(k,t,v,s)=>'<div class="sr"><span><small>'+t+'</small><b>'+v+'</b></span><button type="button" data-go="'+s+'">'+(s==="tpl"?"غيّري":"عدّلي")+'</button></div>';
  sum.innerHTML='<h3>ملخص دعوتك</h3>'+row(1,"التصميم",tn+" · "+priceOf(o),"tpl")+row(2,"حكايتكم",(o.kind||"")+" · "+nm,"s1")+row(3,"تفاصيل اليوم",[fmtD(o.date),fmtT(o.time),o.venue].filter(Boolean).join(" · "),"s2")+row(4,"لمستكم",ex.length?ex.join(" · "):"الاختيارات التلقائية","s3");
  sum.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}
steps.s4.querySelector(".wz-cover").onclick=()=>$("previewBtn").click();

/* ---------- confirm bar on the full preview ---------- */
const cb=el("div","wz-cbar",'<p><b>عجبتك؟ 😍</b>كل حاجة محفوظة، وتقدري ترجعي تعدّلي</p><button type="button">أكدي طلبك 💌</button><button type="button" class="x" aria-label="إخفاء">×</button>');
document.body.appendChild(cb);let cbT;
function showCb(){clearTimeout(cbT);cb.classList.remove("on");cbT=setTimeout(()=>cb.classList.add("on"),7000)}
function hideCb(){clearTimeout(cbT);cb.classList.remove("on")}
cb.querySelector(".x").onclick=hideCb;
cb.querySelector("button").onclick=()=>{hideCb();const sv=$("sigView");if(sv&&sv.classList.contains("on"))sv.querySelector(".sigBack").click();else if(!$("backBtn").hidden)$("backBtn").click();go("s4");setTimeout(()=>$("linkBtn").click(),120)};
new MutationObserver(()=>{const sv=$("sigView"),on=(sv&&sv.classList.contains("on"))||document.body.classList.contains("inviting");on?showCb():hideCb();if(sv&&!sv._w){sv._w=1;new MutationObserver(()=>{sv.classList.contains("on")?showCb():hideCb()}).observe(sv,{attributes:true})}}).observe(document.body,{attributes:true,attributeFilter:["class"],childList:true});

/* ---------- order sheet: link → your details → payment ---------- */
const ob=$("orderBox"),pay=ob.querySelector(".pay");const stps=[...pay.querySelectorAll(".stp")];
const offer=el("div","",'<div class="cartRow"><b id="summaryDesign" dir="auto"></b><b id="cartPrice"></b></div><div class="cartRow"><span id="summaryNames" dir="auto"></span><bdi id="summaryDate"></bdi></div>');
offer.id="cartSummary";offer.hidden=true;ob.prepend(offer);
for(const k of ["nameIn","phoneIn","slugIn"])$(k).addEventListener("input",rememberCheckout);
addEventListener("pagehide",rememberCheckout);
new MutationObserver(()=>{if(!$("getMdl").classList.contains("open")&&!$("getForm").hidden)stage("CheckoutClosed")}).observe($("getMdl"),{attributes:true,attributeFilter:["class"]});
for(const k of ["copyNum","copyVc"])$(k)?.addEventListener("click",()=>stage("TransferDetailsClick",k==="copyNum"?"instapay":"wallet"));

const who=el("div","wz-who");who.append(el("label","",'اسمك <em class="rq">مطلوب</em>'),$("nameIn"),el("label","",'<span>رقم واتساب لمتابعة الطلب</span> <em class="rq">مطلوب</em>'),$("phoneIn"));
const reminder=el("details","",'<summary>فكّريني أكمل دعوتي لاحقًا (اختياري)</summary><label for="reminderConsent"><input type="checkbox" autocomplete="off" id="reminderConsent"><span>أوافق إن فرحتنا تحفظ مسودة دعوتي وتبعتلي رابط استكمالها على واتساب مرة واحدة لو ماكمّلتش الطلب. الرابط يسمح بتعديل الدعوة.</span></label><a href="/privacy.html" target="_blank" rel="noopener">سياسة الخصوصية</a><button type="button" id="reminderGo">اطلبي التذكير</button><div id="reminderNote" role="status"></div>');
reminder.id="reminderBox";who.append(reminder);ob.insertBefore(who,pay);$("reminderGo").onclick=requestReminder;stps[2].remove();stps[3].remove();
stps[0].querySelector("i").textContent="١";stps[1].querySelector("i").textContent="٢";
pay.insertBefore(el("h4","","الدفع"),pay.firstChild);
$("codeBox").after(el("p","wz-after","<b>بعد التأكيد:</b> هيظهرلك على طول <b>لينك دعوتك</b> تبعتيه لضيوفك، و<b>كود التعديل</b> تعدّلي بيه في أي وقت. بنراجع التحويل وبعدها الدعوة بتتفعّل."));
const wa=$("codeBox").nextElementSibling,waT=wa.innerHTML,syncWa=()=>{wa.innerHTML=$("codeBox").hidden?waT:"<b>بعد التأكيد:</b> هيظهرلك على طول <b>لينك دعوتك</b> و<b>كود التعديل</b>، ودعوتك بتتفعّل بالكود."};new MutationObserver(syncWa).observe($("codeBox"),{attributes:true,attributeFilter:["hidden"]});
/* activation code: hidden unless the customer came from a #code link */
const HAS_CODE=/[#&?]code\b/.test(location.hash+location.search);H($("haveCode"),!HAS_CODE);
if(HAS_CODE){const gm=$("getMdl");let done=0;new MutationObserver(()=>{if(!done&&gm.classList.contains("open")&&!edit.code){done=1;setMode(true)}}).observe(gm,{attributes:true,attributeFilter:["class"]})}
const slugEdit=document.createElement("button");
slugEdit.type="button";slugEdit.textContent="تعديل اسم اللينك";
slugEdit.style.cssText="background:#702338;color:white;border:0;border-radius:24px;padding:9px 16px;margin:6px 0;font:inherit;cursor:pointer";
slugEdit.onclick=()=>{$("slugIn").focus();$("slugIn").select()};
$("slugWrap").append(slugEdit,document.createTextNode("  اختياري · تقدري تضيفي اسم للمشاركة بعد التفعيل"));
$("slugIn").addEventListener("blur",()=>{if(!$("slugIn").value&&!edit.code&&!useCode)leadGate()});
/* errors next to the field they belong to */
const ge=$("getErr");
new MutationObserver(()=>{const t=ge.textContent.trim();document.querySelectorAll("#getMdl .ferr").forEach(e=>e.remove());document.querySelectorAll("#getMdl .bad").forEach(e=>e.classList.remove("bad"));
  if(!t){ge.classList.remove("moved");return}
  stage("CheckoutIssue",/صورة التحويل/.test(t)?"receipt":/اسمك/.test(t)?"name":/موبايل/.test(t)?"phone":/اللينك/.test(t)?"link":"submit");
  let f=null;if(/صورة التحويل/.test(t))f=$("rcptLbl");else if(/اسمك/.test(t))f=$("nameIn");else if(/موبايل/.test(t))f=$("phoneIn");else if(/كود التفعيل/.test(t))f=$("codeIn");else if(/اللينك|الاسم ده|حروف|slug/i.test(t)&&!$("slugWrap").hidden)f=$("slugIn").closest(".slugrow");
   if(f&&f.offsetParent!==null){const e=el("div","ferr","⚠ "+t);f.insertAdjacentElement("afterend",e);f.classList.add("bad");ge.classList.add("moved");f.scrollIntoView({block:"center",behavior:"smooth"})}else ge.classList.remove("moved")}).observe(ge,{childList:true,characterData:true,subtree:true});

/* ---------- test mode (beta): the order is checked like the real one, but nothing is sent ---------- */
const TEST=/[?&]test=1/.test(location.search);
if(TEST){const tb=el("div","wz-test","🧪 نسخة تجريبية · الطلب مش هيتبعت ومفيش دعوة هتتفعّل");document.body.appendChild(tb);
  $("getForm").insertBefore(el("div","wz-test in","🧪 وضع تجربة: لما تدوسي التأكيد، هنتأكد من البيانات بس، ومش هيتسجل طلب ولا هيتحوّل فلوس."),$("getForm").firstChild);
  $("saveBtn").addEventListener("click",ev=>{ev.stopImmediatePropagation();ev.preventDefault();
    const err=$("getErr");err.textContent="";const slug=edit.code?null:$("slugIn").value.trim();
    if(!edit.code&&!slugOk(slug)){err.textContent=MSG.bad_slug;return}
    if(!edit.code&&!useCode){const nm=$("nameIn").value.trim(),ph=$("phoneIn").value.replace(/\D/g,"");
      if(nm.length<2){err.textContent="اكتبي اسمك";return}
      if(ph.length<10){err.textContent="اكتبي رقم موبايلك";return}
      if(!receiptData){err.textContent="ارفعي صورة التحويل الأول";return}}
    else if(!edit.code&&$("codeIn").value.trim().length<6){err.textContent="اكتبي كود التفعيل";return}
    const b=$("saveBtn"),t0=b.textContent;b.disabled=true;b.textContent="بيتحفظ…";
    setTimeout(()=>{b.disabled=false;b.textContent=t0;showDone(slug||edit.slug||"test","TEST-1234",useCode?null:"0000");
      $("getDone").insertBefore(el("div","wz-test in","🧪 دي نتيجة تجربة بس. مفيش طلب اتسجل، واللينك ده مش شغال."),$("getDone").firstChild)},700)},true);}

/* clearer texts, no time promises */
$("pendNote").textContent="⏳ بنراجع التحويل، وبعدها دعوتك بتتفعّل عند الضيوف. تقدري تبعتي اللينك من دلوقتي، ولو حد فتحه قبل التفعيل هيلاقي «الدعوة قيد التجهيز».";
const gs=$("getSub");new MutationObserver(()=>{if(/في دقايق/.test(gs.textContent))gs.textContent="اختاري اسم اللينك، واكتبي بياناتك، وبعدها حوّلي وارفعي صورة التحويل."}).observe(gs,{childList:true,characterData:true,subtree:true});

/* ---------- keyboard: hide the bottom bar while typing ---------- */
const vv=window.visualViewport;if(vv){const kb=()=>document.body.classList.toggle("wz-typing",innerHeight-vv.height>150);vv.addEventListener("resize",kb);}

/* ---------- start ---------- */
let st="s1";try{st=sessionStorage.getItem("wz_step")||st}catch(e){}
const hasT=/[#&]t=/.test(location.hash);if(hasT&&state.tpl)px("ViewContent",evData(state),{once:"vc:"+state.tpl});const hasT_=hasT,hasDraft=(()=>{try{return!!localStorage.getItem("da3wati2")}catch(e){return false}})();
if(!hasT&&!hasDraft)st="tpl";if(hasT&&st==="tpl")st="s1";if(!STEPS.includes(st))st="s1";
go(st,true);vis();
})();
window.__test={showInvite,collect,state};
})();

/* the joiner between the names, and between the seal letters: chosen by the bride, else the design as it is */
(function(){const ST=()=>window.__test.state;const OPTS=[["d","زي التصميم"],["و","و"],["&","&"],["♥","♥"],["","بدون"]];
  function chips(k){return '<div class="kchips" data-sep="'+k+'">'+OPTS.map(o=>'<button type="button" data-v="'+o[0]+'" aria-pressed="false">'+o[1]+'</button>').join("")+'</div>'}
  function sync(){document.querySelectorAll("[data-sep]").forEach(w=>{const k=w.dataset.sep,cur=ST()[k]==null?"d":ST()[k];w.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===cur)))})}
  window.__fhSepSync=sync;
  function mk(){const m=[...document.querySelectorAll("#bride")].find(x=>!x.closest("[inert]"));if(!m||document.getElementById("sepBox"))return;const row=m.closest(".row")||m;
    const box=document.createElement("div");box.id="sepBox";box.className="wedOnly";
    box.innerHTML='<label>الفاصل بين أسامي العروسين</label>'+chips("sepN")+'<label>الفاصل بين حروف الختم</label>'+chips("sepS")+'<p class="hint">مثال: «ك م» بدل «ك و م». لو سبتيه «زي التصميم» هيفضل زي ما هو.</p>';
    const extra=document.querySelector("#studioExtras > .in");
    if(document.getElementById("fhFormatFields"))document.getElementById("fhFormatFields").append(box);else if(extra)extra.prepend(box);else row.insertAdjacentElement("afterend",box);
    box.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;e.preventDefault();const k=b.parentElement.dataset.sep;ST()[k]=b.dataset.v==="d"?null:b.dataset.v;sync();
      try{m.dispatchEvent(new Event("input",{bubbles:true}))}catch(_){}});sync()}
  mk();document.addEventListener("DOMContentLoaded",mk);setTimeout(mk,1500);setTimeout(mk,4000);})();
