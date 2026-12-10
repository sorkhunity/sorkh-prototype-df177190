import { Course, Lesson, Badge, UserProfile, PricingPlan } from './types';

export const LEVEL_LABELS: Record<string, string> = {
  beginner: 'مبتدی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته',
};

export const CATEGORY_LABELS: Record<string, string> = {
  ai_robotics: 'هوش مصنوعی و رباتیک',
  game_dev: 'بازی‌سازی',
  ai: 'هوش مصنوعی',
  security: 'امنیت',
};

export const INITIAL_USER: UserProfile = {
  name: 'آریا رادمنش',
  age: 14,
  xp: 1250,
  streak: 7,
  rank: 'کدنویس جوان (رتبه ۴ کل)',
  avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
  activePlan: 'silver',
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'ai-bot-maker',
    title: 'ساخت ربات هوشمند دیسکورد و تلگرام با پایتون',
    description: 'یادگیری هوش مصنوعی و ساخت اولین ربات هوشمند شخصی برای بازی و پاسخگویی به چت‌ها با کتابخانه‌های مدرن پایتون.',
    category: 'ai_robotics',
    level: 'intermediate',
    lessonsCount: 12,
    duration: '۴ ساعت و نیم',
    progress: 65,
    coverUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'دکتر سینا مرادی',
    rating: 4.9,
    tags: ['پایتون', 'هوش مصنوعی', 'Discord.py', 'OpenAI API']
  },
  {
    id: 'python-game-dev',
    title: 'بازی‌سازی با پایتون و هوش مصنوعی (PyGame)',
    description: 'ساخت یک بازی دوبعدی هیجان‌انگیز با دشمنان هوشمند و سیستم پاداش‌دهی با هوش مصنوعی.',
    category: 'game_dev',
    level: 'beginner',
    lessonsCount: 10,
    duration: '۳ ساعت',
    progress: 20,
    coverUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'سارا تقوی',
    rating: 4.8,
    tags: ['پایتون', 'PyGame', 'الگوریتم']
  },
  {
    id: 'ai-prompt-master',
    title: 'جادوگر پرامپت و ساخت اپ با LLM',
    description: 'چگونه بهترین دستورات را به مدل‌های هوش مصنوعی بدهیم و اپلیکیشن‌های خلاقانه بسازیم.',
    category: 'ai',
    level: 'beginner',
    lessonsCount: 8,
    duration: '۲ ساعت',
    progress: 0,
    coverUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'آریا مصلحی',
    rating: 5.0,
    tags: ['Prompt Engineering', 'ChatGPT', 'API']
  },
  {
    id: 'python-hacker-ethics',
    title: 'مبانی هک قانون‌مند و امنیت سایبری با پایتون',
    description: 'آشنایی با تست نفوذ مقدماتی، ابزارهای اسکن پورت و امنیت شبکه با اسکریپت‌های پایتون.',
    category: 'security',
    level: 'advanced',
    lessonsCount: 15,
    duration: '۶ ساعت',
    progress: 0,
    coverUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    instructor: 'نیما بهرامی',
    rating: 4.7,
    tags: ['امنیت', 'Socket', 'اسکریپت‌نویسی']
  }
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'l-1',
    courseId: 'ai-bot-maker',
    title: '۱. مقدمه و آشنایی با ساختار ربات‌های هوشمند',
    duration: '۱۵ دقیقه',
    completed: true,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    summary: 'در این درس یاد می‌گیریم ربات چطور پیام‌ها را دریافت می‌کند و چطور با کتابخانه‌های پایتون می‌توانیم یک بستر ارتباطی برقرار کنیم.',
    challengePrompt: 'یک متغیر به نام bot_name تعریف کنید و مقدار آن را برابر با رشته "DanixBot" قرار دهید و چاپ کنید.',
    starterCode: '# تمرین درس اول\nbot_name = ""\nprint("سلام، نام ربات من است:", bot_name)',
    solutionCode: 'bot_name = "DanixBot"\nprint("سلام، نام ربات من است:", bot_name)'
  },
  {
    id: 'l-2',
    courseId: 'ai-bot-maker',
    title: '۲. اتصال به API هوش مصنوعی و ارسال اولین درخواست',
    duration: '۲۲ دقیقه',
    completed: true,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    summary: 'نحوه استفاده از توکن کلید API و ارسال یک پرامپت ساده به مدل هوش مصنوعی با پایتون.',
    challengePrompt: 'یک تابع به نام ask_ai بنویسید که یک سوال دریافت کرده و پاسخ ساختگی هوش مصنوعی را برگرداند.',
    starterCode: 'def ask_ai(question):\n    # کد خود را اینجا بنویسید\n    return ""\n\nprint(ask_ai("سلام چطوری؟"))',
    solutionCode: 'def ask_ai(question):\n    return "سلام! من DanixBot هستم و آماده‌ام به سوالات پایتونی شما پاسخ دهم."\n\nprint(ask_ai("سلام چطوری؟"))'
  },
  {
    id: 'l-3',
    courseId: 'ai-bot-maker',
    title: '۳. پیاده‌سازی حافظه مکالمه در ربات (Context)',
    duration: '۱۸ دقیقه',
    completed: false,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    summary: 'ربات‌ها چطور تاریخچه چت قبلی را به خاطر می‌سپارند؟ در این ویدیو ساختار لیست و دیکشنری در پایتون را برای ذخیره پیام‌ها مرور می‌کنیم.',
    challengePrompt: 'یک لیست به نام chat_history بسازید که شامل سه پیام نمونه باشد و طول آن را با تابع len چاپ کنید.',
    starterCode: '# لیست تاریخچه چت\nchat_history = []\n# پیام‌ها را اضافه کنید\n\nprint(len(chat_history))',
    solutionCode: 'chat_history = ["سلام", "چطور می‌توانم پایتون یاد بگیرم؟", "با دوره‌های Danix.ai!"]\nprint(len(chat_history))'
  },
  {
    id: 'l-4',
    courseId: 'ai-bot-maker',
    title: '۴. راه‌اندازی سرور محلی و تست تعاملی ربات',
    duration: '۲۵ دقیقه',
    completed: false,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    summary: 'تست نهایی ربات در محیط شبیه‌ساز ابری پایتون و رفع خطاهای رایج سینتکس.',
    challengePrompt: 'یک حلقه while بسازید که تا زمانی که کاربر کلمه "خروج" را وارد نکرده، پیام دریافت کند.',
    starterCode: 'while True:\n    user_input = "سلام"\n    if user_input == "خروج":\n        break\n    print("پاسخ ربات: خوشحالم!")\n    break',
    solutionCode: 'user_input = "سلام"\nwhile user_input != "خروج":\n    print("پاسخ ربات: خوشحالم!")\n    user_input = "خروج"'
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'b-1',
    title: 'اولین خط کد',
    description: 'اجرای موفق اولین اسکریپت پایتون در کلود آیدی',
    icon: '💻',
    unlocked: true,
    unlockedAt: '۱۴۰۳/۰۸/۱۲'
  },
  {
    id: 'b-2',
    title: 'استریک ۷ روزه',
    description: '۷ روز متوالی یادگیری و کدنویسی بدون وقفه',
    icon: '🔥',
    unlocked: true,
    unlockedAt: '۱۴۰۳/۰۸/۲۰'
  },
  {
    id: 'b-3',
    title: 'استاد هوش مصنوعی',
    description: 'اتمام موفق تمام درس‌های پایه هوش مصنوعی و رباتیک',
    icon: '🤖',
    unlocked: false
  },
  {
    id: 'b-4',
    title: 'اشکال‌زدای حرفه‌ای',
    description: 'رفع ۱۰ خطای کد با کمک دستیار هوشمند DanixBot',
    icon: '⚡',
    unlocked: false
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'bronz',
    name: 'پلن برنزی',
    priceMonthly: '۲۹۰,۰۰۰ تومان',
    priceYearly: '۲,۹۰۰,۰۰۰ تومان',
    numericMonthly: 290000,
    numericYearly: 2900000,
    features: [
      'دسترسی به ۳ دوره مقدماتی پایتون',
      'محیط کلود آیدی استاندارد',
      'پشتیبانی انجمن کاربران',
      'گواهی پایان دوره دیجیتال'
    ],
    color: 'border-[#0F172A]/40'
  },
  {
    id: 'silver',
    name: 'پلن نقره‌ای',
    priceMonthly: '۶۹۰,۰۰۰ تومان',
    priceYearly: '۶,۹۰۰,۰۰۰ تومان',
    numericMonthly: 690000,
    numericYearly: 6900000,
    popular: true,
    features: [
      'دسترسی کامل به تمام دوره‌ها (هوش مصنوعی و بازی‌سازی)',
      'کلود آیدی پیشرفته با ذخیره ابری نامحدود',
      'دستیار هوشمند نامحدود DanixBot',
      'جلسات رفع اشکال زنده ماهانه',
      'بج‌های انحصاری گیمیفیکیشن'
    ],
    color: 'border-[#38BDF8] shadow-lg shadow-[#0F172A]/30'
  },
  {
    id: 'gold',
    name: 'پلن طلایی VIP',
    priceMonthly: '۱,۴۹۰,۰۰۰ تومان',
    priceYearly: '۱۴,۹۰۰,۰۰۰ تومان',
    numericMonthly: 1490000,
    numericYearly: 14900000,
    features: [
      'تمام امکانات پلن نقره‌ای',
      'MENTOR خصوصی (منتورینگ اختصاصی هفتگی)',
      'امکان شرکت در مسابقات هکاتون و جوایز نقدی',
      'پروژه‌های واقعی استخدام و کارآموزی',
      'مشاوره مسیر شغلی هوش مصنوعی'
    ],
    color: 'border-[#38BDF8]/40'
  }
];
