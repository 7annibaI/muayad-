import { useEffect } from 'react';
import { useReveal } from './hooks/useReveal';
import { useCounter } from './hooks/useCounter';
import { useRipple } from './hooks/useRipple';

import MobileBar from './components/MobileBar';
import WaFloat from './components/WaFloat';

import Hero from './sections/Hero';
import ZoomScroll from './sections/ZoomScroll';
import AppPreview from './sections/AppPreview';
import WhatYouGet from './sections/WhatYouGet';
import Pricing from './sections/Pricing';
import CardGallery from './sections/CardGallery';
import Comparison from './sections/Comparison';
import Testimonials from './sections/Testimonials';
import ForWho from './sections/ForWho';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

export default function App() {
  useReveal();
  useCounter();
  useRipple();

  useEffect(() => {
    function updPad() {
      const bar = document.getElementById('mobile-bar');
      if (bar && getComputedStyle(bar).display !== 'none') {
        document.body.style.paddingTop = bar.offsetHeight + 'px';
      }
    }
    updPad();
    window.addEventListener('resize', updPad);
    return () => window.removeEventListener('resize', updPad);
  }, []);

  return (
    <>
      <MobileBar />
      <Hero />
      <ZoomScroll />
      <WhatYouGet />
      <AppPreview />
      <CardGallery />
      <Pricing />
      <Comparison />
      <Testimonials />
      <ForWho />
      <FinalCTA />
      <Footer />
      <WaFloat />
    </>
  );
}
