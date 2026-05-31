import { useReveal } from '../hooks/useReveal';
import '../styles/shows.css';

const shows = [
  {
    id: 1,
    month: 'TBA',
    day: '--',
    name: 'FLOW G HEADLINE CONCERT',
    venue: 'To Be Announced',
    city: 'Manila, Philippines',
  },
  {
    id: 2,
    month: 'TBA',
    day: '--',
    name: '247 MALL TOUR',
    venue: 'To Be Announced',
    city: 'Nationwide',
  },
  {
    id: 3,
    month: 'TBA',
    day: '--',
    name: '247 ALBUM LAUNCH',
    venue: 'To Be Announced',
    city: 'Quezon City, Philippines',
  },
];

export default function Shows() {
  const ref = useReveal();

  return (
    <section className="shows" id="shows" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">

        <div className="reveal">
          <p className="label">Events</p>
          <h2 className="section-title">LIVE<br />SHOWS</h2>
        </div>

        <div className="shows-list">
          {shows.map((show) => (
            <div className="show-ticket reveal" key={show.id}>
              <div className="show-date">
                <span className="show-month">{show.month}</span>
                <span className="show-day">{show.day}</span>
              </div>

              <div className="show-divider" />

              <div className="show-info">
                <h3 className="show-name">{show.name}</h3>
                <p className="show-venue">{show.venue}</p>
                <p className="show-city">{show.city}</p>
              </div>

              <div className="show-action">
                <span className="show-status">Coming Soon</span>
                <button className="btn-secondary" disabled>
                  Get Tickets
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="shows-note reveal">
          Check back for confirmed dates · Follow{' '}
          <a
            href="https://www.facebook.com/plojiflwg"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent)' }}
          >
            @FLOWG
          </a>{' '}
          for announcements
        </p>

      </div>
    </section>
  );
}
