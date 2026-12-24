import { useState } from 'react';

export default function Header({ theme, onToggleTheme, localTime }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <a className="logo" href="#top">MN<span>©2026</span></a>
      <p className="header-mid">
        Designer &amp; Front-End Developer
        <br />
        <span>Cairo, Egypt — <span>{localTime}</span></span>
      </p>
      <nav className={`nav${open ? ' open' : ''}`} id="nav" aria-label="Main navigation">
        <a href="#work" onClick={close}>Work</a>
        <a href="#about" onClick={close}>About</a>
        <a href="#capabilities" onClick={close}>Capabilities</a>
        <a href="#contact" onClick={close}>Contact</a>
      </nav>
      <div className="header-actions">
        <button
          className="theme-btn"
          type="button"
          aria-label="Toggle dark theme"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button
          className={`burger${open ? ' open' : ''}`}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
