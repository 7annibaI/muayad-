export default function MobileBar() {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div id="mobile-bar"
         className="hidden max-md:flex fixed top-0 left-0 right-0 z-[900] bg-[rgba(6,10,13,.93)] backdrop-blur-xl border-b border-[rgba(0,180,216,.18)] px-4 py-2.5 justify-between items-center">
      <span className="text-[.95rem] font-black text-[#00b4d8]">muayadfit ⚡</span>
      <a href="#pricing" onClick={scrollToPricing}
         className="bg-[#00b4d8] text-white font-bold text-[.88rem] px-5 py-2.5 rounded-full font-[var(--font-cairo)]">
        اشترك الحين
      </a>
    </div>
  );
}
