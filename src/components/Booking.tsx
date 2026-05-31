import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import '../styles/booking.css';

const inquiryTypes = [
  { value: '',        label: 'Type of Inquiry'        },
  { value: 'concert', label: 'Concert Booking'        },
  { value: 'brand',   label: 'Brand Collaboration'    },
  { value: 'media',   label: 'Media / Press'          },
  { value: 'other',   label: 'Other'                  },
];

export default function Booking() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const [sent, setSent] = useState(false);

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="booking" id="booking" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">

        <div className="booking-header reveal">
          <p className="label">Contact</p>
          <h2 className="section-title">BOOKINGS &amp;<br />INQUIRIES</h2>
          <p className="booking-subtitle">
            For concert bookings, brand collaborations, and media inquiries
          </p>
        </div>

        <div className="booking-grid">

          {/* Left: contact info */}
          <div className="booking-contact reveal">
            <div className="contact-item">
              <p className="label">Direct Email</p>
              <a href="mailto:uncleflowg1996@gmail.com" className="contact-email">
                uncleflowg1996@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <p className="label">Follow</p>
              <div className="social-links">
                <a
                  href="https://www.youtube.com/@FLOWG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  YouTube
                </a>
                <a
                  href="https://www.facebook.com/plojiflwg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  Facebook
                </a>
                <a
                  href="https://open.spotify.com/search/Flow%20G"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  Spotify
                </a>
              </div>
            </div>

            <div className="contact-item">
              <p className="label">Brand</p>
              <a
                href="https://brandfor199x.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                brandfor199x.shop
              </a>
            </div>
          </div>

          {/* Right: form */}
          {sent ? (
            <div className="reveal" style={{ display: 'flex', alignItems: 'center' }}>
              <div>
                <p className="label">Message Sent</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, fontWeight: 300 }}>
                  Thanks for reaching out. The team will get back to you shortly.
                </p>
              </div>
            </div>
          ) : (
            <form className="booking-form reveal" onSubmit={handleSubmit}>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={set('name')}
                  required
                  minLength={2}
                />
              </div>

              <div className="form-field">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={set('email')}
                  required
                />
              </div>

              <div className="form-field">
                <select
                  value={form.type}
                  onChange={set('type')}
                  required
                  style={{ color: form.type ? 'var(--text-primary)' : 'var(--text-muted)' }}
                >
                  {inquiryTypes.map((t) => (
                    <option key={t.value} value={t.value} disabled={t.value === ''}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <textarea
                  placeholder="Your Message"
                  value={form.message}
                  onChange={set('message')}
                  rows={5}
                  required
                  minLength={10}
                />
              </div>

              <button type="submit" className="btn-primary btn-full">
                Send Inquiry
              </button>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
