"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

import img1 from "../../assets/Cards/_DSC7005.JPG";
import img2 from "../../assets/Cards/_DSC7147.JPG";
import img3 from "../../assets/Cards/_DSC7170.JPG";
import img4 from "../../assets/Cards/_DSC7423.JPG";

interface Testimonial {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}

const testimonials: Testimonial[] = [
  {
    name: "متدربة",
    title: "عميلة مؤيد",
    description: "هلا مويد بغيت اشكرك على النظام الجميل 🔥 صراحة م توقعت بخسر ٨ كيلو ونص خلال رمضان",
    imageUrl: img1,
  },
  {
    name: "متدرب",
    title: "عميل مؤيد",
    description: "من يوم بدايتي في الجم ووقفتك معي ما انساها — كنت ٥٠ كج والحين ٧٢ 💪 ما قصرت الوحش 🔥",
    imageUrl: img2,
  },
  {
    name: "متدربة",
    title: "عميلة مؤيد",
    description: "الخطة كانت عملية وما حسيت إني محرومة من شيء — وزني نزل وأنا مرتاحة. كوتش مؤيد مو بس مدرب، هو محفز بجد",
    imageUrl: img3,
  },
  {
    name: "متدرب",
    title: "عميل مؤيد",
    description: "والله ما توقعت إن شهر واحد يفرق هالفرق — شكراً كوتش على كل شيء 🙏 يستاهل كل ريال",
    imageUrl: img4,
  },
];

export interface TestimonialCarouselProps {
  className?: string;
}

export function TestimonialCarousel({ className }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => setCurrentIndex((i) => (i + 1) % testimonials.length);
  const handlePrevious = () => setCurrentIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
      {/* Desktop */}
      <div className="hidden md:flex relative items-center">
        <div className="w-[470px] h-[470px] rounded-3xl overflow-hidden bg-[#111920] flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.div key={current.imageUrl} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }} className="w-full h-full">
              <img src={current.imageUrl} alt={current.name} className="w-full h-full object-cover" draggable={false} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="bg-[#111920] border border-[rgba(0,180,216,.2)] rounded-3xl shadow-2xl p-8 ml-[-80px] z-10 max-w-xl flex-1" dir="rtl">
          <AnimatePresence mode="wait">
            <motion.div key={current.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}>
              <div className="mb-6">
                <h2 className="text-2xl font-black text-[#f0f6ff] mb-1">{current.name}</h2>
                <p className="text-sm font-medium text-[#00b4d8]">{current.title}</p>
              </div>
              <p className="text-[rgba(240,246,255,.75)] text-base leading-relaxed">{current.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden max-w-sm mx-auto text-center" dir="rtl">
        <div className="w-full aspect-square rounded-3xl overflow-hidden mb-6">
          <AnimatePresence mode="wait">
            <motion.div key={current.imageUrl} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }} className="w-full h-full">
              <img src={current.imageUrl} alt={current.name} className="w-full h-full object-cover" draggable={false} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-4">
          <AnimatePresence mode="wait">
            <motion.div key={current.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}>
              <h2 className="text-xl font-black text-[#f0f6ff] mb-1">{current.name}</h2>
              <p className="text-sm font-medium text-[#00b4d8] mb-4">{current.title}</p>
              <p className="text-[rgba(240,246,255,.75)] text-sm leading-relaxed">{current.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-6 mt-8">
        <button onClick={handlePrevious} aria-label="Previous"
          className="w-12 h-12 rounded-full bg-[#111920] border border-[rgba(0,180,216,.2)] flex items-center justify-center hover:border-[#00b4d8] transition-colors cursor-pointer">
          <ChevronLeft className="w-6 h-6 text-[#f0f6ff]" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrentIndex(i)}
              className={cn("w-3 h-3 rounded-full transition-all cursor-pointer",
                i === currentIndex ? "bg-[#00b4d8] scale-125" : "bg-[rgba(255,255,255,.2)]")}
              aria-label={`Go to ${i + 1}`} />
          ))}
        </div>
        <button onClick={handleNext} aria-label="Next"
          className="w-12 h-12 rounded-full bg-[#111920] border border-[rgba(0,180,216,.2)] flex items-center justify-center hover:border-[#00b4d8] transition-colors cursor-pointer">
          <ChevronRight className="w-6 h-6 text-[#f0f6ff]" />
        </button>
      </div>
    </div>
  );
}
