import PageTemplate from './PageTemplate';
import { CheckCircle2, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const plans = [
    {
      name: 'الباقة الأساسية',
      price: '0',
      description: 'مثالية للبدء واختبار فكرتك مجاناً',
      features: ['متجر إلكتروني مجاني', 'دعم فني محدود', 'ربط نطاق فرعي', 'عدد محدود من المنتجات (50)'],
      notIncluded: ['ربط نطاق خاص', 'تقارير متقدمة', 'تخصيص الواجهة بالكامل'],
      btnText: 'ابدأ مجاناً',
      popular: false 
    },
    {
      name: 'الباقة المتقدمة',
      price: '39',
      description: 'أفضل قيمة للمتاجر المتنامية',
      features: ['كل ما في الأساسية', 'ربط نطاق خاص', 'دعم فني على مدار الساعة', 'منتجات لامحدودة', 'تقارير مبيعات مفصلة'],
      notIncluded: ['تتبع بكسل سناب شات وتيك توك'],
      btnText: 'اشترك الآن',
      popular: true
    },
    {
      name: 'باقة الشركات',
      price: '99',
      description: 'حلول متكاملة للمتاجر الكبيرة',
      features: ['كل ما في الباقة المتقدمة', 'تتبع متقدم وتحليل بكسل', 'مدير حساب مخصص', 'وصول غير محدود للواجهة البرمجية API', 'تخصيص كامل للتصميم'],
      notIncluded: [],
      btnText: 'تواصل معنا',
      popular: false
    }
  ];

  return (
    <PageTemplate title="الأسعار والباقات">
      <div className="py-12 max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-6">
            اختر الباقة المناسبة لنجاح متجرك
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            نوفر لك خطط دفع مرنة تناسب جميع أحجام الأعمال. قم بالترقية أو الإلغاء في أي وقت.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`relative bg-white dark:bg-[#0f172a] rounded-3xl p-8 border ${plan.popular ? 'border-[#5B5EE5] shadow-xl shadow-[#5B5EE5]/10 transform md:-translate-y-4' : 'border-slate-100 dark:border-slate-800 shadow-sm'} transition-all`}>
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#5B5EE5] text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                  الأكثر طلباً
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{plan.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-black text-slate-800 dark:text-white">${plan.price}</span>
                <span className="text-slate-500 dark:text-slate-400">/شهرياً</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200 text-sm">{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 opacity-50">
                    <X className="w-5 h-5 text-slate-400 shrink-0" />
                    <span className="text-slate-500 dark:text-slate-400 text-sm line-through">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/create-store" className={`block w-full py-3.5 rounded-xl text-center font-bold text-sm transition-all ${plan.popular ? 'bg-[#5B5EE5] text-white hover:bg-[#4a4ec4] shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                {plan.btnText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </PageTemplate>
  );
}
