const NEW350=["pno","bcs","aib","azl","blp","bsw","enp","gdc","hsh","ilt","ivs","lav","llt","lqm","mbl","olg","pec","pgt","rlc","sga","tsn","vcl","vlt","vvn","xuvqh22","yqt"];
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
  premium:["pno","mbl","bcs","lqm","vvn","pec","llt","aib","lav","hsh","blp","vcl","smn","ivs","ica","hop","ghv","xqbh1yg","rlc","vlt","yqt","pgt","snd","swp","enp","rvl","olg","ivy","swn","olv","gld","lav","brd","bbl","ilr","pls","bhy","uws","bgd","mbx","sgp","sgm","ilt","tsn","azl","gdc","sga","bsw"],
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
const SIG={pno:{price:350,dir:"maram-omar",name:"Pearl Noir",th:"maram-omar/ivory.webp"},lqm:{price:350,dir:"moon-nights",name:"Moonlit Pearls",th:"moon-nights/pearls.webp"},vvn:{dir:"velvet-vinyl",name:"Velvet Vinyl",th:"velvet-vinyl/cover.webp",price:350},pec:{price:350,dir:"pearl-eclat",name:"Pearl Éclat",th:"data:image/webp;base64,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"},llt:{price:350,dir:"lace-letter",name:"The Lace Letter",th:"lace-letter/closed.webp"},aib:{price:350,dir:"amore-in-bloom",name:"Amore in Bloom",th:"amore-in-bloom/cover.webp"},lav:{price:350,dir:"lavender-vows",name:"Lavender Vows",th:"lavender-vows/cover.webp"},hsh:{price:350,dir:"rose-keepsake",name:"Rose Keepsake",th:"rose-keepsake/0.webp"},rlc:{price:350,dir:"royal-lace",name:"Royal Lace",th:"custom/royal/f.webp"},bbl:{dir:"burgundy-bloom",name:"Burgundy Bloom",th:"home-t-bloom.webp"},ilr:{dir:"ivory-lace-royal",name:"Ivory Lace Royal",th:"home-t-ivoryroyal.webp"},
  pls:{dir:"pearl-silk",name:"Pearl & Silk",th:"home-t-pearl.webp"},bhy:{dir:"blue-hydrangea",name:"Blue Hydrangea",th:"home-t-hydrangea.webp"},
  uws:{dir:"unwritten-story",name:"The Unwritten Story",th:"home-t-unwritten.webp"},bgd:{dir:"blushing-garden",name:"Blushing Garden",th:"home-t-blush.webp"},
  vlt:{price:350,dir:"velvet-letter",name:"Velvet Letter",th:"velvet-letter/thumb.webp"},
  yqt:{price:350,dir:"yaqout",name:"Ruby Velvet",th:"yaqout/thumb.webp"},
  enp:{price:350,dir:"enchanted-palace",name:"Enchanted Palace",th:"enchanted-palace/thumb.webp"},
  pgt:{price:350,dir:"palace-gate",name:"Palace Gate",th:"palace-gate/thumb.webp"},
  snd:{dir:"sunset-doors",name:"Sunset Doors",th:"sunset-doors/thumb.webp"},
  swp:{dir:"swan-palace",name:"Swan Palace",th:"swan-palace/thumb.webp"},
  ica:{dir:"ivory-calla",name:"Ivory Calla",th:"ivory-calla/thumb.webp"},
  hop:{dir:"heart-of-pearl",name:"Heart of Pearl",th:"heart-of-pearl/start.jpg"},
  ghv:{dir:"golden-harvest",name:"Golden Harvest",th:"golden-harvest/thumb.webp"},
  rvl:{dir:"rose-veil",name:"Rose Veil",th:"rose-veil/4287.webp?v=6"},
  blp:{price:350,dir:"blush-promise",name:"Blush Promise",th:"blush-promise/closed.webp"},
  mbl:{price:350,dir:"midnight-blush",name:"Midnight Blush",th:"midnight-blush/b578.webp"},bcs:{price:350,dir:"blush-cosmos",name:"Blush Cosmos",th:"blush-cosmos/b578.webp"},
  vcl:{price:350,dir:"velvet-calla",name:"Velvet Calla",th:"velvet-calla/thumb.webp"},
  smn:{dir:"sage-moon",name:"Sage Moon",th:"sage-moon/thumb.webp?v=2"},   ivs:{price:350,dir:"ivory-sonata",name:"Ivory Sonata",th:"ivory-sonata/start.webp"},
  mbx:{price:399,dir:"music-box",name:"The Music Box",th:"music-box/thumb.webp?v=2"},
  sgp:{dir:"sage-peony",name:"Sage & Peony",th:"home-t-sage.webp"},
  sgm:{dir:"sage-meadow",name:"Sage Meadow",th:"home-t-meadow.webp"},
  ilt:{price:350,dir:"ivory-lantern",name:"Ivory Lantern",th:"home-t-lantern.webp"},
  tsn:{price:350,dir:"terracotta-sunset",name:"Terracotta Sunset",th:"home-t-terracotta.webp"},
  azl:{price:350,dir:"azure-lake",name:"Azure Lake",th:"home-t-azure.webp"},
  gdc:{price:350,dir:"golden-calla",name:"Golden Calla",th:"home-t-calla.webp"},
  sga:{price:350,dir:"sage-arch",name:"Sage Arch",th:"home-t-arch.webp"},
  bsw:{price:350,dir:"blush-swan",name:"Blush Swan",th:"home-t-swan.webp"},
  olg:{price:350,dir:"olive-grove",name:"Olive Grove",th:"home-t-olive.webp"},
  bdy:{dir:"birthday-balloons",name:"Balloon Party",th:"bday/t-balloons.webp"},
  bdn:{dir:"birthday-gold",name:"Golden Night",th:"bday/t-gold.webp"},
  sbg:{dir:"sebou-girl",name:"Little Bloom 🎀",th:"sebou/t-girl.webp"},
  ssg:{dir:"sebou-story-girl",name:"Sweet Story 🦋",th:"sebou/t-story-girl.webp"},
  ssb:{dir:"sebou-story-boy",name:"Sky Story 💙",th:"sebou/t-story-boy.webp"},
  sbb:{dir:"sebou-boy",name:"Little Sky 💙",th:"sebou/t-boy.webp"},
  rbw:{dir:"rabee-her",name:"Golden Spring 🌿",th:"rabee/t-her.webp"},
  rbm:{dir:"rabee-him",name:"Golden Prime ✨",th:"rabee/t-him.webp"}};
const SIG_PALS={lqm:[P("#c8cbd1","#333a46","#434654","#b39b77","#fffaf3","#392821","#b49b77","#705849")],vvn:[P("#eee8df","#352520","#392821","#b39b77","#fffaf3","#392821","#b49b77","#705849")],pec:[P("#f6e9dc","#6d1f2f","#4a0f1c","#d8b68a","#fffaf3","#3a1a20","#c9a463","#8a6b6f")],vlt:[P("#f6e9dc","#6d1f2f","#4a0f1c","#8a2c3f","#fbf4ea","#3a1a20","#c9a463","#8a6b6f")],enp:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],yqt:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],bbl:[P("#f3e3d2","#5b1424","#3f0d18","#8a2c3f","#f6ead9","#3a1a20","#c9a463","#8a6b6f")],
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
  aib:[P("#f4efe8","#ae8c79","#514334","#cb8e84","#fffcf5","#984f43","#bb9853","#788974")], lav:[P("#f1eae4","#ae8c99","#473843","#cdc0d2","#fffaf7","#694f61","#bb9853","#8b7683")], hsh:[P("#f3e4d2","#bb9582","#553128","#d7aba2","#fffdf8","#61402f","#90603e","#955d5c")],blp:[P("#faf5ec","#949c80","#474d33","#d7aba2","#fffdf8","#474d33","#90603e","#955d5c")],mbl:[P("#f7ecd9","#10213d","#e3a9b8","#baaad1","#fffaf3","#192741","#b08d57","#344670")],bcs:[P("#fbeef0","#b07a80","#fdcfd4","#a1b4a5","#fffaf8","#6e3b45","#d8a8a8","#7f9a86")],vcl:[P("#f1e8dc","#6c6d38","#4b1420","#c9a0a6","#fffaf3","#5a2a2e","#b08d57","#5f6b32")],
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
SIG_PALS.pno=SIG_PALS.vlt;Object.keys(SIG).forEach(k=>TPL[k]={name:SIG[k].name,opener:"ext",pals:SIG_PALS[k]});
/* designs made in the dashboard studio (folder custom/, key "x"+6): registered like a Signature design so the order, edit, preview and payment paths stay the same */
const CD_RE=/^x[a-z0-9]{6}$/;
function cdReg(k,info){if(!CD_RE.test(k||""))return false;info=info||{};const o=SIG[k]||{};SIG[k]={dir:"custom",name:info.name||o.name||"تصميم خاص",th:info.thumb||o.th||"",cd:1,price:o.price};if(k==="xuvqh22")SIG[k].th="cards/blush-garden.webp?v=1";/* same cover as the gallery */
  TPL[k]={name:SIG[k].name,opener:"ext",pals:SIG_PALS.vlt};if(info.category==="birthday"&&!BD_TPL.includes(k)){BD_TPL.push(k);KID_TPL.push(k)}if(!CFG.premium.includes(k))CFG.premium.push(k);return true}
