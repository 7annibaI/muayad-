const items = [
  { hi: '+200', text: 'متدرّب ناجح', icon: '🏆' },
  { hi: 'حقيقية', text: 'نتائج', icon: '💯' },
  { hi: '24/7', text: 'متابعة', icon: '📲' },
  { hi: 'خاص', text: 'تطبيق', icon: '📱' },
  { hi: null, text: '3 منصات', icon: '🌍' },
  { hi: '100%', text: 'تخصيص', icon: '🎯' },
  { hi: 'مثبتة', text: 'برامج', icon: '🔥' },
];

function TickerItem({ icon, hi, text }: { icon: string; hi: string | null; text: string }) {
  return (
    <span className="inline-flex items-center text-sm font-bold text-[rgba(240,246,255,.65)] px-8 gap-3">
      {icon}{' '}
      {hi ? <span className="text-[#00b4d8]">{hi}</span> : null}{' '}
      {text}{' '}
      <span className="text-[rgba(0,180,216,.3)] text-lg">·</span>
    </span>
  );
}

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div id="ticker" className="bg-[#0b1117] border-t border-b border-[rgba(0,180,216,.1)] overflow-hidden relative">
      {/* edge fades */}
      <div className="absolute inset-y-0 left-0 w-36 z-[2] pointer-events-none bg-gradient-to-r from-[#0b1117] to-transparent" />
      <div className="absolute inset-y-0 right-0 w-36 z-[2] pointer-events-none bg-gradient-to-l from-[#0b1117] to-transparent" />

      <div className="flex items-stretch">
        <div className="bg-gradient-to-br from-[#00b4d8] to-[#0077b6] text-white text-xs font-black tracking-[2px] px-7 flex items-center whitespace-nowrap shrink-0 z-[3]">
          muayadfit
        </div>
        <div className="overflow-hidden flex-1 py-4">
          <div className="inline-flex whitespace-nowrap" style={{ animation: 'ticker-scroll 24s linear infinite' }}>
            {doubled.map((item, i) => <TickerItem key={i} {...item} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
