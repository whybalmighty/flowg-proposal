import { useReveal } from '../hooks/useReveal';
import '../styles/music.css';

const songs = [
  { id: 1, title: 'DRIFTSTAR',  year: '2025', url: 'https://www.youtube.com/watch?v=EawYwGeNZjg' },
  { id: 2, title: 'GOTCHU',     year: '2025', url: 'https://www.youtube.com/watch?v=LzuoKSzOIEQ' },
  { id: 3, title: '247',        year: '2025', url: 'https://www.youtube.com/watch?v=8IZxUhF1Q18' },
  { id: 4, title: 'Rapstar',    year: '2022', url: 'https://www.youtube.com/@FLOWG' },
  { id: 5, title: 'Praning',    year: '2022', url: 'https://www.youtube.com/@FLOWG' },
  { id: 6, title: 'G Wolf',     year: '2021', url: 'https://www.youtube.com/@FLOWG' },
];

export default function Music() {
  const ref = useReveal();

  return (
    <section className="music" id="music" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">

        <div className="reveal">
          <p className="label">Discography</p>
          <h2 className="section-title">LATEST<br />RELEASES</h2>
        </div>

        {/* Featured album */}
        <div className="album-feature reveal">
          <div className="album-info">
            <p className="label">Debut Album · August 15, 2025</p>
            <h3 className="album-title">247</h3>
            <div className="album-meta">
              <span className="album-meta-tag">Now Streaming</span>
              <span className="album-track-count">12 Tracks</span>
            </div>
            <p className="album-desc">
              No features from previous singles. Dropped on his 29th birthday —
              every bar earned, every second deliberate. Pure Flow G.
            </p>
            <a
              href="https://open.spotify.com/search/Flow%20G%20247"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Stream Album
            </a>
          </div>

          <div className="album-embed">
            <iframe
              src="https://www.youtube.com/embed/8IZxUhF1Q18"
              title="Flow G – 247"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Song list */}
        <div className="song-grid">
          {songs.map((song, i) => (
            <div className="song-card reveal" key={song.id}>
              <span className="song-number">0{i + 1}</span>
              <div className="song-info">
                <h4 className="song-title">{song.title}</h4>
                <span className="song-year">{song.year}</span>
              </div>
              <a
                href={song.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary song-btn"
              >
                Stream
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
