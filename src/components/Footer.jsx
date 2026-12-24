import Reveal from './Reveal.jsx';

const LINKEDIN = 'https://www.linkedin.com/in/mohamed-nasser-9588a533b';
const GITHUB = 'https://github.com/monaserr';

export default function Footer({ footerTime }) {
  return (
    <footer className="footer" id="contact">
      <Reveal as="p" className="footer-kicker">
        Have a project, internship or just a good reference to share?
      </Reveal>
      <Reveal
        as="a"
        className="footer-cta"
        href={LINKEDIN}
        target="_blank"
        rel="noopener"
      >
        LET&apos;S TALK <span>↗</span>
      </Reveal>

      <div className="footer-grid">
        <div>
          <h4>Contact</h4>
          <a href={GITHUB} target="_blank" rel="noopener">github.com/monaserr</a>
          <p>Egypt — working remotely</p>
        </div>
        <div>
          <h4>Menu</h4>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
        </div>
        <div>
          <h4>Elsewhere</h4>
          <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div>
          <h4>Local time</h4>
          <p className="big-time">{footerTime}</p>
          <p>Africa/Cairo</p>
        </div>
      </div>

      <div className="footer-base">
        <p>© 2026 Mohamed Nasser — designed &amp; hand-coded. All projects shown are concept / practice work.</p>
        <p className="powered">
          Powered by{' '}
          <a href={LINKEDIN} target="_blank" rel="noopener">MNX</a>
        </p>
        <button
          type="button"
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
