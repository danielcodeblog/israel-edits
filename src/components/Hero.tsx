import React, { useEffect, useRef } from 'react';
import { SvgIcon } from './Icons';

export function Hero(): React.JSX.Element {
  const discRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const disc = discRef.current;
    if (!disc) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let angle = 0;
    let lastY = window.scrollY;
    let vel = 0;
    let rafId = 0;

    const tick = () => {
      const y = window.scrollY;
      const dy = Math.abs(y - lastY);
      lastY = y;
      vel = vel * 0.9 + dy * 0.5;
      if (!document.documentElement.classList.contains('still')) {
        angle += 0.5 + Math.min(vel, 36);
      }
      disc.style.transform = `rotate(${angle}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="wrap hero" data-track="Intro · Cutting moments" aria-labelledby="heroTitle">
      <div>
        <p className="kicker">
          <span className="kicker-dot" aria-hidden="true" />
          Video editor · Nigeria · Open for bookings
        </p>
        <h1 className="hero-title" id="heroTitle">
          <span className="w1">Cutting</span> <span className="w2">moments</span>{' '}
          <span className="w3">into</span> <span className="w4">stories.</span>
        </h1>
        <p className="lede">
          I edit videos for event planners, couples, creators and brands.{' '}
          <mark>Clean cuts, good sound</mark> and a look that feels like the moment.
        </p>
        <div className="cta">
          <a className="btn" href="#work">
            Play the reel ↓
          </a>
          <a className="btn alt" href="#contact">
            Start a project
          </a>
        </div>
      </div>

      <div className="stage" aria-hidden="true">
        <div className="vinyl-wrap">
          <div className="vinyl-disc" ref={discRef}>
            <div className="vlabel">
              <span>Israel Edits</span>
              <span>Vol. 1</span>
            </div>
          </div>
        </div>

        <div className="sleeve">
          <div className="sl-top">
            <span>Vol. 1</span>
            <span>Side A</span>
          </div>
          <div className="sl-art">
            <span className="sl-title">
              The
              <br />
              Reel
            </span>
          </div>
          <div className="sl-bar" />
          <div className="sl-foot">Edited in Nigeria</div>
        </div>

        <span className="fl fl1">
          <SvgIcon id="i-mic" />
        </span>
        <span className="fl fl2">
          <SvgIcon id="i-cassette" />
        </span>
        <span className="fl fl3">
          <SvgIcon id="i-phones" />
        </span>
        <span className="stage-note">hit play ↓</span>

        <div className="sticker">
          <svg className="ring" viewBox="0 0 124 124">
            <defs>
              <path id="circ" d="M62,62 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
            </defs>
            <text>
              <textPath href="#circ">Available for bookings • Available for bookings •</textPath>
            </text>
          </svg>
          <SvgIcon id="i-star" className="star" />
        </div>
      </div>
    </section>
  );
}
