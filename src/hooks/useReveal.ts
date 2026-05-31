import { useEffect, useRef } from 'react';

export function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold }
    );

    el.querySelectorAll('.reveal').forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
