import { useState } from 'react';
import { motion } from 'framer-motion';

type Mode = 'full' | 'install';

const BGCircles = () => (
  <motion.svg width="320" height="384" viewBox="0 0 320 384" fill="none" xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.5 } }} transition={{ duration: 1, ease: 'backInOut' }} className="absolute inset-0 z-0">
    <motion.circle variants={{ hover: { scaleY: 0.5, y: -25 } }} transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="160.5" cy="114.5" r="101.5" fill="rgba(0,0,0,0.15)" />
    <motion.ellipse variants={{ hover: { scaleY: 2.25, y: -25 } }} transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="160.5" cy="265.5" rx="101.5" ry="43.5" fill="rgba(0,0,0,0.15)" />
  </motion.svg>
);

const BGRects = () => (
  <motion.svg width="320" height="384" viewBox="0 0 320 384" fill="none" xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.05 } }} transition={{ duration: 1, ease: 'backInOut' }} className="absolute inset-0 z-0">
    <motion.rect x="14" width="153" height="153" rx="15" fill="rgba(0,0,0,0.15)"
      variants={{ hover: { y: 219, rotate: '90deg', scaleX: 2 } }} style={{ y: 12 }} transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }} />
    <motion.rect x="155" width="153" height="153" rx="15" fill="rgba(0,0,0,0.15)"
      variants={{ hover: { y: 12, rotate: '90deg', scaleX: 2 } }} style={{ y: 219 }} transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }} />
  </motion.svg>
);

const BGDiamonds = () => (
  <motion.svg width="320" height="384" viewBox="0 0 320 384" fill="none" xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.25 } }} transition={{ duration: 1, ease: 'backInOut' }} className="absolute inset-0 z-0">
    <motion.path variants={{ hover: { y: -50 } }} transition={{ delay: 0.3, duration: 1, ease: 'backInOut' }}
      d="M148.893 157.531C154.751 151.673 164.249 151.673 170.107 157.531L267.393 254.818C273.251 260.676 273.251 270.173 267.393 276.031L218.75 324.674C186.027 357.397 132.973 357.397 100.25 324.674L51.6068 276.031C45.7489 270.173 45.7489 260.676 51.6068 254.818L148.893 157.531Z"
      fill="rgba(0,0,0,0.15)" />
    <motion.path variants={{ hover: { y: -50 } }} transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
      d="M148.893 99.069C154.751 93.2111 164.249 93.2111 170.107 99.069L267.393 196.356C273.251 202.213 273.251 211.711 267.393 217.569L218.75 266.212C186.027 298.935 132.973 298.935 100.25 266.212L51.6068 217.569C45.7489 211.711 45.7489 202.213 51.6068 196.356L148.893 99.069Z"
      fill="rgba(0,0,0,0.15)" />
    <motion.path variants={{ hover: { y: -50 } }} transition={{ delay: 0.1, duration: 1, ease: 'backInOut' }}
      d="M148.893 40.6066C154.751 34.7487 164.249 34.7487 170.107 40.6066L267.393 137.893C273.251 143.751 273.251 153.249 267.393 159.106L218.75 207.75C186.027 240.473 132.973 240.473 100.25 207.75L51.6068 159.106C45.7489 153.249 45.7489 143.751 51.6068 137.893L148.893 40.6066Z"
      fill="rgba(0,0,0,0.15)" />
  </motion.svg>
);

const BGStars = () => (
  <motion.svg width="320" height="384" viewBox="0 0 320 384" fill="none" xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.3 } }} transition={{ duration: 1, ease: 'backInOut' }} className="absolute inset-0 z-0">
    <motion.circle variants={{ hover: { r: 80, y: -20 } }} transition={{ duration: 1, ease: 'backInOut', delay: 0.1 }}
      cx="160" cy="100" r="60" fill="rgba(0,0,0,0.12)" />
    <motion.circle variants={{ hover: { r: 50, x: -30, y: 30 } }} transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="100" cy="240" r="40" fill="rgba(0,0,0,0.12)" />
    <motion.circle variants={{ hover: { r: 50, x: 30, y: 30 } }} transition={{ duration: 1, ease: 'backInOut', delay: 0.3 }}
      cx="220" cy="240" r="40" fill="rgba(0,0,0,0.12)" />
  </motion.svg>
);

interface CardConfig {
  label: string;
  badge?: string;
  fullPrice: string;
  installPrice?: string;
  fullNote: string;
  installNote?: string;
  installTotal?: string;
  description: string;
  features: { text: string; off?: boolean }[];
  ctaFull: { href: string; label: string };
  ctaInstall?: { href: string; label: string };
  background: string;
  BGComponent: React.ComponentType;
  scarcity?: string;
  isNight?: boolean;
}