const SIG_ALBUM=["pno","mbl","bcs","vvn","llt","aib","lav","hsh","smn","ivs","ica","hop","ghv","xqbh1yg","vlt","yqt","olg","bbl","ilr","bhy","bgd","sgm","ilt","tsn","azl","gdc","sga","bsw"];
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
["pno","mbl","bcs","lqm","vvn","pec","aib","lav","hsh","blp","vcl","smn","llt","ivs","ica","hop","ghv","xqbh1yg","rlc","vlt","yqt","pgt","snd","swp","enp","rvl","olg","bsw","sga","gdc","azl","tsn","ilt","sgm","mbx","sgp","bbl","ilr","pls","bhy","uws","bgd"].concat(Object.keys(TPL).filter(k=>!SIG[k]&&!HIDDEN_TPL.includes(k)),KID_TPL).forEach(k=>mkTpl(k));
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
  (state.tpl==="lqm"?[...["#f5f3ee","#c8d6e5","#8ea4bf","#6c7c93","#d9cfc7"],...DRESS]:DRESS).forEach(c=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.setAttribute("aria-pressed",state.dress.includes(c));b.setAttribute("aria-label","لون");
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
function dualLang(k){return ["pno","lqm","vlt","ghv","swp","rvl","bsw","rlc","bbl","xqbh1yg","olv"].includes(k)}
for(const k of ['program','dress']){let t=document.createElement('input');t.type='checkbox';t.hidden=true;t.id='h_pn_'+k;t.addEventListener('change',()=>save());document.body.append(t)}
function collect(){const o={tpl:state.tpl,pal:state.pal,music:state.music,dress:state.dress||[],photos:{hero:PH.hero||null,album:PH.album.slice()}};if(state.tpl==="mbx")o.photos={hero:null,album:[],box:lid?{...lid}:null};FIELDS.forEach(f=>o[f]=$(f).value.trim());if(edit.code&&edit.slug&&$("guestNameBox")&&!$("guestNameBox").hidden){const n=$("guestNameInput").value.trim().toLowerCase();if(n)o.guestName=n}if(o.tpl!=="llt"||!o.rsvpNote)delete o.rsvpNote;if(state.tpl==="xqbh1yg"&&(!edit.slug||edit.laceVersion===6))o.laceVersion=6;o.hide=HIDE_KEYS.filter(k=>(state.tpl==="olv"||!OL_KEYS.includes(k))&&!$("h_"+k).checked);if(o.tpl==="pno")o.pnSections=["program","dress"].filter(k=>$("h_pn_"+k).checked);o.surprise=$("surp").checked;const sel=$("invLang");o.invLang=sel.value||"ar";if(sel.dataset.manual==="1"&&sel.value!=="auto")o.langChosen=true;if(state.sepN!=null)o.sepN=state.sepN;if(state.sepS!=null)o.sepS=state.sepS;o.edv=1;
if(dualLang(o.tpl)){
o.langAuto=sel.value==="auto";const names=o.bride+" "+o.groom;
if(o.langAuto)o.invLang=/[ء-ي]/.test(names)?"ar":/[a-z]/i.test(names)||o.brideEn&&o.groomEn?"en":document.documentElement.lang==="en"?"en":"ar";
if(o.invLang==="en"&&o.intro.trim()===$("intro").defaultValue.trim()&&/^بكل الحب والفرح/.test(o.intro))o.intro="";
}if(state.look&&(Object.keys(state.look.t||{}).length||Object.keys(state.look.s||{}).length||Object.keys(state.look.b||{}).length||Object.keys(state.look.h||{}).length||(state.look.hs||[]).length||(state.look.add||[]).length||Object.keys(state.look.te||{}).length||(state.look.af||[]).length||(state.look.ord||[]).length))o.look=state.look;return o;}
function fill(o){for(const k of ["program","dress"])$("h_pn_"+k).checked=!!o.pnSections?.includes(k);if(o._needsDetails){FIELDS.forEach(k=>{const f=$(k);f.value=f.defaultValue??(f.options?.[0]?.value||"")});o={...o,music:"design",photos:{hero:null,album:[]}};customFile=null;customUrl=null;}setLid(o.tpl==="mbx"?o.photos?.box:null);state.sepN=o.sepN!=null?o.sepN:null;state.sepS=o.sepS!=null?o.sepS:null;try{window.__fhSepSync&&__fhSepSync()}catch(e){}FIELDS.forEach(f=>{if(o[f]!=null)$(f).value=o[f];else if(f==="rsvpNote")$(f).value="";});HIDE_KEYS.forEach(k=>{$("h_"+k).checked=!(o.hide||[]).includes(k)});$("surp").checked=!!o.surprise;$("invLang").dataset.manual=o.langChosen?"1":"";if(o.invLang){$("invLang").value=o.langAuto?"auto":o.invLang;$("invLang").dataset.set="1"}cdReg(o.tpl);if(TPL[o.tpl]){state.tpl=o.tpl;state.pal=o.pal||0;}if(o.music)state.music=o.music;state.dress=o.dress||[];state.look=o.look||null;if(o.photos){PH.hero=o.photos.hero||null;PH.album=(o.photos.album||[]).slice(0,o.tpl==="mbl"?5:4);drawPhotos();}}
function save(){if(window.FhDrafts?.pending)return;try{typeof autoServerSave==="function"&&autoServerSave()}catch(e){}try{const o=collect();if(o.tpl==="mbx"){if(!/^https:/.test(o.photos.box?.src||""))o.photos.box=null}else o.photos={hero:/^http/.test(PH.hero||"")?PH.hero:null,album:PH.album.filter(u=>/^http/.test(u))};if(window.FhDrafts)FhDrafts.save(o);else localStorage.setItem("da3wati2",JSON.stringify(o))}catch(e){}}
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
var lunarOriginals=new Map();
function lunarTools(){
 let root=$("lunarTools");
 if(!root){root=document.createElement("div");root.id="lunarTools";root.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin:10px auto";$("bAlbPrev").after(root)}
 root.replaceChildren();root.style.display=state.tpl==="lqm"?"flex":"none";if(state.tpl!=="lqm")return;
 [PH.hero,...PH.album].forEach((src,i)=>{if(!src)return;
 const b=document.createElement("button");b.type="button";b.textContent=i?"ظبّطي صورة "+i:"ظبّطي الصورة الرئيسية";b.style.cssText="border:1px solid #b5c2d1;background:#eef3f8;color:#25364b;border-radius:18px;padding:9px;font:inherit;cursor:pointer";b.onclick=e=>{e.preventDefault();e.stopPropagation();lunarEdit(src,i)};root.append(b)})
}
function lunarEdit(src,i){
 const old=lunarOriginals.get(src),original=old?.original||src,dlg=document.createElement("dialog");
 dlg.dir="rtl";dlg.style.cssText="position:fixed;inset:0;margin:auto;width:min(92vw,400px);max-height:94dvh;overflow:auto;padding:16px;border:0;border-radius:20px;background:#f8f5ef;color:#24384c;text-align:center;box-shadow:0 0 0 100vmax #162333aa;z-index:2147483647";
 dlg.innerHTML='<strong>اسحبي الصورة جوّه البرواز</strong><canvas width="715" height="1100" style="display:block;width:min(100%,32dvh);height:auto;touch-action:none;cursor:grab;margin:12px auto;outline:3px double #bd9d6c"></canvas><label>حجم الصورة<input dir="ltr" type="range" min="100" max="400" step="1" style="display:block;width:100%;margin:10px auto;accent-color:#35526b"></label><div><button type="button">الصورة كاملة</button><button type="button">إلغاء</button><button type="button">حفظ</button></div>';
 document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();
 const c=dlg.querySelector("canvas"),ctx=c.getContext("2d"),zoom=dlg.querySelector("input"),[reset,cancel,ok]=dlg.querySelectorAll("button"),im=new Image();
 for(const b of [reset,cancel,ok])b.style.cssText="padding:9px 13px;margin:4px;border:0;border-radius:20px;font:inherit;background:#e5e9ec;color:#25354a;cursor:pointer";ok.style.background="#305244";ok.style.color="white";ok.disabled=true;cancel.onclick=()=>dlg.close();
 let x=old?.x||0,y=old?.y||0,drag;zoom.value=old?.z||100;
 function paint(){if(!im.naturalWidth)return;let k=Math.min(c.width/im.width,c.height/im.height)*zoom.value/100,w=im.width*k,h=im.height*k;
 const lim=(v,m)=>Math.max(-m,Math.min(v,m));x=lim(x,Math.abs(w-c.width)/2);y=lim(y,Math.abs(h-c.height)/2);
 ctx.fillStyle="#faf6ef";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,(c.width-w)/2+x,(c.height-h)/2+y,w,h)}
 zoom.oninput=paint;reset.onclick=()=>{zoom.value=100;x=y=0;paint()};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y,e.pointerId]};
 c.onpointermove=e=>{if(!drag||drag[4]!==e.pointerId)return;let m=c.width/c.getBoundingClientRect().width;x=drag[2]+(e.clientX-drag[0])*m;y=drag[3]+(e.clientY-drag[1])*m;paint()};c.onlostpointercapture=()=>drag=null;
 im.onload=()=>{paint();ok.disabled=false};im.onerror=()=>{dlg.close();toast("تعذّر فتح الصورة، ارفعيها من جهازك")};if(/^https?:/.test(original))im.crossOrigin="anonymous";im.src=original;
 ok.onclick=()=>{try{let value=+zoom.value===100&&!x&&!y?original:c.toDataURL("image/jpeg",.94);if(value!==original)lunarOriginals.set(value,{original,x,y,z:zoom.value});if(i)PH.album[i-1]=value;else PH.hero=value;dlg.close();drawPhotos();save()}catch{toast("تعذّر حفظ الصورة، ارفعيها من جهازك")}}
}
function vinylPhotosUI(){
 lunarTools();
 const label=$("lHero"),box=$("bHeroLbl");if(!label||!box)return;
 let clear=$("vvnClear");
 if(["lqm","vvn","pno"].includes(state.tpl)){
 if(!clear){clear=document.createElement("button");clear.type="button";clear.id="vvnClear";clear.textContent="حذف الصورة الرئيسية";clear.style.cssText="margin:8px 0;border:0;background:transparent;color:#854437;text-decoration:underline";box.after(clear);clear.onclick=()=>{PH.hero=null;$("bHeroIn").value="";$("bHeroPrev").removeAttribute("src");drawPhotos();save()}}
 label.textContent="الصورة الرئيسية للكارت الكبير (اختياري)";
 $("lAlb").textContent="الألبوم لحد ٤ صور. أول صورة فيه للكارت الصغير. لو اخترتي صورة واحدة هتظهر في الكارتين. تقدري تسيبي الكل فاضي لدعوة من غير صور.";
 }
 if(state.tpl==="lqm"){label.textContent="أول صورة في الألبوم (اختياري)";$("lAlb").textContent="ضيفي لحد ٤ صور كمان. السهم بيقدّم الصورة، و× بيحذفها. لو ما ضفتيش صور الألبوم مش هيظهر."}
 if(state.tpl==="pno"){label.textContent="صورة الغلاف";$("lAlb").textContent="أول صورة للخدش وآخر صورة للختام. لو رفعتي صورة واحدة هتظهر في الاتنين."}
 if(clear)clear.hidden=!["vvn","lqm","pno"].includes(state.tpl)||!PH.hero
}
function drawPhotos(){
 vinylPhotosUI();
  if(PH.hero){$("bHeroPrev").src=PH.hero;$("bHeroPrev").hidden=false;$("bHeroTxt").textContent="✔ اضغطي لو عايزة تغيّريها";}else{$("bHeroPrev").hidden=true;$("bHeroTxt").textContent="📷 اختاري صورة لكم";}
  if(state.tpl==="hsh"){$("bHeroTxt").textContent=PH.hero?"تغيير الصورة أو الفيديو":"اختاري صورة أو فيديو للبرواز";if(/\.(mp4|mov|webm)$/i.test(PH.hero||"")){$("bHeroPrev").hidden=true;$("bHeroTxt").textContent="✓ تم رفع الفيديو · اضغطي للتغيير"}}const g=$("bAlbPrev");g.innerHTML="";PH.album.forEach((u,i)=>{const d=document.createElement("div");d.style.backgroundImage=`url("${u}")`;const x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","امسحي");x.onclick=e=>{e.preventDefault();PH.album.splice(i,1);drawPhotos();if(["vvn","lqm"].includes(state.tpl))save();};d.appendChild(x);if(["hsh","lqm"].includes(state.tpl)&&i){const b=document.createElement("button");b.type="button";b.style.cssText="bottom:0;top:auto;left:0;right:auto";b.textContent="↗";b.title="نقل الصورة للأمام";b.onclick=()=>{[PH.album[i],PH.album[i-1]]=[PH.album[i-1],PH.album[i]];drawPhotos();save()};d.append(b)}g.appendChild(d);});
  $("bAlbTxt").textContent=PH.album.length?`✔ ${PH.album.length} صور (اضغطي لإضافة المزيد)`:"🖼️ اختاري الصور";}
function shrinkPhoto(f,m){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  const sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.8));};im.src=r.result;};r.readAsDataURL(f);});}
$("bHeroIn").onchange=async e=>{const f=e.target.files[0];if(!f)return;$("bHeroTxt").textContent="بتتجهز…";if(state.tpl==="hsh"&&f.type.startsWith("video/")){e.target.value="";if(f.size>20*1024*1024){drawPhotos();return toast("اختاري فيديو أقل من ٢٠ ميجابايت")}if(!confirm("هيتم رفع الفيديو على رابط متاح للي معاه الرابط. متابعة؟"))return drawPhotos();try{let url=await lookUpload(f,f.type);if(state.tpl==="hsh"){PH.hero=url;save()}}catch{toast("تعذر رفع الفيديو، جربي MP4 أصغر")};drawPhotos();return}try{PH.hero=await shrinkPhoto(f,1400);}catch(err){toast("الصورة دي مش شغالة، جربي واحدة تانية");}drawPhotos();e.target.value="";};
$("bAlbIn").onchange=async e=>{const fs=[...e.target.files].slice(0,(/^(mbl|bcs)$/.test(state.tpl)?5:4)-PH.album.length);if(!fs.length){toast(/^(mbl|bcs)$/.test(state.tpl)?"الألبوم بياخد ٥ صور بس":"الألبوم بياخد ٤ صور بس");return;}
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
    ov.querySelector("iframe").src=(o.tpl==="xqbh1yg"&&o.laceVersion===6?"custom/lace-veil-v6.html?v=white11":SIG[o.tpl].dir+"/index.html"+(o.tpl==="pno"?"?v=pnflow5":""))+"#k=preview"+languagePart;ov.classList.add("on");document.body.style.overflow="hidden";return;}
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
  if(edit.needsDetails&&(!collect().groom||!collect().date||!collect().venue||!collect().time))return{ok:false,msg:"كمّلي بيانات المناسبة الأول"};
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
let fastOrder=false,receiptData=null,useCode=false,receiptSeq=0;
function setMode(code){useCode=code;resetReminder();if($("cartSummary"))checkoutSummary(collect());$("orderBox").hidden=code;$("codeBox").hidden=!code;
  $("saveBtn").textContent=edit.code?"حفظ التعديلات 💾":(code?"تفعيل ونشر الدعوة 💌":"تأكيد الطلب");}
