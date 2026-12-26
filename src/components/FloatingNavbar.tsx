import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Moon, Sun, Menu, X, ArrowLeft } from "lucide-react";

interface NavLink { label: string; href: string; }

export default function FloatingNavbar({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinks: NavLink[] = [
    { label: "الرئيسية", href: "/" },
    { label: "المميزات", href: "/#features" },
    { label: "الأسعار", href: "/pricing" },
    { label: "قوالب المتاجر", href: "/#templates" },
  ];
  const surface = isDark ? "bg-[#171719] border-white/10 text-[#ededed]" : "bg-white border-black/10 text-[#171717]";
  const muted = isDark ? "text-[#b8b8bd] hover:bg-white/5 hover:text-white" : "text-[#55555b] hover:bg-black/[0.04] hover:text-black";
  return (
    <div className="fixed top-0 inset-x-0 z-[100] px-4 md:px-6 flex justify-center w-full font-cairo" dir="rtl">
      <nav className={`mt-3 flex items-center justify-between px-4 py-2.5 w-full max-w-6xl rounded-2xl border shadow-sm ${surface}`}>
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-lg bg-[#3A015E] flex items-center justify-center overflow-hidden">
            <img src="/favicon.png" alt="Suriix" className="w-6 h-6 object-contain" />
          </span>
          <span className="font-semibold text-lg">Suriix</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => <a key={link.href} href={link.href} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${muted}`}>{link.label}</a>)}
          <div className="relative group">
            <button type="button" className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${muted}`}>المسوقين <ChevronDown className="w-4 h-4" /></button>
            <div className={`absolute top-full right-0 mt-1 p-1.5 w-44 rounded-xl border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all ${surface}`}>
              <Link to="/marketer/login" className={`block px-3 py-2 rounded-lg text-sm ${muted}`}>تسجيل الدخول</Link>
              <Link to="/marketer/signup" className={`block px-3 py-2 rounded-lg text-sm ${muted}`}>إنشاء حساب</Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} type="button" aria-label="تغيير المظهر" className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${isDark ? "border-white/10 hover:bg-white/5" : "border-black/10 hover:bg-black/[0.04]"}`}>
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link to="/create-store?mode=login" className={`hidden lg:flex px-4 py-2 rounded-lg text-sm border transition-colors ${isDark ? "border-white/15 hover:bg-white/5" : "border-black/15 hover:bg-black/[0.04]"}`}>دخول</Link>
          <Link to="/create-store" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3A015E] hover:bg-[#4a0873] text-white text-sm font-semibold transition-colors">
            ابدأ الآن <ArrowLeft className="w-4 h-4" />
          </Link>
          <button onClick={() => setIsMobileMenuOpen(v => !v)} type="button" aria-label="القائمة" className={`md:hidden w-9 h-9 flex items-center justify-center rounded-lg border ${isDark ? "border-white/10" : "border-black/10"}`}>
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {isMobileMenuOpen && <div className={`absolute top-[4.5rem] inset-x-4 p-3 rounded-xl border shadow-lg md:hidden ${surface}`}>
        <div className="flex flex-col gap-1">
          {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className={`px-3 py-3 rounded-lg text-sm ${muted}`}>{link.label}</a>)}
          <div className="border-t border-current/10 my-1 pt-1">
            <Link to="/marketer/login" onClick={() => setIsMobileMenuOpen(false)} className={`block px-3 py-3 rounded-lg text-sm ${muted}`}>دخول المسوقين</Link>
            <Link to="/marketer/signup" onClick={() => setIsMobileMenuOpen(false)} className={`block px-3 py-3 rounded-lg text-sm ${muted}`}>إنشاء حساب مسوق</Link>
          </div>
          <Link to="/create-store" onClick={() => setIsMobileMenuOpen(false)} className="text-center px-3 py-3 rounded-lg bg-[#3A015E] text-white text-sm font-semibold">ابدأ الآن</Link>
        </div>
      </div>}
    </div>
  );
}
