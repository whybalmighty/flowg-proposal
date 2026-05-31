import { useReveal } from '../hooks/useReveal';
import '../styles/about.css';

const stats = [
  { value: '2.66M', label: 'Subscribers' },
  { value: '929M+', label: 'Views'        },
  { value: '14+',   label: 'Awards'       },
  { value: '2016',  label: 'Career Start' },
];

export default function About() {
  const ref = useReveal();

  return (
    <section className="about" id="about" ref={ref as React.RefObject<HTMLElement>}>

      <div className="about-grid">
        {/* Left: tall editorial photo */}
        <div className="about-image-col">
          <img src="/flowg1.jpg" alt="Flow G — Archie Dela Cruz" className="about-photo" />
        </div>

        {/* Right: bio text */}
        <div className="about-text-col">
          <div className="about-inner">
            <p className="label reveal">About</p>
            <h2 className="section-title reveal">
              ARCHIE<br />"FLOW G"<br />DELA CRUZ
            </h2>

            <p className="about-bio reveal">
              Born August 15, 1996 in Muntinlupa, Philippines. Member of Ex Battalion.
              His raw lyricism and street-credible delivery built a loyal fanbase
              from the ground up — no shortcuts, no gimmicks.
            </p>

            <p className="about-bio reveal">
              Wish Artist of the Year 2024. Spotify Artist of the Year 2024.
              Rap Artist of the Year — PMPC Star Awards 2024.
            </p>

            <p className="about-bio reveal">
              2.66M YouTube subscribers. 929M+ views. His debut solo album{' '}
              <em>247</em> dropped on his 29th birthday, August 15, 2025 —
              12 tracks, no filler, pure Flow G.
            </p>

            <div className="about-awards reveal">
              <p className="label">Awards</p>
              <ul>
                <li>Wish Artist of the Year 2024</li>
                <li>Spotify Artist of the Year 2024</li>
                <li>Rap Artist of the Year — PMPC Star Awards 2024</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="stats-row">
        {stats.map((stat) => (
          <div className="stat-item reveal" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

    </section>
  );
}
