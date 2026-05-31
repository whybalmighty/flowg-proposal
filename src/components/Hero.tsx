import '../styles/hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* YouTube background video */}
      <div className="hero-video-wrapper">
        <iframe
          src="https://www.youtube.com/embed/2TDN50OzZNk?autoplay=1&mute=1&loop=1&playlist=2TDN50OzZNk&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&disablekb=1"
          allow="autoplay; encrypted-media; picture-in-picture"
          title="Flow G – DRIFTSTAR (background)"
          tabIndex={-1}
        />
      </div>

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Bottom-aligned editorial content */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot">●</span>
          NOW PLAYING — RAPSTAR
        </div>

        <h1 className="hero-title">FLOW G</h1>

        <p className="hero-tagline">Rapper · Songwriter · 247</p>

        <div className="hero-buttons">
          <a
            href="https://open.spotify.com/search/Flow%20G"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Stream Now
          </a>
          <a
            href="https://www.youtube.com/watch?v=w3dFTaGSSRc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Watch Video
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}
