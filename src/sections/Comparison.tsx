const rows = [
  ['خطة وجبات مخصصة',       '✅','✅','✅'],
  ['برنامج تمرين مخصص',      '✅','✅','✅'],
  ['متابعة داخل تطبيقي',     '❌','✅','✅'],
  ['مراقبة الوزن والقياسات', '❌','✅','✅'],
  ['تعديل الخطة حسب ظروفك', '❌','✅','✅'],
  ['مكالمة أسبوعية',         '❌','❌','✅'],
  ['ملفات حصرية',            '❌','❌','✅'],
  ['هدية نهاية البرنامج',    '❌','❌','✅'],
];

export default function Comparison() {
  return (
    <section id="comparison" className="bg-[#0f151c] py-[120px] px-5 text-center">
      <div className="max-w-[1100px] mx-auto px-7">

        <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-10">وش الفرق؟</h2>

        <div className="reveal rd2 overflow-x-auto rounded-[20px] border border-[rgba(255,255,255,.07)] shadow-[0_8px_48px_rgba(0,0,0,.4)]">
          <table className="w-full border-collapse min-w-[520px]">
            <thead>
              <tr className="bg-[rgba(0,180,216,.1)]">
                {['الميزة','الخطط فقط','الفضية 🥈','الذهبية 🥇'].map((h, i) => (
                  <th key={i} className={`py-5 px-4 font-black text-[.92rem] text-[#f0f6ff] border-b border-[rgba(0,180,216,.18)] font-[var(--font-cairo)] ${i === 0 ? 'text-right pr-7' : 'text-center'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="transition-colors hover:bg-[rgba(0,180,216,.05)] even:bg-[rgba(255,255,255,.018)]">
                  {row.map((cell, j) => (
                    <td key={j} className={`py-3.5 px-4 text-[.9rem] border-b border-[rgba(255,255,255,.04)] font-[var(--font-cairo)] ${j === 0 ? 'text-right pr-7 font-bold text-[#f0f6ff]' : 'text-center text-[rgba(240,246,255,.7)]'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[rgba(0,180,216,.07)]">
                {['السعر','29.99 OMR / 14.99 كل 14 يوم','49.99 OMR / 24.99 كل 14 يوم','74.99 OMR / 37.99 كل 14 يوم'].map((c, i) => (
                  <td key={i} className={`py-4 px-4 text-[.87rem] font-black text-[#00b4d8] border-t border-[rgba(0,180,216,.18)] font-[var(--font-cairo)] ${i === 0 ? 'text-right pr-7 text-[#f0f6ff]' : 'text-center'}`}>{c}</td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
