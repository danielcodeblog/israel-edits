import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PADS, PadSoundId } from '../data/portfolio';
import { DEMO_GROOVE, playPadSound } from '../utils/audio';
import { SvgIcon } from './Icons';

export function BeatPad(): React.JSX.Element {
  const [activePads, setActivePads] = useState<Record<string, boolean>>({});
  const [isGroovePlaying, setIsGroovePlaying] = useState(false);
  const stepRef = useRef(0);
  const timersRef = useRef<Record<string, number>>({});

  const triggerPad = useCallback((id: PadSoundId) => {
    playPadSound(id);
    setActivePads((prev) => ({ ...prev, [id]: true }));
    if (timersRef.current[id]) {
      window.clearTimeout(timersRef.current[id]);
    }
    timersRef.current[id] = window.setTimeout(() => {
      setActivePads((prev) => ({ ...prev, [id]: false }));
    }, 130);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = (e.key || '').toUpperCase();
      const match = PADS.find((p) => p.key === key);
      if (match) {
        triggerPad(match.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerPad]);

  useEffect(() => {
    if (!isGroovePlaying) return;
    stepRef.current = 0;
    const playStep = () => {
      const hits = DEMO_GROOVE[stepRef.current % DEMO_GROOVE.length];
      hits.forEach((padId) => triggerPad(padId));
      stepRef.current += 1;
    };
    playStep();
    const interval = window.setInterval(playStep, 165);
    return () => window.clearInterval(interval);
  }, [isGroovePlaying, triggerPad]);

  return (
    <section className="section wrap" id="pads" data-track="Track 05 · Beat pad" aria-labelledby="padTitle">
      <div className="sec-head">
        <h2 className="sec-title" id="padTitle">
          Beat <em>pad</em>
        </h2>
        <p className="sec-note">go on, make some noise</p>
      </div>

      <div className="deck">
        <div className="pads" role="group" aria-label="Beat pad">
          {PADS.map((pad) => (
            <button
              key={pad.id}
              type="button"
              className={`pad ${pad.cat}${activePads[pad.id] ? ' hit' : ''}`}
              aria-label={`${pad.label}, key ${pad.key}`}
              onPointerDown={() => triggerPad(pad.id)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  triggerPad(pad.id);
                }
              }}
            >
              <span className="pk" aria-hidden="true">
                {pad.key}
              </span>
              <SvgIcon id={pad.icon} />
              <span className="pl">{pad.label}</span>
            </button>
          ))}
        </div>

        <div className="deck-note">
          <p>
            Every cut I make has a rhythm. Tap the pads, or press the keys on your keyboard, and
            build your own.
          </p>
          <p>Sound starts when you tap. Turn your volume up a little.</p>

          <div className="mt-5">
            <button
              type="button"
              className={`btn ${isGroovePlaying ? '' : 'alt'}`}
              onClick={() => setIsGroovePlaying((prev) => !prev)}
            >
              <SvgIcon id={isGroovePlaying ? 'i-pause' : 'i-play'} className="w-4 h-4" />
              {isGroovePlaying ? 'Stop sample groove' : 'Play sample groove'}
            </button>
          </div>

          <div className="keys" aria-hidden="true">
            {PADS.map((pad) => (
              <span key={pad.id}>
                <kbd>{pad.key}</kbd>
                {pad.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
