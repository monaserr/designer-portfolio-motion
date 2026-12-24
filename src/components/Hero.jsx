export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-kicker">Portfolio — Vol. 01 · Available for freelance &amp; internships</p>
      <h1 className="hero-name" aria-label="Mohamed Nasser">
        <span className="line"><span className="word">MOHAMED</span></span>
        <span className="line"><span className="word outline">NASSER</span><span className="hero-badge">✦</span></span>
      </h1>
      <div className="hero-row">
        <p className="hero-sub">
          I design and build websites where clean typography meets motion — interfaces that feel calm, precise and alive.
        </p>
        <a className="scroll-hint" href="#work">Selected work <span>↓</span></a>
      </div>
      <div className="hero-strip" aria-hidden="true">
        <div className="strip-track">
          <span>Web Design — Front-End — Motion — UI Systems — Typography —&nbsp;</span>
          <span>Web Design — Front-End — Motion — UI Systems — Typography —&nbsp;</span>
        </div>
      </div>
    </section>
  );
}
