# SKILL: Music Artist Website — Cinematic Dark Editorial
**Project:** Flow G Official Demo Site
**Stack:** React + TypeScript + Vite + Pure CSS (no UI libraries)

---

## WHO THIS IS FOR
Flow G (Archie Dela Cruz) — Filipino rapper, 29, Muntinlupa. Member of Ex Battalion. 
2024 Wish Artist of the Year. Spotify Artist of the Year. 2.66M YouTube subscribers.
Debut album "247" dropped August 15, 2025. Latest single: DRIFTSTAR (2025).
Clothing brand: Brand For 199X (brandfor199x.shop).
Energy: Street-credible, cinematic, raw, aspirational. NOT corporate. NOT clean-pop.

---

## AESTHETIC DIRECTION
**Concept:** "Luxury Streetwear Editorial meets Concert Venue"
Think: A$AP Rocky's website × Rolling Stone Philippines × Supreme drop page.
Dark, atmospheric, typographically bold, with moments of raw energy.

**NOT:** Generic music template. NOT SoundCloud embed page. NOT fan site.
**YES:** Something Flow G's label would actually approve.

---

## DESIGN SYSTEM

### Colors
```css
:root {
  --bg-primary: #000000;
  --bg-secondary: #0a0a0a;
  --bg-tertiary: #111111;
  --bg-brand: #f0ede8; /* warm off-white for Brand 199X section */
  --text-primary: #ffffff;
  --text-secondary: #999999;
  --text-muted: #555555;
  --accent: #e63946; /* red — used sparingly, maximum impact */
  --accent-gold: #c9a84c; /* gold — for awards, premium moments */
  --border: rgba(255,255,255,0.08);
  --overlay: rgba(0,0,0,0.6);
}
```

### Typography
```css
/* Load from Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&family=Space+Grotesk:wght@300;400;500;600&display=swap');

--font-display: 'Bebas Neue', sans-serif;      /* Hero name, section titles */
--font-editorial: 'DM Serif Display', serif;    /* Subheadings, pull quotes */
--font-body: 'Space Grotesk', sans-serif;       /* Body, nav, buttons, labels */

/* Scale */
--text-hero: clamp(96px, 18vw, 200px);     /* FLOW G name */
--text-display: clamp(48px, 8vw, 96px);    /* Section titles */
--text-heading: clamp(28px, 4vw, 48px);    /* Card titles */
--text-label: 11px;                         /* ALL CAPS labels, letter-spacing: 3px */
--text-body: 16px;
--text-small: 13px;
```

### Spacing
```css
--section-padding: clamp(80px, 12vw, 160px);
--container-max: 1400px;
--container-padding: clamp(24px, 6vw, 80px);
--gap-lg: 64px;
--gap-md: 32px;
--gap-sm: 16px;
```

---

## COMPONENT PATTERNS

### Label Style (use before every section title)
```css
.label {
  font-family: var(--font-body);
  font-size: var(--text-label);
  font-weight: 500;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 16px;
}
```

### Section Title Style
```css
.section-title {
  font-family: var(--font-display);
  font-size: var(--text-display);
  color: var(--text-primary);
  line-height: 0.95;
  margin-bottom: 48px;
}
```

### Button Styles
```css
/* Primary — filled red */
.btn-primary {
  background: var(--accent);
  color: white;
  padding: 14px 32px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
}
.btn-primary:hover { opacity: 0.85; }

/* Secondary — outlined */
.btn-secondary {
  background: transparent;
  color: white;
  padding: 13px 31px;
  border: 1px solid rgba(255,255,255,0.3);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-secondary:hover {
  border-color: white;
  background: rgba(255,255,255,0.05);
}
```

---

## SECTION BLUEPRINTS

### 1. NAV
- Fixed top, `position: fixed`, `z-index: 100`
- Starts transparent, adds `backdrop-filter: blur(20px)` + dark bg on scroll
- Left: "FLOW G" in Bebas Neue, 24px, letter-spacing 4px
- Right: nav links in Space Grotesk, 12px, letter-spacing 2px, uppercase
- Mobile: hamburger menu
- NO border bottom — use blur effect only

### 2. HERO (Video Background)
```
Structure:
<section class="hero">
  <div class="hero-video-wrapper">
    <iframe 
      src="https://www.youtube.com/embed/EawYwGeNZjg?autoplay=1&mute=1&loop=1&playlist=EawYwGeNZjg&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1"
      allow="autoplay; encrypted-media"
    />
  </div>
  <div class="hero-overlay" /> <!-- rgba(0,0,0,0.60) -->
  <div class="hero-content">
    <!-- content here -->
  </div>
</section>
```

CSS for video wrapper:
```css
.hero { position: relative; height: 100vh; overflow: hidden; }
.hero-video-wrapper {
  position: absolute; inset: 0;
  pointer-events: none;
}
.hero-video-wrapper iframe {
  width: 100%; height: 100%;
  object-fit: cover;
  /* Scale to fill: */
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 177.78vh; /* 16:9 ratio */
  min-width: 100%;
  min-height: 56.25vw;
}
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.3) 0%,
    rgba(0,0,0,0.55) 50%,
    rgba(0,0,0,0.85) 100%
  );
}
.hero-content {
  position: relative; z-index: 2;
  height: 100%;
  display: flex; flex-direction: column;
  justify-content: flex-end;
  padding: 0 var(--container-padding) 80px;
}
```

