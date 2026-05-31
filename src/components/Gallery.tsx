import { useEffect, useRef } from 'react';
import '../styles/gallery.css';

const images = [
  { src: '/flowg1.jpg', alt: 'Flow G' },
  { src: '/flowg2.jpg', alt: 'Flow G' },
  { src: '/flowg3.jpg', alt: 'Flow G' },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );

    el.querySelectorAll('.gallery-item').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gallery" ref={ref as React.RefObject<HTMLElement>}>
      {images.map((img, i) => (
        <div className={`gallery-item gallery-item-${i + 1}`} key={i}>
          <img src={img.src} alt={img.alt} loading="lazy" />
          <div className="gallery-overlay">
            <span>Flow G</span>
          </div>
        </div>
      ))}
    </section>
  );
}