$("haveCode").onclick=()=>setMode(true);$("noCode").onclick=()=>{setMode(false);if(!edit.code&&!PREP.tok)px("InitiateCheckout",evData(collect()),{once:"ic:"+state.tpl})};
/* outside Egypt: the abroad price (charged in EGP) */
if(window.FG&&FG.abroad){CFG.price=FG.label("basic");CFG.pricePremium=FG.label("premium");}
function priceOf(o){if(o.tpl==="ssg"||o.tpl==="ssb")return window.FG&&FG.abroad?FG.label("sebouStory"):"١٩٩ جنيه";if(isRb(o.tpl))return window.FG&&FG.abroad?FG.label("milestone"):"٢٤٩ جنيه";if(isKid(o.tpl))return window.FG&&FG.abroad?FG.label("birthday"):"١٤٩ جنيه";const cp=SIG[o.tpl]&&SIG[o.tpl].price;if(cp&&!(window.FG&&FG.abroad))return String(cp).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d])+" جنيه";/* a catalog design shows the price set for it in the admin */
  if(!(window.FG&&FG.abroad)&&NEW350.includes(o.tpl))return "٣٥٠ جنيه";/* Salma 29 Dec: new designs are 350, same list as the home cards */
  return CFG.premium.includes(o.tpl)?CFG.pricePremium:CFG.price;}
