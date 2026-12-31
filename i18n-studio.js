/* فرحتنا · English for the studio (design steps, guided tour, help cards, drafts, account, payment, messages).
   Loaded by studio.html only; registers into i18n.js. What the bride types, and the invitation itself, are never translated. */
(function(){"use strict";
if(!window.FarhetnaLang||!FarhetnaLang.add)return;
var D={"فكّريني أكمل دعوتي لاحقًا (اختياري)":"Remind me later (optional)","أوافق إن فرحتنا تحفظ مسودة دعوتي وتبعتلي رابط استكمالها على واتساب مرة واحدة لو ماكمّلتش الطلب. الرابط يسمح بتعديل الدعوة.":"I agree to save my draft and receive one WhatsApp reminder with an editable link if I do not finish ordering.","اطلبي التذكير":"Request reminder","رقم واتساب لمتابعة الطلب":"WhatsApp number for your order","اكتبي رقم واتساب مصري صحيح الأول.":"Enter a valid Egyptian WhatsApp number first.","علّمي على الموافقة لو حابة التذكير.":"Tick the consent box to request a reminder.","تجربة فقط، ما اتسجلش تذكير.":"Test only. No reminder was requested.","بنحفظ دعوتك…":"Saving your invitation…","تم طلب التذكير. تقدري تكمّلي طلبك عادي.":"Reminder requested. You can still complete your order.","ماقدرناش نأكد التذكير. تقدري تكمّلي الطلب عادي.":"Could not confirm the reminder. You can still order.",
"الجولة الإرشادية":"Guided tour",
"النجوم واللمعات وبتلات الورد فوق الصورة":"Stars, sparkles and rose petals over the picture",
/* ---- steps & headers ---- */
"ابدئي من هنا":"Start here","اختاري التصميم":"Choose your design","تقدري تغيّريه بعدين في أي وقت":"You can change it any time later",
"حكايتكم":"Your story","حكايتكم ✓":"Your story ✓","تفاصيل اليوم":"The day","تفاصيل اليوم ✓":"The day ✓","لمستكم":"Your touch","لمستكم ✓":"Your touch ✓","شوفي دعوتك":"View your invitation",
"الخطوة ١ من ٤":"Step 1 of 4","الخطوة ٢ من ٤ · فاضل خطوتين على دعوتك":"Step 2 of 4 · two steps to your invitation","الخطوة ٣ من ٤ · فاضل خطوة وتشوفي دعوتك":"Step 3 of 4 · one step to see your invitation","الخطوة ٤ من ٤ · دعوتك جاهزة 🤍":"Step 4 of 4 · your invitation is ready 🤍",
"نبدأ بأهم حاجة… أساميكم 🤍":"Let's start with the most important part… your names 🤍","إمتى وفين؟ عشان ضيوفك يوصلولكم بسهولة":"When and where? So your guests find you easily",
"ضيفي اللي يعجبك… أو كمّلي على طول":"Add what you like… or carry on","كل حاجة هنا اختيارية، والدعوة جاهزة من غيرها":"Everything here is optional; your invitation is ready without it",
"افتحيها زي ما ضيوفك هيشوفوها بالظبط":"Open it exactly as your guests will see it",
"التالي: حكايتكم":"Next: Your story","التالي: تفاصيل اليوم":"Next: The day","التالي: لمستكم":"Next: Your touch","التالي: شوفي دعوتك":"Next: View your invitation",
"→ السابق":"← Back","السابق":"Back","كل اللي بتكتبيه بيتحفظ تلقائي":"Everything you type is saved automatically",
"🧹 ابدئي دعوة جديدة فاضية":"🧹 Start a new blank invitation","ابدئي دعوة جديدة فاضية 🧹":"Start a new blank invitation 🧹",
"معاينة تقريبية":"Quick preview","· معاينة تقريبية":"· Quick preview","أساميكم هتظهر هنا":"Your names will appear here","كبّري ▾":"Expand ▾","صغّري ▴":"Collapse ▴",
"بتوريكي أساميكم وتفاصيلكم وإنتي بتكتبي.":"Shows your names and details as you type.","هتشوفيها في خطوة «شوفي دعوتك» ✨":"You'll see it in the “View your invitation” step ✨",
"الدعوة الحقيقية بالحركات والمزيكا":"the real invitation with animation and music","بالحركات والمزيكا":"with animation and music",
/* ---- fields ---- */
"مطلوب":"Required","اختياري":"Optional","مختارة تلقائيًا":"Picked for you","مقترح ✦":"Suggested ✦",
"حفل زفاف":"Wedding","حفل خطوبة":"Engagement","عقد قران":"Katb Ketab","حفل حنة":"Henna night","عيد ميلاد":"Birthday","سبوع":"Sebou",
"العنوان اللي فوق الظرف":"Title above the envelope","يوم الزفاف":"Wedding day","الخطوبة":"Engagement","كتب الكتاب":"Katb Ketab",
"@أو اكتبي عنوان تاني (اختياري)":"Or write another title (optional)",
"الأسامي بالإنجليزي":"Names in English","بتظهر لما الضيف يختار English":"Shown when a guest picks English","حروف الختم بالإنجليزي":"Seal initials in English","زي K&S · بتتكتب على الختم":"e.g. K&S · written on the seal",
"لينك اللوكيشن على الخريطة":"Location link on the map","جوجل ماب بضغطة للضيوف":"Google Maps in one tap for guests",
"من جوجل ماب: دوسي على مكان القاعة ←":"In Google Maps: tap the venue →","مشاركة":"Share","نسخ الرابط":"Copy link","، والصقيه هنا.":", then paste it here.",
"اسم القاعة بالإنجليزي":"Venue name in English","للنسخة الإنجليزي من الدعوة":"For the English version of the invitation",
"كلمة الدعوة":"Invitation wording","مكتوبة حسب المناسبة · تقدري تعدّليها":"Written for the occasion · you can edit it","المزيكا":"Music","مزيكا التصميم أو أغنيتك انتي":"The design's music or your own song",
"الدريس كود":"Dress code","ألوان اللبس اللي تحبيها لضيوفك":"Colours you'd like your guests to wear","برنامج الفرح":"Programme","المواعيد والفقرات بالترتيب":"Times and moments in order",
"تأكيد الحضور":"RSVP","الردود بتوصلك على واتساب":"Replies reach you on WhatsApp","صوركم وقصتكم":"Your photos & story","صوركم بتظهر جوه الدعوة":"Your photos appear inside the invitation",
"الهدايا":"Gifts","ملاحظة أو إنستاباي للهدايا":"A note or InstaPay for gifts","ملاحظات وإعدادات العرض":"Notes & display settings","ملاحظات للضيوف، العد التنازلي، الخريطة":"Notes for guests, countdown, map",
"الاختيارات التلقائية":"Automatic choices","لغة الدعوة (اللي الضيوف هيشوفوها)":"Invitation language (what guests see)","إظهار البسملة والدعاء":"Show the Basmala and prayer","من غير بسملة ودعاء":"Without Basmala and prayer","عربي":"Arabic",
"هيكمّل كام سنة؟":"Turning how old?","@مثلًا ٥":"e.g. 5","@٤٥":"45","@اكتبي الاسم هنا":"Type the name here","@اكتبي اسم البيبي هنا":"Type the baby's name here","@اكتبي اسم العريس هنا":"Type the groom's name here","@اكتبي اسم العروسة هنا":"Type the bride's name here",
"@بنت أحمد ومنى":"Daughter of Ahmed and Mona","بنت / ابن مين؟– زي: بنت أحمد ومنى":"Whose child? – e.g. daughter of Ahmed and Mona","@إخفاء":"Hide",
"@7:00 م - استقبال الضيوف\n8:00 م - دخول العروسين\n10:00 م - العشاء":"7:00 PM - Guests arrive\n8:00 PM - The couple's entrance\n10:00 PM - Dinner",
"@5:00 م - استقبال الضيوف\n6:30 م - قطع التورتة\n7:00 م - فتح الهدايا":"5:00 PM - Guests arrive\n6:30 PM - Cake cutting\n7:00 PM - Opening gifts",
"@6:00 م - استقبال الضيوف\n6:30 م - دق الهون والغربال\n7:00 م - زفة الشموع\n7:30 م - توزيع الحلويات":"6:00 PM - Guests arrive\n6:30 PM - The mortar & sieve ritual\n7:00 PM - Candle procession\n7:30 PM - Sweets",
"@8:00 م - الاستقبال\n8:30 م - لحظة المفاجأة\n9:00 م - العشاء\n10:00 م - التورتة والشموع":"8:00 PM - Welcome\n8:30 PM - The surprise\n9:00 PM - Dinner\n10:00 PM - Cake & candles",
"قصتكم (كلمتين عنكم)":"Your story (a few words about you)","كلمة من القلب ليها / ليه (اختياري)":"A heartfelt word to them (optional)","التوقيع – من مين؟ (زي: ولادك كريم وسلمى)":"Signature – from whom? (e.g. your children Karim and Salma)",
"📷 اختاري صورة لكم":"📷 Choose a photo of you","🖼️ اختاري الصور":"🖼️ Choose photos","الألبوم بياخد ٤ صور بس":"The album takes 4 photos only",
"✔ أغنيتك محفوظة":"✔ Your song is saved","✔ الأغنية محفوظة":"✔ Song saved","لسه ما اخترتيش ملف الأغنية":"You haven't picked a song file yet",
"الملف ده مش أغنية أو مش بيشتغل، جربي ملف mp3 أو m4a":"This file isn't a song or won't play; try an mp3 or m4a file","الأغنية ماترفعتش 😕 جربي تاني، ولو فضلت كده ابعتيلنا صورة الرسالة دي على واتساب":"The song didn't upload 😕 try again, and if it keeps happening send us a screenshot of this message on WhatsApp","الأغنية ماترفعتش، جربي تاني":"The song didn't upload, please try again",
"الصور ماترفعتش، جربي تاني أو صور أقل":"The photos didn't upload; try again or fewer photos","الصور ماترفعتش، جربي تاني":"The photos didn't upload, please try again","الصور كبيرة على المعاينة، جربي صور أقل":"Too many photos for the preview; try fewer","الصورة دي مش شغالة، جربي واحدة تانية":"This photo doesn't work; try another one",
"الخانة دي مطلوبة":"This field is required","اكتبي اسم العريس والعروسة الأول":"Write the groom's and bride's names first","اكتبي الأسامي الأول":"Write the names first","اختاري تاريخ المناسبة الأول 📅":"Pick the date first 📅","اختاري تصميم الأول":"Choose a design first",
"هتمسحي كل الكلام والصور اللي في الصفحة وتبدئي دعوة جديدة فاضية. الدعوات اللي اتبعتت قبل كده مش هتتأثر. تكمّلي؟":"This clears all the text and photos on the page and starts a new blank invitation. Invitations already sent are not affected. Continue?",
/* ---- step 4 & summary ---- */
"افتحي دعوتك كاملة":"Open your full invitation","دي صورة الغلاف بس.":"This is just the cover.","بتفتح لما تدوسي.":"opens when you tap.",
"تقدري تعدّلي أي حاجة دلوقتي قبل ما تأكدي. وبعد النشر، بتعدّلي بـ":"You can change anything now before confirming. After publishing, you edit with the","كود التعديل":"edit code","اللي هيوصلك، واللينك بيفضل زي ما هو.":"you'll receive, and the link stays the same.",
"ملخص دعوتك":"Your invitation summary","تأكيد طلب دعوتك 💌":"Confirm your invitation order 💌","تأكيد الطلب 💌":"Confirm order 💌","بتتفعّل في دقايق بعد التحويل، وتقدري تعدّلي فيها براحتك":"Activated within minutes after the transfer, and you can edit it anytime","دعوتك بأساميكم محفوظة ✓ حوّلي المبلغ وارفعي صورة التحويل، ودعوتك هتتفعّل في دقايق بس.":"Your invitation with your names is saved ✓ Send the transfer and upload the screenshot, and it is activated within minutes.","عدّلي":"Edit","غيّري":"Change","عجبتك؟ 😍":"Love it? 😍","عجبتك؟ أكدي طلبك 💌":"Love it? Confirm your order 💌","أكدي طلبك 💌":"Confirm your order 💌","👀 شوفي دعوتك كاملة قبل الدفع":"👀 See your full invitation before paying",
"دي معاينة بأسامي تجريبية، اكتبي تفاصيلك تحت ✏️":"This preview uses sample names; type your details below ✏️","رجوع لدعوتي":"Back to my invitation",
/* ---- payment ---- */
"لينك دعوتك":"Your invitation link","💳 الدفع ورفع صورة التحويل":"💳 Payment & transfer receipt","الدفع":"Payment",
"اختاري اسم اللينك، واكتبي بياناتك، وبعدها حوّلي وارفعي صورة التحويل.":"Choose the link name, enter your details, then transfer and upload the receipt.",
"اختاري اسم اللينك اللي هيتبعت لضيوفك، وحوّلي وارفعي صورة التحويل، ودعوتك هتتفعّل في دقايق":"Choose the link name your guests will receive, transfer and upload the receipt, and your invitation will be activated within minutes",
"دعوتك جاهزة ✨ حوّلي المبلغ، وارفعي صورة التحويل، واختاري اسم اللينك اللي هيتبعت لضيوفك.":"Your invitation is ready ✨ Transfer the amount, upload the receipt, and choose the link name your guests will receive.",
"اسم اللينك اللي هيتبعت لضيوفك":"The link name your guests will receive","حروف إنجليزي وأرقام و - بس":"English letters, numbers and - only",
"اسمك":"Your name","رقم موبايلك":"Your mobile number","علشان لو احتجنا نكلمك":"in case we need to call you","رقم موبايلك (علشان لو احتجنا نكلمك)":"Your mobile number (in case we need to call you)",
"حوّلي":"Transfer","على InstaPay للرقم:":"by InstaPay to this number:","ارفعي صورة التحويل (سكرين شوت)":"Upload the transfer screenshot","📎 اضغطي هنا واختاري صورة التحويل":"📎 Tap here and choose the transfer screenshot",
"✔ اترفعت صورة التحويل (اضغطي لو عايزة تغيّريها)":"✔ Receipt uploaded (tap to change it)","✔ اضغطي لو عايزة تغيّريها":"✔ Tap to change it",
"قلقانة من التحويل أو محتاجة مساعدة؟":"Unsure about the transfer or need help?","كلّمينا واتساب 💬":"Chat with us on WhatsApp 💬","نسخ":"Copy","✅ اتنسخ":"✅ Copied","اتنسخ ✅":"Copied ✅","اتنسخ اللينك ✅":"Link copied ✅","اضغطي مطوّل على الرقم وانسخيه":"Long-press the number to copy it","اضغطي مطوّل على اللينك وانسخيه":"Long-press the link to copy it",
"معاكي كود تفعيل أو كود من باقتك؟ 🎁":"Have an activation or package code? 🎁","اكتبي كود التفعيل":"Enter the activation code",
"تأكيد ونشر الدعوة 💌":"Confirm & publish the invitation 💌","تفعيل ونشر الدعوة 💌":"Activate & publish the invitation 💌",
"بعد التأكيد:":"After confirming:","هيظهرلك على طول":"you'll immediately get ","تبعتيه لضيوفك، و":"to send to your guests, and the ","تعدّلي بيه في أي وقت. بنراجع التحويل وبعدها الدعوة بتتفعّل.":"to edit any time. We check the transfer and then the invitation is activated.","، ودعوتك بتتفعّل بالكود.":", and your invitation is activated with the code.","و":"and",
"اكتبي اسمك":"Write your name","اكتبي رقم موبايلك":"Write your mobile number","ارفعي صورة التحويل الأول":"Upload the transfer receipt first","الصورة دي مش شغالة، جربي سكرين شوت تاني":"This image doesn't work; try another screenshot",
"الكود ده مش صحيح، اتأكدي منه":"This code isn't valid, please check it","اسم اللينك لازم يكون ٣ حروف على الأقل، إنجليزي وأرقام و - بس":"The link name must be at least 3 characters: English letters, numbers and - only","اسم اللينك ده محجوز، جربي اسم تاني":"This link name is taken, try another","البيانات كتير، قللي الكلام شوية":"Too much text, please shorten it a little","في مشكلة في الاتصال، جربي تاني":"Connection problem, please try again",
"الكود ده لسه ما اتفعّلش. اعملي دعوتك واضغطي «شاركي الدعوة» واكتبيه هناك":"This code isn't active yet. Make your invitation, tap “Share the invitation” and enter it there",
"الطلب ده اتبعت قبل كده ✅ هنراجعه ونكلمك":"This order was already sent ✅ we'll review it and contact you",
"⏳ بنحفظ دعوتك…":"⏳ Saving your invitation…","بيتحفظ…":"Saving…","⏳ بيتحفظ…":"⏳ Saving…","بيتبعت…":"Sending…","بيتجهز…":"Preparing…","بتتجهز…":"Preparing…",
/* ---- done screen ---- */
"دعوتك جاهزة 🎉":"Your invitation is ready 🎉","رقم طلبك:":"Your order number:","الدعوة النهائية":"The final invitation","انسخي اللينك":"Copy the link","شاركي":"Share","شاركي الدعوة 💌":"Share the invitation 💌",
"⏳ بنراجع التحويل، وبعدها دعوتك بتتفعّل عند الضيوف. تقدري تبعتي اللينك من دلوقتي، ولو حد فتحه قبل التفعيل هيلاقي «الدعوة قيد التجهيز».":"⏳ We're checking your transfer, then your invitation goes live for guests. You can send the link now; anyone who opens it before activation will see “Invitation being prepared”.",
"كل حاجة محفوظة، وتقدري ترجعي تعدّلي":"Everything is saved, and you can come back to edit","✅ اتحفظت · اللينك ما بيتغيرش لو عدّلتي":"✅ Saved · the link doesn't change when you edit",
"اتحفظ التعديل ✓":"Changes saved ✓","حفظ التعديلات 💾":"Save changes 💾","اتفتحت دعوتك، عدّلي واضغطي «حفظ التعديلات» 💌":"Your invitation is open; edit it and tap “Save changes” 💌","ماقدرناش نفتح دعوتك، جربي تاني":"We couldn't open your invitation, please try again","اللينك ده خلص أو مش موجود 😕":"This link has expired or doesn't exist 😕","اللينك ده مبقاش شغال، كلّمينا واتساب":"This link no longer works; message us on WhatsApp",
"الكارت اتحمّل 🖨️ اطبعيه وحطيه على الترابيزات أو في المدخل":"Card downloaded 🖨️ print it for the tables or the entrance","بنجهّز الكارت…":"Preparing the card…","ما قدرناش نجهّز الكارت، جرّبي تاني":"We couldn't prepare the card, please try again",
/* ---- drafts & account ---- */
"💾 احفظي دعوتك وكمّليها بعدين من أي جهاز":"💾 Save your invitation and finish later on any device","💾 دعوتك اتحفظت":"💾 Your invitation is saved","📋 انسخي اللينك":"📋 Copy the link","💬 ابعتيه لنفسك على واتساب":"💬 Send it to yourself on WhatsApp",
"من اللينك ده تكمّلي من أي موبايل أو كمبيوتر، لحد ٦٠ يوم.":"Continue from this link on any phone or computer, for up to 60 days.","رجعتلك دعوتك ✨ كمّلي من مكان ما وقفتي":"Your invitation is back ✨ continue where you left off","ماتحفظتش 😕 جربي تاني":"Not saved 😕 please try again",
"💾 احفظي الدعوة اللي بتعمليها دلوقتي في حسابك":"💾 Save the invitation you're making to your account",
"حسابي":"My account","طلباتي والدفع":"My orders & payment","دعوات لسه بتتجهز":"Invitations in progress","كمّلي ✨":"Continue ✨","مسودة":"Draft","دعوة من غير أسامي":"Invitation without names","طلب F-":"Order F-",
"⏳ بنراجع التحويل":"⏳ Checking the transfer","✅ اتدفع":"✅ Paid","❌ التحويل ماوصلش":"❌ Transfer not received","قيد المراجعة ⏳":"Under review ⏳","شغّالة ✅":"Live ✅","مقفولة":"Closed",
"بنجيب دعواتك…":"Loading your invitations…","بنجيب الصور…":"Loading photos…","لسه ما عملتيش دعوات، يلا نعمل أول واحدة 💌":"No invitations yet, let's make the first one 💌",
"أهلاً بيكي في فرحتنا 🤍":"Welcome to Farhetna 🤍","أهلاً بيكي 🤍":"Welcome 🤍","تسجيل الدخول":"Sign in","دخول":"Sign in","اعملي حسابي":"Create my account","عندي حساب":"I have an account","حساب جديد":"New account",
"سجّلي دخول عشان دعوتك تتحفظ في حسابك وتقدري ترجعيلها في أي وقت":"Sign in so your invitation is saved to your account and you can come back any time",
"اكتبي إيميل صحيح":"Enter a valid email","الباسورد لازم يكون ٦ حروف أو أرقام على الأقل":"The password must be at least 6 letters or numbers","الإيميل أو الباسورد غلط":"Wrong email or password","الإيميل ده عليه حساب، اضغطي «عندي حساب»":"This email already has an account; tap “I have an account”",
"الإيميل محتاج تأكيد، شوفي رسالة في الإيميل بتاعك":"Your email needs confirming; check your inbox","بعتنالك رسالة على الإيميل، افتحيها واضغطي على اللينك وبعدين ادخلي":"We emailed you; open it, tap the link, then sign in","خرجتي من حسابك":"You're signed out","نسيتي الباسورد؟":"Forgot your password?","خروج":"Sign out",
"الدعوة دي اتطلبت أو اتلغت، ومينفعش تتعدّل":"This invitation was ordered or cancelled and can't be edited",
/* ---- help cards & sales recovery ---- */
"محتارة تختاري؟ 🤍":"Not sure which to choose? 🤍","ابدئي بأساميكم وشوفي الشكل على طول، أو قوليلنا ذوقك ونرشحلك تصميم.":"Start with your names and see the look right away, or tell us your taste and we'll suggest a design.",
"عايزة تكمّلي بعدين؟":"Want to finish later?","احفظي دعوتك وكمّليها من أي جهاز، أو اسألينا لو فيه حاجة مش واضحة.":"Save your invitation and finish on any device, or ask us if anything is unclear.",
"عندك سؤال عن الدفع؟":"A question about payment?","ممكن نساعدك في التحويل أو رفع صورة الإيصال.":"We can help with the transfer or uploading the receipt.","ممكن نساعدك في التحويل أو رفع صورة الإيصال، ودعوتك هتفضل محفوظة.":"We can help with the transfer or uploading the receipt, and your invitation stays saved.",
"حصلت مشكلة؟ إحنا معاكي 🤍":"Something went wrong? We're here 🤍","ابعتيلنا وإحنا نكمّل الطلب معاكي، ودعوتك مش هتضيع.":"Message us and we'll complete the order with you; your invitation won't be lost.",
"ماكملتيش الدفع؟":"Didn't finish paying?","لو فيه حاجة وقفتك، اسألينا. ودعوتك محفوظة على الموبايل ده.":"If something stopped you, ask us. Your invitation is saved on this phone.",
"💬 اسألينا واتساب":"💬 Ask us on WhatsApp","💾 احفظيها وكمّلي بعدين":"💾 Save it and finish later","📩 كلّمونا إنتو":"📩 Please contact me",
"نكلمك إحنا على واتساب 🤍":"We'll message you on WhatsApp 🤍","سيبي رقمك وهنكلمك نكمّل دعوتك معاكي.":"Leave your number and we'll help you finish your invitation.","رقم الواتساب":"WhatsApp number","اسمك (اختياري)":"Your name (optional)","محتاجة إيه؟ (اختياري)":"What do you need? (optional)",
"أوافق إن فرحتنا تتواصل معايا على واتساب بخصوص دعوتي بس. وأقدر أطلب وقف التواصل في أي وقت.":"I agree that Farhetna may contact me on WhatsApp about my invitation only. I can ask them to stop at any time.","سياسة الخصوصية":"Privacy policy",
"رجوع":"Back","ابعتي":"Send","وصلنا 🤍":"Received 🤍","هنكلمك على واتساب في أقرب وقت.":"We'll message you on WhatsApp soon.","تمام":"OK",
"اكتبي رقم واتساب صحيح":"Enter a valid WhatsApp number","علّمي على الموافقة عشان نقدر نكلمك":"Tick the consent box so we can contact you","استني شوية وجربي تاني":"Please wait a moment and try again","حصلت مشكلة، جربي تاني أو كلمينا واتساب":"Something went wrong; try again or message us on WhatsApp","مفيش نت؟ جربي تاني":"No internet? Please try again",
"@قفل":"Close","@نكلمك إحنا":"We'll contact you","@التبديل للعربية":"Switch to Arabic","@مساعدة":"Help","ع":"ع"
};
var MON={"يناير":"January","فبراير":"February","مارس":"March","أبريل":"April","إبريل":"April","مايو":"May","يونيو":"June","يوليو":"July","أغسطس":"August","سبتمبر":"September","أكتوبر":"October","نوفمبر":"November","ديسمبر":"December"};
var CUR={"دولار كندي":"CAD","دولار أسترالي":"AUD","إسترليني":"GBP","دولار":"USD","يورو":"EUR","ريال":"Riyal","درهم":"AED","دينار":"Dinar","جنيه":"EGP"};
var OCC={"حفل زفاف":"Wedding","حفل خطوبة":"Engagement","عقد قران":"Katb Ketab","حفل حنة":"Henna night","عيد ميلاد":"Birthday","سبوع":"Sebou"};
function date(s){return s.replace(/([٠-٩0-9]+) (يناير|فبراير|مارس|أبريل|إبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر) ([٠-٩0-9]+)/,function(m,d,mo,y){return d+" "+MON[mo]+" "+y})
  .replace(/([٠-٩0-9:]+) مساءً/,"$1 PM").replace(/([٠-٩0-9:]+) صباحًا/,"$1 AM").replace(/الساعة /,"")}
var R=[
 [/^(.+) · ([٠-٩٫0-9.,]+) (دولار كندي|دولار أسترالي|إسترليني|دولار|يورو|ريال|درهم|دينار|جنيه)$/,function(m,n,v,c){return n+" · "+v.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace("٫",".")+" "+CUR[c]}],
 [/^([٠-٩٫0-9.,]+) (دولار كندي|دولار أسترالي|إسترليني|دولار|يورو|ريال|درهم|دينار|جنيه)$/,function(m,v,c){return v.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace("٫",".")+" "+CUR[c]}],
 [/^(حفل زفاف|حفل خطوبة|عقد قران|حفل حنة|عيد ميلاد|سبوع) ·(.*)$/,function(m,o,rest){return OCC[o]+" ·"+rest}],
 [/^([٠-٩0-9]+ (يناير|فبراير|مارس|أبريل|إبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر) [٠-٩0-9]+.*)$/,function(m){return date(m)}],
 [/^طلب F-(.+)$/,"Order F-$1"],
 [/^⚠️ السعر اتحدث: (.+)$/,"⚠️ The price was updated: $1"],
 [/^حسابي · (.+)$/,"My account · $1"]
];
var N={};for(var k in D){N[k.replace(/^@/,"").replace(/\s+/g," ").trim()]=D[k]}
FarhetnaLang.add(N,R);
})();
