import { Language } from './types';

export interface Dictionary {
  title: string;
  subtitle: string;
  startNew: string;
  continueGame: string;
  customizeGirl: string;
  chooseCat: string;
  languageLabel: string;
  next: string;
  back: string;
  openCafe: string;
  save: string;
  resetSave: string;
  confirmReset: string;
  cancel: string;
  dayLabel: string;
  coinsLabel: string;
  resume: string;
  pause: string;
  pausedTitle: string;
  restartDay: string;
  mainMenu: string;
  recipes: string;
  audio: string;
  musicVolume: string;
  sfxVolume: string;
  muteAll: string;
  unmuteAll: string;
  girlNameLabel: string;
  girlNamePlaceholder: string;
  catNameLabel: string;
  catNamePlaceholder: string;
  tabSkin: string;
  tabHair: string;
  tabEyes: string;
  tabOutfit: string;
  tabAccessory: string;
  hairBob: string;
  hairLong: string;
  hairBuns: string;
  hairPonytail: string;
  hairHijab: string;
  outfitApronPink: string;
  outfitCardiganRose: string;
  outfitVestCocoa: string;
  outfitSailorCream: string;
  outfitTunicModest: string;
  accNone: string;
  accCatEars: string;
  accBow: string;
  accFlower: string;
  accBeret: string;
  accGlasses: string;
  catOrangeName: string;
  catOrangePerk: string;
  catBlackName: string;
  catBlackPerk: string;
  catWhiteName: string;
  catWhitePerk: string;
  catTabbyName: string;
  catTabbyPerk: string;
  careFeed: string;
  carePet: string;
  carePlay: string;
  careBathe: string;
  careSleep: string;
  meterHunger: string;
  meterHappy: string;
  meterClean: string;
  meterEnergy: string;
  recipeCoffee: string;
  recipeTea: string;
  recipeCupcake: string;
  recipeCost: string;
  recipePrice: string;
  recipeTime: string;
  recipeBookTitle: string;
  close: string;
  secondsShort: string;
  stepsCoffee: string[];
  stepsTea: string[];
  stepsCupcake: string[];
  stationCoffee: string;
  stationTea: string;
  stationPrep: string;
  stationOven: string;
  stationTrash: string;
  stationCounter: string;
  handEmpty: string;
  handBatter: string;
  handBurnt: string;
  handReady: string;
  tutorialTitle: string;
  tutorialSkip: string;
  tutorialGotIt: string;
  tutWelcome: string;
  tutBrewCoffee: string;
  tutFinishCoffee: string;
  tutServeCoffee: string;
  tutCareCat: string;
  tutPrepCupcake: string;
  tutDone: string;
  ledgerTitle: string;
  ledgerDay: string;
  ledgerSales: string;
  ledgerTips: string;
  ledgerCatBonus: string;
  ledgerCosts: string;
  ledgerWaste: string;
  ledgerNet: string;
  ledgerProfit: string;
  ledgerLoss: string;
  ledgerServed: string;
  ledgerMissed: string;
  ledgerRating: string;
  nextDay: string;
  noticeHandFull: string;
  noticeWrongOrder: string;
  noticeBurnt: string;
  noticeServed: string;
  noticeCatHappy: string;
  noticeCatSleep: string;
  noticeNoCoins: string;
  noticeMixFirst: string;
  noticeOvenBusy: string;
  noticeDiscard: string;
  phaseNote: string;
  morning: string;
  noon: string;
  afternoon: string;
  sunset: string;
  timeAm: string;
  timePm: string;
  catButton: string;
  defaultGirlName: string;
  defaultCatNames: Record<'orange' | 'black' | 'white' | 'tabby', string>;
}