$("linkBtn").onclick=()=>checkoutStart(false);
function checkoutStart(direct){
 if($("saveBtn").disabled)return;
 const o=collect();
 if(direct&&(edit.code||PREP.tok||PREP.staff))return;
 fastOrder=direct;
 $("getMdl").classList.toggle("fastOrder",direct);
 if(!direct){
  if(!o.groom||(!o.bride&&!/اختياري/.test(($("lBride")||{}).textContent||""))){toast("اكتبي اسم العريس والعروسة الأول");return;}
  if(!o.date){toast("اختاري تاريخ المناسبة الأول 📅");$("date").scrollIntoView({behavior:"smooth",block:"center"});return;}
  }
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
  else{$("slugWrap").hidden=false;$("getSub").textContent="الخطوة ٣ من ٣ · اكتبي بياناتك وحوّلي بإحدى الطريقتين وارفعي الإيصال.";setMode(false);restoreCheckout(o);leadGate();checkoutSummary(o);if(direct){
 if(!/^invite-[a-f0-9]{12}$/.test($("slugIn").value)){$("slugIn").value="";leadGate()}
 $("slugWrap").hidden=true;
 $("getMdlT").textContent="تأكيد طلب دعوتك 💌";
 $("getSub").textContent="دعوتك بأساميكم محفوظة ✓ حوّلي المبلغ وارفعي صورة التحويل، ودعوتك هتتفعّل في دقايق بس.";
 $("saveBtn").textContent="تأكيد الطلب 💌";
 $("summaryNames").textContent="بتتفعّل في دقايق بعد التحويل، وتقدري تعدّلي فيها براحتك";
 $("summaryDate").textContent="";
 }else save();}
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
 box.clearSave?.();box.hidden=!reminderAllowed();box.open=false;
 $("reminderConsent").checked=false;$("reminderNote").textContent="";
}
contact.addEventListener("input",resetReminder);
function saveOptions(prefix){
 return '<div style="font-size:14px;line-height:1.7;text-align:right;padding:10px 0">لو كتبتي رقمك وضغطتي حفظ، فرحتنا هتحفظه مع مسودة دعوتك. <a target="_blank" rel="noopener" href="/privacy.html">الخصوصية</a>'+
 '<label style="display:flex;gap:7px;align-items:start"><input style="width:auto;flex:none" type="checkbox" autocomplete="off" id="'+prefix+'Consent"><span>فكّريني مرة واحدة على واتساب لو ماكمّلتش. رابط الدعوة بيسمح بالتعديل.</span></label>'+
 '<label style="display:flex;gap:7px;align-items:start"><input style="width:auto;flex:none" type="checkbox" autocomplete="off" id="'+prefix+'Ads"><span>أوافق على مشاركة حدث الحفظ مع Meta لقياس الإعلانات وإعادة الاستهداف.</span></label>'+
 '<button type="button" class="btn ghost" id="'+prefix+'Go">احفظي دعوتي</button> <button type="button" class="editcode" id="'+prefix+'Skip">تخطّي</button><div id="'+prefix+'Note" role="status"></div></div>'
}
function wireSave(box,prefix,field,editor){
 const get=k=>$(prefix+k),b=get("Go"),check=get("Consent"),ads=get("Ads"),note=get("Note"),skip=get("Skip");
 let revision=0;
 function reset(){revision++;check.checked=ads.checked=false;note.textContent=""}
 box.clearSave=reset;
 field.addEventListener("input",reset);
 skip.onclick=()=>{reset();if(editor)field.value="";box.open=false};
 b.onclick=async()=>{
  if(b.disabled||!reminderAllowed())return;
  const ph=leadNorm(field.value),notify=check.checked,measure=ads.checked,rev=revision;
  if(!ph&&!field.value.trim()&&editor&&!notify&&!measure){saveDraftUi();return}
  if(!/^01[0125]\d{8}$/.test(ph)){note.textContent="اكتبي رقم واتساب مصري صحيح أو اختاري تخطّي.";return}
  if(/[?&](test|qa|e2e)=/.test(location.search)){note.textContent="تجربة فقط، ما اتسجلش رقم.";return}
  const o=collect(),stamp="fh.remind:"+o.tpl+":"+ph;
  if(!o.tpl){note.textContent="اختاري التصميم الأول";return}
  try{if(notify&&Date.now()-Number(sessionStorage.getItem(stamp))<86400000){note.textContent="طلبتي التذكير بالفعل. تقدري تحفظي من غير تذكير جديد.";return}}catch{}
  const valid=()=>revision===rev&&reminderAllowed()&&leadNorm(field.value)===ph&&state.tpl===o.tpl&&(editor||(!$("getForm").hidden&&$("getMdl").classList.contains("open")));
  b.disabled=ads.disabled=check.disabled=true;note.textContent="بنحفظ دعوتك…";
  let saved,stored=false;
  try{
   saved=await saveDraft(true);
   if(!valid()||!/^[A-Za-z0-9_-]{16,40}$/.test(saved.token||""))throw Error();
   const vid=window.farhetnaVid?.()||null;
   const row=await SB.rpc("save_pay_lead",{p_phone:ph,p_tpl:o.tpl,p_link:saved.link,p_vid:vid});
   if(row.error||row.data===false||row.data?.ok===false)throw Error();
   stored=true;if(!valid())return;
   if(measure)try{window.farhetnaTrack?.("InvitationSaved",{content_ids:[o.tpl],stage:editor?"editor":"checkout"},{once:"save:"+o.tpl})}catch{}
   if(notify){
    const r=await SB.rpc("request_help",{p:{phone:ph,name:"",msg:"طلب تذكير واحد على واتساب لاستكمال الدعوة",consent:true,consent_text:check.labels[0].textContent.trim(),vid,tpl:o.tpl,step:"pay",price:egpOf(o),kind:"pay",draft:saved.token}});
    if(r.error||r.data===false||r.data?.ok===false)throw Error();
    try{sessionStorage.setItem(stamp,String(Date.now()))}catch{}
   }
   if(valid())note.textContent=notify?"اتحفظت وطلبنا لك تذكير واحد.":"اتحفظت من غير طلب تذكير.";
  }catch{if(valid())note.textContent=stored?"اتحفظت، بس ماقدرناش نأكد التذكير.":saved?"اتحفظت المسودة بس، ماقدرناش نأكد حفظ الرقم.":"تعذّر الحفظ. جرّبي تاني أو كمّلي عادي."}
  finally{
   b.disabled=ads.disabled=check.disabled=false;
   if(valid()&&saved?.token){check.checked=ads.checked=false;
    const copy=document.createElement("button");copy.type="button";copy.className="editcode";copy.textContent="انسخي رابط الاستكمال الخاص";
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(saved.link);copy.textContent="تم النسخ"}catch{prompt("انسخي الرابط الخاص",saved.link)}};note.append(document.createElement("br"),copy)}
  }
 }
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
 const early=!!(fastOrder&&orderNo&&!PREP.tok);
 const done=$("getDone");
 done.classList.toggle("fastResult",early);
 $("fastInfo")?.remove();
 if(early){
 edit.needsDetails=true;
 const note=document.createElement("div");note.id="fastInfo";
 note.innerHTML="<h3>طلبك وصل 🤍</h3><p>احتفظي بكود التعديل. بعد مراجعة التحويل والتفعيل، افتحي الاستوديو بالكود وكمّلي بياناتك قبل مشاركة الدعوة.</p>";
 done.prepend(note);
 const resume=document.createElement("a");resume.className="btn primary";resume.textContent="فتح الاستوديو بالكود بعد التفعيل";resume.href=CFG.site+"studio.html#e="+encodeURIComponent(code);
 note.append(resume);
 }
 fastOrder=false;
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
  if(early){
 $("privWa").href="https://wa.me/?text="+encodeURIComponent("كود تعديل دعوتي الخاص من فرحتنا "+code+"\n"+CFG.site+"studio.html#e="+code);
 }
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
    if(!fastOrder&&$("nameIn").value.trim().length<2){err.textContent="اكتبي اسمك";$("nameIn").focus();return;}
    const ph=$("phoneIn").value.replace(/\D/g,"");if(ph.length<10){err.textContent="اكتبي رقم موبايلك";return;}}
  else if(code.length<6){err.textContent="اكتبي كود التفعيل";return;}
  btn.disabled=true;const old=btn.textContent;btn.textContent="بيتحفظ…";
  try{
    if(viaOrder){
      stage("OrderSubmit");
      if(!fastOrder){await uploadSong(slug);await uploadPhotos(slug)}
      const customer=fastOrder?"شراء قبل التخصيص":$("nameIn").value.trim();
      const args={p_slug:slug,p_data:fastOrder?payload({tpl:o.tpl,_needsDetails:true}):payload(collect()),p_receipt:receiptData,p_phone:$("phoneIn").value.trim(),p_price:priceOf(o)};
      let r=await SB.rpc("create_order",Object.assign({p_name:customer},args));
      for(let t=0;t<2&&r.error&&/fetch|network|load failed|timeout|aborted/i.test((r.error.message||"")+" "+(r.error.details||""));t++){await new Promise(z=>setTimeout(z,2500));r=await SB.rpc("create_order",Object.assign({p_name:customer},args));if(r.error&&/slug_taken/.test(r.error.message||"")){try{sessionStorage.setItem("farhetna_try",slug)}catch(x){}}}
      if(r.error&&(r.error.code==="PGRST202"||/function|p_name/i.test(r.error.message||"")))r=await SB.rpc("create_order",args); // older database without the name field
      if(r.error)throw r.error;
      edit.laceVersion=state.tpl==="xqbh1yg"?6:null;edit.code=r.data.code;edit.slug=r.data.slug;receiptData=null;
      showDone(r.data.slug,r.data.code,r.data.order);px("Lead",evData(o),{eventID:"lead-"+r.data.slug,once:"lead:"+r.data.slug});if(window.farhetnaNewAttempt)farhetnaNewAttempt();
    }else{
      const chk=await SB.rpc("check_code",{p_code:code,p_slug:slug});
      if(chk.error)throw chk.error;
      const r=chk.data||"";
      if(r==="bad_code"||r==="bad_slug"||r==="slug_taken")throw new Error(r);
      if(r.startsWith("edit:")&&!edit.code){const old=await SB.rpc("load_by_code",{p_code:code});if(old.error||!old.data?.data||old.data.data.tpl==="agift")throw Error("bad_code")}const finalSlug=r.startsWith("edit:")?r.slice(5):slug;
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
function prepLoad(d){edit.needsDetails=!!d._needsDetails;edit.laceVersion=d.laceVersion;fill(d);edit.src=null;edit.songUrl=d.songUrl||null;if(edit.songUrl){try{customUrl=edit.songUrl;$("upName").textContent="✔ الأغنية محفوظة"}catch(e){}}drawBuilder();}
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
function pearlLinkFields(o){
 const d={tpl:"pec",photos:{hero:null,album:[]},invLang:o.invLang==="en"?"en":"ar",langChosen:true,music:/^[a-z0-9]{1,24}$/.test(o.music)&&o.music!=="custom"?o.music:"design",hide:Array.isArray(o.hide)?o.hide.filter(x=>HIDE_KEYS.includes(x)):[]};
 const fields=["groom","bride","kind","intro","date","time","venue","addr","map","notes","mono","closing","brideEn","groomEn","venueEn"];
 FIELDS.forEach(k=>{d[k]=fields.includes(k)&&typeof o[k]==="string"?o[k].replace(/[<>]/g,"").slice(0,1000):""});d.bism="on";if(!/^https?:\/\//i.test(d.map))d.map="";
 return d
}
function pearlLink(){
 const d=pearlLinkFields(collect());
 const token=btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 const link=location.origin+location.pathname+"#pearl="+token;
 const b=prepBox('<b>لينك تعديل للعروسة</b><p>اللينك فيه نسخة من الأسامي والموعد والمكان والنصوص واللغة ومزيكا الموقع. أي حد معاه اللينك يقدر يشوفها ويعدّل نسخته. ابعتيه للعروسة بس.</p><small>مش بيشمل الملفات المرفوعة أو التعديلات من جوّه المعاينة أو رقم واتساب. تعديل النسخة مش هيغيّر دعوة منشورة.</small><textarea dir="ltr" readonly style="width:100%;height:56px;margin:10px 0"></textarea><button type="button" class="btn primary">انسخي لينك التعديل</button><button type="button" class="editcode">قفل</button>');
 b.style.zIndex="2147483646";b.firstElementChild.style.maxHeight="90svh";b.firstElementChild.style.overflow="auto";const ta=b.querySelector("textarea");ta.value=link;
 const [copy,close]=b.querySelectorAll("button");copy.onclick=async()=>{try{await navigator.clipboard.writeText(link);copy.textContent="اتنسخ ✓"}catch{ta.focus();ta.select()}};close.onclick=()=>b.remove()
}
if(/^#pearl=[a-zA-Z0-9_-]{1,24000}$/.test(location.hash))window.addEventListener("load",()=>{try{
 const d=pearlLinkFields(JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(7).replace(/-/g,"+").replace(/_/g,"/"))))));
 const b=prepBox('<b>Pearl Éclat</b><p>تفتحي نسخة التعديل مكان البيانات الحالية في الاستوديو على الجهاز ده؟</p><button type="button" class="btn primary">افتحي نسخة التعديل</button><button type="button" class="editcode">رجوع</button>');
 b.style.zIndex="2147483646";let [yes,no]=b.querySelectorAll("button");no.onclick=()=>b.remove();yes.onclick=()=>{b.remove();dTok("");history.replaceState(null,"",location.pathname+"#t=pec");prepLoad(d);save();toast("اتفتحت النسخة، تقدري تعدّليها دلوقتي")};
 }catch{toast("لينك التعديل مش كامل")}}, {once:true});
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

