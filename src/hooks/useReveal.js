import { useEffect } from 'react';

// Blur-up entrance for section headings and cards as they scroll into view.
export default function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.animate(
        [{ opacity: 0, transform: 'translateY(60px) scale(.97)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
        { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)' },
      );
    }), { threshold: 0.08 });
    document.querySelectorAll('.block .head, .block .card').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
