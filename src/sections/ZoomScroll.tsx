import { useRef, useState, useEffect } from 'react';
import { useScroll, useTransform, motion, type MotionValue } from 'framer-motion';

import img1 from '../assets/zoom scroll/_DSC6985.JPG';
import img2 from '../assets/zoom scroll/_DSC6998.JPG';
import img3 from '../assets/zoom scroll/_DSC7060.JPG';
import img4 from '../assets/zoom scroll/_DSC7207.JPG';
import img5 from '../assets/zoom scroll/_DSC7304.JPG';
import img6 from '../assets/zoom scroll/_DSC7357.JPG';
import img7 from '../assets/zoom scroll/_DSC7429.JPG';
import img8 from '../assets/zoom scroll/_DSC7466.JPG';

const images = [
  { src: img1, alt: 'muayadfit 1' },
  { src: img2, alt: 'muayadfit 2' },
  { src: img3, alt: 'muayadfit 3' },
  { src: img4, alt: 'muayadfit 4' },
  { src: img5, alt: 'muayadfit 5' },
  { src: img6, alt: 'muayadfit 6' },
  { src: img7, alt: 'muayadfit 7' },
  { src: img8, alt: 'muayadfit 8' },
];

const positionClasses: Record<number, string> = {
  1: '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]',
  2: '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]',
  3: '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]',
  4: '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]',
  5: '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]',
  6: '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]',
};

function ParallaxImages({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);
  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  return (
    <>
      {images.map(({ src, alt }, index) => (
        <motion.div
          key={index}
          style={{ scale: scales[index % scales.length] }}
          className={`absolute top-0 z-0 flex h-full w-full items-center justify-center ${positionClasses[index] ?? ''}`}
        >
          <div className="relative h-[25vh] w-[25vw]">
            <img src={src} alt={alt} className="h-full w-full object-cover" />
          </div>
        </motion.div>
      ))}
    </>
  );
}

export default function ZoomScroll() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setProgress(v));
  }, [scrollYProgress]);

  const firstVisible = progress > 0.05;

  return (
    <div ref={container} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <ParallaxImages scrollYProgress={scrollYProgress} />

        {/* dark overlay */}
        <div
          className="absolute inset-0 bg-black/50 transition-opacity duration-500"
          style={{ opacity: firstVisible ? 1 : 0, zIndex: 40 }}
        />

        {/* title */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-all duration-700"
          style={{ zIndex: 50, opacity: firstVisible ? 1 : 0, transform: firstVisible ? 'scale(1)' : 'scale(0.85)', pointerEvents: 'none' }}
        >
          <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-black text-white text-center px-8 leading-tight"
              style={{ textShadow: '0 2px 30px rgba(0,0,0,0.8)' }}>
            خلينا نبدأ الرحلة مع بعض
          </h2>
        </div>
      </div>
    </div>
  );
}