const cardConfigs: CardConfig[] = [
  {
    label: 'جداول',
    badge: '📋 تغذية + تمرين',
    fullPrice: '29.99 OMR',
    installPrice: '14.99 OMR',
    fullNote: '✅ دفعة واحدة — وفّر',
    installNote: 'قسطين × 14 يوم — بدون فوائد',
    installTotal: 'المجموع: 29.99 OMR',
    description: 'خطط مصممة على حسب هدفك ونمط حياتك',
    features: [
      { text: 'خطة وجبات مخصصة' }, { text: 'برنامج تمرين مخصص' }, { text: 'شهر كامل من الخطط' },
      { text: 'متابعة داخل التطبيق', off: true }, { text: 'تعديلات مستمرة', off: true },
    ],
    ctaFull:    { href: 'https://whop.com/checkout/plan_WABaXyex3s9SL', label: 'اشترك — دفعة واحدة' },
    ctaInstall: { href: 'https://whop.com/checkout/plan_lEJVvwNZfxIT4', label: 'اشترك — أقساط' },
    background: 'bg-[#0e7490]',
    BGComponent: BGCircles,
  },
  {
    label: 'الفضية ⭐',
    badge: 'الأكثر طلباً',
    fullPrice: '49.99 OMR',
    installPrice: '24.99 OMR',
    fullNote: '✅ دفعة واحدة — وفّر',
    installNote: 'قسطين × 14 يوم — بدون فوائد',
    installTotal: 'المجموع: 49.99 OMR',
    description: 'تدريب احترافي بمتابعة حقيقية داخل تطبيقي',
    features: [
      { text: 'خطة وجبات مخصصة' }, { text: 'برنامج تمرين مخصص' }, { text: 'متابعة داخل التطبيق' },
      { text: 'مراقبة الوزن والقياسات' }, { text: 'تعديل الخطة حسب ظروفك' },
      { text: 'مكالمة أسبوعية', off: true },
    ],
    ctaFull:    { href: 'https://whop.com/checkout/plan_rSdBDDnHmaS8C', label: 'اشترك — دفعة واحدة' },
    ctaInstall: { href: 'https://whop.com/checkout/plan_fUKzV16LOPFGK', label: 'اشترك — أقساط' },
    background: 'bg-[#1d4ed8]',
    BGComponent: BGRects,
  },
  {
    label: '🌙 ليلي',
    badge: 'خاص للدوام الليلي',
    fullPrice: 'تواصل معي',
    fullNote: 'تخصيص كامل لجدولك المتغير',
    description: 'البرنامج الوحيد المصمم لعمّال الدوام الليلي',
    features: [
      { text: 'مخصص لجدول الشفتات' }, { text: 'تنظيم الوجبات حسب نومك' },
      { text: 'تمارين تناسب طاقتك' }, { text: 'متابعة 24/7' },
    ],
    ctaFull: { href: 'night-shift.html', label: 'عرض تفاصيل البرنامج' },
    background: 'bg-[#1e3a5f]',
    BGComponent: BGDiamonds,
    isNight: true,
  },
  {
    label: '🥇 الذهبية',
    badge: '🔥 5 أماكن فقط',
    fullPrice: '74.99 OMR',
    installPrice: '37.99 OMR',
    fullNote: '✅ دفعة واحدة — وفّر',
    installNote: 'قسطين × 14 يوم — بدون فوائد',
    installTotal: 'المجموع: 74.99 OMR',
    description: 'أعلى مستوى متابعة — محدود جداً',
    features: [
      { text: 'كل شيء في الفضية' }, { text: 'مكالمة ميتنج أسبوعية خاصة' },
      { text: 'ملفات حصرية (جدول نوم، قائمة تسوق، دليل مطاعم)' },
      { text: 'هدية نهاية البرنامج' }, { text: 'خطة محافظة على النتيجة' },
    ],
    ctaFull:    { href: 'https://whop.com/checkout/plan_JazNfipORlXpH', label: 'اشترك — دفعة واحدة' },
    ctaInstall: { href: 'https://whop.com/checkout/plan_cdHvLQcWIt8RF', label: 'اشترك — أقساط' },
    background: 'bg-[#92400e]',
    BGComponent: BGStars,
    scarcity: '⚠️ بمجرد امتلاء الأماكن الـ5 — الباقة تُغلق',
  },
];

