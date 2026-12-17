import React, { useEffect, useState } from 'react';
import { SvgIcon } from './Icons';

export function NowPlayingBar(): React.JSX.Element {
  const [currentTrack, setCurrentTrack] = useState('Intro · Cutting moments');
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-track]');
    if (!('IntersectionObserver' in window) || targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = entry.target.getAttribute('data-track');
            if (label) setCurrentTrack(label);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleMotion = () => {
    const next = !motionPaused;
    setMotionPaused(next);
    document.documentElement.classList.toggle('still', next);
  };

  return (
    <div className="player" role="region" aria-label="Now playing">
      <div className="wrap player-in">
        <SvgIcon id="i-vinyl" className="mini" />
        <div className="pl-text">
          <span className="pl-lab">Now playing</span>
          <span className="pl-title">{currentTrack}</span>
        </div>
        <div className="eq" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <button
          className="pbtn"
          type="button"
          aria-label={motionPaused ? 'Resume motion' : 'Pause motion'}
          aria-pressed={motionPaused}
          onClick={toggleMotion}
        >
          <SvgIcon id={motionPaused ? 'i-play' : 'i-pause'} />
        </button>
      </div>
    </div>
  );
}
