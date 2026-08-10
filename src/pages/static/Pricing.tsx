import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Sparkles, ArrowRight, MessageCircle, Zap, Crown, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import FloatingNavbar from '@/components/FloatingNavbar';

// ── Types ──────────────────────────────────────────────────────────────────
interface Plan {
  id: string;
  name: string;
  price: number;
  monthly_price?: number;
  yearly_price?: number;
  features?: string[];
  description?: string;
  is_active: boolean;
}

// ── Feature map for plans (fallback if no features in DB) ─────────────────
const PLAN_FEATURE_MAP: Record<string, string[]> = {
  'الباقة المبتدئة':   ['100 منتج', 'لوحة تحكم أساسية', 'إدارة الطلبات', 'دعم بريد إلكتروني'],
  'الباقة الأساسية':   ['500 منتج', 'لوحة تحكم كاملة', 'إدارة الطلبات', 'الكوبونات والعروض', 'التحليلات المتقدمة', 'ربط واتساب وتواصل'],
  'الباقة الاحترافية': ['منتجات غير محدودة', 'كل مزايا الأساسية', 'دعم VIP 24/7', 'ربط نطاق مخصص', 'تحليل بالذكاء الاصطناعي', 'تخصيص كامل للألوان'],
};

const PLAN_NOT_INCLUDED: Record<string, string[]> = {
  'الباقة المبتدئة':   ['الكوبونات والعروض', 'التحليلات المتقدمة', 'ربط نطاق خاص'],
  'الباقة الأساسية':   ['ربط نطاق خاص'],
  'الباقة الاحترافية': [],
};

const PLAN_DESCS: Record<string, string> = {
  'الباقة المبتدئة':   'للمتاجر الناشئة والصغيرة',
  'الباقة الأساسية':   'الأمثل للنمو والتوسع',
  'الباقة الاحترافية': 'حل احترافي متكامل',
};

const PLAN_ICONS = [Rocket, Zap, Crown];

const WHATSAPP_NUMBER = "967780930635";