/* Salma 1 Jan 2027: after the bride sees her invitation, offer (once) to keep it on the server with her WhatsApp number.
   Reminder consent is a separate box, unticked. "Saved" shows only after the server answers. After that, her edits go to the server by themselves. */
function savePromptSeen(t){try{return !!localStorage.getItem("fh.sp."+t)}catch(e){return false}}
function savePromptMark(t){try{localStorage.setItem("fh.sp."+t,String(Date.now()))}catch(e){}}
function savePrompt(){const o=collect();if(!o.tpl||!reminderAllowed()||dTok()||savePromptSeen(o.tpl)||$("prepMsg"))return;savePromptMark(o.tpl);
 const b=prepBox('<b style="font-size:19px;display:block;margin-bottom:4px">تحبي نحفظ دعوتك عشان ترجعي تكمّليها في أي وقت؟ 🤍</b>'
  +'<label for="spPh" style="display:block;text-align:right;font-size:14px;font-weight:700;margin-top:12px;color:#6b2435">رقم الواتساب</label><input id="spPh" type="tel" inputmode="numeric" dir="ltr" autocomplete="tel" placeholder="01xxxxxxxxx" style="width:100%;margin:6px 0 10px;padding:13px;border-radius:14px;border:1.5px solid #e4d4ca;font-size:17px;text-align:center;background:#fff">'
  +'<label style="display:flex;gap:8px;align-items:flex-start;text-align:right;font-size:14px;color:#6b4a50;line-height:1.6;cursor:pointer"><input id="spRm" type="checkbox" style="width:20px;height:20px;margin-top:2px;flex:none;accent-color:#6b2435"><span>ابعتولي تذكير واحد على الواتساب لو ماكمّلتش</span></label>'
  +'<p id="spNote" style="min-height:22px;font-size:14px;color:#a5525e;margin:8px 0 0"></p>'
  +'<button type="button" class="btn primary" id="spGo" style="width:100%;margin-top:6px">احفظي وكمّلي</button>'
  +'<button type="button" class="editcode" id="spNo" style="margin:10px auto 0;font-size:14px">تخطّي</button>');
 b.style.zIndex="2147483645";const box=b.firstElementChild;box.style.maxHeight="90svh";box.style.overflow="auto";
 const ph=$("spPh"),rm=$("spRm"),note=$("spNote"),go=$("spGo");
 $("spNo").onclick=()=>b.remove();b.onclick=e=>{if(e.target===b)b.remove()};
 go.onclick=async()=>{const n=leadNorm(ph.value);
  if(ph.value.trim()&&!/^01[0125]\d{8}$/.test(n)){note.textContent="اكتبي رقم واتساب مصري صحيح، أو سيبيه فاضي";return}
  if(rm.checked&&!n){note.textContent="اكتبي رقمك عشان نقدر نفكّرك";return}
  if(/[?&](test|qa|e2e)=/.test(location.search)&&n){note.textContent="تجربة فقط، ما اتسجلش رقم.";return}
  go.disabled=true;note.style.color="#6b4a50";note.textContent="⏳ بنحفظ دعوتك…";
  let saved;
  try{saved=await saveDraft();}catch(e){go.disabled=false;note.style.color="#a5525e";note.textContent="ماتحفظتش 😕 جربي تاني";return}
  let extra="";
  if(n){try{const vid=window.farhetnaVid?.()||null;const row=await SB.rpc("save_pay_lead",{p_phone:n,p_tpl:o.tpl,p_link:saved.link,p_vid:vid});if(row.error||row.data===false||row.data?.ok===false)throw Error();
    if(rm.checked){const r=await SB.rpc("request_help",{p:{phone:n,name:"",msg:"طلب تذكير واحد على واتساب لاستكمال الدعوة",consent:true,consent_text:rm.nextElementSibling.textContent.trim(),vid,tpl:o.tpl,step:"preview",price:egpOf(o),kind:"pay",draft:saved.token}});if(r.error||r.data===false||r.data?.ok===false)throw Error();extra="وهنفكّرك مرة واحدة على الواتساب."}}
   catch(e){extra="(الرقم ماتحفظش، بس دعوتك محفوظة.)"}}
  const wa=n?"https://wa.me/2"+n+"?text="+encodeURIComponent("لينك دعوتي من فرحتنا 🤍\n"+saved.link):"";
  box.innerHTML='<b style="font-size:19px">✓ دعوتك اتحفظت</b><p style="font-size:14.5px;color:#6b4a50;margin:6px 0 10px">تقدري ترجعي تكمّليها من اللينك ده من أي موبايل، لحد ٦٠ يوم. '+extra+'</p>'
   +'<div dir="ltr" style="padding:10px;border-radius:12px;background:#f6ede8;font-size:12.5px;word-break:break-all">'+saved.link.replace(/[<>&"]/g,"")+'</div>'
   +(wa?'<a class="btn primary" href="'+wa+'" target="_blank" rel="noopener" style="display:block;width:100%;margin-top:12px;text-decoration:none">ابعتي اللينك لنفسك على الواتساب</a>':'')
   +'<button type="button" class="btn'+(wa?'':' primary')+'" id="spCp" style="width:100%;margin-top:10px">📋 انسخي اللينك</button><button type="button" class="editcode" id="spOk" style="margin:10px auto 0">كمّلي</button>';
  $("spCp").onclick=async e=>{try{await navigator.clipboard.writeText(saved.link);e.target.textContent="اتنسخ ✓"}catch(_){}};$("spOk").onclick=()=>b.remove();
 };
}
window.farhetnaSavePrompt=savePrompt;
/* once she has a server copy, her later changes go there quietly too (not for edit codes, staff tools or a new song file) */
let __autoSv=0;function autoServerSave(){if(!dTok()||edit.code||!reminderAllowed())return;const o=collect();if(o.music==="custom"&&customFile)return;
 clearTimeout(__autoSv);__autoSv=setTimeout(()=>{saveDraft().catch(()=>{})},8000)}
/* a quiet "save and continue later" line at the end of the design steps (not for guests, staff tools or payment links) */
(function(){const h=location.hash;if(/[#&](s|i|e|k)=|[#&]prep\b/.test(h))return;
  const b=$("builder");if(!b)return;const p=document.createElement("p");p.id="draftLine";p.style.cssText="text-align:center;margin:14px 0 6px;font-size:14px";
  p.innerHTML='<button type="button" class="editcode" style="margin:0 auto">💾 احفظي دعوتك وكمّليها بعدين من أي جهاز</button>';p.querySelector("button").onclick=saveDraftUi;b.appendChild(p);
 if(!reminderAllowed())return;
 const box=document.createElement("details");box.style.cssText="background:#fffaf5;border:1px solid #e4d4ca;border-radius:16px;padding:12px;color:#692338";
 box.innerHTML='<summary style="cursor:pointer">احفظي دعوتك وكمّلي وقت ما تحبي (اختياري)</summary><label>رقم واتساب (اختياري)<input type="tel" dir="ltr" autocomplete="tel" placeholder="01xxxxxxxxx" style="width:100%;font-size:16px;padding:10px" id="draftPhone"></label>'+saveOptions("draftSave");
 p.replaceChildren(box);wireSave(box,"draftSave",$("draftPhone"),true);
})();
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
    const d=r.data.data||{};if(d.tpl==="agift"){sessionStorage.setItem("fhGiftEdit",code);location.assign("/gift/#create");return}edit.laceVersion=d.laceVersion;fill(d);edit.src=d._src||null;edit.code=code;edit.slug=r.data.slug;showLinkEditor(d);edit.songUrl=d.songUrl||null;$("gpBox").hidden=false;$("gpBtn").hidden=$("gpWrap").hidden=!["ivy","sgm"].includes(d.tpl);$("vcBtn").hidden=$("vcWrap").hidden=d.tpl!=="sgm";["gpWrap","rsWrap","vcWrap"].forEach(id=>{$(id).innerHTML="";delete $(id).dataset.open;});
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
      if(d._pending||d._needsDetails){ld.innerHTML="💌<div>الدعوة قيد التجهيز</div><small>هتكون جاهزة خلال وقت قصير، جرّب تفتحها تاني بعد شوية 🤍</small>";return;}if(d.tpl==="agift"){location.replace("/gift/#s="+sm[1].toLowerCase());return}if(d.songUrl)customUrl=d.songUrl;INV_SLUG=sm[1].toLowerCase();if(!SIG[d.tpl])ld.remove();showInvite(d,false);}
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
  let lunarTip=$("lunarTip");if(!lunarTip){lunarTip=document.createElement("small");lunarTip.id="lunarTip";lunarTip.textContent="اكتبي كل فقرة في سطر. للغتين افصلي بينهما بعلامة | مثل ٧ م استقبال | 7 PM Welcome. ينفع كمان في المقدمة والختام والعنوان.";$("program").after(lunarTip)}lunarTip.hidden=state.tpl!=="lqm";
  const POEM=["royal"],CLOSE=["lqm","vvn","pec","llt","blp","smn","royal","bab","fyk","sga","bsw","pgt","snd","mbx","sgp","rvl"];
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
 panels.filter(a=>available(a)&&!(window.__fpPanels&&window.__fpPanels.has(a))&&(a!==formatting||available($("sepBox")))).forEach(a=>{/* Salma 29 Dec: no repeats of the list above */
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
nameRow.after(shortcuts,guide);shortcuts.style.display="none";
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

// Section review uses the original editor controls and saved visibility fields.
const sectionReview=(()=>{
const facts={"pno":"r-pdact","lqm":"rwpdact","pec":"rw---ct","llt":"r-pdact","vvn":"rwpdact","lav":"r-pdact","aib":"r-pdact","hsh":"r-p-act","rlc":"-wp--c-","ilr":"rwp-act","bbl":"--p-act","pls":"--p--ct","bhy":"-wp-act","bgd":"--p-act","yqt":"rwp-act","vlt":"r-pdact","enp":"rw---ct","snd":"rw-d-ct","pgt":"rwpd-ct","uws":"-w---ct","swp":"------t","ica":"r-p-act","hop":"r--dact","rvl":"rwpd-ct","ghv":"-----ct","blp":"r-pd-ct","smn":"rwpd-ct","mbl":"r-pdact","bcs":"r-pdact","vcl":"r-pdact","mbx":"rwpdact","ivs":"r-pdact","sgp":"rwpd-ct","sgm":"rwpdact","tsn":"rw-d-ct","ilt":"rwp-act","azl":"rwpd-ct","gdc":"rwp-act","olg":"rwp-act","sga":"rwpdact","bsw":"rwpdact","bdy":"-------","sbg":"-------","ssg":"-----c-","bdn":"-------","ssb":"-----c-","sbb":"-------","rbw":"rwpdact","xqbh1yg":"-wpdact","rbm":"rwpdact"};
const style=document.createElement('style');
style.textContent=`
#fhParts,#fhReview{color:#482934;font:inherit;text-align:right;direction:rtl}
#fhParts{margin:21px 0 12px}
#fhParts h3,#fhReview h3{font-size:19px;line-height:1.5;color:#682538;margin:0}
#fhParts p,#fhReview p{font-size:14px;line-height:1.65;margin:3px 0 12px;color:#705552}
#fhParts .fp-list{background:#fffcf8;border:1px solid #e5d8cc;border-radius:18px;overflow:hidden}
#fhParts .fp-row{display:flex;align-items:center;padding:0 13px;min-height:53px;gap:6px}
#fhParts .fp-row+.fp-row{border-top:1px solid #eee4dd}
#fhParts .fp-open{display:flex;align-items:center;justify-content:space-between;gap:5px;min-height:52px;flex:1;min-width:0;background:none;border:0;padding:6px 0;text-align:right;color:inherit;font:inherit;font-size:15px}
#fhParts button,#fhReview button{cursor:pointer}
#fhParts .fp-tag{background:#f3eeea;color:#69504d;border-radius:10px;font-size:12px;padding:4px 8px;line-height:1.5}
#fhParts .fp-tag.add{color:#8d4a13;background:#fff0db}
#fhParts .fp-tag.ok{color:#305c49;background:#e5f0e9}
#fhParts .fp-switch{width:44px;height:46px;padding:0;background:none;border:0;display:grid;place-items:center}
#fhParts .fp-switch span{display:block;width:37px;border-radius:15px;background:#ac9d98;padding:3px;box-sizing:border-box}
#fhParts .fp-switch span:after{content:"";display:block;width:16px;height:16px;border-radius:50%;background:white;box-shadow:0 1px 3px #0002}
#fhParts .fp-switch[aria-checked=true] span{background:#6b2435}
#fhParts .fp-switch[aria-checked=true] span:after{margin-right:auto}
#fhParts .fp-links{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
#fhParts .fp-links button,#fhReview button{border-radius:20px;font:inherit;font-size:14px;background:#fffcf8;border:1px solid #d7beb6;color:#682538;min-height:44px;padding:7px 13px}
#fhParts .fp-links .fp-order,#fhReview .fp-confirm{background:#6b2435;color:white;width:100%;font-weight:bold}
#fhReview{width:min(92vw,410px);padding:23px 18px;border:none;border-radius:22px;background:#fffbf6;max-height:85dvh;overflow:auto;box-sizing:border-box}
#fhReview::backdrop{background:#29121973}
#fhReview button{display:block;margin:9px 0;width:100%}
#fhReview .fp-continue{border:none;background:none;margin-bottom:0;text-decoration:underline}
/* Salma 29 Dec: calmer list: name on top, status under it in one quiet colour, switches and arrows in one column */
#fhParts h3{margin-bottom:4px}#fhParts>p{font-size:14px;color:#8a7477;margin:0 0 12px}
#fhParts .fp-row{padding:0 16px;min-height:64px;gap:10px}
#fhParts .fp-open{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;font-size:16px;font-weight:700;color:#3d2a2e}
#fhParts .fp-tag,#fhParts .fp-tag.add,#fhParts .fp-tag.ok{background:none;padding:0;border-radius:0;font-size:13px;font-weight:400;color:#9a8a86}
#fhParts .fp-tag.ok:before{content:"✓ ";color:#6b2435;font-weight:700}
#fhParts .fp-tag.add{color:#9c4d5a}#fhParts .fp-tag.add:before{content:"+ ";font-weight:700}
#fhParts .fp-chev{direction:ltr;unicode-bidi:isolate;width:44px;flex:none;text-align:center;color:#b9a7a2;font-size:22px;line-height:1}
#fhParts .fp-links{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#fhParts .fp-links button,#fhParts .fp-links .fp-order{width:100%;background:#fffcf8;color:#6b2435;border:1.5px solid #e2cfc6;font-weight:700;border-radius:16px;min-height:50px}
#fhParts .fp-links button:nth-child(n+3){grid-column:1/-1}
`;
document.head.append(style);
const host=document.createElement("div");host.id="fhParts";
mapAcc.after(host,guide);
const review=document.createElement("dialog");review.id="fhReview";review.setAttribute("aria-labelledby","fpTitle");document.body.append(review);
function node(p,t,s,c){let n=document.createElement(t);if(c)n.className=c;if(s)n.textContent=s;p.append(n);return n}
function btn(p,s,click,c){let b=node(p,"button",s,c);b.type="button";b.onclick=click;return b}
let signature="",seen="",schedule=0;
function list(){
 const k=state.tpl,kid=isKid(k),ol=k==="olv",f=facts[k],info=!!f&&!["bdy","bdn","ssg","ssb","sbg","sbb"].includes(k);
 const rows=[],v=id=>($(id)?.value||"").trim(),hidden=state.look?.hs||[];
 const supported=(letter)=>!info||f.includes(letter);
 const track=state.music,photos=(PH.album||[]).filter(Boolean).length,hasPhoto=photos||PH.hero;
 const direct=info&&f.includes("r"),rsvp=direct||supported("w")||["bbl","pls","bgd"].includes(k);
 function add(id,label,panel,value,prompt,toggle,missing=false,action){
   if(panel&&!available(panel))return;
   const ctl=toggle?$("h_"+toggle):null,manual=hidden.includes("#"+id),off=manual||(ctl&&!ctl.checked);
   const status=off?"مخفي":value||prompt;
   rows.push({id,label,panel,status,ctl:manual?null:ctl,tone:off?"":value?"ok":"add",missing:!!(!off&&missing&&!value),open:manual?()=>host.querySelector(".fp-order").click():action||(panel?()=>showSheet(panel):null)})
 }
 if(available(lidPanel))add("lid","صورة الغطاء",lidPanel,lid?"تمت الإضافة":"","اختاري صورة");
 add("intro","نصوص الدعوة",aTxt,v("intro")?"النص موجود":"","راجعي النص");
 if(k!=="pno"&&supported("c"))add("countbox","العد التنازلي",null,v("date")?"حسب التاريخ":"","اختاري التاريخ",ol?"olCd":"cd",false,()=>{$("date").scrollIntoView({block:"center"});$("date").focus({preventScroll:true})});
 if(supported("t"))add("map","رابط الخريطة",null,v("map")?"الرابط موجود":"","أضيفي الرابط",ol?"olMap":"map",false,()=>{mapAcc.open=true;mapAcc.scrollIntoView({block:"center"});$("map").focus({preventScroll:true})});
 if(supported("p")&&available($("program")))add("program",kid?"برنامج الحفلة":"برنامج الفرح",aProg,v("program")?"الفقرات موجودة":"","أضيفي الفقرات",ol?"olProg":k==="pno"?"pn_program":null,true);
 if(supported("d"))add("dress","الدريس كود",aDress,state.dress?.length?"ألوان مختارة":v("dressNote")||v("dressEn")||v("dressLadies")||v("dressGents")?"النص موجود":"","اختاري الألوان",ol?"olDress":k==="pno"?"pn_dress":null,true);
 if(k!=="mbx"&&available(aPh))add("album",k==="pno"?"صور الغلاف والخدش والختام":k==="hsh"?"صورة أو فيديو":k==="yqt"?"صورة الدعوة":"ألبوم الصور",aPh,hasPhoto?(photos?"صور مضافة":"صورة مضافة"):"",k==="hsh"||k==="yqt"?"اختاري صورة":"أضيفي صورك",null,true);
 if(rsvp)add("rsvp","تأكيد الحضور",direct?null:aRsvp,direct?"ردود على الموقع":v("wa")?"واتساب":"","أضيفي واتساب",ol?"olRsvp":"rsvp",!direct);
 add("music","المزيكا",aMus,track==="none"?"بدون موسيقى":track==="custom"?"اختيارك":!track||track==="design"?"موسيقى التصميم":"مختارة","");
 return rows
}
function refresh(){
 const rows=list();window.__fpPanels=new Set(rows.map(r=>r.panel||(r.id==="rsvp"?aRsvp:null)).filter(Boolean));const key=JSON.stringify([state.tpl,edit.code?1:0,rows.map(r=>[r.id,r.label,r.status,r.tone,r.ctl?.checked])]);
 if(signature===key)return;signature=key;
 let active=host.contains(document.activeElement)?document.activeElement.dataset.fp:null;
 host.replaceChildren();node(host,"h3","اختاري تفاصيل دعوتك");
 node(host,"p","اضغطي على أي قسم عشان تعدّليه، أو اقفليه من الزرار اللي جنبه.");
 const group=node(host,"div",null,"fp-list");
 rows.forEach(r=>{
 const row=node(group,"div",null,"fp-row");row.dataset.part=r.id;
 const main=r.open?btn(row,r.label,r.open,"fp-open"):node(row,"div",r.label,"fp-open");
 main.dataset.fp=r.id;node(main,"span",r.status,"fp-tag "+r.tone);
 if(r.ctl){
 const sw=btn(row,"",()=>{r.ctl.checked=!r.ctl.checked;r.ctl.dispatchEvent(new Event("change",{bubbles:true}));refresh()},"fp-switch");
 sw.dataset.fp="toggle-"+r.id;sw.setAttribute("role","switch");sw.setAttribute("aria-label",r.label);sw.setAttribute("aria-checked",String(r.ctl.checked));node(sw,"span")
 }else node(row,"span","‹","fp-chev");
 });
 const links=node(host,"div",null,"fp-links");
 btn(links,"إضافات أخرى",()=>showSheet(extras));
 const order=shortcuts.querySelector("[data-order]");if(order)btn(links,"ترتيب الصفحات",()=>order.click(),"fp-order");
 const share=shortcuts.querySelector("[data-share]");if(share)btn(links,share.textContent,()=>share.click());
 if(active)host.querySelector('[data-fp="'+active+'"]')?.focus({preventScroll:true})
}
function queue(){if(!schedule)schedule=requestAnimationFrame(()=>{schedule=0;refresh()})}
function warn(){
 const missing=list().filter(r=>r.missing);
 const key=state.tpl+"|"+missing.map(r=>r.id).join(",");
 if(!missing.length||key===seen||!review.showModal)return false;
 review.replaceChildren();node(review,"h3","تحبّي تكمّلي التفاصيل دي؟").id="fpTitle";
 node(review,"p","الأقسام الفاضية ممكن تختفي أو تفضل بمحتوى النموذج حسب التصميم. اختاري القسم عشان تكمّليه، أو شوفي المعاينة الأول.");
 for(const r of missing)btn(review,r.label+" · "+r.status,()=>{review.close();r.open()});
 btn(review,"كمّلي المعاينة من غير إضافات",()=>{seen=key;review.close();$("wzNext").click()},"fp-confirm");
 btn(review,"رجوع للتعديل",()=>review.close(),"fp-continue");
 review.showModal();return true
}
s1.addEventListener("input",queue);s1.addEventListener("change",queue);sheet.addEventListener("close",queue);sheet.addEventListener("click",queue);
const gallery=aPh.querySelector("#bAlbPrev");if(gallery)new MutationObserver(queue).observe(gallery,{childList:true});
return {queue,warn}
})();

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
 };order.dataset.order="1";shortcuts.append(order);
 if(state.tpl==="pec"&&!edit.code&&!PREP.tok){const share=document.createElement("button");share.type="button";share.style.cssText="width:100%;min-height:42px";share.textContent="مشاركة لينك تعديل للعروسة";share.dataset.share="1";share.onclick=pearlLink;shortcuts.append(share)}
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
function vis(){const tp=state.tpl;window.refreshBuyChoice?.();H($("lltReply"),tp!=="llt");["groom","date","time","venue"].forEach(i=>tagReq(i,true));tagReq("bride",!/اختياري/.test(($("lBride")||{}).textContent||""));
  const en=!ivy.hidden,mOn=!$("mono").hidden;
  H(enAcc,!en&&!mOn);H(enNames,!en);H(venEnAcc,!en);take("dressEn").forEach(n=>H(n,!en));
  const et=en?"الأسامي بالإنجليزي":"حروف الختم بالإنجليزي",es=en?"بتظهر لما الضيف يختار English":"زي K&S · بتتكتب على الختم";if(enAcc.querySelector(".t b").textContent!==et){enAcc.querySelector(".t b").textContent=et;enAcc.querySelector(".t small").textContent=es}
  H(aPh,bab.hidden);vinylPhotosUI();$("bHeroIn").accept=tp==="hsh"?"image/*,video/mp4,video/quicktime,video/webm":"image/*";if(tp==="hsh"){if($("bHeroTxt").textContent==="📷 اختاري صورة لكم")$("bHeroTxt").textContent="اختاري صورة أو فيديو للبرواز";const row=$("pBride").closest(".row");if(row&&row.hidden)row.hidden=false;}if(tp==="blp"){const row=$("pBride").closest(".row");if(row&&row.hidden)row.hidden=false}H(lidPanel,tp!=="mbx");
  ["olDress","olProg"].forEach(k=>H($("h_"+k).closest("label"),tp!=="olv"));
  H(aDress,tp!=="olv"&&!["dressPick","dressNote","dressLadies","dressEn"].some(i=>{const e=$(i);return e&&!e.hidden&&!e.closest("[hidden]")}));
  [...aSet.querySelectorAll(".sw2"),...aRsvp.querySelectorAll(".sw2")].forEach(l=>H(l,l.querySelector("input[id^=h_ol]")?tp!=="olv":$("secBox").hidden));H($("fxSw"),tp!=="enp");
  /* boxes a design does not show: hidden here so the bride never fills something guests won't see (review 25 Dec 2026) */
  {const NS={par:["lqm","vvn","pec","vcl","azl","bbl","bgd","bhy","bsw","ghv","hop","ilr","ivs","rbm","rbw","sga","sgm","tsn","yqt"],
     notes:["vcl","azl","bbl","bgd","bhy","blp","enp","gdc","ilr","ilt","ivs","pls","rlc","rvl","sgm","swp","tsn","vlt","yqt"],
     prog:["vvn","pec","enp","gdc","hop","snd","swp","tsn"],
     gift:["lqm","vvn","pec","vcl","llt","azl","bbl","bgd","bhy","blp","bsw","enp","gdc","hop","hsh","ica","ilr","ilt","ivs","mbx","olg","pgt","pls","rbm","rbw","rlc","rvl","sga","sgm","sgp","smn","snd","swp","yqt"]};
   const nx=(e,k)=>{if(e)e.classList.toggle("fh-nos",NS[k].includes(tp))};
   nx($("pBride")&&$("pBride").closest(".row"),"par");nx($("notes")&&($("notes").closest("label")||$("notes")),"notes");nx(aProg,"prog");nx(aGift,"gift");
   /* Blush Promise has no photos box (where the parents' names live), so its parents' names move to the text box */
   {const pr=$("pBride")&&$("pBride").closest(".row");if(pr){if(!pr.__home)pr.__home=[pr.parentElement,pr.nextSibling];const mv=tp==="blp";
     if(mv&&pr.parentElement!==IN(aTxt))IN(aTxt).appendChild(pr);else if(!mv&&pr.parentElement!==pr.__home[0])pr.__home[0].insertBefore(pr,pr.__home[1]&&pr.__home[1].parentElement===pr.__home[0]?pr.__home[1]:null);if(mv)pr.hidden=false}}}
  quickEdit();sectionReview.queue();const lb=$("lBride")&&$("lBride").textContent||"",bo=/اختياري/.test(lb)?"1":"";if($("bride").dataset.opt!==bo)$("bride").dataset.opt=bo;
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
  $("wzPrev").hidden=s==="tpl"||s==="s1";$("wzNext").textContent=s==="s1"?"شوفي دعوتك":s==="s4"?(edit.code?"حفظ التعديلات": "متابعة للدفع بـ "+priceOf(collect())):NEXT[s];$("wzNext").classList.toggle("go",s==="s4");
  if(s==="s4"&&!edit.code&&!PREP.tok){clearTimeout(window.__spT);window.__spT=setTimeout(()=>{if(cur==="s4")try{savePrompt()}catch(e){}},3500)}
  if(s==="s4"){buildSum();if(!edit.code&&!PREP.tok&&!TEST)stage("InviteSummary")}try{sessionStorage.setItem("wz_step",s)}catch(e){}check();vis();if(!noScroll)scrollTo(0,0);if(jump)requestAnimationFrame(()=>jump.scrollIntoView({block:"center"}));}
$("wzNext").onclick=()=>{if(!okStep(cur)){const e=need(cur).find(x=>!x.value.trim());if(e){need(cur).filter(x=>!x.value.trim()).forEach(x=>showErr(x,"الخانة دي مطلوبة"));e.scrollIntoView({block:"center",behavior:"smooth"})}return}
  if(cur==="s1"&&sectionReview.warn())return;if(cur==="s4"){$("linkBtn").click();return}go(cur==="tpl"?"s1":"s4")};
$("wzPrev").onclick=()=>go("s1");
$("wzHome").onclick=()=>go("tpl");
$("tpls").addEventListener("click",e=>{if(e.target.closest(".tpl")&&cur==="tpl")setTimeout(()=>go("s1"),250)});
function showErr(inp,m){const box=inp.closest(".dtw")||inp;let e=box.nextElementSibling;if(!e||!e.classList.contains("ferr")){e=el("div","ferr");box.insertAdjacentElement("afterend",e)}
  e.textContent="⚠ "+m;inp.classList.add("bad");const clr=()=>{e.remove();inp.classList.remove("bad");inp.removeEventListener("input",clr);inp.removeEventListener("change",clr)};inp.addEventListener("input",clr);inp.addEventListener("change",clr)}

/* ---------- step 4 summary ---------- */
function buildSum(){const o=collect(),tn=(TPL[o.tpl]&&TPL[o.tpl].name)||"";const nm=[o.groom,o.bride].filter(Boolean).join(" & ");
  const ex=[aMus,aRsvp,aDress,aProg,aPh,aGift].filter(a=>!a.hidden&&[...IN(a).querySelectorAll("input,textarea")].some(i=>i.type!=="checkbox"&&i.type!=="file"&&i.value.trim())).map(a=>a.querySelector(".t b").textContent);
  const row=(k,t,v,s)=>'<div class="sr"><span><small>'+t+'</small><b>'+v+'</b></span><button type="button" data-go="'+s+'">'+(s==="tpl"?"غيّري":"عدّلي")+'</button></div>';
  sum.innerHTML='<h3>ملخص دعوتك</h3>'+row(1,"التصميم","<bdi>"+tn+"</bdi> بـ "+priceOf(o),"tpl")+row(2,"حكايتكم",(o.kind||"")+" · "+nm,"s1")+row(3,"تفاصيل اليوم",[fmtD(o.date),fmtT(o.time),o.venue].filter(Boolean).join("، "),"s2")+row(4,"لمستكم",ex.length?ex.join(" · "):"الاختيارات التلقائية","s3");
  sum.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));}
steps.s4.querySelector(".wz-cover").onclick=()=>$("previewBtn").click();

/* ---------- confirm bar on the full preview ---------- */
const cb=el("div","wz-cbar",'<p><b>عجبتك؟ 😍</b>كل حاجة محفوظة، وتقدري ترجعي تعدّلي</p><button type="button">أكدي طلبك 💌</button><button type="button" class="x" aria-label="إخفاء">×</button>');
/* owner 31 Dec: the floating «عجبتك؟ أكدي طلبك» bar is removed (it covered the form and competed with the main button) */let cbT;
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
const reminder=el("details","","<summary>احفظي دعوتك وكمّلي بعدين (اختياري)</summary>"+saveOptions("reminder"));
reminder.id="reminderBox";who.append(reminder);ob.insertBefore(who,pay);wireSave(reminder,"reminder",contact,false);resetReminder();stps[2].remove();stps[3].remove();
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
      if(!fastOrder&&nm.length<2){err.textContent="اكتبي اسمك";return}
      if(ph.length<10){err.textContent="اكتبي رقم موبايلك";return}
      if(!receiptData){err.textContent="ارفعي صورة التحويل الأول";return}}
    else if(!edit.code&&$("codeIn").value.trim().length<6){err.textContent="اكتبي كود التفعيل";return}
    const b=$("saveBtn"),t0=b.textContent;b.disabled=true;b.textContent="بيتحفظ…";
    setTimeout(()=>{b.disabled=false;b.textContent=t0;showDone(slug||edit.slug||"test","TEST-1234",useCode?null:"0000");
      $("getDone").insertBefore(el("div","wz-test in","🧪 دي نتيجة تجربة بس. مفيش طلب اتسجل، واللينك ده مش شغال."),$("getDone").firstChild)},700)},true);}

