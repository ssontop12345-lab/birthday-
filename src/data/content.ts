export interface GiftBoxContent {
  id: string;
  numberLabel: string;
  title: string;
  closedHint: string;
  messageLines: string[];
  variant: 'satin-blush' | 'pearl-champagne' | 'dusty-rose';
}

export const COUNTDOWN_CONTENT = {
  brand: 'JUMAN',
  kicker: 'شي صغير بانتظار الموعد',
  lines: [
    'جمان... أكو شي صغير مستنيج 🎀',
    'بس بعده مو وقته',
    'باقي وقت بسيط وتنكشف لج مفاجأتج',
    'خليج قريبة...',
  ],
  labels: {
    days: 'يوم',
    hours: 'ساعة',
    minutes: 'دقيقة',
    seconds: 'ثانية',
  },
} as const;

export const WELCOME_CONTENT = {
  title: 'JUMAN',
  subtitle: 'A little surprise made just for you',
  kicker: 'بداية الحكاية',
  lines: [
    'جمان...',
    'أدري يمكن تستغربين شنو هاي الصفحة 😭',
    'بس حبيت هالمرة ما تكون معايدتي مجرد كلمتين وتنتهي',
    'فگلت أسويلج شي مختلف شوي',
    'شي مرتب على ذوقج وبيه تفاصيل صغيرة اخترتها حتى تكون إلج وحدج',
    'فخذي راحتج وانزلي شوي شوي واكتشفيه للنهاية 🎀',
  ],
  ctaLabel: 'يلا نبدأ؟',
} as const;

export const CELEBRATION_CONTENT = {
  ageNumber: '20',
  englishHeadline: 'Finally 20!',
  arabicHeadline: 'كل عام وإنتِ بألف خير يا جمان 🎀',
  promptBeforeBlow: 'المسي الكعكة أو اضغطي على الشموع حتى تطفيها',
  blowButtonLabel: 'أطفئي الشموع',
  postBlowLines: [
    'يلا هسه صار لازم أمنية حلوة تنحقق إلج 🎂',
    'وإن شاء الله كل أمنية تتمنيها بهالعشرين تلقى طريقها إلج',
  ],
} as const;

export const SONG_CONTENT = {
  englishTitle: 'A Song For You 🎧',
  kicker: 'إحساس هاليوم',
  lines: [
    'بعض الأغاني إلها جو خاص',
    'ومو كل أغنية نختارها تكون مجرد لحن',
    'هذي الأغنية من اختياراتج',
    'فگلت لازم يكون إلها مكان بهاليوم',
    'حتى تصير جزء من هالذكرى الحلوة',
  ],
  note: 'التشغيل الكامل داخل المشغل يعتمد على حساب Spotify وجلسة الدخول، ويمكنج فتحها مباشرة من الزر إذا حبيتي.',
} as const;

export const GIFTS_CONTENT = {
  title: 'عندي لج ثلاث هدايا صغيرة 🎁',
  subtitleLines: [
    'كل وحدة بيها شي مختلف',
    'وما يصير تتركين وحدة منهن بدون ما تفتحينها 😭',
  ],
  openPrompt: 'اضغطي لفتح الهدية',
  openedLabel: 'انفتحت',
  boxes: [
    {
      id: 'gift-1',
      numberLabel: '٠١',
      title: 'أمنية إلج',
      closedHint: 'هدية أولى تنتظرج',
      variant: 'satin-blush',
      messageLines: [
        'أتمنى تكون هالسنة أخف على قلبج',
        'وتصير بيها أشياء حلوة أكثر من اللي تتوقعين',
        'وتحصلين فرص تفرحج وتخلّيج فخورة بنفسج',
        'وكل تعب مرّيتي بيه يتحول لشي يستاهل',
      ],
    },
    {
      id: 'gift-2',
      numberLabel: '٠٢',
      title: 'كلمة حلوة',
      closedHint: 'شي بسيط من القلب',
      variant: 'pearl-champagne',
      messageLines: [
        'أكو أشخاص بيهم تفاصيل لطيفة',
        'يمكن هم نفسهم ما ينتبهون إلها',
        'بس تخلي وجودهم مختلف عن غيرهم',
        'وجمان أتمنى تبقين دائماً محتفظة بهالشي الحلو بيج',
        'ولا تفقدين ابتسامتج مهما صار',
      ],
    },
    {
      id: 'gift-3',
      numberLabel: '٠٣',
      title: 'مفاجأة صغيرة',
      closedHint: 'لا تتركينها مسدودة',
      variant: 'dusty-rose',
      messageLines: [
        'هاي مو مجرد هدية ثالثة 😭',
        'هاي تذكرة صغيرة إلج',
        'إنج تستاهلين تنفرحين وتنمدحين وتنشافين بعين حلوة',
        'مو بس بيوم ميلادج',
        'لكن بكل الأيام',
      ],
    },
  ] satisfies GiftBoxContent[],
} as const;

