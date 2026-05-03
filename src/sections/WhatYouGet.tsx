import { useRef, useState, useEffect } from 'react';

import roadmap1 from '../assets/roadmap/1.jpg';
import roadmap2 from '../assets/roadmap/2.jpg';
import roadmap3 from '../assets/roadmap/3.jpg';
import roadmap4 from '../assets/roadmap/4.jpg';

const steps = [
  { icon: '📋', title: 'تقييم شامل', desc: 'نبدأ بفهم هدفك، جسمك، وأسلوب حياتك — عشان الخطة تكون لك أنت', img: roadmap1 },
  { icon: '🍽️', title: 'خطة وجبات خاصة', desc: 'وجبات مخصصة حسب هدفك، ذوقك، وجدولك — مع أكثر من خيار يومي', img: roadmap2 },
  { icon: '🏋️', title: 'برنامج تمرين مخصص', desc: 'نشيف، بناء عضل، أو قوة — برنامجك يتكيّف مع ظروفك ومستواك', img: roadmap3 },
  { icon: '🔄', title: 'متابعة وتعديل مستمر', desc: 'أراقب وزنك وقياساتك — وأعدّل الخطة فوراً عند أي تغيير', img: roadmap4 },
];

function RoadmapStep({ step, index, active }: { step: typeof steps[0]; index: number; active: boolean }) {
  const isLast = index === steps.length - 1;
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex items-center gap-0 w-full" dir="rtl">

      {/* right side — content or image */}
      <div className={`flex-1 flex ${isEven ? 'justify-end pr-12' : 'justify-end pl-0 pr-12 opacity-0 pointer-events-none'}`}>
        {isEven && (
          <div className="max-w-sm w-full transition-all duration-700" style={{ opacity: active ? 1 : 0.2, transform: active ? 'translateY(0)' : 'translateY(16px)' }}>
            <div className="rounded-2xl overflow-hidden mb-5 shadow-2xl"
                 style={{ boxShadow: active ? '0 0 40px rgba(0,180,216,0.2)' : 'none' }}>
              <img src={step.img} alt={step.title} className="w-full h-56 object-cover transition-all duration-700"
                   style={{ filter: active ? 'none' : 'grayscale(1) brightness(0.4)' }} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black mb-3 text-right transition-colors duration-700"
                style={{ color: active ? '#f0f6ff' : 'rgba(240,246,255,0.3)' }}>
              {step.icon} {step.title}
            </h3>
            <p className="text-base leading-relaxed text-right transition-colors duration-700"
               style={{ color: active ? 'rgba(240,246,255,0.7)' : 'rgba(240,246,255,0.2)' }}>
              {step.desc}
            </p>
          </div>
        )}
      </div>

      {/* center line + dot */}
      <div className="flex flex-col items-center shrink-0 w-16">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shrink-0 transition-all duration-700 border-2 z-10"
          style={{
            background: active ? 'rgba(0,180,216,1)' : 'rgba(0,180,216,0.08)',
            borderColor: active ? '#00b4d8' : 'rgba(0,180,216,0.2)',
            boxShadow: active ? '0 0 0 10px rgba(0,180,216,0.15), 0 0 40px rgba(0,180,216,0.5)' : 'none',
          }}
        >
          <span style={{ filter: active ? 'none' : 'grayscale(1) opacity(0.3)' }}>{step.icon}</span>
        </div>
        {!isLast && (
          <div className="w-0.5 transition-all duration-700" style={{
            height: '180px',
            background: active ? 'linear-gradient(to bottom, #00b4d8, rgba(0,180,216,0.2))' : 'rgba(255,255,255,0.07)',
          }} />
        )}
      </div>

      {/* left side — content or image */}
      <div className={`flex-1 flex ${!isEven ? 'justify-start pl-12' : 'justify-start pl-12 opacity-0 pointer-events-none'}`}>
        {!isEven && (
          <div className="max-w-sm w-full transition-all duration-700" style={{ opacity: active ? 1 : 0.2, transform: active ? 'translateY(0)' : 'translateY(16px)' }}>
            <div className="rounded-2xl overflow-hidden mb-5 shadow-2xl"
                 style={{ boxShadow: active ? '0 0 40px rgba(0,180,216,0.2)' : 'none' }}>
              <img src={step.img} alt={step.title} className="w-full h-56 object-cover transition-all duration-700"
                   style={{ filter: active ? 'none' : 'grayscale(1) brightness(0.4)' }} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black mb-3 text-right transition-colors duration-700"
                style={{ color: active ? '#f0f6ff' : 'rgba(240,246,255,0.3)' }}>
              {step.icon} {step.title}
            </h3>
            <p className="text-base leading-relaxed text-right transition-colors duration-700"
               style={{ color: active ? 'rgba(240,246,255,0.7)' : 'rgba(240,246,255,0.2)' }}>
              {step.desc}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WhatYouGet() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const handler = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const progress = Math.max(0, Math.min(1, (-rect.top + window.innerHeight * 0.5) / (sectionHeight * 0.85)));
      setActiveIndex(Math.min(Math.floor(progress * steps.length), steps.length - 1));
    };
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <section ref={sectionRef} id="what-you-get" className="bg-[#0b1117] py-[140px] px-5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%,rgba(0,180,216,.06) 0%,transparent 70%)' }} />

      <div className="max-w-[1000px] mx-auto px-4">
        <div className="text-center mb-24">
          <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-4">كيف نوصل للنتيجة؟</h2>
          <p className="reveal rd2 text-[clamp(1rem,2vw,1.15rem)] text-[rgba(240,246,255,.55)] leading-[1.85]">كل خطوة مصممة عشانك — ما في نسخ جاهزة</p>
        </div>

        <div className="flex flex-col items-center">
          {steps.map((step, i) => (
            <RoadmapStep key={i} step={step} index={i} active={i <= activeIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}
