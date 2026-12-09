/**
 * تنظیمات اصلی و کاتالوگ محصولات صنایع چوبی اشی کابین
 * تمام قیمت‌ها به تومان است. برای تغییر قیمت‌ها یا اطلاعات تماس در آینده،
 * فقط مقادیر همین فایل را ویرایش کنید.
 */

window.ASHI_CONFIG = {
  brand: {
    nameFa: 'صنایع چوبی اشی کابین',
    nameEn: 'ASHI CABINET',
    managerTitle: 'آقای راسخی',
    welcomeMessage: 'به صنایع چوبی اشی کابین خوش آمدید',
    tagline: 'طراحی و اجرای تخصصی کابینت آشپزخانه، کمد دیواری و تی‌وی وال در تبریز',
    address: 'تبریز، شهرک شهید مدنی (خانم گلی)، خیابان شهید چمران، پلاک ۲۸',
    phoneDisplay: '۰۹۱۴۳۷۱۸۲۹۰',
    phoneRaw: '09143718290',
    whatsappInternational: '989143718290',
    instagramHandle: '@ashi_cabinet',
    instagramUrl: 'https://instagram.com/ashi_cabinet',
    telegramHandle: '@ashi_cabinet',
    telegramUrl: 'https://t.me/ashi_cabinet',
    isSocialPlaceholder: true,
    // برای اتصال مستقیم به بک‌اند یا بات تلگرام در فاز نهایی، آدرس وب‌هوک را اینجا بگذارید
    orderWebhookUrl: ''
  },

  heroSlides: [
    {
      index: '۰۱',
      titleTop: 'هنر چوب و',
      titleLight: 'معماری مدرن',
      desc: 'طراحی و اجرای تخصصی کابینت آشپزخانه، کمد دیواری و تی‌وی وال در تبریز با مدیریت آقای راسخی؛ همراه با انتخاب متریال، پالت رنگ و برآورد شفاف قیمت.',
      frames: [
        { portfolioId: 'k-01', label: 'کابینت انزو و جزیره کرو', image: './assets/images/hero-kitchen.jpg' },
        { portfolioId: 'k-02', label: 'هایگلاس و بتن روشن', image: './assets/images/cat-kitchen-gloss.jpg' },
        { portfolioId: 't-01', label: 'تی‌وی وال مدرن', image: './assets/images/cat-tvwall.jpg' }
      ]
    },
    {
      index: '۰۲',
      titleTop: 'کمد دیواری',
      titleLight: 'دقیق و جادار',
      desc: 'ساخت کمد دیواری‌های چهارچوب و بدنه‌دار با درب‌های ریلی و بازشو در رنگ‌های ساده، بتنی و طرح چوب متناسب با فضای اتاق شما.',
      frames: [
        { portfolioId: 'w-01', label: 'کمد ریلی بدنه‌دار', image: './assets/images/cat-wardrobe.jpg' },
        { portfolioId: 'w-02', label: 'کمد بازشو کلاسیک', image: './assets/images/cat-wardrobe-hinged.jpg' },
        { portfolioId: 'k-01', label: 'کابینت مدرن', image: './assets/images/hero-kitchen.jpg' }
      ]
    },
    {
      index: '۰۳',
      titleTop: 'تی‌وی وال',
      titleLight: 'لوکس پذیرایی',
      desc: 'ترکیب ترمووال، ماربل شیت و نورپردازی مخفی برای ساخت نقطه کانونی چشم‌نواز در نشیمن و پذیرایی خانه شما.',
      frames: [
        { portfolioId: 't-01', label: 'ترمووال و ماربل مشکی', image: './assets/images/cat-tvwall.jpg' },
        { portfolioId: 't-02', label: 'تی‌وی وال پلی‌اورتان', image: './assets/images/cat-tvwall-modern.jpg' },
        { portfolioId: 'w-01', label: 'نمای چوب طبیعی', image: './assets/images/cat-wardrobe.jpg' }
      ]
    },
    {
      index: '۰۴',
      titleTop: 'متریال و',
      titleLight: 'یراق درجه یک',
      desc: 'انتخاب آزادانه بین پالت رنگ‌های منتخب اشی کابین و یراق‌آلات آرام‌بند، پروفیل دستگیره مخفی و زیرسینک ضدآب PVC.',
      frames: [
        { portfolioId: 'h-01', label: 'لولا آرام‌بند و پروفیل مخفی', image: './assets/images/cat-hardware.jpg' },
        { portfolioId: 'm-01', label: 'سمپل رنگ و متریال', image: './assets/images/cat-materials.jpg' },
        { portfolioId: 'k-02', label: 'آشپزخانه مدرن', image: './assets/images/cat-kitchen-gloss.jpg' }
      ]
    }
  ],

  showcaseCategories: [
    {
      id: 'kitchen',
      number: '۰۱',
      title: 'کابینت آشپزخانه',
      subtitle: 'MDF، هایگلاس، انزو و پلی‌اورتان',
      description: 'طراحی و اجرای کابینت‌های مدرن، کلاسیک و جزیره‌های منحنی با یراق‌آلات آرام‌بند و محاسبه هوشمند محیط.',
      image: './assets/images/hero-kitchen.jpg',
      targetSection: 'configurator',
      presetCategory: 'kitchen',
      ctaText: 'مشاهده گالری و محاسبه قیمت'
    },
    {
      id: 'wardrobe',
      number: '۰۲',
      title: 'کمد دیواری',
      subtitle: 'چهارچوب و بدنه‌دار | ریلی و بازشو',
      description: 'کمد دیواری‌های جادار تمام‌قد متناسب با فضای اتاق خواب، در دو ساختار چهارچوب یا بدنه‌دار با درب ریلی و لولایی.',
      image: './assets/images/cat-wardrobe.jpg',
      targetSection: 'configurator',
      presetCategory: 'wardrobe',
      ctaText: 'محاسبه متراژ و ثبت سفارش'
    },
    {
      id: 'tvwall',
      number: '۰۳',
      title: 'تی‌وی وال',
      subtitle: 'ترکیب چوب، ماربل شیت و نورپردازی',
      description: 'اجرای دیوار تلویزیون مدرن با ترمووال، ماربل شیت و باکس‌های مخفی هماهنگ با دکوراسیون پذیرایی.',
      image: './assets/images/cat-tvwall.jpg',
      targetSection: 'configurator',
      presetCategory: 'tvwall',
      ctaText: 'انتخاب مدل و ثبت سفارش'
    },
    {
      id: 'colors',
      number: '۰۴',
      title: 'نمونه رنگ‌ها',
      subtitle: 'براق، مات، بتن و طرح چوب‌های لوکس',
      description: 'مجموعه رنگ‌های منتخب سفید براق و مات، نقره‌ای، بتن روشن و تیره، سون اوک براق/برجسته و لیون.',
      image: './assets/images/cat-materials.jpg',
      targetSection: 'colors-section',
      presetCategory: null,
      ctaText: 'بررسی پالت رنگ و متریال'
    },
    {
      id: 'hardware',
      number: '۰۵',
      title: 'یراق‌آلات و تجهیزات',
      subtitle: 'آرام‌بند، دستگیره مخفی و جانمایی دقیق',
      description: 'استانداردسازی لولاهای آرام‌بند، دستگیره‌های مخفی، سینک توکار، هود، گاز و کاور پکیج برای آشپزخانه بی‌نقص.',
      image: './assets/images/cat-hardware.jpg',
      targetSection: 'hardware-section',
      presetCategory: null,
      ctaText: 'مشاهده جزئیات فنی و یراق'
    }
  ],

  materials: [
    {
      id: 'mdf',
      name: 'MDF',
      english: 'Melamine MDF',
      note: 'اقتصادی، مقاوم و پرکاربرد'
    },
    {
      id: 'highgloss',
      name: 'هایگلاس',
      english: 'High Gloss',
      note: 'سطح براق و مدرن با انعکاس نور بالا'
    },
    {
      id: 'enzo',
      name: 'انزو',
      english: 'Enzo Lacquer',
      note: 'پروفیل ابزارخورده لوکس و یکدست'
    },
    {
      id: 'polyurethane',
      name: 'پلی‌اورتان',
      english: 'Polyurethane',
      note: 'رنگ پوششی درجه‌یک، مقاوم در برابر رطوبت'
    }
  ],

  colors: [
    {
      id: 'sefid-barraq',
      name: 'سفید براق',
      group: 'ساده و مدرن',
      finish: 'براق آینه‌ای',
      swatchStyle: 'linear-gradient(135deg, #ffffff 0%, #f1f0ec 55%, #ffffff 100%)',
      glossy: true
    },
    {
      id: 'sefid-mat',
      name: 'سفید مات',
      group: 'ساده و مدرن',
      finish: 'سوپرمات مخملی',
      swatchStyle: '#F4F1EA',
      glossy: false
    },
    {
      id: 'noqreyi-metalik',
      name: 'نقره‌ای متالیک',
      group: 'متالیک',
      finish: 'ذره‌دار متالیک',
      swatchStyle: 'linear-gradient(135deg, #b8bcc2 0%, #8f959d 50%, #c7cbd1 100%)',
      glossy: true
    },
    {
      id: 'noqreyi-barraq',
      name: 'نقره‌ای براق',
      group: 'متالیک',
      finish: 'براق صیقلی',
      swatchStyle: 'linear-gradient(135deg, #d7dade 0%, #a5aab2 48%, #e4e7ea 100%)',
      glossy: true
    },
    {
      id: 'beton-roshan',
      name: 'بتن روشن',
      group: 'طرح بتن و سنگ',
      finish: 'مات بافت‌دار',
      swatchStyle: 'linear-gradient(145deg, #c9c5bd 0%, #b5b0a7 50%, #d3cfc7 100%)',
      texture: 'concrete-light',
      glossy: false
    },
    {
      id: 'beton-tire',
      name: 'بتن تیره',
      group: 'طرح بتن و سنگ',
      finish: 'مات سنگ‌نما',
      swatchStyle: 'linear-gradient(145deg, #5d5b58 0%, #44423f 55%, #6b6863 100%)',
      texture: 'concrete-dark',
      glossy: false
    },
    {
      id: 'sevenoak-barraq',
      name: 'سون اوک براق',
      group: 'طرح چوب',
      finish: 'چوب بلوط براق',
      swatchStyle: 'repeating-linear-gradient(90deg, #a87b4f 0px, #a87b4f 6px, #986b41 8px, #b48759 14px)',
      texture: 'wood',
      glossy: true
    },
    {
      id: 'sevenoak-barjaste',
      name: 'سون اوک برجسته',
      group: 'طرح چوب',
      finish: 'بافت برجسته طبیعی',
      swatchStyle: 'repeating-linear-gradient(90deg, #956a41 0px, #855b35 5px, #a2774c 9px, #8d633b 15px)',
      texture: 'wood',
      glossy: false
    },
    {
      id: 'lyon-roshan',
      name: 'لیون روشن',
      group: 'طرح چوب',
      finish: 'چوب روشن گرم',
      swatchStyle: 'repeating-linear-gradient(90deg, #caa882 0px, #bfa079 7px, #d3b48f 12px, #c4a37b 18px)',
      texture: 'wood',
      glossy: false
    },
    {
      id: 'lyon-tire',
      name: 'لیون تیره',
      group: 'طرح چوب',
      finish: 'گردویی عمیق',
      swatchStyle: 'repeating-linear-gradient(90deg, #5a3e28 0px, #4b321f 6px, #684930 11px, #523723 17px)',
      texture: 'wood',
      glossy: false
    },
    {
      id: 'custom',
      name: 'رنگ دلخواه',
      group: 'سفارشی',
      finish: 'ثبت کد یا توضیح رنگ در یادداشت',
      swatchStyle: 'conic-gradient(from 45deg, #C89B54, #E7DEC8, #5A4231, #8D9297, #C89B54)',
      isCustom: true
    }
  ],

  pricing: {
    kitchen: {
      multiplier: 1.2, // ۱۲۰ درصد محیط آشپزخانه
      rates: {
        mdf: 31000000,
        highgloss: 37000000,
        enzo: 45000000,
        polyurethane: 65000000
      }
    },
    wardrobe: {
      multiplier: 1.0,
      rates: {
        mdf: {
          frame: 16000000,
          fullbody: 22000000
        },
        highgloss: {
          frame: 20000000,
          fullbody: 28000000
        },
        enzo: null, // طبق نظر کارفرما محاسبه خودکار ندارد
        polyurethane: null
      }
    },
    tvwall: {
      rates: null // قیمت‌گذاری توافقی بر اساس ابعاد و متریال
    }
  },

  portfolio: [
    {
      id: 'k-01',
      title: 'کابینت مدرن انزو با جزیره منحنی',
      category: 'kitchen',
      categoryLabel: 'کابینت آشپزخانه',
      materialId: 'enzo',
      materialLabel: 'انزو',
      colorId: 'sefid-mat',
      colorLabel: 'سفید مات و لیون تیره',
      specs: 'دستگیره مخفی، لولا آرام‌بند، صفحه ۵ سانت، جزیره کرو',
      image: './assets/images/hero-kitchen.jpg'
    },
    {
      id: 'k-02',
      title: 'کابینت هایگلاس با ترکیب بتن روشن',
      category: 'kitchen',
      categoryLabel: 'کابینت آشپزخانه',
      materialId: 'highgloss',
      materialLabel: 'هایگلاس',
      colorId: 'beton-roshan',
      colorLabel: 'سفید براق و بتن روشن',
      specs: 'یونیت هوایی پلکانی (مدرن)، مابین ماربل شیت، یخچال ساید',
      image: './assets/images/cat-kitchen-gloss.jpg'
    },
    {
      id: 'w-01',
      title: 'کمد دیواری بدنه‌دار با درب ریلی و نور مخفی',
      category: 'wardrobe',
      categoryLabel: 'کمد دیواری',
      materialId: 'mdf',
      materialLabel: 'MDF',
      wardrobeBody: 'fullbody',
      wardrobeDoor: 'sliding',
      colorId: 'lyon-roshan',
      colorLabel: 'لیون روشن و سفید مات',
      specs: 'ساختار بدنه‌دار، درب ریلی بی‌صدا، نورپردازی LED داخل کمد',
      image: './assets/images/cat-wardrobe.jpg'
    },
    {
      id: 'w-02',
      title: 'کمد دیواری تمام‌قد با درب بازشو کلاسیک',
      category: 'wardrobe',
      categoryLabel: 'کمد دیواری',
      materialId: 'highgloss',
      materialLabel: 'هایگلاس',
      wardrobeBody: 'frame',
      wardrobeDoor: 'hinged',
      colorId: 'sevenoak-barjaste',
      colorLabel: 'سون اوک برجسته و کرم مات',
      specs: 'لولاهای آرام‌بند، دستگیره خطی شامپاینی، چهارچوب مستحکم',
      image: './assets/images/cat-wardrobe-hinged.jpg'
    },
    {
      id: 't-01',
      title: 'تی‌وی وال لوکس با ماربل شیت و ترمووال',
      category: 'tvwall',
      categoryLabel: 'تی‌وی وال',
      materialId: 'mdf',
      materialLabel: 'MDF و ماربل شیت',
      colorId: 'lyon-tire',
      colorLabel: 'لیون تیره و ماربل مشکی',
      specs: 'ترمووال شیاردار، نور مخفی هالوژن و باکس معلق زیر تلویزیون',
      image: './assets/images/cat-tvwall.jpg'
    },
    {
      id: 't-02',
      title: 'تی‌وی وال مینیمال با باکس‌های پلی‌اورتان',
      category: 'tvwall',
      categoryLabel: 'تی‌وی وال',
      materialId: 'polyurethane',
      materialLabel: 'پلی‌اورتان',
      colorId: 'beton-tire',
      colorLabel: 'بتن تیره و چوب گرم',
      specs: 'کشوهای تاچ آرام‌بند، داکت مخفی کابل، طراحی متقارن',
      image: './assets/images/cat-tvwall-modern.jpg'
    },
    {
      id: 'm-01',
      title: 'مجموعه سمپل رنگ و متریال‌های منتخب',
      category: 'colors',
      categoryLabel: 'نمونه رنگ‌ها',
      materialId: 'highgloss',
      materialLabel: 'چوب، بتن و براق',
      colorId: 'sevenoak-barraq',
      colorLabel: 'طیف رنگ‌های اشی کابین',
      specs: 'سمپل واقعی سفید، نقره‌ای، بتن، سون اوک و لیون پیش از سفارش',
      image: './assets/images/cat-materials.jpg'
    },
    {
      id: 'h-01',
      title: 'جزئیات یراق‌آلات آرام‌بند و پروفیل مخفی',
      category: 'hardware',
      categoryLabel: 'یراق‌آلات',
      materialId: 'mdf',
      materialLabel: 'یراق درجه یک',
      colorId: 'noqreyi-metalik',
      colorLabel: 'برنز، مشکی مات و استیل',
      specs: 'لولای آرام‌بند برند، ریل تلسکوپی، دستگیره پروفیلی مخفی',
      image: './assets/images/cat-hardware.jpg'
    }
  ],

  hardwareHighlights: [
    {
      title: 'لولاهای آرام‌بند و معمولی',
      badge: 'حرکت بی‌صدا',
      desc: 'استفاده از لولاهای کلیپسی آرام‌بند ضدزنگ برای جلوگیری از کوبیده شدن درب‌ها و افزایش طول عمر کابینت.'
    },
    {
      title: 'دستگیره مخفی یا روکار',
      badge: 'سبک مدرن و کلاسیک',
      desc: 'اجرای دقیق پروفیل‌های G / L توکار برای ظاهری یکدست، یا نصب دستگیره‌های خطی و کلاسیک متناسب با طرح.'
    },
    {
      title: 'سینک، گاز، هود و کاور پکیج',
      badge: 'جانمایی استاندارد',
      desc: 'برش دقیق صفحه رویه ۳ یا ۵ سانتی برای سینک توکار/روکار، گاز صفحه‌ای، هود مخفی یا مورب و یونیت ضدآب PVC زیر سینک.'
    },
    {
      title: 'مابین کابینت و جزیره کرو',
      badge: 'تکمیل زیبایی فضا',
      desc: 'اجرای مابین کابینت با ماربل شیت ضدحرارت یا MDF هماهنگ، به همراه امکان ساخت جزیره‌های مدرن ساده یا منحنی (کرو).'
    }
  ]
};
