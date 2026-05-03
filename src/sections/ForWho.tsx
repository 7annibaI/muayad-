import { useRef, useState, useEffect } from 'react';

const yesItems = [
  { icon: '💡', text: 'تريد نتائج حقيقية مبنية على علم' },
  { icon: '🎯', text: 'مستعد تلتزم بخطة واضحة' },
  { icon: '😤', text: 'تعبت من التجارب العشوائية' },
  { icon: '👁️', text: 'تريد مدرّب يتابعك فعلاً' },
  { icon: '🌙', text: 'تشتغل دوام ليلي وتبغى برنامج يناسبك' },
];

const noItems = [
  { icon: '⚡', text: 'تبحث عن "نتائج في أسبوع"' },
  { icon: '🚫', text: 'ما تقدر تلتزم' },
  { icon: '📋', text: 'تبغا نسخة جاهزة من الإنترنت' },
];

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

export default function ForWho() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  return (
    <section ref={sectionRef} id="for-who" className="bg-[#060a0d] py-[140px] px-5 relative overflow-hidden">
      {/* background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.04]"
             style={{ background: 'radial-gradient(circle, #22c55e, transparent 70%)' }} />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.04]"
             style={{ background: 'radial-gradient(circle, #ef4444, transparent 70%)' }} />
      </div>

      <div className="max-w-[1100px] mx-auto px-7 relative z-10">
        <div className="text-center mb-20">
          <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-4">لمن هذا؟</h2>
          <p className="reveal rd2 text-[clamp(1rem,2vw,1.1rem)] text-[rgba(240,246,255,.45)] leading-relaxed">قبل ما تشترك — تأكد إن هذا لك</p>
        </div>

        <div className="grid grid-cols-2 gap-8 max-sm:grid-cols-1" dir="rtl">

          {/* YES */}
          <div className="relative rounded-[28px] overflow-hidden border border-[rgba(34,197,94,.18)] transition-all duration-500 hover:-translate-y-2"
               style={{ background: 'linear-gradient(145deg, rgba(34,197,94,.07) 0%, rgba(10,16,20,1) 60%)' }}>
            {/* glow top */}
            <div className="absolute top-0 left-0 right-0 h-px"
                 style={{ background: 'linear-gradient(90deg, transparent, rgba(34,197,94,.6), transparent)' }} />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 opacity-30 blur-2xl rounded-full"
                 style={{ background: '#22c55e' }} />

            <div className="p-9">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-lg font-black shrink-0"
                     style={{ background: 'rgba(34,197,94,.15)', border: '1px solid rgba(34,197,94,.3)', color: '#22c55e' }}>
                  ✓
                </div>
                <span className="text-xl font-black" style={{ color: '#22c55e' }}>هذا لك إذا...</span>
              </div>

              <ul className="space-y-1">
                {yesItems.map((item, i) => (
                  <li key={i}
                      className="flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-500"
                      style={{
                        background: inView ? 'rgba(34,197,94,.05)' : 'transparent',
                        border: '1px solid rgba(34,197,94,.08)',
                        opacity: inView ? 1 : 0,
                        transform: inView ? 'translateX(0)' : 'translateX(20px)',
                        transitionDelay: `${i * 100}ms`,
                      }}>
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <span className="text-[.95rem] text-[rgba(240,246,255,.8)] leading-snug">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* NO */}
          <div className="relative rounded-[28px] overflow-hidden border border-[rgba(239,68,68,.15)] transition-all duration-500 hover:-translate-y-2"
               style={{ background: 'linear-gradient(145deg, rgba(239,68,68,.06) 0%, rgba(10,16,20,1) 60%)' }}>
            {/* glow top */}
            <div className="absolute top-0 left-0 right-0 h-px"
                 style={{ background: 'linear-gradient(90deg, transparent, rgba(239,68,68,.5), transparent)' }} />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 opacity-25 blur-2xl rounded-full"
                 style={{ background: '#ef4444' }} />

            <div className="p-9">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-lg font-black shrink-0"
                     style={{ background: 'rgba(239,68,68,.12)', border: '1px solid rgba(239,68,68,.25)', color: '#ef4444' }}>
                  ✕
                </div>
                <span className="text-xl font-black" style={{ color: '#ef4444' }}>مش لك إذا...</span>
              </div>

              <ul className="space-y-1">
                {noItems.map((item, i) => (
                  <li key={i}
                      className="flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-500"
                      style={{
                        background: inView ? 'rgba(239,68,68,.04)' : 'transparent',
                        border: '1px solid rgba(239,68,68,.07)',
                        opacity: inView ? 1 : 0,
                        transform: inView ? 'translateX(0)' : 'translateX(-20px)',
                        transitionDelay: `${i * 100}ms`,
                      }}>
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <span className="text-[.95rem] text-[rgba(240,246,255,.8)] leading-snug">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* bottom CTA hint */}
        <div className="text-center mt-16"
             style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.7s ease 0.6s' }}>
          <p className="text-[rgba(240,246,255,.35)] text-sm">إذا الأول ينطبق عليك — أنت في المكان الصح 👆</p>
        </div>
      </div>
    </section>
  );
}
