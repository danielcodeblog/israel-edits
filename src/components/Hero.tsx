import React from 'react';
import { Hero3DStage } from './Hero3DStage';

export function Hero(): React.JSX.Element {
  return (
    <section className="wrap hero" data-track="Intro · Cutting moments" aria-labelledby="heroTitle">
      <div className="hero-copy-3d">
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

      <div className="stage stage-3d">
        <Hero3DStage />
        <span className="stage-note" aria-hidden="true">
          drag to tilt · hit play ↓
        </span>
      </div>
    </section>
  );
}

