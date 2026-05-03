import { useEffect } from 'react';

export function useCounter() {
  useEffect(() => {
    function animCount(el: Element, target: number, dur = 1500) {
      const start = performance.now();
      (function upd(ts: number) {
        const p = Math.min((ts - start) / dur, 1);
        (el as HTMLElement).textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
        if (p < 1) requestAnimationFrame(upd);
      })(start);
    }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          const target = +(e.target as HTMLElement).dataset.target!;
          animCount(e.target, target);
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-target]').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
