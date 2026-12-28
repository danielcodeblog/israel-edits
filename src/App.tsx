import React, { useCallback, useEffect, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { BeatPad } from './components/BeatPad';
import { Hero } from './components/Hero';
import { IconSymbols } from './components/Icons';
import { Navbar } from './components/Navbar';
import { NowPlayingBar } from './components/NowPlayingBar';
import { CategoryTicker, ServicesAndProcess } from './components/RotationAndServices';
import { Tracklist } from './components/Tracklist';
import { VideoTrack } from './data/portfolio';

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('israel-edits-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export default function App(): React.JSX.Element {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [preselectedTrack, setPreselectedTrack] = useState<VideoTrack | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('israel-edits-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleBookSimilar = useCallback((track: VideoTrack) => {
    setPreselectedTrack(track);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const clearPreselected = useCallback(() => {
    setPreselectedTrack(null);
  }, []);

  return (
    <>
      <IconSymbols />
      <div className="page">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="top">
          <Hero />
          <CategoryTicker />
          <Tracklist onBookSimilar={handleBookSimilar} />
          <div className="danfo danfo-kinetic" aria-hidden="true">
            <div className="danfo-track">
              <div className="danfo-seg">
                <span className="danfo-chevrons" />
                <span className="danfo-ticks" />
              </div>
              <div className="danfo-seg">
                <span className="danfo-chevrons" />
                <span className="danfo-ticks" />
              </div>
            </div>
          </div>
          <ServicesAndProcess />
          <div className="danfo" aria-hidden="true" />
          <BeatPad />
          <AboutAndContact
            preselectedTrack={preselectedTrack}
            onClearPreselected={clearPreselected}
          />
        </main>
      </div>
      <NowPlayingBar />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
