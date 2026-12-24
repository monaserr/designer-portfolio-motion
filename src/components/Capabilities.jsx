import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';

const ITEMS = [
  {
    title: 'Web Design',
    text: 'Layouts with a strong typographic spine: landing pages, portfolios and marketing sites designed mobile-first, then scaled up with intent.',
    chips: ['Art direction', 'Typography', 'Design systems', 'Responsive layout'],
  },
  {
    title: 'Front-End Development',
    text: 'Hand-written, semantic and accessible code. No page builders — every grid, filter and slider built from first principles.',
    chips: ['HTML5', 'CSS3 / Grid / Flexbox', 'JavaScript', 'Bootstrap'],
  },
  {
    title: 'Motion & Interaction',
    text: 'Scroll reveals, marquees, hover states and micro-interactions that guide the eye without ever getting in its way.',
    chips: ['Scroll animation', 'Micro-interactions', 'CSS keyframes', 'Reduced-motion care'],
  },
  {
    title: 'Creative Coding',
    text: 'Small games and graphics studies — from OpenGL coursework to browser arcade experiments — where maths becomes something you can play.',
    chips: ['Canvas', 'Game feel', 'OpenGL basics', 'Algorithms'],
  },
];

const PROCESS = [
  ['01', 'Study', 'Look closely at great work. Name what makes it great before touching a pixel.'],
  ['02', 'Sketch', 'Structure first: hierarchy, rhythm and the one idea the page must land.'],
  ['03', 'Build', 'Code it by hand, responsive from the first line, motion added last.'],
  ['04', 'Refine', 'Test on a real phone, tighten spacing, remove anything that shouts.'],
];

function AccItem({ item, index, open, onToggle }) {
  const bodyRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (bodyRef.current) setHeight(bodyRef.current.scrollHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <Reveal className="acc-item" delay={(index % 4) * 70}>
      <button
        type="button"
        className="acc-head"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="acc-num">{String(index + 1).padStart(2, '0')}</span>
        {item.title}
        <span className="acc-icon">{open ? '−' : '+'}</span>
      </button>
      <div
        ref={bodyRef}
        className="acc-body"
        style={{ maxHeight: open ? `${height}px` : '0px' }}
      >
        <div className="acc-inner">
          <p>{item.text}</p>
          <ul className="chips">
            {item.chips.map((chip) => <li key={chip}>{chip}</li>)}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function Capabilities() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="section" id="capabilities">
        <Reveal className="sec-head">
          <span className="sec-index">(03)</span>
          <h2>Capabilities</h2>
          <span className="sec-note">Tap to expand</span>
        </Reveal>
        <div className="accordion" id="accordion">
          {ITEMS.map((item, i) => (
            <AccItem
              key={item.title}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </section>

      <section className="section process-sec">
        <Reveal className="sec-head">
          <span className="sec-index">(04)</span>
          <h2>How I Work</h2>
          <span className="sec-note">Simple, honest loop</span>
        </Reveal>
        <ol className="process">
          {PROCESS.map(([num, title, text], i) => (
            <Reveal as="li" key={num} delay={(i % 4) * 70}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