function SquishyCard({ config, mode }: { config: CardConfig; mode: Mode }) {
  const { BGComponent } = config;
  const showInstall = mode === 'install' && !!config.ctaInstall;
  const price    = showInstall ? config.installPrice! : config.fullPrice;
  const note     = showInstall ? config.installNote!  : config.fullNote;
  const total    = showInstall ? config.installTotal  : undefined;
  const ctaHref  = showInstall ? config.ctaInstall!.href  : config.ctaFull.href;
  const ctaLabel = showInstall ? config.ctaInstall!.label : config.ctaFull.label;

  return (
    <motion.div
      whileHover="hover"
      transition={{ duration: 1, ease: 'backInOut' }}
      variants={{ hover: { scale: 1.05 } }}
      className={`relative h-auto min-h-[420px] w-full max-w-sm shrink-0 overflow-hidden rounded-xl p-8 ${config.background} shadow-lg hover:shadow-xl transition-shadow`}
      dir="rtl"
    >
      <div className="relative z-10 text-white">
        {config.badge && (
          <span className="mb-3 block w-fit rounded-full bg-white/20 backdrop-blur-sm px-3 py-0.5 text-sm font-medium text-white border border-white/20">
            {config.badge}
          </span>
        )}
        <div className="mb-1 text-2xl font-black">{config.label}</div>
        <motion.span
          initial={{ scale: 0.85 }}
          variants={{ hover: { scale: 1 } }}
          transition={{ duration: 1, ease: 'backInOut' }}
          className="my-2 block origin-top-right font-mono text-4xl font-black leading-[1.2]"
        >
          {price}
        </motion.span>
        <p className="text-sm text-white/80 mb-1">{note}</p>
        {total && <p className="text-xs text-white/55 mb-2">{total}</p>}
        <p className="text-base text-white/90 mb-4">{config.description}</p>
        <ul className="mb-6 space-y-1">
          {config.features.map((f, i) => (
            <li key={i} className={`flex items-center gap-2 text-sm ${f.off ? 'opacity-30' : ''}`}>
              <span>{f.off ? '✗' : '✅'}</span> {f.text}
            </li>
          ))}
        </ul>
        {config.scarcity && (
          <p className="text-xs text-yellow-300 mb-3">{config.scarcity}</p>
        )}
      </div>
      <a
        href={ctaHref}
        target={config.isNight ? '_blank' : undefined}
        rel={config.isNight ? 'noopener' : undefined}
        className="absolute bottom-4 left-4 right-4 z-20 rounded-lg border-2 border-white bg-white py-2 text-center font-mono font-black uppercase text-neutral-800 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/80 focus:outline-none"
      >
        {ctaLabel}
      </a>
      <BGComponent />
    </motion.div>
  );
}

export default function Pricing() {
  const [mode, setMode] = useState<Mode>('full');
  return (
    <section id="pricing" className="bg-[#0b1117] py-[120px] px-5 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%,rgba(0,180,216,.05) 0%,transparent 70%)' }} />
      <div className="max-w-[1200px] mx-auto px-7">

        <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-4">اختار باقتك</h2>
        <p className="reveal rd2 text-[clamp(1rem,2vw,1.15rem)] text-[rgba(240,246,255,.55)] leading-[1.85] mb-12">خدمة كاملة لمدة شهر — اختار طريقة الدفع اللي تناسبك</p>

        {/* Toggle */}
        <div className="flex items-center justify-center mb-12 bg-[rgba(255,255,255,.04)] border border-[rgba(255,255,255,.09)] rounded-full p-1 w-fit mx-auto">
          {(['full', 'install'] as Mode[]).map(m => (
            <button key={m} onClick={() => setMode(m)}
                    className={`px-8 py-3 rounded-full text-[.95rem] font-bold cursor-pointer border-none transition-all duration-200 font-[var(--font-cairo)]
                      ${mode === m ? 'bg-[#00b4d8] text-white shadow-[0_4px_20px_rgba(0,180,216,.4)]' : 'bg-transparent text-[rgba(240,246,255,.45)]'}`}>
              {m === 'full' ? 'دفعة واحدة' : <span>أقساط <span className="inline-flex items-center bg-[rgba(34,197,94,.12)] text-[#4ade80] border border-[rgba(34,197,94,.25)] text-[.72rem] font-bold px-2.5 py-0.5 rounded-full mr-2">أسهل</span></span>}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-6 justify-items-center">
          {cardConfigs.map((config, i) => (
            <SquishyCard key={i} config={config} mode={mode} />
          ))}
        </div>
      </div>
    </section>
  );
}
