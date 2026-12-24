import { useState } from 'react';
import Reveal from './Reveal.jsx';

const WORKS = [
  {
    num: '01', title: 'Atelier Mono', cat: 'Web Design', year: '2026',
    text: 'Brand site for a fictional architecture studio — oversized type, quiet grids, slow reveals.',
    thumb: 't-a', art: 'art-a', artText: 'Aa', img: 'images/work-atelier.jpg',
    alt: 'Angular white architecture studio building against a bright sky',
  },
  {
    num: '02', title: 'Orbit Dashboard', cat: 'UI / Front-End', year: '2026',
    text: 'A finance concept dashboard with dark mode, live-feeling charts and keyboard-first navigation.',
    thumb: 't-b', art: 'art-b', artText: '◎', img: 'images/work-dashboard.jpg',
    alt: 'Analytics dashboard with blue charts on a tablet screen',
  },
  {
    num: '03', title: 'Popfizz Studio', cat: 'Landing Page', year: '2026',
    text: 'A playful studio landing page — stickers, marquees and chunky colour blocks that still load fast.',
    thumb: 't-c', art: 'art-c', artText: 'POP!', img: 'images/work-popfizz.jpg',
    alt: 'Colourful branding swatches and design samples spread on a studio desk',
  },
  {
    num: '04', title: 'Plant Parent', cat: 'E-Commerce UI', year: '2025',
    text: 'E-commerce concept for plant lovers: care-level filters, gentle motion, honest product cards.',
    thumb: 't-d', art: 'art-d', artText: '❀', img: 'images/work-plant.jpg',
    alt: 'Potted succulent in a mint-green pot on a white background',
  },
  {
    num: '05', title: 'Bounce Festival', cat: 'Motion / Web', year: '2025',
    text: 'Kinetic poster system and event microsite with a line-up explorer and ticket flow.',
    thumb: 't-e', art: 'art-e', artText: '▶', img: 'images/work-festival.jpg',
    alt: 'Festival crowd silhouetted against bright stage lights',
  },
  {
    num: '06', title: 'Arcade Studies', cat: 'Creative Coding', year: '2024',
    text: 'Browser recreations of classic arcade mechanics, rebuilt to study game feel and timing.',
    thumb: 't-f', art: 'art-f', artText: 'Pac', img: 'images/work-arcade.jpg',
    alt: 'Neon-lit arcade room with rows of glowing game cabinets',
  },
];

export default function Work({ onCursor }) {
  const [view, setView] = useState('list');

  return (
    <section className="section" id="work">
      <Reveal className="sec-head">
        <span className="sec-index">(01)</span>
        <h2>Selected Works</h2>
        <span className="sec-note">2024 — 2026 · Concept &amp; practice projects</span>
      </Reveal>

      <Reveal className="view-toggle" role="group" aria-label="Change work layout">
        {['list', 'grid'].map((v) => (
          <button
            key={v}
            type="button"
            className={`toggle${view === v ? ' active' : ''}`}
            data-view={v}
            aria-pressed={view === v}
            onClick={() => setView(v)}
          >
            {v === 'list' ? 'List' : 'Grid'}
          </button>
        ))}
      </Reveal>

      <div className={`works ${view}-view`} id="works">
        {WORKS.map((w, i) => (
          <Reveal
            as="article"
            key={w.num}
            className="work"
            delay={(i % 4) * 70}
            tabIndex={0}
            onMouseEnter={() => onCursor(true)}
            onMouseLeave={() => onCursor(false)}
          >
            <span className="w-num">{w.num}</span>
            <div className={`w-thumb ${w.thumb}`}>
              <span className={`w-art ${w.art}`} aria-hidden="true">{w.artText}</span>
              <img
                className="w-photo"
                src={w.img}
                alt={w.alt}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
              />
            </div>
            <div className="w-info">
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
            <span className="w-cat">{w.cat}</span>
            <span className="w-year">{w.year}</span>
            <span className="w-arrow">↗</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