export const WISHES_CONTENT = {
  englishTitle: 'A New Chapter Begins',
  arabicTitle: 'بعمرج العشرين أتمنى لج...',
  items: [
    'أيام تجيب لج أخبار حلوة من حيث ما تتوقعين',
    'فرص جديدة تفتح لج أبواب ما كنتِ متخيلتها',
    'ناس وجودهم يريح بالج ويخلي الأيام ألطف',
    'لحظات تخلّيج تبتسمين من قلبج بدون سبب',
    'نجاحات صغيرة وكبيرة تخلّيج فخورة بنفسج',
    'أحلام تبدي تتحقق وحدة ورا الثانية',
    'راحة بال تظل وياج حتى بالأيام الصعبة',
    'وسنين جاية تكون أجمل من كل اللي تتمنينه',
  ],
} as const;

export const LETTER_CONTENT = {
  englishTitle: 'A Little Message For You',
  kicker: 'كلام هادئ إلج',
  paragraphs: [
    'جمان...',
    'يمكن معرفتنا بعدها جديدة بس أكو أشخاص حتى لو دخلوا حياتنا من فترة قصيرة يخلّون إلهم مكان حلو بيها',
    'وحبيت بهاليوم أسويلج شي مختلف عن المعايدات العادية\nشي بسيط بس كل تفصيلة بيه مختارة حتى تكون إلج',
    'وأتمنى من تشوفينه تبتسمين وتحسين شكد تستاهلين الأشياء الحلوة',
    'يمكن ما أعرف كل التفاصيل اللي تفرحج أو كل الأشياء اللي تتمنينها\nبس أتمنى هالسنة تحمل لج أشياء تشبه قلبج وتناسب ذوقج وتخليج مرتاحة ومبسوطة',
    'وأتمنى تبقى ضحكتج حاضرة وتكون الأيام الجاية ألطف وأحلى',
    'وبصراحة أتمنى هالصفحة تصير ذكرى لطيفة كلما شفتيها تتذكرين إن أكو أحد حب يسويلج شي مختلف حتى يفرحج بيومج',
  ],
} as const;

export const FINALE_CONTENT = {
  lines: [
    'كل عام وإنتِ بخير يا جمان 🎀',
    'وعقبال عشرين سنة جديدة مليانة فرح ونجاح وراحة بال',
    'أتمنى تكون بداية عمر حلو عليج',
    'وتبقين دائماً محاطة بالأشياء والناس اللي يخلّونج تبتسمين',
    'وإن شاء الله كل سنة تكون أحلى من اللي قبلها',
  ],
  englishSignOff: 'Happy 20th Birthday 🤍',
  signature: 'Made with a little extra care, just for Juman.',
  replayButtonLabel: 'إعادة التجربة من البداية',
  celebrateAgainLabel: 'لمعة احتفال إضافية',
} as const;

export const NAV_SECTIONS = [
  { id: 'welcome', label: 'البداية' },
  { id: 'celebration', label: 'العشرين' },
  { id: 'song', label: 'الأغنية' },
  { id: 'gifts', label: 'الهدايا' },
  { id: 'wishes', label: 'الأمنيات' },
  { id: 'letter', label: 'الرسالة' },
] as const;
