/**
 * ============================================================
 *   🎄 ملف الإعدادات السهل (عدّل البيانات هنا بس!) 🎄
 * ============================================================
 * كل النصوص والصور والأسماء والموسيقى متجمعة في الملف ده.
 * مش محتاج تعدّل أي حاجة في باقي الملفات لو مش عايز.
 *
 * لإضافة صورك الحقيقية:
 * 1. اعمل فولدر اسمه images جنب ملف index.html
 * 2. حط صوركم جواه بأسماء بسيطة زي: 1.jpg , 2.jpg , 3.jpg ...
 * 3. غيّر قيمة image في أي ذكرى أو صورة شجرة لـ: "images/1.jpg"
 *    (لو سبتها "" هيظهر كارت رسمة شتوية لطيفة مؤقتًا لحد ما تحط صورتك)
 *
 * لإضافة أغنيتك المفضلة:
 * حط ملف الأغنية جنب index.html باسم music.mp3
 * وغيّر customAudioPath لـ: "music.mp3"
 * (لو سبته "" هتشتغل موسيقى كريسماس هادية مدمجة زي صندوق موسيقى!)
 */

window.SITE_CONFIG = {
  // اسمك واسمها
  herName: "shmashemoo",
  myName: "ALi",

  // عنوان التاب في المتصفح
  pageTitle: "Merry Christmas & 2027 With You 🎄❤️",

  // مسار الأغنية لو عايز أغنية MP3 معينة (مثال: "music.mp3")
  // سيبه "" لو عايز الموسيقى المدمجة الهادية
  customAudioPath: "music.mp3",
  musicLabelBuiltIn: "موسيقى كريسماس هادية",
  musicLabelCustom: "أغنيتنا",

  // ---------------- 1) قسم الظرف والجواب ----------------
  envelope: {
    badge: "",
    subtitle: "to my shamshomty",
    hint: "اضغطي على الظرف عشان تفتحيه 💌",
    snowmanBubble: "كل سنة وإنتِ طيبة يا قمر ⛄",
    openButton: "افتحي الجواب",
    stampText: "2026 • 2027",
  },

  letter: {
    dateLabel: "ديسمبر 2026 • ليلة الكريسماس",
    greeting: "حبيبتي shmashemoo،",
    paragraphs: [
      "السنه اللي فاتت عدت بكل الحلو و الوحش اللي فيها يحبيبتي، و اهم حاجة اننا طلعنا م السنه واحنا مع بعض.",
      "سنه كانت وحشه اوي عليا وعليكي بس الحمدلله، ان شاء الله ربنا يعوضنا ف اللي جاي.",
      "مخلصنيش السنه الجديدة تيجي ومعملكيش حاجة كدا.. ف حبيت اقولك كل سنه واحنا مع بعض يكوتي وعقبال كل السنين اللي باقيه ف عمرنا واحنا مقضينها مع بعض برضو يروحي.",
      "وان شاء الله السنه الجايه تيجي علينا واحنا مخطوبين واجيلك طنطا مخصوص عشان نخرج اليوم دا.",
      "كل سنه وانتي عسوله وكتكوته وقمر زي منتي ينور عيني.. stay with me in 2027 ❤️",
    ],
    closing: "دايمًا معاكي وبحبك،",
    signature: "ALi ❤️",
    ctaButton: "تعالي نشوف ذكرياتنا ✨",
  },

  // ---------------- 2) ذكريات السنة اللي خلصت (2026) ----------------
  // حط الصور جوه فولدر images بأسماء من 1 لـ 8 (jpg أو jpeg أو png أو webp)
  // والموقع هيقرأهم لوحده من غير ما تعدّل الكود!
  memoriesSection: {
    eyebrow: "ذكرياتنا في 2026",
    title: "أجمل لحظات السنة اللي فاتت",
    subtitle: "كل صورة هنا حكاية وضحكة وذكرى عمري ما هنساها.. اضغطي على أي صورة عشان تشوفيها كاملة.",
  },

  memories: [
    { image: "images/1.jpeg", preset: "winterWalk" },
    { image: "images/2.jpeg", preset: "coffeeDate" },
    { image: "images/3.jpeg", preset: "sunset" },
    { image: "images/4.jpeg", preset: "beachNight" },
    { image: "images/5.jpeg", preset: "stargazing" },
    { image: "images/6.jpeg", preset: "christmasEve" },
    { image: "images/7.jpeg", preset: "holdingHands" },
    { image: "images/8.jpeg", preset: "newYearSpark" },
  ],

  // ---------------- 3) شجرة الكريسماس التفاعلية ----------------
  treeSection: {
    eyebrow: "شجرتنا سوا",
    title: "علّقي صورنا على الشجرة 🎄",
    subtitle: "اضغطي على أي صورة تحت (أو اسحبيها) عشان تتعلق كزينة صغيرة على الشجرة! ولما تتعلق اضغطي عليها عشان تكبّريها.",
    hangAllLabel: "علّقي الكل مرة واحدة ✨",
    resetLabel: "رجّعيهم تحت",
    completeMessage: "شجرتنا نورت بيكِ وبذكرياتنا! 🌟",
  },

  // الصور اللي هتتعلق على الشجرة (نفس الصور من 1 لـ 8)
  treePhotos: [
    {
      id: "t1",
      label: "",
      caption: "",
      image: "images/1.jpeg",
      preset: "christmasEve",
      accent: "#e25563",
      shape: "polaroid",
    },
    {
      id: "t2",
      label: "",
      caption: "",
      image: "images/2.jpeg",
      preset: "coffeeDate",
      accent: "#e6b963",
      shape: "circle",
    },
    {
      id: "t3",
      label: "",
      caption: "",
      image: "images/3.jpeg",
      preset: "winterWalk",
      accent: "#6ec6a8",
      shape: "polaroid",
    },
    {
      id: "t4",
      label: "",
      caption: "",
      image: "images/4.jpeg",
      preset: "sunset",
      accent: "#f4a261",
      shape: "circle",
    },
    {
      id: "t5",
      label: "",
      caption: "",
      image: "images/5.jpeg",
      preset: "stargazing",
      accent: "#9bb8ff",
      shape: "polaroid",
    },
    {
      id: "t6",
      label: "",
      caption: "",
      image: "images/6.jpeg",
      preset: "beachNight",
      accent: "#f28482",
      shape: "circle",
    },
    {
      id: "t7",
      label: "",
      caption: "",
      image: "images/7.jpeg",
      preset: "holdingHands",
      accent: "#e6b963",
      shape: "polaroid",
    },
    {
      id: "t8",
      label: "",
      caption: "",
      image: "images/8.jpeg",
      preset: "newYearSpark",
      accent: "#e25563",
      shape: "circle",
    },
  ],

  // ---------------- 4) وعود وكروت للسنة الجديدة ----------------
  promisesSection: {
    eyebrow: "وعود 2027",
    title: "حاجات أوعدك بيها في السنة الجديدة",
    subtitle: "اضغطي على كل كارت عشان تقلبيه ✨",
  },
  promises: [
    {
      frontIcon: "🌷",
      frontTitle: "أحلى قعدة وخروجة",
      backText: "لما يومك يبقى تقيل، عليا أحلى قعدة وخروجة تنسي بيها الدنيا.",
    },
    {
      frontIcon: "💌",
      frontTitle: "أسمعك دايمًا",
      backText: "أوعدك أكون أول واحد تفضفضيله، وأسمعلك بكل قلبي في أي وقت.",
    },
    {
      frontIcon: "📸",
      frontTitle: "ذكريات أكتر",
      backText: "نخرج أكتر ونتصور أكتر عشان شجرة الكريسماس الجاية تبقى مليانة صور!",
    },
    {
      frontIcon: "🫶",
      frontTitle: "سند وضحكة",
      backText: "أبقى دايمًا جنبك في الحلو والوحش، وأفكّرك قد إيه إنتِ مميزة.",
    },
  ],

  // ---------------- 5) الخاتمة (2027) ----------------
  finale: {
    englishHeadline: "Stay With Me in 2027",
    arabicHeadline: "كل سنة وإحنا مع بعض",
    subtext: "السنين بتعدي وبتغير حاجات كتير .. بس احنا عمرنا م نتغير ولا مكانتنا ف قلب بعض عمرها هتتغير",
    targetYearIso: "2027-01-01T00:00:00",
    afterMidnightTitle: "Happy New Year 2027! 🎉",
    buttonText: "اضغطي للتهنئة والألعاب النارية 🎆",
    replayEnvelopeText: "افتحي الجواب تاني 💌",
    footerText: "اتعمل بحب ليكي ❤️",
  },
};