export const TEXT: Record<Language, Dictionary> = {
  ar: {
    title: 'مقهى القطط',
    subtitle: 'قهوة دافئة، كعك الفانيلا، ورفيقة لطيفة',
    startNew: 'ابدأ لعبة جديدة',
    continueGame: 'متابعة اليوم',
    customizeGirl: 'صمّمي شخصيتك',
    chooseCat: 'اختاري قطتك',
    languageLabel: 'EN',
    next: 'التالي',
    back: 'رجوع',
    openCafe: 'افتحي المقهى',
    save: 'حفظ',
    resetSave: 'مسح التقدم',
    confirmReset: 'هل تريدين مسح الحفظ والبدء من جديد؟',
    cancel: 'إلغاء',
    dayLabel: 'اليوم',
    coinsLabel: 'عملة',
    resume: 'استمرار',
    pause: 'إيقاف',
    pausedTitle: 'استراحة لطيفة',
    restartDay: 'إعادة اليوم',
    mainMenu: 'القائمة الرئيسية',
    recipes: 'الوصفات',
    audio: 'الصوت',
    musicVolume: 'الموسيقى',
    sfxVolume: 'المؤثرات',
    muteAll: 'كتم الصوت',
    unmuteAll: 'تشغيل الصوت',
    girlNameLabel: 'اسمك',
    girlNamePlaceholder: 'اكتبي اسمك...',
    catNameLabel: 'اسم القطة',
    catNamePlaceholder: 'اكتبي اسم قطتك...',
    tabSkin: 'البشرة',
    tabHair: 'الشعر / الحجاب',
    tabEyes: 'العيون',
    tabOutfit: 'الملابس',
    tabAccessory: 'إكسسوار',
    hairBob: 'قصير',
    hairLong: 'طويل متموج',
    hairBuns: 'كعكتان',
    hairPonytail: 'ذيل حصان',
    hairHijab: 'حجاب أنيق',
    outfitApronPink: 'مريول الفراولة',
    outfitCardiganRose: 'كنزة وردية',
    outfitVestCocoa: 'صدرية كاكاو',
    outfitSailorCream: 'قميص كريمي',
    outfitTunicModest: 'ثوب محتشم',
    accNone: 'بدون',
    accCatEars: 'أذنا قطة',
    accBow: 'فيونكة',
    accFlower: 'وردة',
    accBeret: 'قبعة بيريه',
    accGlasses: 'نظارة دائرية',
    catOrangeName: 'البرتقالة الذهبية',
    catOrangePerk: 'إكراميات أكبر (+30%)',
    catBlackName: 'القطة المخملية',
    catBlackPerk: 'الزبائن ينتظرون أكثر (+25%)',
    catWhiteName: 'غيمة الفانيلا',
    catWhitePerk: 'خبز وتحضير أسرع (+30%)',
    catTabbyName: 'رمادية مخططة',
    catTabbyPerk: 'هدر أقل (-50%)',
    careFeed: 'إطعام',
    carePet: 'تربيت',
    carePlay: 'لعب',
    careBathe: 'حمام',
    careSleep: 'نوم',
    meterHunger: 'شبع',
    meterHappy: 'سعادة',
    meterClean: 'نظافة',
    meterEnergy: 'طاقة',
    recipeCoffee: 'قهوة دافئة',
    recipeTea: 'شاي بالعسل',
    recipeCupcake: 'كب كيك فانيلا',
    recipeCost: 'التكلفة',
    recipePrice: 'السعر',
    recipeTime: 'الوقت',
    recipeBookTitle: 'دفتر الوصفات',
    close: 'إغلاق',
    secondsShort: 'ث',
    stepsCoffee: [
      'اضغطي على ماكينة القهوة لبدء التحضير',
      'عندما تمتلئ، اضغطي مجدداً لإضافة الرغوة',
      'اضغطي على الزبون لتقديم الكوب'
    ],
    stepsTea: [
      'اضغطي على إبريق الشاي لغلي الماء',
      'عند الجاهزية، اضغطي مجدداً لإضافة العسل',
      'قدّمي الشاي الدافئ للزبون'
    ],
    stepsCupcake: [
      'اضغطي على طاولة العجين لخلط الفانيلا',
      'ضعي الخليط في الفرن وراقبي التوقيت الذهبي',
      'أخرجيه فور نضجه وتزيينه وقدّميه للزبون'
    ],
    stationCoffee: 'ماكينة القهوة',
    stationTea: 'إبريق الشاي',
    stationPrep: 'خلط العجين',
    stationOven: 'الفرن',
    stationTrash: 'سلة الهدر',
    stationCounter: 'منضدة التقديم',
    handEmpty: 'اليد فارغة',
    handBatter: 'خليط فانيلا',
    handBurnt: 'محترق!',
    handReady: 'جاهز للتقديم',
    tutorialTitle: 'درس اليوم الأول',
    tutorialSkip: 'تخطّي',
    tutorialGotIt: 'حسناً',
    tutWelcome: 'أهلاً بك في مقهى القطط! حضّري الطلبات خطوة بخطوة واعتني بقطتك لتحصلي على أفضل تقييم.',
    tutBrewCoffee: 'طلبك الأول قهوة! اضغطي على ماكينة القهوة المضاءة لبدء التحضير.',
    tutFinishCoffee: 'ممتاز! اضغطي على ماكينة القهوة مجدداً لإضافة الرغوة والتقاط الكوب.',
    tutServeCoffee: 'رائع! اضغطي الآن على الزبون لتقديم كوب القهوة الساخن.',
    tutCareCat: 'الزبائن يحبون القطط السعيدة! اضغطي على زر التربيت أو الإطعام بالأسفل.',
    tutPrepCupcake: 'للكب كيك: اخلطي العجين على الطاولة ثم اخبزيه في الفرن! استمتعي بيومك.',
    tutDone: 'أنت جاهزة تماماً! راقبي ساعة اليوم ودفتر الحسابات في المساء.',
    ledgerTitle: 'دفتر الحسابات اليومي',
    ledgerDay: 'تقرير اليوم',
    ledgerSales: 'المبيعات',
    ledgerTips: 'الإكراميات',
    ledgerCatBonus: 'مكافأة مزاج القطة',
    ledgerCosts: 'تكلفة المكونات',
    ledgerWaste: 'الهدر',
    ledgerNet: 'الصافي',
    ledgerProfit: 'ربح',
    ledgerLoss: 'خسارة',
    ledgerServed: 'طلبات قُدّمت',
    ledgerMissed: 'زبائن غادروا',
    ledgerRating: 'تقييم اليوم',
    nextDay: 'اليوم التالي',
    noticeHandFull: 'يدك مشغولة، قدّمي الطلب أو ضعيه بالسلة',
    noticeWrongOrder: 'هذا الزبون يريد طلباً آخر',
    noticeBurnt: 'احترق الكيك! تخلصي منه في السلة',
    noticeServed: 'تسلم يدك! +',
    noticeCatHappy: 'مياو! قطتك سعيدة جداً',
    noticeCatSleep: 'قطتك تغفو بهدوء في سريرها',
    noticeNoCoins: 'عملات غير كافية',
    noticeMixFirst: 'اخلطي عجين الفانيلا أولاً على الطاولة',
    noticeOvenBusy: 'الفرن مشغول الآن',
    noticeDiscard: 'تم رمي العنصر (سُجّل كهدر)',
    phaseNote: 'اليوم ٤ دقائق · الصباح إلى المساء',
    morning: 'صباح',
    noon: 'ظهر',
    afternoon: 'عصر',
    sunset: 'مساء',
    timeAm: 'ص',
    timePm: 'م',
    catButton: 'القطة',
    defaultGirlName: 'نور',
    defaultCatNames: {
      orange: 'مشمش',
      black: 'فحم',
      white: 'غيمة',
      tabby: 'سكر'
    }
  },
  en: {
    title: 'Kitty Cafe',
    subtitle: 'Warm coffee, vanilla cupcakes & a sweet cat friend',
    startNew: 'New Game',
    continueGame: 'Continue Day',
    customizeGirl: 'Style Your Barista',
    chooseCat: 'Adopt Your Cat',
    languageLabel: 'عربي',
    next: 'Next',
    back: 'Back',
    openCafe: 'Open Cafe',
    save: 'Save',
    resetSave: 'Reset Save',
    confirmReset: 'Clear saved progress and start fresh?',
    cancel: 'Cancel',
    dayLabel: 'Day',
    coinsLabel: 'coins',
    resume: 'Resume',
    pause: 'Pause',
    pausedTitle: 'Cozy Break',
    restartDay: 'Restart Day',
    mainMenu: 'Main Menu',
    recipes: 'Recipes',
    audio: 'Audio',
    musicVolume: 'Music',
    sfxVolume: 'SFX',
    muteAll: 'Mute',
    unmuteAll: 'Unmute',
    girlNameLabel: 'Your Name',
    girlNamePlaceholder: 'Enter name...',
    catNameLabel: 'Cat Name',
    catNamePlaceholder: 'Name your cat...',
    tabSkin: 'Skin',
    tabHair: 'Hair / Hijab',
    tabEyes: 'Eyes',
    tabOutfit: 'Outfit',
    tabAccessory: 'Accessory',
    hairBob: 'Bob',
    hairLong: 'Long Wavy',
    hairBuns: 'Twin Buns',
    hairPonytail: 'Ponytail',
    hairHijab: 'Hijab',
    outfitApronPink: 'Berry Apron',
    outfitCardiganRose: 'Rose Cardigan',
    outfitVestCocoa: 'Cocoa Vest',
    outfitSailorCream: 'Cream Collar',
    outfitTunicModest: 'Modest Tunic',
    accNone: 'None',
    accCatEars: 'Cat Ears',
    accBow: 'Big Bow',
    accFlower: 'Flower Clip',
    accBeret: 'Beret',
    accGlasses: 'Glasses',
    catOrangeName: 'Orange Ginger',
    catOrangePerk: 'Bigger tips (+30%)',
    catBlackName: 'Black Velvet',
    catBlackPerk: 'Longer patience (+25%)',
    catWhiteName: 'White Cloud',
    catWhitePerk: 'Faster baking (+30%)',
    catTabbyName: 'Grey Tabby',
    catTabbyPerk: 'Less waste (-50%)',
    careFeed: 'Feed',
    carePet: 'Pet',
    carePlay: 'Play',
    careBathe: 'Bathe',
    careSleep: 'Sleep',
    meterHunger: 'Full',
    meterHappy: 'Happy',
    meterClean: 'Clean',
    meterEnergy: 'Energy',
    recipeCoffee: 'Hot Coffee',
    recipeTea: 'Honey Tea',
    recipeCupcake: 'Vanilla Cupcake',
    recipeCost: 'Cost',
    recipePrice: 'Price',
    recipeTime: 'Time',
    recipeBookTitle: 'Recipe Book',
    close: 'Close',
    secondsShort: 's',
    stepsCoffee: [
      'Click the coffee machine to brew espresso',
      'When full, click again to add milk foam',
      'Click the matching customer to serve'
    ],
    stepsTea: [
      'Click the tea kettle to boil hot water',
      'When ready, click again to steep with honey',
      'Serve the warm teacup to the customer'
    ],
    stepsCupcake: [
      'Click the prep table to mix vanilla batter',
      'Place batter in the oven and watch it turn golden',
      'Take out when done (frosting auto-adds!) & serve'
    ],
    stationCoffee: 'Coffee Machine',
    stationTea: 'Tea Kettle',
    stationPrep: 'Prep Table',
    stationOven: 'Oven',
    stationTrash: 'Waste Bin',
    stationCounter: 'Service Counter',
    handEmpty: 'Empty Hands',
    handBatter: 'Vanilla Batter',
    handBurnt: 'Burnt!',
    handReady: 'Ready to Serve',
    tutorialTitle: 'Day 1 Guide',
    tutorialSkip: 'Skip',
    tutorialGotIt: 'Got it',
    tutWelcome: 'Welcome to Kitty Cafe! Prepare orders step by step and care for your cat for extra tips.',
    tutBrewCoffee: 'Your first order is coffee! Click the glowing coffee machine to start brewing.',
    tutFinishCoffee: 'Nice! Click the coffee machine again to add foam and pick up the cup.',
    tutServeCoffee: 'Now click the waiting customer to serve the hot coffee.',
    tutCareCat: 'Happy cats bring bigger tips! Try clicking Pet or Feed below.',
    tutPrepCupcake: 'For cupcakes: mix batter on the prep table, then bake in the oven!',
    tutDone: 'You are all set! Enjoy your first day until sunset.',
    ledgerTitle: 'Daily Ledger Book',
    ledgerDay: 'Day Report',
    ledgerSales: 'Sales',
    ledgerTips: 'Tips',
    ledgerCatBonus: 'Cat Mood Bonus',
    ledgerCosts: 'Ingredients',
    ledgerWaste: 'Waste',
    ledgerNet: 'Net Total',
    ledgerProfit: 'Profit',
    ledgerLoss: 'Loss',
    ledgerServed: 'Orders Served',
    ledgerMissed: 'Customers Left',
    ledgerRating: 'Day Rating',
    nextDay: 'Next Day',
    noticeHandFull: 'Hands full! Serve or trash item first',
    noticeWrongOrder: 'That customer wants a different order',
    noticeBurnt: 'Overbaked! Toss it in the waste bin',
    noticeServed: 'Served! +',
    noticeCatHappy: 'Meow! Your cat feels loved',
    noticeCatSleep: 'Your cat curls up for a cozy nap',
    noticeNoCoins: 'Not enough coins',
    noticeMixFirst: 'Mix vanilla batter on the prep table first',
    noticeOvenBusy: 'The oven is already baking',
    noticeDiscard: 'Discarded item (logged as waste)',
    phaseNote: '4 min day · Morning to Sunset',
    morning: 'Morning',
    noon: 'Noon',
    afternoon: 'Afternoon',
    sunset: 'Sunset',
    timeAm: 'AM',
    timePm: 'PM',
    catButton: 'Cat',
    defaultGirlName: 'Noor',
    defaultCatNames: {
      orange: 'Marmalade',
      black: 'Velvet',
      white: 'Cloud',
      tabby: 'Pebbles'
    }
  }
};
