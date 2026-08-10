import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Moon, Sun, Menu, X, ArrowLeft } from 'lucide-react';

interface NavLink {
  label: string;
  href?: string;
  isDropdown?: boolean;
}

export default function FloatingNavbar({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: NavLink[] = [
    { label: 'الرئيسية', href: '/' },
    { label: 'المميزات', href: '/#features' },
    { label: 'الأسعار', href: '/pricing' },
    { label: 'قوالب المتاجر', href: '/#templates' },
  ];

  return (
    <div className="fixed top-4 inset-x-0 z-[100] px-4 md:px-6 flex justify-center w-full transition-all duration-300 font-cairo" dir="rtl">
      {/* Outer Floating Pill Container */}
      <nav className={`
        flex items-center justify-between px-4 py-2 w-full max-w-6xl rounded-[2rem] 
        ${isDark ? 'bg-white/5 border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.4)]' : 'bg-white/60 border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.08)]'}
        backdrop-blur-2xl border transition-all duration-500
      `}>
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-fuchsia-500 p-[1px] shadow-lg shadow-purple-500/30">
              <div className="w-full h-full bg-white dark:bg-[#15151c] rounded-[11px] flex items-center justify-center">
                 <img src="/favicon.png" alt="Suriix Logo" className="w-6 h-6 object-contain" />
              </div>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-gray-900 dark:text-white hidden sm:block">
              Suriix
            </span>
          </Link>
        </div>

        {/* Center: Desktop Links Inner Pill */}
        <div className={`
          hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full 
          ${isDark ? 'bg-white/5 border border-white/5' : 'bg-black/5 border border-black/5'}
        `}>
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className={`
                px-4 py-2 rounded-full text-sm font-bold transition-all duration-300
                ${isDark ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-900 hover:bg-white'}
                relative group
              `}
            >
              {link.label}
              {/* Optional glowing dot indicator on hover */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}

          {/* Marketers Dropdown */}
          <div className="relative group">
            <button className={`
              flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300
              ${isDark ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-900 hover:bg-white'}
            `}>
              المسوقين <ChevronDown className="w-3.5 h-3.5" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute top-full right-0 mt-3 p-2 w-48 rounded-2xl bg-white dark:bg-[#1a1a24] border border-gray-100 dark:border-white/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 transform origin-top group-hover:translate-y-0 translate-y-2">
              <Link to="/marketer/login" className="block px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-white/5 hover:text-purple-700 dark:hover:text-purple-400 rounded-xl transition-colors">
                تسجيل الدخول
              </Link>
              <Link to="/marketer/signup" className="block px-4 py-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-white/5 hover:text-purple-700 dark:hover:text-purple-400 rounded-xl transition-colors mt-1">
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: CTA & Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button 
            onClick={toggleTheme} 
            className={`
              w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 border
              ${isDark ? 'bg-white/5 hover:bg-white/10 text-yellow-300 border-white/5 hover:border-white/10' : 'bg-white/50 hover:bg-white text-indigo-600 border-black/5 hover:border-black/10 shadow-sm'}
            `}
            title="تغيير المظهر"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link 
            to="/create-store?mode=login" 
            className={`
              hidden lg:flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-extrabold transition-colors border
              ${isDark ? 'text-gray-200 hover:text-white border-white/10 hover:bg-white/10' : 'text-gray-700 hover:text-gray-900 border-gray-200 hover:bg-white/50'}
            `}
          >
            دخول
          </Link>

          <Link
            to="/create-store"
            className="hidden sm:flex items-center gap-2 group px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 font-bold text-sm text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:from-purple-700 hover:to-fuchsia-600 transition-all duration-300 hover:-translate-y-0.5 border border-white/10"
          >
            <span>ابدأ الآن</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`
              md:hidden w-10 h-10 flex items-center justify-center rounded-xl border transition-colors
              ${isDark ? 'text-gray-300 border-white/10 bg-white/5 hover:bg-white/10' : 'text-gray-600 border-gray-200 bg-white/50 hover:bg-white'}
            `}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`
              absolute top-20 left-4 right-4 p-4 rounded-3xl border shadow-2xl backdrop-blur-3xl overflow-hidden
              ${isDark ? 'bg-[#15151c]/95 border-white/10' : 'bg-white/95 border-gray-100'}
            `}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    px-4 py-3 rounded-xl text-sm font-bold transition-colors
                    ${isDark ? 'text-gray-200 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'}
                  `}
                >
                  {link.label}
                </a>
              ))}
              
              <div className={`mt-2 pt-2 border-t ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
                <p className="px-4 py-2 text-xs font-bold text-purple-600 dark:text-purple-400">نظام المسوقين</p>
                <Link to="/marketer/login" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-3 rounded-xl text-sm font-bold ${isDark ? 'text-gray-200 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'}`}>
                  تسجيل الدخول
                </Link>
                <Link to="/marketer/signup" onClick={() => setIsMobileMenuOpen(false)} className={`block px-4 py-3 rounded-xl text-sm font-bold ${isDark ? 'text-gray-200 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'}`}>
                  إنشاء حساب
                </Link>
              </div>

              <div className={`mt-2 pt-4 border-t flex flex-col gap-3 ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
                <Link to="/create-store?mode=login" onClick={() => setIsMobileMenuOpen(false)} className={`w-full text-center py-3.5 rounded-xl text-sm font-extrabold border ${isDark ? 'text-white border-white/10 bg-white/5' : 'text-gray-700 border-gray-200 bg-gray-50'}`}>
                  تسجيل الدخول
                </Link>
                <Link to="/create-store" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center py-3.5 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-lg shadow-purple-500/25">
                  ابدأ تجربتك مجاناً
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