// ── PlanCard ──────────────────────────────────────────────────────────────
const PlanCard = ({ plan, idx, total }: { plan: Plan; idx: number; total: number }) => {
  const isFeatured = idx === Math.floor(total / 2);
  const Icon = PLAN_ICONS[Math.min(idx, PLAN_ICONS.length - 1)];

  const features = Array.isArray(plan.features) && plan.features.length > 0
    ? plan.features
    : PLAN_FEATURE_MAP[plan.name] ?? [];

  const notIncluded = PLAN_NOT_INCLUDED[plan.name] ?? [];
  const desc = plan.description || PLAN_DESCS[plan.name] || '';

  const handleWhatsApp = () => {
    const msg = `مرحباً Suriix، أنا مهتم بـ "${plan.name}" (بسعر ${Number(plan.price).toLocaleString()} ر.ي/شهر) وأريد معرفة التفاصيل والبدء.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: idx * 0.1 }}
      whileHover={{ y: isFeatured ? -8 : -5, scale: isFeatured ? 1.02 : 1.01 }}
      className={`relative flex flex-col rounded-[28px] overflow-hidden transition-all duration-300 ${
        isFeatured
          ? 'bg-gradient-to-b from-indigo-600 to-violet-700 text-white shadow-2xl shadow-indigo-500/40 md:scale-[1.05] z-10'
          : 'bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700 shadow-xl'
      }`}
    >
      {/* Top accent stripe */}
      {isFeatured && (
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 to-orange-400" />
      )}

      {/* Popular badge */}
      {isFeatured && (
        <div className="absolute top-4 left-4 bg-amber-400 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-sm">
          ⭐ الأكثر مبيعاً
        </div>
      )}

      <div className="p-7 flex flex-col flex-1">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
          isFeatured ? 'bg-white/20' : 'bg-primary/10 border border-primary/20'
        }`}>
          <Icon className={`w-7 h-7 ${isFeatured ? 'text-white' : 'text-primary'}`} />
        </div>

        {/* Plan name */}
        <h3 className={`text-xl font-black mb-1 ${isFeatured ? 'text-white' : 'text-slate-800 dark:text-white'}`}>
          {plan.name}
        </h3>
        <p className={`text-sm font-medium mb-6 ${isFeatured ? 'text-white/70' : 'text-muted-foreground'}`}>
          {desc}
        </p>

        {/* Price */}
        <div className="mb-7">
          <div className={`flex items-baseline gap-1 ${isFeatured ? '' : 'text-primary'}`}>
            <span className={`text-4xl font-black tracking-tight ${isFeatured ? 'text-white' : ''}`}>
              {Number(plan.price).toLocaleString()}
            </span>
            <span className={`text-sm font-bold ${isFeatured ? 'text-white/70' : 'text-muted-foreground'}`}>
              ر.ي
            </span>
          </div>
          <span className={`text-xs font-medium ${isFeatured ? 'text-white/50' : 'text-muted-foreground'}`}>
            / شهرياً
          </span>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-7 flex-1">
          {features.map((feat, i) => (
            <li key={i} className="flex items-center gap-3 text-sm font-medium">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                isFeatured
                  ? 'bg-white/25 text-white'
                  : 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
              }`}>
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              <span className={isFeatured ? 'text-white/90' : 'text-slate-700 dark:text-slate-200'}>
                {feat}
              </span>
            </li>
          ))}
          {notIncluded.map((feat, i) => (
            <li key={`x-${i}`} className="flex items-center gap-3 text-sm font-medium opacity-45">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                isFeatured ? 'bg-white/10 text-white/40' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'
              }`}>
                <X className="w-3 h-3" strokeWidth={3} />
              </span>
              <span className={`line-through ${isFeatured ? 'text-white/50' : 'text-slate-400 dark:text-slate-500'}`}>
                {feat}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleWhatsApp}
          className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
            isFeatured
              ? 'bg-white text-indigo-700 hover:bg-slate-50 shadow-lg'
              : 'bg-gradient-to-r from-primary to-accent text-white hover:shadow-[0_8px_25px_hsl(var(--primary)/0.35)] border border-white/10'
          }`}
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          ابدأ الآن
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </motion.button>
      </div>
    </motion.div>
  );
};

// ── Skeleton loader ────────────────────────────────────────────────────────
const PlanSkeleton = () => (
  <div className="rounded-[28px] bg-white/50 dark:bg-slate-800/50 h-[520px] animate-pulse border border-border/30" />
);

// ── Main Component ─────────────────────────────────────────────────────────
export default function Pricing() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('suriix_theme', next ? 'dark' : 'light');
    setIsDark(next);
  };

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('subscription_plans')
          .select('*')
          .eq('is_active', true)
          .order('price', { ascending: true });

        if (!error && data) {
          setPlans(data);
        }
      } catch (e) {
        console.error('Failed to load plans:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden" dir="rtl">
      {/* Navbar */}
      <FloatingNavbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.06) 0%, transparent 70%)' }} />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-24">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-xs font-bold text-primary mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            خطط الأسعار
          </motion.span>

          <h1 className="text-3xl md:text-5xl font-black gradient-text mb-5 leading-tight tracking-tight">
            ابدأ متجرك اليوم
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto font-medium leading-relaxed">
            اختر الباقة المناسبة لحجم عملك. يُخصم رصيدك تلقائياً ويمكنك الترقية في أي وقت.
          </p>
        </motion.div>

        {/* ── Plan Cards Grid ── */}
        <AnimatePresence mode="wait">
          {loading ? (
            <div key="skeleton" className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
              <PlanSkeleton />
              <PlanSkeleton />
              <PlanSkeleton />
            </div>
          ) : plans.length > 0 ? (
            <motion.div
              key="plans"
              layout
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center"
            >
              {plans.map((plan, idx) => (
                <PlanCard key={plan.id} plan={plan} idx={idx} total={plans.length} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24 text-muted-foreground font-bold"
            >
              <p className="text-lg">لا توجد باقات متاحة حالياً</p>
              <p className="text-sm mt-2 opacity-70">يرجى التواصل معنا للاستفسار.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Feature Comparison Table ── */}
        {!loading && plans.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-3xl border border-white/30 dark:border-slate-700 p-6 md:p-8 shadow-xl"
          >
            <h3 className="text-lg font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              مقارنة مزايا الباقات
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-medium">
                <thead>
                  <tr className="border-b border-border/40">
                    <th className="text-right py-3 text-muted-foreground font-bold">الميزة</th>
                    <th className="text-center py-3 w-24 text-muted-foreground">مبتدئة</th>
                    <th className="text-center py-3 w-24 text-primary font-black">أساسية</th>
                    <th className="text-center py-3 w-24 text-muted-foreground">احترافية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {[
                    ['حد المنتجات', '100', '500', 'غير محدود'],
                    ['إدارة الطلبات', '✅', '✅', '✅'],
                    ['الكوبونات والعروض', '❌', '✅', '✅'],
                    ['التحليلات المتقدمة', '❌', '✅', '✅'],
                    ['ربط نطاق خاص', '❌', '❌', '✅'],
                    ['دعم فني VIP', '❌', '❌', '✅'],
                  ].map(([feature, v1, v2, v3], i) => (
                    <tr key={i} className="hover:bg-muted/20 transition">
                      <td className="py-3 text-slate-700 dark:text-slate-200 font-semibold">{feature}</td>
                      {[v1, v2, v3].map((val, vi) => (
                        <td key={vi} className={`text-center py-3 ${vi === 1 ? 'bg-primary/5' : ''}`}>
                          {val === '✅' ? <span className="text-green-500 font-black text-base">✓</span>
                            : val === '❌' ? <span className="text-slate-300 dark:text-slate-600 text-base">—</span>
                            : <span className={`font-black ${vi === 1 ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}>{val}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ── Bottom CTA note ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm font-semibold text-foreground/70 py-4 px-6 rounded-2xl glass border border-primary/20 inline-block max-w-xl mx-auto">
            ✨ جميع الباقات تُفعَّل فور الدفع. للاستفسارات تواصل معنا عبر واتساب.
          </p>
          <div className="mt-6">
            <Link
              to="/create-store"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-primary to-accent hover:shadow-[0_8px_30px_hsl(var(--primary)/0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] border border-white/10"
            >
              انشئ متجرك مجاناً
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
