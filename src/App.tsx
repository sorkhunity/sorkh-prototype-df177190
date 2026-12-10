import OrganizationServices from "./components/OrganizationServices";
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Terminal, Bot, LayoutDashboard, CreditCard, Award, Flame, 
  TrendingUp, Play, CheckCircle2, Send, Sparkles, RefreshCw, ChevronLeft, 
  ShieldCheck, Star, Zap, User, Clock, Check, AlertCircle, X
} from 'lucide-react';
import { INITIAL_USER, INITIAL_COURSES, INITIAL_LESSONS, INITIAL_BADGES, PRICING_PLANS } from './lib/data';
import { UserProfile, Course, Lesson, Badge, ChatMessage } from './lib/types';
import userPhoto_b44003af23b7f54e07b374_1 from "./assets/user-image-9a7ea26426b44003af23b7f54e07b374-1";

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'catalog' | 'player' | 'ide' | 'bot' | 'pricing'>('dashboard');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  
  // Selected course and lesson for player / IDE
  const [selectedCourseId, setSelectedCourseId] = useState<string>('ai-bot-maker');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('l-1');

  // IDE State
  const [codeContent, setCodeContent] = useState<string>(INITIAL_LESSONS[0].starterCode);
  const [consoleOutput, setConsoleOutput] = useState<string>('آماده اجرا... کلید "اجرای کد" را بزنید.');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // DanixBot State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'سلام آریا! من DanixBot هستم. ربات هوش مصنوعی مربی تو. سوالات پایتونی‌ات را بپرس تا با هم حلشان کنیم! 🤖',
      timestamp: 'اکنون'
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isBotThinking, setIsBotThinking] = useState<boolean>(false);

  // Pricing & Checkout modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<string | null>(null);
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hash-based routing sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['dashboard', 'catalog', 'player', 'ide', 'bot', 'pricing'].includes(hash)) {
        setActiveTab(hash as any);
      }
    };
    if (window.location.hash) {
      handleHashChange();
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab: 'dashboard' | 'catalog' | 'player' | 'ide' | 'bot' | 'pricing', courseId?: string, lessonId?: string) => {
    setActiveTab(tab);
    window.location.hash = `#/${tab}`;
    if (courseId) setSelectedCourseId(courseId);
    if (lessonId) setSelectedLessonId(lessonId);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Run Code handler in Python IDE
  const handleRunCode = () => {
    setIsRunning(true);
    setConsoleOutput('در حال کامپایل و اجرای کد پایتون در کانتینر ابری Danix...');
    setTimeout(() => {
      setIsRunning(false);
      if (codeContent.includes('print')) {
        setConsoleOutput(`>>> اجرای موفق اسکریپت پایتون:\nسلام، نام ربات من است: DanixBot\n[موفقیت] کد بدون خطا اجرا شد (+50 XP) ⚡`);
        setUser(prev => ({ ...prev, xp: prev.xp + 50 }));
        showToast('آفرین آریا! ۵۰ امتیاز XP گرفتی 🎉');
      } else {
        setConsoleOutput(`>>> خطا در اجرای کد (SyntaxError):\nدستور چاپ (print) یا مقداردهی متغیر یافت نشد. از کمک DanixBot استفاده کن!`);
      }
    }, 1000);
  };

  // Send message to DanixBot
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput,
      timestamp: 'الان'
    };

    setChatMessages(prev => [...prev, userMsg]);
    const query = chatInput;
    setChatInput('');
    setIsBotThinking(true);

    setTimeout(() => {
      let botReply = 'چه سوال خوبی! برای حل این مشکل در پایتون، حواست به تورفتگی‌ها (Indentation) و نام درست متغیرها باشد.';
      if (query.includes('خطا') || query.includes('ارور') || query.includes('error')) {
        botReply = 'خطاهای رایج پایتون معمولاً به خاطر نبستن پرانتز یا غلط اطلایی در نام متغیرهاست. کد ات را در کلود آیدی تست کن!';
      } else if (query.includes('ربات') || query.includes('دیسکورد')) {
        botReply = 'برای ساخت ربات دیسکورد در پایتون باید از کتابخانه discord.py استفاده کنی و یک توکن امن از ربات بگیری.';
      } else if (query.includes('سلام') || query.includes('چطور')) {
        botReply = 'سلام آریا! من آماده‌ام تا بهت کمک کنم پروژه‌های هوش مصنوعی خفن‌تری بسازی. چه بخشی از کد برات مبهمه؟';
      }

      setChatMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botReply,
        timestamp: 'الان'
      }]);
      setIsBotThinking(false);
    }, 1200);
  };

  // Handle Checkout / Payment flow
  const handleStartPayment = (planId: string) => {
    setSelectedPlanForCheckout(planId);
    setPaymentState('idle');
  };

  const handleProcessPayment = () => {
    setPaymentState('processing');
    setTimeout(() => {
      setPaymentState('success');
      setUser(prev => ({ ...prev, activePlan: selectedPlanForCheckout as any }));
      showToast('پرداخت موفقیت‌آمیز بود! اشتراک شما ارتقا یافت.');
    }, 1800);
  };

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const currentLesson = lessons.find(l => l.id === selectedLessonId) || lessons[0];
  const courseLessons = lessons.filter(l => l.courseId === selectedCourseId);

  return (
    <div className="min-h-screen bg-[#0F172A] text-neutral-100 font-sans selection:bg-[#38BDF8] selection:text-white" dir="rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#38BDF8] text-[#0F172A] px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#38BDF8]" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('dashboard')}>
            <img src={userPhoto_b44003af23b7f54e07b374_1} alt="Image" className="w-12 h-12 rounded-full object-contain shadow-lg shadow-[#0F172A]/50" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight text-white">Danix<span className="text-[#38BDF8]">.ai</span></h1>
                <span className="text-[10px] bg-[#38BDF8]/20 text-[#0F172A] border border-[#38BDF8]/40 px-2 py-0.5 rounded-full font-bold">نسخه نوجوانان</span>
              </div>
              <p className="text-xs text-neutral-400 font-medium">آکادمی هوش مصنوعی و پایتون</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#38BDF8]/20 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => navigateTo('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>داشبورد یادگیری</span>
            </button>
            <button
              onClick={() => navigateTo('catalog')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'catalog' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>دوره‌ها</span>
            </button>
            <button
              onClick={() => navigateTo('player')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'player' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>پخش درس</span>
            </button>
            <button
              onClick={() => navigateTo('ide')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'ide' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>کلود آیدی پایتون</span>
            </button>
            <button
              onClick={() => navigateTo('bot')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'bot' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>دستیار DanixBot</span>
            </button>
            <button
              onClick={() => navigateTo('pricing')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'pricing' 
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>خرید اشتراک</span>
            </button>
          </nav>

          {/* User Profile Summary & XP Badge */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-[#38BDF8]/30 border border-white/10 px-3.5 py-2 rounded-2xl">
              <div className="flex items-center gap-1.5 text-[#38BDF8] font-extrabold text-sm">
                <Award className="w-4 h-4 text-[#38BDF8] fill-[#38BDF8]" />
                <span>{user.xp} XP</span>
              </div>
              <div className="w-px h-4 bg-white/20 mx-1" />
              <div className="flex items-center gap-1.5 text-[#38BDF8] font-extrabold text-sm">
                <Flame className="w-4 h-4 text-[#38BDF8] fill-[#38BDF8] animate-pulse" />
                <span>{user.streak} روز</span>
              </div>
            </div>

            {/* Auth / Login Register Panel */}
            <div className="relative">
              <button 
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="flex items-center gap-2.5 bg-[#38BDF8]/20 border border-[#38BDF8]/40 hover:bg-[#38BDF8]/30 px-3.5 py-2 rounded-2xl cursor-pointer transition-all text-white font-medium text-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-xl bg-[#38BDF8] text-[#0F172A] font-black flex items-center justify-center text-xs">
                  {isLoggedIn ? user.name.charAt(0) : 'ورود'}
                </div>
                <div className="hidden sm:block text-start">
                  <p className="text-xs font-bold text-white leading-tight">{isLoggedIn ? user.name : 'حساب کاربری'}</p>
                  <p className="text-[10px] text-[#38BDF8] font-semibold">{isLoggedIn ? user.rank : 'ورود / ثبت‌نام'}</p>
                </div>
              </button>

              {authModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                  <div className="w-full max-w-md bg-[#0F172A] border border-[#8B5CF6]/40 rounded-3xl p-6 text-white shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
                    <button 
                      type="button"
                      onClick={() => setAuthModalOpen(false)}
                      className="absolute top-4 start-4 text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                      aria-label="بستن"
                    >
                      ✕
                    </button>

                    <div className="text-center mb-6">
                      <div className="w-14 h-14 bg-[#38BDF8]/20 border border-[#38BDF8]/40 rounded-2xl mx-auto flex items-center justify-center mb-3 text-[#38BDF8] font-black text-xl">
                        Dx
                      </div>
                      <h3 className="text-xl font-black text-white">
                        {authMode === 'login' ? 'ورود به حساب Danix.ai' : 'ثبت‌نام در پلتفرم Danix.ai'}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        {authMode === 'login' ? 'به محیط یادگیری هوش مصنوعی و پایتون خوش برگشتی!' : 'ساخت حساب کاربری برای ذخیره پیشرفت و پروژه‌ها'}
                      </p>
                    </div>

                    <div className="flex bg-[#8B5CF6]/20 p-1 rounded-xl mb-5">
                      <button 
                        type="button"
                        onClick={() => setAuthMode('login')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${authMode === 'login' ? 'bg-[#38BDF8] text-[#0F172A] shadow' : 'text-neutral-300 hover:text-white'}`}
                      >
                        ورود
                      </button>
                      <button 
                        type="button"
                        onClick={() => setAuthMode('register')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${authMode === 'register' ? 'bg-[#38BDF8] text-[#0F172A] shadow' : 'text-neutral-300 hover:text-white'}`}
                      >
                        ثبت‌نام
                      </button>
                    </div>

                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        setIsLoggedIn(true);
                        setAuthModalOpen(false);
                        showToast(authMode === 'login' ? 'با موفقیت وارد شدید!' : 'حساب کاربری شما با موفقیت ساخته شد!');
                      }}
                      className="space-y-4"
                    >
                      {authMode === 'register' && (
                        <div>
                          <label className="block text-xs font-bold text-neutral-300 mb-1.5">نام و نام خانوادگی</label>
                          <input 
                            type="text" 
                            required
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            placeholder="مثال: آریا رادمنش"
                            className="w-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#38BDF8]"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-neutral-300 mb-1.5">ایمیل یا شماره موبایل</label>
                        <input 
                          type="text" 
                          required
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          placeholder="aria@example.com"
                          className="w-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#38BDF8]"
                          dir="ltr"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-300 mb-1.5">رمز عبور</label>
                        <input 
                          type="password" 
                          required
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#38BDF8]"
                          dir="ltr"
                        />
                      </div>

                      {isLoggedIn && authMode === 'login' && (
                        <div className="flex items-center justify-between text-xs text-neutral-400">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" defaultChecked className="rounded accent-[#38BDF8]" />
                            <span>مرا به خاطر بسپار</span>
                          </label>
                          <a href="#forgot" onClick={(e) => { e.preventDefault(); showToast('لینک بازیابی رمز عبور ارسال شد'); }} className="text-[#38BDF8] hover:underline">فراموشی رمز عبور؟</a>
                        </div>
                      )}

                      <button 
                        type="submit"
                        className="w-full mt-2 bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0F172A] font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg text-sm"
                      >
                        {authMode === 'login' ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و شروع یادگیری'}
                      </button>
                    </form>

                    {isLoggedIn && (
                      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs text-neutral-400">وضعیت: <span className="text-emerald-400 font-semibold">متصل به حساب</span></span>
                        <button 
                          type="button"
                          onClick={() => {
                            setIsLoggedIn(false);
                            setAuthModalOpen(false);
                            showToast('از حساب کاربری خارج شدید');
                          }}
                          className="text-xs text-red-400 hover:text-red-300 font-semibold"
                        >
                          خروج از حساب
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-around bg-[#0F172A] border-t border-white/10 py-2 px-3 overflow-x-auto">
          <button 
            onClick={() => navigateTo('dashboard')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'dashboard' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>داشبورد</span>
          </button>
          <button 
            onClick={() => navigateTo('catalog')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'catalog' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <BookOpen className="w-5 h-5" />
            <span>دوره‌ها</span>
          </button>
          <button 
            onClick={() => navigateTo('player')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'player' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <Play className="w-5 h-5" />
            <span>درس</span>
          </button>
          <button 
            onClick={() => navigateTo('ide')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'ide' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <Terminal className="w-5 h-5" />
            <span>کلود آیدی</span>
          </button>
          <button 
            onClick={() => navigateTo('bot')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'bot' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <Bot className="w-5 h-5" />
            <span>DanixBot</span>
          </button>
          <button 
            onClick={() => navigateTo('pricing')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold ${activeTab === 'pricing' ? 'text-[#0F172A] bg-[#38BDF8]/30' : 'text-neutral-400'}`}
          >
            <CreditCard className="w-5 h-5" />
            <span>اشتراک</span>
          </button>
        </div>
      <OrganizationServices business={"پلتفرم آموزش هوش مصنوعی، معرفی ابزارهای"} />
</header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* 1. DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#38BDF8] to-[#38BDF8] p-8 sm:p-10 border border-white/15 shadow-2xl">
              <div className="absolute -left-10 -bottom-10 opacity-20 pointer-events-none">
                <Sparkles className="w-64 h-64 text-[#38BDF8]" />
              </div>
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#38BDF8] text-[#0F172A] px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-md">
                  <Zap className="w-4 h-4 fill-white" />
                  <span>خوش آمدید، آریا! آماده ساخت ربات هوش مصنوعی جدید؟</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                  مسیر جذاب یادگیری هوش مصنوعی و پایتون
                </h2>
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed">
                  تو تا اینجا ۶۵٪ دوره ربات هوش مصنوعی را تمام کرده‌ای. امروز وقت آن است که مبحث حافظه مکالمه (Context) را تکمیل کنی و ۵۰ امتیاز XP دیگر بگیری!
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => navigateTo('player', 'ai-bot-maker', 'l-3')}
                    className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold px-6 py-3.5 rounded-2xl shadow-lg transition-all flex items-center gap-2 group"
                  >
                    <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
                    <span>ادامه یادگیری: درس سوم</span>
                  </button>
                  <button
                    onClick={() => navigateTo('ide')}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-6 py-3.5 rounded-2xl transition-all flex items-center gap-2"
                  >
                    <Terminal className="w-5 h-5 text-[#38BDF8]" />
                    <span>ورود به کلود آیدی پایتون</span>
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-[#38BDF8]/25 border border-white/10 p-6 rounded-3xl shadow-lg space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-neutral-300">امتیاز کل (XP)</span>
                  <div className="w-10 h-10 rounded-2xl bg-[#38BDF8]/20 text-[#0F172A] flex items-center justify-center font-bold">
                    <Award className="w-5 h-5 fill-[#38BDF8]" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">{user.xp}</span>
                  <span className="text-xs text-[#38BDF8] font-bold">+۱۵۰ این هفته</span>
                </div>
                <p className="text-xs text-neutral-400">۱۰۵ امتیاز تا رسیدن به رتبه ۳ کل</p>
              </div>

              <div className="bg-[#38BDF8]/25 border border-white/10 p-6 rounded-3xl shadow-lg space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-neutral-300">استریک یادگیری</span>
                  <div className="w-10 h-10 rounded-2xl bg-[#38BDF8]/20 text-[#0F172A] flex items-center justify-center font-bold">
                    <Flame className="w-5 h-5 fill-[#38BDF8]" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">{user.streak} روز</span>
                  <span className="text-xs text-[#38BDF8] font-bold">عالی!</span>
                </div>
                <p className="text-xs text-neutral-400">هر روز کد بزن تا استریک حفظ شود</p>
              </div>

              <div className="bg-[#38BDF8]/25 border border-white/10 p-6 rounded-3xl shadow-lg space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-neutral-300">دوره‌های فعال</span>
                  <div className="w-10 h-10 rounded-2xl bg-[#38BDF8]/20 text-[#0F172A] flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">۲ دوره</span>
                  <span className="text-xs text-[#38BDF8] font-bold">در حال پیشرفت</span>
                </div>
                <p className="text-xs text-neutral-400">ساخت ربات هوش مصنوعی (۶۵٪)</p>
              </div>

              <div className="bg-[#38BDF8]/25 border border-white/10 p-6 rounded-3xl shadow-lg space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-neutral-300">اشتراک فعلی</span>
                  <div className="w-10 h-10 rounded-2xl bg-[#38BDF8]/20 text-[#0F172A] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#38BDF8]">نقره‌ای VIP</span>
                </div>
                <p className="text-xs text-neutral-400 cursor-pointer text-[#38BDF8] hover:underline" onClick={() => navigateTo('pricing')}>
                  ارتقا به طلایی &larr;
                </p>
              </div>

            </div>

            {/* In Progress Course & Badges Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Active Course Card */}
              <div className="lg:col-span-2 bg-[#38BDF8]/20 border border-white/10 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#38BDF8]" />
                    <span>آخرین دوره در حال یادگیری</span>
                  </h3>
                  <span className="text-xs bg-[#38BDF8]/30 text-[#0F172A] px-3 py-1 rounded-full font-bold">هوش مصنوعی و رباتیک</span>
                </div>

                <div className="bg-[#0F172A] border border-white/10 p-5 rounded-2xl flex flex-col sm:flex-row gap-5 items-center">
                  <img 
                    src={courses[0].coverUrl} 
                    alt={courses[0].title} 
                    className="w-full sm:w-48 h-32 rounded-xl object-cover border border-white/10" 
                  />
                  <div className="space-y-3 flex-1 w-full">
                    <h4 className="text-lg font-bold text-white">{courses[0].title}</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">{courses[0].description}</p>
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-neutral-400">پیشرفت کل دوره</span>
                        <span className="text-[#38BDF8]">۶۵٪ تکمیل شده</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#38BDF8] to-[#38BDF8] rounded-full" style={{ width: '65%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs text-neutral-400">مدرس: دکتر سینا مرادی • ۱۲ درس (۸ درس باقی‌مانده)</span>
                  <button
                    onClick={() => navigateTo('player', 'ai-bot-maker', 'l-3')}
                    className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] text-sm font-extrabold px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <span>ادامه درس ۳</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Badges & Achievements */}
              <div className="bg-[#38BDF8]/20 border border-white/10 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#38BDF8]" />
                    <span>بج‌ها و دستاوردها</span>
                  </h3>
                  <span className="text-xs text-neutral-400 font-bold">۲ از ۴ باز شده</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {badges.map(badge => (
                    <div 
                      key={badge.id}
                      className={`p-4 rounded-2xl border flex flex-col items-center text-center gap-2 transition-all ${
                        badge.unlocked 
                          ? 'bg-[#38BDF8]/40 border-[#38BDF8]/40 shadow-md' 
                          : 'bg-white/5 border-white/5 opacity-50 grayscale'
                      }`}
                    >
                      <span className="text-3xl">{badge.icon}</span>
                      <h5 className="text-xs font-extrabold text-white">{badge.title}</h5>
                      <p className="text-[10px] text-neutral-300 leading-tight">{badge.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 2. COURSES CATALOG VIEW */}
        {activeTab === 'catalog' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Catalog Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#38BDF8]/20 p-8 rounded-3xl border border-white/10">
              <div className="space-y-2">
                <span className="text-xs bg-[#38BDF8]/20 text-[#0F172A] px-3 py-1 rounded-full font-bold">کاتالوگ دوره‌های تخصصی</span>
                <h2 className="text-3xl font-black text-white">یادگیری هوش مصنوعی و کدنویسی پایتون برای نوجوانان</h2>
                <p className="text-neutral-300 text-sm">از ساخت ربات دیسکورد و تلگرام تا بازی‌سازی و پرامپت مهندسی پیشرفته.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400 font-bold">دسته‌بندی:</span>
                <select className="bg-[#0F172A] border border-white/20 text-white px-4 py-2.5 rounded-xl text-sm font-bold focus:outline-none focus:border-[#38BDF8]">
                  <option>همه دوره‌ها</option>
                  <option>هوش مصنوعی و رباتیک</option>
                  <option>بازی‌سازی</option>
                  <option>امنیت سایبری</option>
                </select>
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map(course => (
                <div 
                  key={course.id}
                  className="bg-[#38BDF8]/20 border border-white/10 rounded-3xl overflow-hidden hover:border-[#38BDF8]/50 transition-all flex flex-col group shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={course.coverUrl} 
                      alt={course.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 right-3 bg-[#0F172A]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                      {course.level}
                    </span>
                    <span className="absolute top-3 left-3 bg-[#38BDF8] text-[#0F172A] text-xs font-extrabold px-3 py-1 rounded-full shadow">
                      {course.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-[#38BDF8] text-xs font-bold">
                        <Star className="w-4 h-4 fill-[#38BDF8]" />
                        <span>{course.rating}</span>
                        <span className="text-neutral-400 mr-2">({course.instructor})</span>
                      </div>
                      <h3 className="text-lg font-black text-white group-hover:text-[#38BDF8] transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-white/10">
                      <div className="flex items-center justify-between text-xs text-neutral-400 font-semibold">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#38BDF8]" />
                          {course.lessonsCount} درس
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                          {course.duration}
                        </span>
                      </div>

                      {course.progress > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-bold">
                            <span className="text-neutral-400">پیشرفت</span>
                            <span className="text-[#38BDF8]">{course.progress}%</span>
                          </div>
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-[#38BDF8] rounded-full" style={{ width: `${course.progress}%` }} />
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => {
                          setSelectedCourseId(course.id);
                          navigateTo('player', course.id, courseLessons[0]?.id || 'l-1');
                        }}
                        className="w-full bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>{course.progress > 0 ? 'ادامه یادگیری' : 'شروع دوره'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* 3. LESSON PLAYER VIEW */}
        {activeTab === 'player' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
            
            {/* Main Video & Lesson Content */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Video Player Box */}
              <div className="bg-[#0F172A] rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
                <div className="relative aspect-video bg-black flex items-center justify-center">
                  <video 
                    key={currentLesson.videoUrl}
                    controls 
                    className="w-full h-full object-cover"
                    poster={currentCourse.coverUrl}
                    src={currentLesson.videoUrl}
                  >
                    مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                  </video>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs bg-[#38BDF8]/20 text-[#0F172A] px-3 py-1 rounded-full font-bold">
                      {currentCourse.title}
                    </span>
                    <span className="text-xs text-neutral-400 font-bold flex items-center gap-1">
                      <Clock className="w-4 h-4 text-[#38BDF8]" />
                      مدت ویدیو: {currentLesson.duration}
                    </span>
                  </div>

                  <h2 className="text-2xl font-black text-white">{currentLesson.title}</h2>
                  <p className="text-neutral-300 text-sm leading-relaxed">{currentLesson.summary}</p>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => {
                          setLessons(prev => prev.map(l => l.id === currentLesson.id ? { ...l, completed: !l.completed } : l));
                          showToast('وضعیت تکمیل درس ذخیره شد!');
                        }}
                        className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
                          currentLesson.completed 
                            ? 'bg-[#38BDF8]/20 text-[#0F172A] border border-[#38BDF8]/40' 
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{currentLesson.completed ? 'تکمیل‌شده (تغییر وضعیت)' : 'علامت‌گذاری به عنوان تکمیل‌شده'}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        setCodeContent(currentLesson.starterCode);
                        navigateTo('ide');
                      }}
                      className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold px-6 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm"
                    >
                      <Terminal className="w-5 h-5" />
                      <span>انتقال به کلود آیدی و تمرین</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar Lessons List */}
            <div className="bg-[#38BDF8]/20 border border-white/10 p-6 rounded-3xl space-y-6 h-fit">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#38BDF8]" />
                  <span>سرفصل‌های دوره</span>
                </h3>
                <span className="text-xs bg-[#0F172A] text-[#38BDF8] px-3 py-1 rounded-full font-bold">
                  {courseLessons.filter(l => l.completed).length} از {courseLessons.length}
                </span>
              </div>

              <div className="space-y-3">
                {courseLessons.map((lesson, idx) => (
                  <div 
                    key={lesson.id}
                    onClick={() => {
                      setSelectedLessonId(lesson.id);
                      setCodeContent(lesson.starterCode);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      selectedLessonId === lesson.id 
                        ? 'bg-[#38BDF8] border-white/30 shadow-lg' 
                        : 'bg-[#0F172A]/70 border-white/10 hover:bg-[#0F172A]'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      lesson.completed ? 'bg-[#38BDF8] text-[#0F172A]' : 'bg-white/10 text-neutral-300'
                    }`}>
                      {lesson.completed ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-sm font-bold text-white leading-snug">{lesson.title}</h4>
                      <p className="text-[11px] text-neutral-300">{lesson.duration}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#0F172A] border border-white/10 space-y-3 text-center">
                <Bot className="w-8 h-8 text-[#38BDF8] mx-auto animate-bounce" />
                <h4 className="text-sm font-bold text-white">در این درس به مشکل خوردی؟</h4>
                <p className="text-xs text-neutral-300">از DanixBot بپرس تا خطای کد پایتون‌ات را فوری تحلیل کند.</p>
                <button
                  onClick={() => navigateTo('bot')}
                  className="w-full bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold py-2.5 rounded-xl text-xs shadow transition-all"
                >
                  پرسش از DanixBot 🤖
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 4. PYTHON CLOUD IDE VIEW */}
        {activeTab === 'ide' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
            
            {/* Left: Code Editor */}
            <div className="bg-[#0F172A] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px]">
              
              {/* IDE Top Bar */}
              <div className="bg-[#38BDF8]/40 px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#38BDF8]" />
                    <div className="w-3 h-3 rounded-full bg-[#38BDF8]" />
                    <div className="w-3 h-3 rounded-full bg-[#38BDF8]" />
                  </div>
                  <span className="text-xs font-bold text-white">main.py (کلود آیدی پایتون)</span>
                </div>
                <button 
                  onClick={() => setCodeContent(currentLesson.starterCode)}
                  className="text-xs text-neutral-300 hover:text-white flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-xl transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>بارگذاری کد اولیه</span>
                </button>
              </div>

              {/* Challenge description box */}
              <div className="bg-[#38BDF8]/20 p-4 border-b border-white/10 space-y-1">
                <span className="text-[11px] text-[#38BDF8] font-extrabold">چالش تمرینی:</span>
                <p className="text-xs text-neutral-200">{currentLesson.challengePrompt}</p>
              </div>

              {/* Textarea Code Editor */}
              <div className="flex-1 relative p-4 bg-[#0F172A]">
                <textarea 
                  value={codeContent}
                  onChange={(e) => setCodeContent(e.target.value)}
                  className="w-full h-full bg-transparent text-[#38BDF8] font-mono text-sm resize-none focus:outline-none leading-relaxed"
                  dir="ltr"
                  placeholder="# کد پایتون خود را اینجا بنویسید..."
                />
              </div>

              {/* IDE Footer Actions */}
              <div className="p-4 bg-[#38BDF8]/30 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setCodeContent(currentLesson.solutionCode)}
                  className="text-xs text-[#38BDF8] hover:text-[#38BDF8] font-bold underline"
                >
                  مشاهده راه حل (Solution)
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-black px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm disabled:opacity-50"
                >
                  <Play className={`w-4 h-4 fill-white ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'در حال اجرای کد...' : 'اجرای کد پایتون ⚡'}</span>
                </button>
              </div>

            </div>

            {/* Right: Live Output Console & AI Assistant Quick Panel */}
            <div className="space-y-6 flex flex-col h-[600px]">
              
              {/* Console Output Box */}
              <div className="bg-[#0F172A] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex-1 flex flex-col">
                <div className="bg-[#38BDF8]/40 px-6 py-4 border-b border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#38BDF8]" />
                    <span>خروجی ترمینال (Terminal Output)</span>
                  </span>
                  <span className="text-[10px] bg-[#38BDF8]/20 text-[#0F172A] border border-[#38BDF8]/40 px-2.5 py-0.5 rounded-full font-bold">زنده / Python 3.11</span>
                </div>
                <div className="flex-1 p-6 bg-[#0F172A] overflow-y-auto font-mono text-xs text-neutral-200 leading-relaxed whitespace-pre-wrap" dir="ltr">
                  {consoleOutput}
                </div>
              </div>

              {/* Quick AI Help Box */}
              <div className="bg-[#38BDF8]/25 border border-white/15 p-6 rounded-3xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Bot className="w-5 h-5 text-[#38BDF8]" />
                    <span>کدت خطا می‌دهد؟ از DanixBot کمک بگیر</span>
                  </h4>
                  <p className="text-xs text-neutral-300">هوش مصنوعی خطاهای سینتکسی را در کمتر از ۳ ثانیه تحلیل می‌کند.</p>
                </div>
                <button
                  onClick={() => navigateTo('bot')}
                  className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold px-5 py-3 rounded-2xl text-xs shadow transition-all shrink-0"
                >
                  پرسش از هوش مصنوعی 🤖
                </button>
              </div>

            </div>

          </div>
        )}

        {/* 5. DANIXBOT AI ASSISTANT VIEW */}
        {activeTab === 'bot' && (
          <div className="max-w-4xl mx-auto bg-[#0F172A] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[700px] animate-fadeIn">
            
            {/* Chat Header */}
            <div className="bg-[#38BDF8]/40 px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-[#38BDF8] p-0.5 shadow-lg flex items-center justify-center">
                  <div className="w-full h-full bg-[#0F172A] rounded-[14px] flex items-center justify-center overflow-hidden">
                    <img src={userPhoto_b44003af23b7f54e07b374_1} alt="Danix AI Logo" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <span>دستیار هوشمند DanixBot</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] animate-pulse" />
                  </h3>
                  <p className="text-xs text-neutral-300">مربی اختصاصی پایتون و هوش مصنوعی آریا (آنلاین)</p>
                </div>
              </div>
              <span className="text-xs bg-[#38BDF8]/20 text-[#0F172A] px-3 py-1 rounded-full font-extrabold">بدون محدودیت پرسش</span>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#0F172A]/50">
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-md lg:max-w-xl p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-[#38BDF8] text-[#0F172A] rounded-br-sm shadow-md' 
                      : 'bg-[#0F172A] border border-white/15 text-neutral-100 rounded-bl-sm shadow-md'
                  }`}>
                    {msg.text}
                    <div className={`text-[10px] mt-1.5 text-start ${msg.sender === 'user' ? 'text-[#38BDF8]' : 'text-neutral-400'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {isBotThinking && (
                <div className="flex justify-start">
                  <div className="bg-[#0F172A] border border-white/15 p-4 rounded-3xl rounded-bl-sm text-xs text-neutral-300 flex items-center gap-2 animate-pulse">
                    <Bot className="w-4 h-4 text-[#38BDF8]" />
                    <span>DanixBot در حال تحلیل کد و نوشتن پاسخ...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <form onSubmit={handleSendChat} className="p-4 bg-[#38BDF8]/30 border-t border-white/10 flex items-center gap-3">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="سوال پایتونی یا خطای کد خود را اینجا بنویسید..."
                className="flex-1 bg-[#0F172A] border border-white/20 px-5 py-3.5 rounded-2xl text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#38BDF8]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isBotThinking}
                className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] p-3.5 rounded-2xl shadow-lg transition-all disabled:opacity-50 flex items-center justify-center shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>

          </div>
        )}

        {/* 6. PRICING & SUBSCRIPTION VIEW */}
        {activeTab === 'pricing' && (
          <div className="space-y-12 animate-fadeIn">
            
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-xs bg-[#38BDF8]/20 text-[#0F172A] px-3.5 py-1.5 rounded-full font-extrabold">پلن‌های اشتراک ویژه</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">سرمایه‌گذاری روی آینده هوش مصنوعی فرزندتان</h2>
              <p className="text-neutral-300 text-sm">با دسترسی به کلود آیدی پیشرفته، دوره‌های پروژه‌محور و دستیار هوش مصنوعی DanixBot.</p>
              
              {/* Monthly / Yearly Toggle */}
              <div className="inline-flex items-center gap-2 bg-[#38BDF8]/30 p-1.5 rounded-2xl border border-white/15">
                <button 
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${billingCycle === 'monthly' ? 'bg-[#38BDF8] text-[#0F172A] shadow' : 'text-neutral-300'}`}
                >
                  پرداخت ماهانه
                </button>
                <button 
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${billingCycle === 'yearly' ? 'bg-[#38BDF8] text-[#0F172A] shadow' : 'text-neutral-300'}`}
                >
                  پرداخت سالانه <span className="text-[#38BDF8] font-extrabold">(۲۰٪ تخفیف)</span>
                </button>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRICING_PLANS.map(plan => {
                const isCurrent = user.activePlan === plan.id;
                return (
                  <div 
                    key={plan.id}
                    className={`relative bg-[#38BDF8]/20 border rounded-3xl p-8 flex flex-col justify-between shadow-xl transition-all ${plan.color}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-[#38BDF8] text-[#0F172A] text-xs font-black px-4 py-1.5 rounded-full shadow-lg">
                        محبوب‌ترین انتخاب نوجوانان ⭐
                      </div>
                    )}

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-xl font-black text-white">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 pt-2">
                          <span className="text-3xl sm:text-4xl font-black text-white">
                            {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400">{billingCycle === 'monthly' ? 'پرداخت ماهانه' : 'پرداخت سالانه (به صرفه‌تر)'}</p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-white/10">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-200">
                            <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8">
                      {isCurrent ? (
                        <div className="w-full bg-[#38BDF8]/20 border border-[#38BDF8]/40 text-[#0F172A] font-extrabold py-3 rounded-2xl text-center text-sm">
                          پلن فعال فعلی شما ✓
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartPayment(plan.id)}
                          className="w-full bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold py-3.5 rounded-2xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
                        >
                          <span>انتخاب و خرید {plan.name}</span>
                        </button>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

      </main>

      {/* CHECKOUT & PAYMENT MODAL */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-white/20 w-full max-w-lg rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl animate-scaleUp">
            
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#38BDF8]" />
                <span>تایید و پرداخت اشتراک Danix.ai</span>
              </h3>
              <button 
                onClick={() => setSelectedPlanForCheckout(null)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentState === 'idle' && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-[#38BDF8]/30 border border-white/10 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-300">پلن انتخاب شده:</span>
                    <span className="font-bold text-white">
                      {PRICING_PLANS.find(p => p.id === selectedPlanForCheckout)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-300">مبلغ قابل پرداخت:</span>
                    <span className="font-black text-[#38BDF8]">
                      {billingCycle === 'monthly' 
                        ? PRICING_PLANS.find(p => p.id === selectedPlanForCheckout)?.priceMonthly 
                        : PRICING_PLANS.find(p => p.id === selectedPlanForCheckout)?.priceYearly}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-300 mb-1">شماره کارت بانکی (شبیه‌ساز درگاه)</label>
                    <input 
                      type="text" 
                      defaultValue="۶۰۳۷ ۹974 ۱۲۳۴ ۵۶۷۸" 
                      className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm text-white font-mono"
                      dir="ltr"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-300 mb-1">رمز دوم پویا</label>
                      <input 
                        type="text" 
                        defaultValue="123456" 
                        className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm text-white font-mono"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-300 mb-1">تاریخ انقضا و CVV2</label>
                      <input 
                        type="text" 
                        defaultValue="1404 / 889" 
                        className="w-full bg-[#0F172A] border border-white/20 rounded-xl px-4 py-3 text-sm text-white font-mono"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setSelectedPlanForCheckout(null)}
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-2xl text-sm transition-all"
                  >
                    انصراف
                  </button>
                  <button
                    onClick={handleProcessPayment}
                    className="flex-1 bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-black py-3.5 rounded-2xl text-sm shadow-lg transition-all"
                  >
                    تایید و پرداخت نهایی ⚡
                  </button>
                </div>
              </div>
            )}

            {paymentState === 'processing' && (
              <div className="py-12 text-center space-y-4">
                <RefreshCw className="w-12 h-12 text-[#38BDF8] animate-spin mx-auto" />
                <h4 className="text-lg font-bold text-white">در حال ارتباط با درگاه بانکی امن...</h4>
                <p className="text-xs text-neutral-400">لطفاً صبور باشید تا تراکنش تایید شود.</p>
              </div>
            )}

            {paymentState === 'success' && (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-[#38BDF8]/20 border border-[#38BDF8] text-[#0F172A] rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h4 className="text-xl font-black text-white">پرداخت موفقیت‌آمیز بود!</h4>
                <p className="text-xs text-neutral-300">اشتراک شما با موفقیت ارتقا یافت و حساب کاربری فعال شد.</p>
                <button
                  onClick={() => setSelectedPlanForCheckout(null)}
                  className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] font-extrabold px-8 py-3 rounded-xl text-sm shadow transition-all"
                >
                  بازگشت به پنل کاربری
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 bg-[#0F172A]/80 py-8 text-center text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© ۱۴۰۳ پلتفرم Danix.ai. کلیه حقوق برای آکادمی هوش مصنوعی نوجوانان محفوظ است.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-white" onClick={() => navigateTo('catalog')}>دوره‌ها</span>
            <span className="cursor-pointer hover:text-white" onClick={() => navigateTo('ide')}>کلود آیدی</span>
            <span className="cursor-pointer hover:text-white" onClick={() => navigateTo('bot')}>DanixBot</span>
            <span className="cursor-pointer hover:text-white" onClick={() => navigateTo('pricing')}>تعرفه پلن‌ها</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
