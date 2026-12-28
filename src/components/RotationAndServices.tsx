import React from 'react';
import {
  ARTISTS,
  CATEGORIES,
  EVERY_EDIT_INCLUDES,
  PROCESS_STEPS,
  SERVICES,
} from '../data/portfolio';
import { createTilt3DHandlers } from '../hooks/useTilt3D';
import { SvgIcon } from './Icons';

export function CategoryTicker(): React.JSX.Element {
  const repeated = [...CATEGORIES, ...CATEGORIES];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <ul>
          {repeated.map((cat, idx) => (
            <li key={`a-${cat.id}-${idx}`}>
              {cat.label}
              <SvgIcon id={cat.icon} />
            </li>
          ))}
        </ul>
        <ul>
          {repeated.map((cat, idx) => (
            <li key={`b-${cat.id}-${idx}`}>
              {cat.label}
              <SvgIcon id={cat.icon} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function OnRotation(): React.JSX.Element {
  const reversedArtists = [...ARTISTS].reverse();

  return (
    <section
      className="rotation"
      id="rotation"
      data-track="Track 02 · On rotation"
      aria-labelledby="rotTitle"
    >
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title" id="rotTitle">
            On <em>rotation</em>
          </h2>
          <p className="sec-note">the sounds behind my cuts</p>
        </div>
      </div>

      <div className="reel" aria-hidden="true">
        <div className="reel-row">
          <ul>
            {[...ARTISTS, ...ARTISTS].map((artist, idx) => (
              <li key={`r1a-${artist}-${idx}`}>
                {artist}
                <SvgIcon id="i-vinyl" />
              </li>
            ))}
          </ul>
          <ul>
            {[...ARTISTS, ...ARTISTS].map((artist, idx) => (
              <li key={`r1b-${artist}-${idx}`}>
                {artist}
                <SvgIcon id="i-vinyl" />
              </li>
            ))}
          </ul>
        </div>
        <div className="reel-row rev">
          <ul>
            {[...reversedArtists, ...reversedArtists].map((artist, idx) => (
              <li key={`r2a-${artist}-${idx}`}>
                {artist}
                <SvgIcon id="i-vinyl" />
              </li>
            ))}
          </ul>
          <ul>
            {[...reversedArtists, ...reversedArtists].map((artist, idx) => (
              <li key={`r2b-${artist}-${idx}`}>
                {artist}
                <SvgIcon id="i-vinyl" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="wrap fine">
        Sounds that shape my edits: {ARTISTS.join(', ')} — built around clean pacing, texture, and
        rhythm.
      </p>
    </section>
  );
}

export function ServicesAndProcess(): React.JSX.Element {
  return (
    <>
      <section
        className="section wrap"
        id="services"
        data-track="Track 03 · What I make"
        aria-labelledby="svcTitle"
      >
        <div className="sec-head">
          <h2 className="sec-title" id="svcTitle">
            What I <em>make</em>
          </h2>
          <p className="sec-note">rates on request</p>
        </div>

        <div className="svc-grid svc-grid-3d">
          {SERVICES.map((svc) => {
            const tiltHandlers = createTilt3DHandlers(6, 10);
            return (
              <article
                key={svc.title}
                className={`svc svc-3d cat-${svc.cat}`}
                onPointerMove={tiltHandlers.onPointerMove}
                onPointerLeave={tiltHandlers.onPointerLeave}
              >
                <div className="svc-top">
                  {svc.tag}
                  <SvgIcon id={svc.icon} />
                </div>
                <div className="svc-body">
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="every">
          <strong>Every edit has</strong>
          {EVERY_EDIT_INCLUDES.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section
        className="section wrap"
        id="process"
        data-track="Track 04 · How it works"
        aria-labelledby="procTitle"
        style={{ paddingTop: 0 }}
      >
        <div className="sec-head">
          <h2 className="sec-title" id="procTitle">
            How it <em>works</em>
          </h2>
        </div>

        <ol className="steps">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className={`step ${step.colorClass}`}>
              <div className="n">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
