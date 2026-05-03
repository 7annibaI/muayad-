export default function FinalCTA() {
  return (
    <section id="final-cta" className="bg-[#060a0d] py-[120px] px-5 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%,rgba(0,180,216,.1) 0%,transparent 70%)' }} />
      <div className="max-w-[1100px] mx-auto px-7">
        <div className="reveal bg-[#111920] border border-[rgba(0,180,216,.18)] rounded-[32px] py-16 px-12 max-w-[820px] mx-auto relative overflow-hidden max-md:py-10 max-md:px-6">
          {/* animated top line */}
          <div className="absolute top-[-1px] left-[-1px] right-[-1px] h-0.5"
               style={{ background:'linear-gradient(90deg,transparent,#00b4d8,#f5c842,#00b4d8,transparent)', backgroundSize:'200% 100%', animation:'cta-line-pan 4s linear infinite' }} />
          <div className="absolute inset-0 pointer-events-none"
               style={{ background:'radial-gradient(ellipse 70% 50% at 50% 0%,rgba(0,180,216,.06) 0%,transparent 60%)' }} />

          <div className="relative z-[1]">

            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mt-1 mb-4">جاهز تبدأ؟</h2>
            <p className="text-[clamp(1rem,2vw,1.15rem)] text-[rgba(240,246,255,.55)] leading-[1.85]">اختار باقتك الحين — والباقة الذهبية 5 أماكن فقط</p>

            <div className="flex flex-wrap justify-center gap-4 my-10">
              <a href="https://whop.com/checkout/plan_lEJVvwNZfxIT4"
                 className="px-8 py-4 rounded-full border border-[rgba(240,246,255,.28)] text-[#f0f6ff] text-[.95rem] font-bold transition-all duration-200 hover:bg-[rgba(255,255,255,.06)] hover:border-[rgba(255,255,255,.5)] hover:-translate-y-0.5 max-md:w-full max-md:max-w-[340px] text-center block">
                الخطط فقط — 29.99 OMR
              </a>
              <a href="https://whop.com/checkout/plan_fUKzV16LOPFGK"
                 className="relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#00b4d8] text-white text-[.95rem] font-black rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,180,216,.5)] max-md:w-full max-md:max-w-[340px]"
                 style={{ fontFamily:'var(--font-cairo)', boxShadow:'0 8px 28px rgba(0,180,216,.3)' }}>
                الفضية — 49.99 OMR
              </a>
              <a href="https://whop.com/checkout/plan_cdHvLQcWIt8RF"
                 className="px-8 py-4 rounded-full text-[#0a0a00] font-black text-[.95rem] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(245,200,66,.45)] max-md:w-full max-md:max-w-[340px] text-center block"
                 style={{ background:'linear-gradient(135deg,#d4a800,#f5c842,#ffd84d)', boxShadow:'0 8px 28px rgba(245,200,66,.28)' }}>
                الذهبية — 74.99 OMR 🔥
              </a>
            </div>
            <p className="text-[.84rem] text-[rgba(240,246,255,.35)]">دفع آمن عبر Whop • Apple Pay • Card • Cash App</p>
          </div>
        </div>
      </div>
    </section>
  );
}
