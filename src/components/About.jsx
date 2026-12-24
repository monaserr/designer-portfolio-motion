import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';

function Counter({ target, label }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(el);
          let start = null;
          const tick = (ts) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / 1300, 1);
            setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);

  return (
    <div>
      <strong ref={ref} data-count={target}>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

const FACTS = [
  ['Based in', 'Egypt (Africa/Cairo)'],
  ['Studying', 'Mathematics — Benha University'],
  ['Focus', 'Web design · Front-end · Motion'],
];

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal className="sec-head">
        <span className="sec-index">(02)</span>
        <h2>About</h2>
        <span className="sec-note">The short version</span>
      </Reveal>

      <div className="about-grid">
        <Reveal className="portrait">
          <span className="portrait-initials" aria-hidden="true">MN</span>
          <img
            className="portrait-photo"
            src="images/about-studio.jpg"
            alt="Bright design studio lounge with chairs, a sofa and a floor lamp"
            loading="lazy"
            onError={(e) => e.currentTarget.remove()}
          />
          <span className="portrait-tag">Designer · Developer · Student</span>
        </Reveal>

        <Reveal className="about-text">
          <p className="lead">
            I&apos;m Mohamed Nasser, a mathematics student at Benha University who fell for the space where design meets code.
          </p>
          <p>
            Most of my practice lives in the browser: semantic HTML, modern CSS, vanilla JavaScript, Bootstrap layouts and small motion studies. I care about the details most people feel but never name — spacing rhythm, easing curves, the exact moment a hover answers back.
          </p>
          <p>
            Right now I&apos;m building a body of concept work, sharpening front-end fundamentals, and looking for internship and freelance opportunities where I can ship real pages with a real team.
          </p>
          <ul className="facts">
            {FACTS.map(([k, v]) => (
              <li key={k}><strong>{k}</strong><span>{v}</span></li>
            ))}
            <li><strong>Status</strong><span className="status-dot">Open to opportunities</span></li>
          </ul>
        </Reveal>
      </div>

      <Reveal className="numbers">
        <Counter target={20} label="+ practice builds" />
        <Counter target={6} label="concept case studies" />
        <Counter target={3} label="core crafts" />
        <Counter target={100} label="% hand-coded CSS" />
      </Reveal>
    </section>
  );
}
