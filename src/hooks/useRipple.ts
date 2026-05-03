import { useEffect } from 'react';

export function useRipple() {
  useEffect(() => {
    function addRipple(e: MouseEvent) {
      const btn = e.currentTarget as HTMLElement;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const r = document.createElement('span');
      r.className = 'ripple';
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    }
    const btns = document.querySelectorAll<HTMLElement>('.btn-primary,.card-btn,.btn-gold-cta,.btn-outline');
    btns.forEach((b) => b.addEventListener('click', addRipple as EventListener));
    return () => btns.forEach((b) => b.removeEventListener('click', addRipple as EventListener));
  }, []);
}
