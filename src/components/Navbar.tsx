import React from 'react';
import { SvgIcon } from './Icons';

interface NavbarProps {
  onToggleTheme: () => void;
  theme: 'light' | 'dark';
}

export function Navbar({ onToggleTheme, theme }: NavbarProps): React.JSX.Element {
  return (
    <header className="site-nav">
      <div className="wrap nav-in">
        <a className="logo" href="#top" aria-label="Israel Edits, back to top">
          <SvgIcon id="i-vinyl" />
          Israel Edits
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#pads">Play</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-right">
          <button
            className="btn alt icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
            </svg>
          </button>
          <a className="btn" href="#contact">
            Book me
          </a>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