Hero content layout (bottom-aligned, editorial style):
- Red pill badge: "● NOW PLAYING — DRIFTSTAR"
- "FLOW G" in Bebas Neue, var(--text-hero), line-height 0.9
- Tagline in DM Serif Display italic: "Rapper · Songwriter · 247"  
- Button row: [Stream Now] [Watch Video]
- Scroll indicator: thin vertical line + "SCROLL" text

### 3. MUSIC SECTION
- Background: var(--bg-secondary)
- Featured album card: full-width dark card, "247" album info left, YouTube embed right
- Song grid: horizontal scroll on mobile, 3-col grid on desktop
- Song card: minimal — number, title, year, stream button
- Use thin `1px solid var(--border)` lines as dividers, NOT cards with heavy borders

### 4. SHOWS SECTION
- Background: var(--bg-primary)  
- Ticket-style cards: wide horizontal layout
- Left: date block (month + day in large Bebas Neue)
- Middle: event name, venue, city
- Right: "Get Tickets" button
- Placeholder text: "TBA — Check back soon"
- Add a subtle dashed border to make it feel like a real ticket

### 5. BRAND FOR 199X SECTION
- Background: var(--bg-brand) — #f0ede8 (warm off-white)
- ALL text in dark (#0a0a0a) — this is the only light section
- "BRAND FOR 199X" in Bebas Neue, massive
- 3 product placeholder cards with dark bg (#111)
- "Shop Now" button in black (inverted from rest of site)
- This section should feel like a Supreme or Palace page

### 6. ABOUT SECTION
- Background: var(--bg-secondary)
- Two-column: left = tall photo (flowg1.jpg), right = text
- Photo: `object-fit: cover`, full height of section
- Stats row: 4 stats in a horizontal strip with border separators
- Bio text in Space Grotesk, 16px, line-height 1.8, color #aaa

### 7. GALLERY SECTION
- CSS Grid masonry: `grid-template-columns: repeat(3, 1fr)`
- First image spans 2 rows
- All images: `object-fit: cover`, `aspect-ratio: varies`
- On hover: subtle scale(1.02) with overlay showing photo credit
- NO gaps — images bleed into each other

### 8. BOOKING SECTION
- Background: var(--bg-primary)
- Two-column: left = contact info + social links, right = form
- Form fields: no visible background, just a bottom border line
- Input style: `border: none; border-bottom: 1px solid var(--border); background: transparent; color: white; padding: 12px 0;`
- Submit button: full-width red

### 9. FOOTER
- Minimal: single row, logo left, copyright right
- "This is a demo proposal site." in var(--text-muted)

---

## ANIMATIONS

### Scroll Reveal (use Intersection Observer, NOT libraries)
```javascript
// Add to every section's main elements
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
```

```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
/* Stagger children */
.reveal:nth-child(2) { transition-delay: 0.1s; }
.reveal:nth-child(3) { transition-delay: 0.2s; }
.reveal:nth-child(4) { transition-delay: 0.3s; }
```

### Nav scroll effect
```javascript
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});
```

---

## MOBILE RULES
- Stack all two-column layouts to single column below 768px
- Hero text: reduce to clamp(64px, 15vw, 96px)
- Horizontal scroll for song cards on mobile
- Hamburger menu for nav
- Touch-friendly tap targets: min 44px

---

## WHAT TO AVOID
- NO box shadows everywhere — use borders and overlays instead
- NO rounded corners on hero elements — keep edges sharp
- NO gradient purple/blue — this is red and black only
- NO stock photo placeholders — use the actual flowg images
- NO centered nav logo — always left-aligned
- NO visible YouTube controls on background video
- NO hover effects that feel sluggish — keep transitions under 0.3s
- NO generic sans-serif body text weight — use 300 or 400 only, never bold body

---

## FILE STRUCTURE
```
src/
  components/
    Nav.tsx
    Hero.tsx
    Music.tsx
    Shows.tsx
    Brand.tsx
    About.tsx
    Gallery.tsx
    Booking.tsx
    Footer.tsx
  styles/
    global.css      ← CSS variables, resets, shared classes
    nav.css
    hero.css
    music.css
    shows.css
    brand.css
    about.css
    gallery.css
    booking.css
    footer.css
  App.tsx
  main.tsx
public/
  images/
    flowg1.jpg
    flowg2.jpg
    flowg3.jpg
```

---

## CONTENT DATA

### Artist Info
- Name: Flow G (Archie Basilio Dela Cruz)
- Born: August 15, 1996, Muntinlupa, Philippines
- Genre: Hip-hop, Trap
- Labels: Viva Records, Asintada, Ex Battalion Music
- Partner: Angelica Jane Yap
- YouTube: 2.66M subscribers, 929.7M views
- Awards: Wish Artist of the Year 2024, Spotify Artist of the Year 2024, Rap Artist of the Year PMPC 2024

### Latest Releases
1. DRIFTSTAR (2025) — YouTube: EawYwGeNZjg
2. GOTCHU (2025) — YouTube: LzuoKSzOIEQ — from 247 album
3. 247 (2025) — YouTube: 8IZxUhF1Q18 — debut album title track
4. Rapstar (2022) — 171M+ views, biggest hit
5. Praning (2022)
6. G Wolf (2021)

### Social Links
- YouTube: https://www.youtube.com/@FLOWG
- Facebook: https://www.facebook.com/plojiflwg
- Spotify: search "Flow G" on Spotify
- Booking email: uncleflowg1996@gmail.com
- Brand: https://brandfor199x.shop

### Brand For 199X Products (placeholder)
- 'DEATH METAL' 199X HOODIE — ₱2,899
- 'DEATH METAL' TEE — ₱1,499  
- Flow G BOOTLEG Shirt — ₱999
- 247 Album Shirt — ₱1,499