/* clearer texts, no time promises */
$("pendNote").textContent="⏳ بنراجع التحويل، وبعدها دعوتك بتتفعّل عند الضيوف. تقدري تبعتي اللينك من دلوقتي، ولو حد فتحه قبل التفعيل هيلاقي «الدعوة قيد التجهيز».";
const gs=$("getSub");new MutationObserver(()=>{if(/في دقايق/.test(gs.textContent)&&!/محفوظة/.test(gs.textContent))gs.textContent="اختاري اسم اللينك، واكتبي بياناتك، وبعدها حوّلي وارفعي صورة التحويل."}).observe(gs,{childList:true,characterData:true,subtree:true});

/* ---------- keyboard: hide the bottom bar while typing ---------- */
const vv=window.visualViewport;if(vv){const kb=()=>document.body.classList.toggle("wz-typing",innerHeight-vv.height>150);vv.addEventListener("resize",kb);}

/* ---------- start ---------- */
let st="s1";try{st=sessionStorage.getItem("wz_step")||st}catch(e){}
const hasT=/[#&]t=/.test(location.hash);if(hasT&&state.tpl)px("ViewContent",evData(state),{once:"vc:"+state.tpl});const hasT_=hasT,hasDraft=(()=>{try{return!!localStorage.getItem("da3wati2")}catch(e){return false}})();
if(!hasT&&!hasDraft)st="tpl";if(hasT&&st==="tpl")st="s1";if(!STEPS.includes(st))st="s1";
const choice=el("div","buyChoice",'<button type="button" class="btn primary"></button><small>ادفعي دلوقتي وكمّلي التفاصيل بعد التفعيل</small><button type="button" class="btn ghost">جرّبي دعوتك مجانًا</button>');
s1.prepend(choice);
const buyCSS=document.createElement("style");
buyCSS.textContent=`
.buyChoice:not([hidden]){display:grid;gap:8px;text-align:center;padding:16px 14px;margin:0 0 20px;border:1px solid #ddcabc;border-radius:20px;background:#fffcf8;color:#693345}
.buyChoice small{font-size:14px;margin-bottom:5px}
.buyChoice button{width:100%;min-height:47px;font-size:16px}
#getMdl.fastOrder :is(#slugWrap,#nameIn,.wz-who>label:first-child,.wz-after,.orderNotes,#haveCode),#getDone.fastResult>:is(h3,.pendnote,.sub,.final,.row2),#getDone.fastResult #afterAlbum{display:none!important}
#fastInfo{line-height:1.8;text-align:center}#fastInfo a{margin:12px auto}
`;
document.head.append(buyCSS);
let trying="";
window.refreshBuyChoice=()=>{
 const off=!!(trying===state.tpl||edit.code||PREP.staff||PREP.tok||HAS_CODE||!TPL[state.tpl]||/#(?:e|p|d|s|admin)=/.test(location.hash));
 H(choice,off);
 const label="اشتري التصميم الآن بـ "+priceOf({tpl:state.tpl});
 if(!off&&choice.firstChild.textContent!==label)choice.firstChild.textContent=label
};
choice.firstChild.onclick=()=>{checkoutStart(true);const m=$("getMdl");m.scrollTop=0;if(m.firstElementChild)m.firstElementChild.scrollTop=0};
choice.lastChild.onclick=()=>{trying=state.tpl;H(choice,true);s1.scrollIntoView({block:"start"})};
if(location.hash.startsWith("#e="))st="s1";
/* Salma 29 Dec: a bride who came from "عجبتني" already wrote her names and saw her invite: one clear order button, no repeats */
{let ft="";try{ft=sessionStorage.getItem("fh_ft")||""}catch(e){}
 if(ft&&!edit.code&&!PREP.tok&&!PREP.staff){st="s1";document.documentElement.classList.add("ft");
  const fs=document.createElement("style");fs.textContent="html.ft .wz-fresh,html.ft .buyChoice .ghost{display:none!important}html.ft .buyChoice{margin-top:4px}html.ft .buyChoice .primary{min-height:56px;font-size:18px}";document.head.append(fs);
  const sm=choice.querySelector("small");if(sm)sm.textContent="وكمّلي باقي التفاصيل بعد الدفع براحتك";
  const h=steps.s1.querySelector(".wz-h");if(h){h.parentNode.insertBefore(choice,h);h.querySelector(".k").textContent="أو";h.querySelector("h1").textContent="كمّلي تفاصيل دعوتك الأول";h.querySelector("p").textContent="القاعة والعنوان والخريطة والصور"}
  const _r=window.refreshBuyChoice;window.refreshBuyChoice=()=>{_r();if(!choice.hidden)choice.firstChild.textContent="اطلبي دعوتك بـ "+priceOf({tpl:state.tpl})};refreshBuyChoice()}}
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
