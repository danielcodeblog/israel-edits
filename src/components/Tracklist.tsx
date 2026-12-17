import React, { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, CategoryId, VIDEOS, VideoTrack } from '../data/portfolio';
import { SvgIcon } from './Icons';

interface TracklistProps {
  onBookSimilar: (track: VideoTrack) => void;
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function extractVimeoId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : null;
}

export function Tracklist({ onBookSimilar }: TracklistProps): React.JSX.Element {
  const [selectedCat, setSelectedCat] = useState<'all' | CategoryId>('all');
  const [activeTrack, setActiveTrack] = useState<VideoTrack | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(true);
  const [previewProgress, setPreviewProgress] = useState(0);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const catMap = useMemo(() => {
    const map = new Map(CATEGORIES.map((c) => [c.id, c]));
    return map;
  }, []);

  const filteredTracks = useMemo(() => {
    if (selectedCat === 'all') return VIDEOS;
    return VIDEOS.filter((v) => v.cat === selectedCat);
  }, [selectedCat]);

  useEffect(() => {
    if (!activeTrack) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTrack(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTrack]);

  useEffect(() => {
    if (!activeTrack || !isPlayingPreview || extractVimeoId(activeTrack.url)) return;
    const interval = window.setInterval(() => {
      setPreviewProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 120);
    return () => window.clearInterval(interval);
  }, [activeTrack, isPlayingPreview]);

  const openTrack = (track: VideoTrack) => {
    setActiveTrack(track);
    setIsPlayingPreview(true);
    setPreviewProgress(0);
  };

  const activeCategory = activeTrack ? catMap.get(activeTrack.cat) ?? CATEGORIES[0] : null;
  const activeVimeoId = activeTrack ? extractVimeoId(activeTrack.url) : null;
  const activeSceneIdx = activeTrack
    ? Math.min(
        activeTrack.scenes.length - 1,
        Math.floor((previewProgress / 100) * activeTrack.scenes.length),
      )
    : 0;

  return (
    <section className="section wrap" id="work" data-track="Track 01 · The work" aria-labelledby="workTitle">
      <div className="sec-head">
        <h2 className="sec-title" id="workTitle">
          The <em>tracklist</em>
        </h2>
        <p className="sec-note">pick a lane, watch what you like</p>
      </div>

      <div className="filters" role="group" aria-label="Filter videos by category">
        <button
          className="chip"
          type="button"
          aria-pressed={selectedCat === 'all'}
          onClick={() => setSelectedCat('all')}
        >
          All
        </button>
        {CATEGORIES.filter((cat) => VIDEOS.some((v) => v.cat === cat.id)).map((cat) => (
          <button
            key={cat.id}
            className="chip"
            type="button"
            aria-pressed={selectedCat === cat.id}
            onClick={() => setSelectedCat(cat.id)}
          >
            <SvgIcon id={cat.icon} />
            {cat.label}
          </button>
        ))}
      </div>

      <p className="count" aria-live="polite">
        Showing {filteredTracks.length} track{filteredTracks.length === 1 ? '' : 's'}
      </p>

      <div className="grid">
        {filteredTracks.map((track, idx) => {
          const cat = catMap.get(track.cat) ?? CATEGORIES[0];
          const hasThumb = Boolean(track.thumbnailUrl) && !brokenThumbs[track.id];
          return (
            <button
              key={track.id}
              type="button"
              className={`vcard cat-${cat.id}`}
              style={{ '--i': idx } as React.CSSProperties}
              onClick={() => openTrack(track)}
              aria-label={`Open track preview for ${track.title}`}
            >
              <div className={`art art-${cat.id}`}>
                {hasThumb && (
                  <>
                    <img
                      src={track.thumbnailUrl}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenThumbs((prev) => ({ ...prev, [track.id]: true }))
                      }
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#14102A]/55 via-transparent to-[#14102A]/30 pointer-events-none"
                      aria-hidden="true"
                    />
                  </>
                )}
                <span className="ibadge">
                  <SvgIcon id={cat.icon} />
                </span>
                <span className="rec">
                  <i />
                  REC
                </span>
                <span className="play">
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3.5v17l14-8.5z" fill="#FFD21F" />
                  </svg>
                </span>
                <span className="tc">{track.duration}</span>
                <span className="eqm" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="vbody">
                <div className="vrow">
                  <span className="vtag">{cat.label}</span>
                  <span className="vtrack">Track {pad2(track.trackNumber)}</span>
                </div>
                <h3 className="vtitle">{track.title}</h3>
                <p className="vmeta">{track.meta}</p>
                <span className="watch">{track.url ? 'Play video →' : 'Inspect cut →'}</span>
              </div>
            </button>
          );
        })}
      </div>

      {activeTrack && activeCategory && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-[#14102A]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTrackTitle"
          onClick={() => setActiveTrack(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto border-2 border-[var(--line)] bg-[var(--card)] text-[var(--card-fg)] shadow-[10px_10px_0_var(--line)]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeVimeoId ? (
              <div className="relative bg-[#14102A] border-b-2 border-[var(--line)]">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/15 text-[#FFFDF6]">
                  <span className="text-xs uppercase tracking-widest" style={{ fontFamily: 'var(--f-mono)' }}>
                    Vimeo Reel · {activeTrack.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTrack(null)}
                    aria-label="Close track preview"
                    className="min-h-[36px] px-3 border-2 border-[#FFFDF6] bg-[#FFD21F] text-[#14102A] font-bold text-xs uppercase cursor-pointer"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    Close ✕
                  </button>
                </div>
                <div
                  className={
                    activeTrack.aspect === 'vertical'
                      ? 'mx-auto w-full max-w-[320px] aspect-[9/16] max-h-[55vh] bg-black'
                      : 'w-full aspect-video bg-black'
                  }
                >
                  <iframe
                    src={`https://player.vimeo.com/video/${activeVimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
                    title={activeTrack.title}
                    className="w-full h-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div className={`art art-${activeCategory.id} cat-${activeCategory.id}`}>
                <span className="ibadge">
                  <SvgIcon id={activeCategory.icon} />
                </span>
                <span className="rec">
                  <i />
                  {isPlayingPreview ? 'PLAYING REEL' : 'PAUSED'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTrack(null)}
                  aria-label="Close track preview"
                  className="absolute right-3 bottom-3 z-10 min-h-[40px] px-3 border-2 border-[#14102A] bg-[#FFFDF6] text-[#14102A] font-bold text-xs uppercase cursor-pointer"
                  style={{ fontFamily: 'var(--f-mono)' }}
                >
                  Close ✕
                </button>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-[1]">
                  <div className="bg-[#FFFDF6] text-[#14102A] border-2 border-[#14102A] px-4 py-3 shadow-[4px_4px_0_#14102A] max-w-md">
                    <div
                      className="text-xs uppercase tracking-widest mb-1"
                      style={{ fontFamily: 'var(--f-mono)' }}
                    >
                      Scene {activeSceneIdx + 1} of {activeTrack.scenes.length} · {activeTrack.bpm} BPM
                    </div>
                    <div
                      className="text-base sm:text-lg font-bold"
                      style={{ fontFamily: 'var(--f-display)' }}
                    >
                      {activeTrack.scenes[activeSceneIdx]}
                    </div>
                  </div>
                </div>

                <span className="tc">{activeTrack.duration}</span>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`vtag cat-${activeCategory.id}`}
                    style={{ background: 'var(--c)', color: 'var(--on)' }}
                  >
                    {activeCategory.label}
                  </span>
                  <span className="vtrack">Track {pad2(activeTrack.trackNumber)}</span>
                </div>
                <span className="text-xs text-[var(--muted)]" style={{ fontFamily: 'var(--f-mono)' }}>
                  {activeTrack.deliverable}
                </span>
              </div>

              <div>
                <h3
                  id="modalTrackTitle"
                  className="text-2xl font-black uppercase"
                  style={{ fontFamily: 'var(--f-display)' }}
                >
                  {activeTrack.title}
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1" style={{ fontFamily: 'var(--f-mono)' }}>
                  {activeTrack.meta}
                </p>
              </div>

              {!activeVimeoId && (
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5" style={{ fontFamily: 'var(--f-mono)' }}>
                    <span>Timeline scrub</span>
                    <span>{Math.round(previewProgress)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={previewProgress}
                    onChange={(e) => setPreviewProgress(Number(e.target.value))}
                    aria-label="Scrub timeline preview"
                    className="w-full accent-[var(--pop)] cursor-pointer"
                  />
                </div>
              )}

              <p className="text-base leading-relaxed">{activeTrack.notes}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  {!activeVimeoId && (
                    <button
                      type="button"
                      className="btn alt"
                      onClick={() => setIsPlayingPreview((prev) => !prev)}
                    >
                      <SvgIcon id={isPlayingPreview ? 'i-pause' : 'i-play'} className="w-4 h-4" />
                      {isPlayingPreview ? 'Pause timeline' : 'Play timeline'}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    const chosen = activeTrack;
                    setActiveTrack(null);
                    onBookSimilar(chosen);
                  }}
                >
                  Book similar edit →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
