import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

import img1 from '../assets/Cards/_DSC7005.JPG';
import img2 from '../assets/Cards/_DSC7147.JPG';
import img3 from '../assets/Cards/_DSC7170.JPG';
import img4 from '../assets/Cards/_DSC7423.JPG';

const cards = [
  { heading: 'التغذية', description: 'خطط وجبات مخصصة تناسب هدفك ونمط حياتك اليومي', imgSrc: img1 },
  { heading: 'التمرين', description: 'برامج تمرين مصممة لمستواك وجدولك الأسبوعي', imgSrc: img2 },
  { heading: 'المتابعة', description: 'تواصل مستمر ومراقبة حقيقية لضمان وصولك للهدف', imgSrc: img3 },
  { heading: 'النتائج', description: 'تحولات حقيقية تحكي قصة نجاحك مع مؤيد', imgSrc: img4 },
];

function Card({ heading, description, imgSrc }: { heading: string; description: string; imgSrc: string }) {
  return (
    <motion.div whileHover="hover" transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group relative h-72 w-full cursor-pointer overflow-hidden bg-slate-800">
      <div className="absolute inset-0 transition-all duration-500 group-hover:scale-110 md:saturate-0 md:group-hover:saturate-100"
        style={{ backgroundImage: `url(${imgSrc})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="relative z-20 flex h-full flex-col justify-between p-6 text-white" dir="rtl">
        <FiArrowLeft className="mr-auto text-2xl transition-transform duration-500 group-hover:rotate-45 opacity-70 group-hover:opacity-100" />
        <div>
          <h4 className="text-2xl font-black mb-1 drop-shadow-lg">{heading}</h4>
          <p className="text-sm text-white/80">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function CardGallery() {
  return (
    <section className="bg-[#0b1117] py-[120px] px-5">
      <div className="max-w-[1100px] mx-auto px-7 text-center mb-16">
        <div className="reveal inline-flex items-center gap-2 text-[.76rem] font-bold tracking-[2px] uppercase text-[#00b4d8] px-4 py-1.5 rounded-full border border-[rgba(0,180,216,.25)] bg-[rgba(0,180,216,.12)] mb-5">📸 رحلتك معي</div>
        <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-4">ليش مؤيد ؟</h2>
        <p className="reveal rd2 text-[clamp(1rem,2vw,1.15rem)] text-[rgba(240,246,255,.55)] leading-[1.85]">كل ما تحتاجه في مكان واحد</p>
      </div>
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {cards.map((card, i) => <Card key={i} {...card} />)}
      </div>
    </section>
  );
}
