export default function Footer() {
  return (
    <footer className="bg-[#040608] border-t border-[rgba(0,180,216,.08)] py-14 px-5 pb-9 text-center">
      <div className="text-[1.8rem] font-black text-[#00b4d8] mb-2 tracking-tight">muayadfit</div>
      <div className="text-[.82rem] text-[rgba(240,246,255,.3)] mb-7">احوّل جهدك إلى نتائج</div>
      <div className="flex justify-center gap-7 mb-4 flex-wrap">
        <a href="https://instagram.com/muayadfit" target="_blank" rel="noopener"
           className="text-[rgba(240,246,255,.45)] text-[.9rem] font-semibold hover:text-[#00b4d8] transition-colors flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          Instagram
        </a>
        <a href="https://tiktok.com/@muayadfit" target="_blank" rel="noopener"
           className="text-[rgba(240,246,255,.45)] text-[.9rem] font-semibold hover:text-[#00b4d8] transition-colors flex items-center gap-1.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.28 8.28 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
          </svg>
          TikTok
        </a>
        <a href="https://youtube.com/@muayadfit" target="_blank" rel="noopener"
           className="text-[rgba(240,246,255,.45)] text-[.9rem] font-semibold hover:text-[#00b4d8] transition-colors flex items-center gap-1.5">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
          </svg>
          YouTube
        </a>
      </div>
      <p className="text-[rgba(240,246,255,.3)] text-[.84rem] mb-5">muayad.fit@gmail.com</p>
      <p className="text-[rgba(240,246,255,.18)] text-[.76rem]">© 2025 muayadfit — جميع الحقوق محفوظة</p>
    </footer>
  );
}
