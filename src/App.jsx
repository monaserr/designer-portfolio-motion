import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Capabilities from './components/Capabilities.jsx';
import Footer from './components/Footer.jsx';
import useCairoTime from './components/useCairoTime.js';

function initialTheme() {
  try {
    const saved = localStorage.getItem('mn-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) { /* storage unavailable */ }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [cursorOn, setCursorOn] = useState(false);
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const time = useCairoTime();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('mn-theme', theme); } catch (e) { /* ignore */ }
  }, [theme]);

  /* Scroll progress + scroll-linked big-type drift */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? (doc.scrollTop / max) * 100 : 0}%`;
      }
      if (!reduced.matches) {
        const hero = document.querySelector('.hero');
        if (hero) hero.style.setProperty('--shift', `${Math.min(doc.scrollTop, 700) * 0.09}px`);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lerped custom "View" cursor (fine pointers only) */
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let x = 0; let y = 0; let cx = 0; let cy = 0; let raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cx}px`;
        cursorRef.current.style.top = `${cy}px`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] antialiased">
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <div
        className={`cursor${cursorOn ? ' on' : ''}`}
        ref={cursorRef}
        aria-hidden="true"
      >
        <span>View</span>
      </div>

      <Header theme={theme} onToggleTheme={toggleTheme} localTime={time.short} />

      <main id="top" className="w-full max-w-full overflow-x-clip">
        <Hero />
        <Work onCursor={setCursorOn} />
        <About />
        <Capabilities />
      </main>

      <Footer footerTime={time.full} />
    </div>
  );
}
