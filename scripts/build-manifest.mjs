import { L, px, text, area, plain, color, image, url, collection, buyHint, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(20311399, 1400),
  clothes: px(4858394, 700),
  stripes: px(34121887, 600),
  crib: px(37185810, 700),
  blankets: px(4886896, 900),
  feet: px(8203609, 600),
  knit: px(30654879, 600),
  bottle: px(7282240, 600),
  stroller: px(15501373, 600),
  toy: px(16145651, 600),
  toys: px(32720299, 600),
  hat: px(5992082, 600),
  nursery: px(4964287, 600),
  thumb: px(5992082, 200),
};

const components = [
  {
    title: "واجهة المهد",
    icon: "sicon-image",
    name: "cradle-hero",
    props: { "min-height": "720px" },
    fields: [
      text("badge", "الشارة العلوية", L("مجموعة المولود الجديد", "The newborn set")),
      text("title", "العنوان", L("أنعم ما يلمس", "The softest thing")),
      text("title_accent", "الكلمة الملونة", L("بشرته الأولى", "on new skin")),
      area("text", "النص", L("ملابس وبطانيات من قطن عضوي مغسول مسبقاً، بدون صبغات قاسية، وبأزرار تسهّل تغيير الحفاض.", "Pre-washed organic cotton clothes and blankets, no harsh dyes, with snaps that make changes easy.")),
      image("image", "الصورة", "المقاس المقترح 1400×900 بكسل (عرضية). تُقص على شكل غيمة.", IMG.hero),
      collection("tags", "بطاقة عائمة", [text("value", "الرقم", L("", ""), { max: 12 }), text("label", "النص", L("", ""), { max: 30 })], [
        { value: L("٠ – ٢٤ شهراً", "0 – 24 mo"), label: L("كل المقاسات", "all sizes") }, { value: L("٤٫٩ ★", "4.9 ★"), label: L("من ٣٠٠٠ أم", "from 3,000 mums") },
      ], 0, 2),
      plain("price", "السعر (رقم)", "249"),
      text("button", "نص الزر", L("اطلب المجموعة", "Order the set")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "دليل المقاس",
    icon: "sicon-calculator",
    name: "size-guide",
    props: { "min-height": "480px" },
    fields: [
      text("kicker", "السطر العلوي", L("المقاس", "Size")),
      text("title", "العنوان", L("أي مقاس يلبس طفلك الآن؟", "Which size fits your baby now?")),
      area("text", "النص", L("حرّك عمر طفلك ويظهر المقاس المناسب.", "Move to your baby's age to see the right size.")),
      plain("start", "العمر عند الفتح (بالأشهر)", "6"),
      collection("sizes", "مقاس", [text("label", "اسم المقاس", L("", ""), { max: 14 }), plain("from", "من شهر", "0"), plain("to", "إلى شهر", "3"), text("height", "الطول", L("", ""), { max: 20 }), text("weight", "الوزن", L("", ""), { max: 20 })], [
        { label: L("مولود", "NB"), from: "0", to: "1", height: L("حتى ٥٦ سم", "up to 56 cm"), weight: L("حتى ٤ كغ", "up to 4 kg") },
        { label: L("٠–٣", "0–3"), from: "1", to: "3", height: L("٥٦–٦٢ سم", "56–62 cm"), weight: L("٤–٦ كغ", "4–6 kg") },
        { label: L("٣–٦", "3–6"), from: "3", to: "6", height: L("٦٢–٦٨ سم", "62–68 cm"), weight: L("٦–٨ كغ", "6–8 kg") },
        { label: L("٦–١٢", "6–12"), from: "6", to: "12", height: L("٦٨–٧٦ سم", "68–76 cm"), weight: L("٨–١٠ كغ", "8–10 kg") },
        { label: L("١٢–١٨", "12–18"), from: "12", to: "18", height: L("٧٦–٨٢ سم", "76–82 cm"), weight: L("١٠–١١ كغ", "10–11 kg") },
        { label: L("١٨–٢٤", "18–24"), from: "18", to: "24", height: L("٨٢–٨٨ سم", "82–88 cm"), weight: L("١١–١٣ كغ", "11–13 kg") },
      ], 1, 10),
      text("note", "ملاحظة", L("إذا كان طفلك بين مقاسين اختر الأكبر.", "Between two sizes? Pick the larger one.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "مراحل السنة الأولى",
    icon: "sicon-time",
    name: "milestone-track",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("خطوة بخطوة", "Step by step")),
      text("title", "العنوان", L("ماذا يحتاج في كل مرحلة؟", "What does each stage need?")),
      area("text", "النص", L("", "")),
      collection("items", "مرحلة", [text("mark", "الرقم في الدائرة", L("", ""), { max: 4 }), text("label", "تحت الدائرة", L("", ""), { max: 20 }), text("title", "العنوان", L("", ""), { max: 50 }), area("needs", "الاحتياجات (سطر لكل عنصر)", L("", "")), image("image", "الصورة", "المقاس المقترح 500×500 بكسل. تُقص دائرية.")], [
        { mark: L("٠", "0"), label: L("أول أسبوع", "First week"), title: L("الوصول للبيت", "Coming home"), needs: L("طقم الخروج من المستشفى\nبطانية لف\nقبعة وجوارب", "Going-home outfit\nSwaddle blanket\nHat and socks"), image: IMG.hat },
        { mark: L("٣", "3"), label: L("٣ أشهر", "3 months"), title: L("اكتشاف اليدين", "Finding his hands"), needs: L("ألعاب خشبية آمنة\nبودي بأزرار جانبية", "Safe wooden toys\nSide-snap bodysuits"), image: IMG.toy },
        { mark: L("٦", "6"), label: L("٦ أشهر", "6 months"), title: L("أول خروج طويل", "First long outings"), needs: L("عربة خفيفة\nزجاجة سفر", "A light stroller\nTravel bottle"), image: IMG.stroller },
        { mark: L("١٢", "12"), label: L("السنة", "One year"), title: L("أول خطوات", "First steps"), needs: L("ملابس مرنة للحركة\nجوارب مانعة للانزلاق", "Stretchy clothes\nNon-slip socks"), image: IMG.feet },
      ], 1, 8),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "وعد القماش",
    icon: "sicon-shield-check",
    name: "fabric-promise",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("القماش", "Fabric")),
      text("title", "العنوان", L("ما يلمس بشرته يهمنا أولاً", "What touches the skin comes first")),
      area("text", "النص", L("", "")),
      image("image", "الصورة", "المقاس المقترح 900×900 بكسل. تُقص بشكل دائري ناعم.", IMG.blankets),
      text("lens_value", "رقم الدائرة", L("١٠٠٪", "100%")),
      text("lens_label", "نص الدائرة", L("قطن عضوي", "organic cotton")),
      collection("items", "ميزة", [text("short", "رمز قصير", L("", ""), { max: 4 }), text("title", "العنوان", L("", ""), { max: 50 }), area("text", "النص", L("", "")), color("color", "اللون", "#7cc5b8")], [
        { short: L("ق", "C"), title: L("قطن عضوي معتمد", "Certified organic cotton"), text: L("مزروع بدون مبيدات.", "Grown without pesticides."), color: "#7cc5b8" },
        { short: L("ص", "D"), title: L("صبغات آمنة", "Gentle dyes"), text: L("خالية من المعادن الثقيلة.", "Free of heavy metals."), color: "#f08a7e" },
        { short: L("غ", "W"), title: L("مغسول مسبقاً", "Pre-washed"), text: L("لا ينكمش ولا يخشن بعد الغسيل.", "Will not shrink or roughen."), color: "#b9a6e8" },
        { short: L("ب", "S"), title: L("أزرار بدل السحّاب", "Snaps, not zips"), text: L("لا شيء يحك جلده.", "Nothing scratches the skin."), color: "#f5c45e" },
      ], 1, 6),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "صندوق الهدية",
    icon: "sicon-box",
    name: "gift-set",
    props: { "min-height": "560px" },
    fields: [
      text("kicker", "السطر العلوي", L("هدية المولود", "Newborn gift")),
      text("title", "العنوان", L("جهّز صندوق الهدية بنفسك", "Build the gift box yourself")),
      area("text", "النص", L("اختر القطع والعدد ولون الصندوق، ونغلفه مع بطاقة.", "Pick the items, how many and the box colour. We wrap it with a card.")),
      text("box_title", "عنوان الصندوق", L("صندوقك", "Your box")),
      plain("box_price", "سعر الصندوق (رقم)", "25"),
      collection("items", "قطعة", [text("name", "الاسم", L("", ""), { max: 30 }), text("note", "سطر صغير", L("", ""), { max: 30 }), plain("price", "السعر", "0"), image("image", "الصورة", "المقاس المقترح 200×200 بكسل.")], [
        { name: L("بودي مخطط", "Striped bodysuit"), note: L("٣ قطع", "Pack of 3"), price: "89", image: IMG.stripes },
        { name: L("بطانية محاكة", "Knit blanket"), note: L("٨٠×٨٠ سم", "80×80 cm"), price: "120", image: IMG.knit },
        { name: L("لعبة خشبية", "Wooden toy"), note: L("آمنة للعض", "Safe to chew"), price: "65", image: IMG.toys },
        { name: L("طقم ملابس", "Clothes set"), note: L("٥ قطع", "5 pieces"), price: "149", image: IMG.clothes },
      ], 1, 10),
      collection("boxes", "لون صندوق", [text("name", "الاسم", L("", ""), { max: 20 }), color("color", "اللون", "#f08a7e")], [
        { name: L("مرجاني", "Coral"), color: "#f08a7e" }, { name: L("نعناعي", "Mint"), color: "#5fae9f" }, { name: L("بنفسجي", "Lilac"), color: "#9c87d8" },
      ], 0, 5),
      text("button", "نص الزر", L("أضف الصندوق", "Add the box")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ساعات النوم",
    icon: "sicon-chart",
    name: "sleep-chart",
    props: { "min-height": "440px" },
    fields: [
      text("kicker", "السطر العلوي", L("النوم", "Sleep")),
      text("title", "العنوان", L("كم ينام طفلك في كل عمر؟", "How much does a baby sleep?")),
      area("text", "النص", L("", "")),
      collection("items", "عمر", [text("age", "العمر", L("", ""), { max: 20 }), plain("night", "ساعات الليل", "9"), plain("day", "ساعات النهار", "4")], [
        { age: L("٠–٣ أشهر", "0–3 mo"), night: "9", day: "7" }, { age: L("٤–٦ أشهر", "4–6 mo"), night: "10", day: "4" }, { age: L("٧–١٢ شهراً", "7–12 mo"), night: "11", day: "3" }, { age: L("١–٢ سنة", "1–2 yrs"), night: "11", day: "2" },
      ], 1, 8),
      text("note", "ملاحظة", L("أرقام تقريبية، وكل طفل له إيقاعه.", "Rough figures. Every baby has a rhythm.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "رسائل الأمهات",
    icon: "sicon-chat",
    name: "mom-chat",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("من الأمهات", "From mums")),
      text("title", "العنوان", L("رسائل وصلتنا", "Messages we received")),
      area("text", "النص", L("", "")),
      collection("items", "رسالة", [area("text", "الرسالة", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), text("note", "سطر صغير", L("", ""), { max: 30 })], [
        { text: L("القماش ناعم جداً وما سبب أي حساسية لطفلتي.", "So soft, and no rash at all on my daughter."), name: L("نوف", "Nouf"), note: L("أم لطفلة ٤ أشهر", "mum of a 4-month-old") },
        { text: L("استبدلت المقاس بسهولة ووصل الجديد خلال يومين.", "Swapped the size easily and the new one came in two days."), name: L("أمل", "Amal"), note: L("الرياض", "Riyadh") },
        { text: L("أهديت الصندوق لأختي وكان التغليف مرتباً جداً.", "I gifted the box to my sister and the wrapping was lovely."), name: L("دانة", "Dana"), note: L("جدة", "Jeddah") },
      ], 1, 10),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "فيديوهات المهد (ريلز)",
    icon: "sicon-image",
    name: "cradle-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["من البيوت", "From real homes"], title: ["لحظات صغيرة بملابس مهد", "Little moments in Mahd"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/6391711/6391711-sd_360_640_24fps.mp4", "https://images.pexels.com/videos/6391711/pexels-photo-6391711.jpeg?auto=compress&cs=tinysrgb&w=600", ["قيلولة الظهر", "Afternoon nap"], ["بطانية القطن العضوي", "Organic cotton blanket"], ["اطلب البطانية", "Order the blanket"], "#gift"],
        ["https://videos.pexels.com/video-files/7267509/7267509-sd_360_640_24fps.mp4", "https://images.pexels.com/videos/7267509/pexels-photo-7267509.jpeg?auto=compress&cs=tinysrgb&w=600", ["أول ابتسامة", "First smile"], ["بودي بأزرار جانبية", "Side-snap bodysuit"], ["دليل المقاس", "Size guide"], "#size"],
        ["https://videos.pexels.com/video-files/7267525/7267525-sd_360_640_24fps.mp4", "https://images.pexels.com/videos/7267525/pexels-photo-7267525.jpeg?auto=compress&cs=tinysrgb&w=600", ["وقت اللعب", "Playtime"], ["مقاس ٣–٦", "Size 3–6"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/6849054/6849054-sd_360_640_30fps.mp4", "https://images.pexels.com/photos/20311399/pexels-photo-20311399.jpeg?auto=compress&cs=tinysrgb&w=1400", ["بعد الحمام", "After the bath"], ["منشفة بقبعة", "Hooded towel"], ["", ""], ""],
      ] }),
  },
  {
    title: "أسئلة المهد",
    icon: "sicon-help",
    name: "baby-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("أسئلة الأمهات", "Mums ask")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("هل أغسل الملابس قبل أول لبس؟", "Should I wash before first wear?"), a: L("هي مغسولة مسبقاً، لكن غسلة خفيفة بمنظف للأطفال تكفي.", "They are pre-washed, but a light wash with baby detergent is enough.") },
        { q: L("كيف أستبدل المقاس؟", "How do I swap a size?"), a: L("راسلنا خلال ٣٠ يوماً ونرسل المندوب لاستلام القطعة مجاناً.", "Message us within 30 days and our courier collects it for free.") },
        { q: L("هل الألعاب الخشبية آمنة؟", "Are the wooden toys safe?"), a: L("مصبوغة بألوان مائية آمنة للعض ومناسبة من عمر ٣ أشهر.", "Painted with water-based colours safe to chew, from 3 months.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أرقام المهد (إحصائيات)",
    icon: "sicon-chart",
    name: "baby-stats",
    props: { "min-height": "280px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["أطفال ناموا براحة", "Babies who slept well"],
      items: [[["٢٨٠٠٠", "28,000"], ["طفل يلبس من مهد", "babies wear Mahd"]], [["١٠٠٪", "100%"], ["قطن عضوي", "organic cotton"]], [["٣٠", "30"], ["يوم للاستبدال", "days to exchange"]], [["٤٫٩", "4.9"], ["تقييم الأمهات", "mums' rating"]]],
    }),
  },
  {
    title: "علامات المهد (ماركات)",
    icon: "sicon-award",
    name: "baby-brands",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["الأقسام", "Departments"], title: ["كل ما يحتاجه الصغير", "All the little one needs"],
      items: [
        [["الملابس", "Clothes"], ["٠ – ٢٤ شهراً", "0 – 24 months"], IMG.clothes],
        [["النوم", "Sleep"], ["أسرّة وبطانيات", "Cribs and blankets"], IMG.crib],
        [["الرضاعة", "Feeding"], ["زجاجات وملحقات", "Bottles and more"], IMG.bottle],
        [["الألعاب", "Toys"], ["خشب طبيعي", "Natural wood"], IMG.toys],
        [["الخروج", "Outings"], ["عربات وحقائب", "Strollers and bags"], IMG.stroller],
      ],
    }),
  },
  {
    title: "شركاء المهد (شركاء النجاح)",
    icon: "sicon-users",
    name: "baby-partners",
    props: { "min-height": "280px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["معنا من أول يوم", "With us from day one"],
      text: ["مستشفيات ولادة ومستشارات رضاعة ومصانع نسيج نثق بها.", "Maternity hospitals, feeding consultants and textile mills we trust."],
      items: [[["مستشفى الولادة", "Maternity hospital"], ["هدية المولود", "Newborn gift"]], [["مستشارة الرضاعة", "Feeding consultant"], ["الإرشاد", "Advice"]], [["مصنع القطن العضوي", "Organic mill"], ["القماش", "Fabric"]], [["التوصيل السريع", "Express courier"], ["الشحن", "Delivery"]]],
    }),
  },
  {
    title: "مساعدة المهد (تواصل سريع)",
    icon: "sicon-phone",
    name: "baby-help",
    props: { "min-height": "320px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["محتارة في المقاس أو الهدية؟", "Unsure about a size or gift?"],
      text: ["أخبرينا بعمر الطفل ووزنه ونرشح لك المقاس، أو جهّز لك صندوق هدية جاهز.", "Tell us the baby's age and weight and we suggest the size, or put a gift box together for you."],
      phoneText: ["اتصلي بنا", "Call us"], waText: ["راسلينا", "Message us"],
      waMessage: ["مرحباً، أحتاج مساعدة في المقاس", "Hello, I need help with sizing"],
      hours: ["نرد يومياً حتى منتصف الليل", "We reply daily until midnight"],
    }),
  },
  {
    title: "بطاقة هدية المهد (نافذة الخصم)",
    icon: "sicon-star",
    name: "cradle-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["أهلاً بالصغير", "Welcome, little one"], title: ["خصم لأول طلب للمولود", "Off the first newborn order"], text: ["استخدمي الكود ونرسل معه هدية صغيرة للمولود.", "Use the code and we add a little newborn gift."], percent: ["١٥٪", "15%"], code: "MAHD15", note: ["لأول طلب فقط.", "First order only."], button: ["تسوّقي الآن", "Shop now"], image: IMG.feet }),
  },
];

const tail = ["baby-stats", "baby-brands", "baby-partners", "baby-help", "cradle-offer"];
const templates = [
  { name: "mahd", is_default: true, primary_color: "#f08a7e", order: ["cradle-hero", "size-guide", "milestone-track", "fabric-promise", "gift-set", "sleep-chart", "mom-chat", "cradle-reels", "baby-faq", ...tail] },
  { name: "hanan", is_default: false, primary_color: "#5fae9f", order: ["cradle-hero", "gift-set", "size-guide", "mom-chat", "cradle-reels", "baby-faq", ...tail] },
];

writeBundle({
  slug: "tw-baby-landing",
  name: { ar: "مجموعة الأطفال الرضّع", en: "Baby" },
  description: {
    ar: "صفحتا هبوط لمتاجر مستلزمات الأطفال. مهد تعرض المجموعة ودليل المقاس ومراحل السنة الأولى والقماش وصندوق الهدية وساعات النوم، وحنان تختصر الطريق إلى الهدية والمقاس والآراء.",
    en: "Two landing pages for baby stores. Mahd shows the set, a size guide, first-year stages, fabric, a gift box and sleep hours. Hanan goes straight to the gift box, sizing and reviews.",
  },
}, components, templates);
