import heroVideo from '../assets/Man_smiling_sun_202604261406.mp4';
import heroImg from '../assets/_DSC7471.JPG';

export default function Hero() {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-svh overflow-hidden bg-[#080b0f]">
      {/* Fullscreen video */}
      <video
        src={heroVideo}
        autoPlay muted loop playsInline
        poster={heroImg}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      {/* Overlay */}
      <div className="absolute inset-0 z-[1]"
        style={{
          background: `linear-gradient(to right, rgba(8,11,15,.82) 0%, rgba(8,11,15,.3) 35%, rgba(8,11,15,.3) 65%, rgba(8,11,15,.82) 100%),
                       linear-gradient(to bottom, rgba(8,11,15,.5) 0%, transparent 25%, transparent 65%, rgba(8,11,15,.9) 100%)`
        }} />

      {/* Content */}
      <div className="absolute inset-0 z-[2] grid grid-cols-2 grid-rows-[1fr_auto] px-[160px] pt-20 pb-16"
           style={{ pointerEvents: 'none' }}>

        {/* Left */}
        <div className="flex flex-col justify-center items-start"
             style={{ animation: 'slide-in-left .9s cubic-bezier(.16,1,.3,1) .3s both' }}>
          <span className="block font-black leading-[1.25] tracking-tight text-[#f0f6ff] text-[clamp(4rem,8vw,8rem)] drop-shadow-[0_4px_40px_rgba(0,0,0,.6)]">أحوّل</span>
          <span className="block font-black leading-[1.25] tracking-tight text-[#f0f6ff] text-[clamp(4rem,8vw,8rem)] drop-shadow-[0_4px_40px_rgba(0,0,0,.6)]">جهدك</span>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-center items-end"
             style={{ animation: 'slide-in-right .9s cubic-bezier(.16,1,.3,1) .5s both' }}>
          <span className="block font-black leading-[1.25] tracking-tight text-[clamp(4rem,8vw,8rem)] drop-shadow-[0_4px_40px_rgba(0,0,0,.6)]"
                style={{
                  background: 'linear-gradient(135deg,#99f2ff 0%,#00b4d8 40%,#0077b6 70%,#99f2ff 100%)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-pan 5s ease infinite',
                }}>إلى</span>
          <span className="block font-black leading-[1.25] tracking-tight text-[clamp(4rem,8vw,8rem)] drop-shadow-[0_4px_40px_rgba(0,0,0,.6)]"
                style={{
                  background: 'linear-gradient(135deg,#99f2ff 0%,#00b4d8 40%,#0077b6 70%,#99f2ff 100%)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-pan 5s ease infinite',
                }}>نتائج</span>
        </div>

        {/* Bottom CTA */}
        <div className="col-span-2 flex flex-col items-center gap-5 pt-10"
             style={{ pointerEvents: 'all', animation: 'fade-up .9s cubic-bezier(.16,1,.3,1) .75s both' }}>
          <p className="text-[clamp(.95rem,1.8vw,1.15rem)] text-[rgba(240,246,255,.65)] leading-relaxed max-w-xl text-center">
            تدريب وتغذية مخصصة لك بمتابعة حقيقية داخل تطبيقي
          </p>
          <div className="flex flex-col items-center gap-4">
            <a href="#pricing" onClick={scrollToPricing}
               className="relative inline-flex items-center gap-3 px-11 py-[18px] bg-[#00b4d8] text-white font-black text-[1.05rem] rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_54px_rgba(0,180,216,.55)]"
               style={{ boxShadow: '0 8px 36px rgba(0,180,216,.4)', fontFamily: 'var(--font-cairo)' }}>
              اشترك الحين
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <span className="text-sm text-[rgba(240,246,255,.35)] flex items-center gap-2">👇 اختار الباقة اللي تناسبك</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
           style={{ animation: 'fade-up .8s ease 2s both' }}>
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-[rgba(0,180,216,.6)] to-transparent"
             style={{ animation: 'scroll-pulse 2.2s ease-in-out infinite' }} />
        <div className="w-1.5 h-1.5 rounded-full bg-[rgba(0,180,216,.6)]" />
      </div>
    </section>
  );
}
