import bioImg from '../assets/Cards/_DSC7005.JPG';

const stats = [
  { num: '200', suffix: '+', label: 'متدرّب ناجح', target: 200 },
  { num: '٣', suffix: '', label: 'منصات للمتابعة', target: null },
  { num: '100', suffix: '%', label: 'تخصيص كامل', target: null },
  { num: '24/7', suffix: '', label: 'دعم مستمر', target: null },
];

export default function Bio() {
  return (
    <section id="bio" className="bg-[#060a0d] py-[120px] px-5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse 55% 70% at 85% 50%,rgba(0,180,216,.07) 0%,transparent 65%)' }} />
      <div className="max-w-[1100px] mx-auto px-7">

        <div className="text-center mb-16" dir="rtl">
          <h2 className="reveal rd1 text-[clamp(2rem,4.5vw,3rem)] font-black leading-tight mb-4">
            مؤيد العبري — <span className="text-[#00b4d8]">كوتشك الشخصي</span>
          </h2>
          <p className="reveal rd2 text-[clamp(1rem,2vw,1.1rem)] text-[rgba(240,246,255,.55)] leading-[1.9] max-w-2xl mx-auto">
            مدرّب لياقة بدنية وتغذية متخصص — شغفي إني أوصّلك لهدفك بطريقة علمية صح وواقعية تقدر تستمر عليها
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 max-sm:grid-cols-2 mb-20">
          {stats.map((s, i) => (
            <div key={i} className={`reveal rd${i + 1} bg-[#111920] border border-[rgba(255,255,255,.07)] rounded-[20px] p-6 text-center transition-all duration-300 hover:border-[rgba(0,180,216,.25)] hover:-translate-y-1`}>
              <div className="text-[2rem] font-black text-[#00b4d8] leading-none">
                {s.target ? <span data-target={s.target}>0</span> : s.num}{s.suffix}
              </div>
              <div className="text-[.82rem] text-[rgba(240,246,255,.55)] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Image */}
        <div className="reveal w-full rounded-3xl overflow-hidden">
          <img src={bioImg} alt="مؤيد العبري" className="w-full h-auto object-cover" />
        </div>

      </div>
    </section>
  );
}
