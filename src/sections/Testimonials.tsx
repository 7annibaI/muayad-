import { TestimonialsColumn } from '../components/blocks/testimonials-columns-1';

import img4 from '../assets/testimonials_logos/4.jpg';
import img5 from '../assets/testimonials_logos/5.jpg';
import img6 from '../assets/testimonials_logos/6.jpg';
import img7 from '../assets/testimonials_logos/7.jpg';
import img8 from '../assets/testimonials_logos/8.jpg';
import img9 from '../assets/testimonials_logos/9.jpg';
import img10 from '../assets/testimonials_logos/10.jpg';
import img11 from '../assets/testimonials_logos/11.jpg';
import img12 from '../assets/testimonials_logos/12.jpg';
import img13 from '../assets/testimonials_logos/13.jpg';
import img14 from '../assets/testimonials_logos/14.jpg';
import img15 from '../assets/testimonials_logos/15.jpg';

const testimonials = [
  { name: 'متدربة', role: 'عميلة مؤيد', image: img4, text: 'هلا مويد بغيت اشكرك على النظام الجميل 🔥 صراحة م توقعت بخسر ٨ كيلو ونص خلال رمضان' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img5, text: 'هاي كوتش اليوم ودعت السبعون 😎 — Officially 69.00 🎉' },
  { name: 'متدربة', role: 'عميلة مؤيد', image: img6, text: 'مشكور ع البرنامج الممتع والمفيد الحمدلله كان برنامج مريح صحيح 🤍 وزني في رمضان ينقص الحمدلله' },
  { name: 'متدرب ', role: 'عميل مؤيد', image: img7, text: 'احيانا التغيير في كلمة من مؤثر — ما توقعت يصير ياخذ شنطة الجيم وهو رايح الدوام' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img11, text: 'ما قصرت الوحش 🔥 ان شا الله بكون على العيد خسرت ٥ كيلو 🤝🔥' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img9, text: 'من يوم بدايتي في الجم ووقفتك معي ما انساها — كنت ٥٠ كج والحين ٧٢ 💪' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img10, text: 'والله ما توقعت إن شهر واحد يفرق هالفرق — شكراً كوتش على كل شيء 🙏' },
  { name: 'متدربة', role: 'عميلة مؤيد', image: img8, text: 'الخطة كانت عملية وما حسيت إني محرومة من شيء — وزني نزل وأنا مرتاحة' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img12, text: 'أخيراً لقيت مدرّب يفهم إن كل شخص مختلف — البرنامج ناسب حياتي تماماً' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img14, text: 'الأفضل إن فيه متابعة حقيقية — ما إنت لحالك، الكوتش معاك في كل خطوة' },
  { name: 'متدربة', role: 'عميلة مؤيد', image: img13, text: 'ما كنت أصدق إن التغذية تفرق هالفرق — بس بعد الخطة حسيت بفرق واضح في طاقتي' },
  { name: 'متدرب', role: 'عميل مؤيد', image: img15, text: 'كوتش مؤيد مو بس مدرب، هو محفز ومتابع بجد — يستاهل كل ريال' },
];

const col1 = testimonials.slice(0, 4);
const col2 = testimonials.slice(4, 8);
const col3 = testimonials.slice(8, 12);

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#0b1117] py-[120px] px-5 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-7 text-center mb-16">

        <h2 className="reveal rd1 text-[clamp(2rem,5vw,3.2rem)] font-black leading-tight mb-4">وش قالوا عني</h2>
        <p className="reveal rd2 text-[clamp(1rem,2vw,1.15rem)] text-[rgba(240,246,255,.55)] leading-[1.85]">رسائل حقيقية من متدربين حققوا نتائج</p>
      </div>

      <div className="flex justify-center gap-6 max-h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
        <TestimonialsColumn testimonials={col1} duration={15} />
        <TestimonialsColumn testimonials={col2} duration={19} className="hidden md:block" />
        <TestimonialsColumn testimonials={col3} duration={17} className="hidden lg:block" />
      </div>
    </section>
  );
}
