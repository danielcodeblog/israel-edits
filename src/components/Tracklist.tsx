import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, Category, CategoryId, VIDEOS, VideoTrack } from '../data/portfolio';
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
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeQueueBtnRef = useRef<HTMLButtonElement | null>(null);

  const catMap = useMemo(() => new Map(CATEGORIES.map((c) => [c.id, c])), []);

  const populatedCategories = useMemo(
    () => CATEGORIES.filter((cat) => VIDEOS.some((v) => v.cat === cat.id)),
    [],
  );

  const categorizedGroups = useMemo(() => {
    const groups: Array<{ category: Category; items: VideoTrack[] }> = [];
    const targetCats =
      selectedCat === 'all'
        ? populatedCategories
        : populatedCategories.filter((c) => c.id === selectedCat);

    for (const category of targetCats) {
      const items = VIDEOS.filter((v) => v.cat === category.id);
      if (items.length > 0) {
        groups.push({ category, items });
      }
    }
    return groups;
  }, [populatedCategories, selectedCat]);

  const filteredTracks = useMemo(
    () => categorizedGroups.flatMap((g) => g.items),
    [categorizedGroups],
  );

  const activePlaylist = useMemo(() => {
    if (!activeTrack) return VIDEOS;
    return filteredTracks.some((t) => t.id === activeTrack.id) ? filteredTracks : VIDEOS;
  }, [activeTrack, filteredTracks]);

  const activeIndex = useMemo(() => {
    if (!activeTrack) return -1;
    return activePlaylist.findIndex((t) => t.id === activeTrack.id);
  }, [activeTrack, activePlaylist]);

  const selectTrackFromModal = React.useCallback((track: VideoTrack) => {
    setActiveTrack(track);
    setIsPlayingPreview(true);
    setPreviewProgress(0);
    setIframeLoaded(false);
  }, []);

  const goToRelativeTrack = React.useCallback(
    (delta: number) => {
      if (!activeTrack || activePlaylist.length <= 1) return;
      const len = activePlaylist.length;
      const nextIdx = (activeIndex + delta + len) % len;
      selectTrackFromModal(activePlaylist[nextIdx]);
    },
    [activeTrack, activePlaylist, activeIndex, selectTrackFromModal],
  );

  useEffect(() => {
    if (!activeTrack) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTrack(null);
      } else if (e.key === 'ArrowRight') {
        goToRelativeTrack(1);
      } else if (e.key === 'ArrowLeft') {
        goToRelativeTrack(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeTrack, goToRelativeTrack]);

  const isModalOpen = Boolean(activeTrack);
  useEffect(() => {
    if (isModalOpen) {
      closeBtnRef.current?.focus({ preventScroll: true });
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (!activeTrack) return;
    activeQueueBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeTrack]);

  useEffect(() => {
    if (!activeTrack || !isPlayingPreview || extractVimeoId(activeTrack.url)) return;
    const interval = window.setInterval(() => {
      setPreviewProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 120);
    return () => window.clearInterval(interval);
  }, [activeTrack, isPlayingPreview]);

  const activeCategory = activeTrack ? catMap.get(activeTrack.cat) ?? CATEGORIES[0] : null;
  const activeVimeoId = activeTrack ? extractVimeoId(activeTrack.url) : null;
  const activeSceneIdx = activeTrack
    ? Math.min(
        activeTrack.scenes.length - 1,
        Math.floor((previewProgress / 100) * activeTrack.scenes.length),
      )
    : 0;

  const renderVideoCard = (track: VideoTrack, cat: Category) => {
    const hasThumb = Boolean(track.thumbnailUrl) && !brokenThumbs[track.id];
    const formatTag = track.aspect === 'landscape' ? '16:9' : '9:16';

    return (
      <button
        key={track.id}
        type="button"
        className={`vcard vcard-steady cat-${cat.id}`}
        onClick={() => selectTrackFromModal(track)}
        aria-label={`Play ${track.title} (${cat.label})`}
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
                className="absolute inset-0 bg-gradient-to-t from-[#14102A]/60 via-transparent to-[#14102A]/25 pointer-events-none"
                aria-hidden="true"
              />
            </>
          )}
          <span className="ibadge">
            <SvgIcon id={cat.icon} />
          </span>
          <span className="tc">{track.duration}</span>
          <span className="vfmt">{formatTag}</span>
          <span className="play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M7 3.5v17l14-8.5z" fill="#FFD21F" />
            </svg>
          </span>
        </div>

        <div className="vbody">
          <div className="vrow">
            <span className="vtag">{cat.label}</span>
            <span className="vtrack">Reel {pad2(track.trackNumber)}</span>
          </div>
          <h3 className="vtitle">{track.title}</h3>
          <p className="vmeta">{track.meta}</p>
          <span className="watch">Watch video →</span>
        </div>
      </button>
    );
  };

  return (
    <section
      className="section wrap"
      id="work"
      data-track="Track 01 · The gallery"
      aria-labelledby="workTitle"
    >
      <div className="sec-head">
        <h2 className="sec-title" id="workTitle">
          The <em>gallery</em>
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
          All · {VIDEOS.length}
        </button>
        {populatedCategories.map((cat) => {
          const count = VIDEOS.filter((v) => v.cat === cat.id).length;
          return (
            <button
              key={cat.id}
              className="chip"
              type="button"
              aria-pressed={selectedCat === cat.id}
              onClick={() => setSelectedCat(cat.id)}
            >
              <SvgIcon id={cat.icon} />
              {cat.label} · {count}
            </button>
          );
        })}
      </div>

      <p className="count" aria-live="polite">
        Showing {filteredTracks.length} video{filteredTracks.length === 1 ? '' : 's'}
        {selectedCat !== 'all' && catMap.get(selectedCat)
          ? ` in ${catMap.get(selectedCat)!.label}`
          : ` across ${populatedCategories.length} categories`}
      </p>

      {selectedCat === 'all' ? (
        <div className="gallery-groups">
          {categorizedGroups.map(({ category, items }) => (
            <div key={category.id} className={`gallery-group cat-${category.id}`}>
              <div className="gallery-group-head">
                <div className="gallery-group-title">
                  <span className="gallery-group-badge">
                    <SvgIcon id={category.icon} />
                  </span>
                  <h3>{category.label}</h3>
                </div>
                <span className="gallery-group-count">
                  {items.length} video{items.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="grid">
                {items.map((track) => renderVideoCard(track, category))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid">
          {filteredTracks.map((track) => {
            const cat = catMap.get(track.cat) ?? CATEGORIES[0];
            return renderVideoCard(track, cat);
          })}
        </div>
      )}

      {activeTrack && activeCategory && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-3 sm:p-6 bg-[#090714]/90"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTrackTitle"
          onClick={() => setActiveTrack(null)}
        >
          <div
            className={`relative w-full ${
              activeTrack.aspect === 'vertical' && activeVimeoId ? 'max-w-4xl' : 'max-w-4xl'
            } max-h-[92vh] overflow-y-auto rounded-[24px] border border-white/15 bg-[#120E24] text-[#FFFDF6] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)]`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Unified Cinema Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#120E24]/95 border-b border-white/10">
              <div
                className="flex items-center gap-2.5 min-w-0 text-xs uppercase tracking-wider text-[#FFFDF6]/80"
                style={{ fontFamily: 'var(--f-mono)' }}
              >
                <span
                  className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 cat-${activeCategory.id}`}
                  style={{ background: 'var(--c)' }}
                  aria-hidden="true"
                />
                <span className="font-bold text-[#FFFDF6] truncate">{activeCategory.label}</span>
                <span aria-hidden="true" className="opacity-40">·</span>
                <span className="tabular-nums shrink-0">
                  {pad2(activeIndex + 1)} / {pad2(activePlaylist.length)}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activePlaylist.length > 1 && (
                  <div className="flex items-center gap-1.5" role="group" aria-label="Switch video">
                    <button
                      type="button"
                      onClick={() => goToRelativeTrack(-1)}
                      aria-label="Previous video"
                      title="Previous (←)"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 bg-white/10 text-[#FFFDF6] hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToRelativeTrack(1)}
                      aria-label="Next video"
                      title="Next (→)"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 bg-white/10 text-[#FFFDF6] hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveTrack(null)}
                  aria-label="Close video preview"
                  title="Close (Esc)"
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-4 rounded-full bg-[#FFD21F] text-[#14102A] hover:brightness-105 font-bold text-xs uppercase cursor-pointer transition-colors whitespace-nowrap"
                  style={{ fontFamily: 'var(--f-mono)' }}
                >
                  <span>Close</span>
                  <span aria-hidden="true">✕</span>
                </button>
              </div>
            </div>

            {/* Adaptive Screening Theater */}
            <div
              key={activeTrack.id}
              className={
                activeTrack.aspect === 'vertical' && activeVimeoId
                  ? 'grid md:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]'
                  : 'flex flex-col'
              }
            >
              {/* Video Screening Stage */}
              {activeVimeoId ? (
                <div
                  className={`relative flex items-center justify-center bg-[#090714] cat-${activeCategory.id} ${
                    activeTrack.aspect === 'vertical'
                      ? 'p-5 sm:p-6 md:border-r border-b md:border-b-0 border-white/10'
                      : 'w-full px-3 py-4 sm:px-6 sm:py-5 border-b border-white/10'
                  }`}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--c) 16%, transparent) 0%, transparent 72%)',
                    }}
                    aria-hidden="true"
                  />

                  <div
                    className={
                      activeTrack.aspect === 'vertical'
                        ? 'relative z-10 h-[min(66vh,540px)] w-auto max-w-full aspect-[9/16] mx-auto rounded-2xl overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.7)] ring-1 ring-white/20'
                        : 'relative z-10 w-full max-h-[58vh] aspect-video mx-auto rounded-xl sm:rounded-2xl overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.7)] ring-1 ring-white/15'
                    }
                  >
                    {!iframeLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#120E24] text-[#FFFDF6]/85 pointer-events-none">
                        <div className="w-8 h-8 rounded-full border-2 border-[#FFD21F]/30 border-t-[#FFD21F] animate-spin" />
                        <span
                          className="text-[11px] uppercase tracking-widest"
                          style={{ fontFamily: 'var(--f-mono)' }}
                        >
                          Loading video…
                        </span>
                      </div>
                    )}
                    <iframe
                      key={activeVimeoId}
                      src={`https://player.vimeo.com/video/${activeVimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
                      title={activeTrack.title}
                      onLoad={() => setIframeLoaded(true)}
                      className="relative z-10 w-full h-full border-0"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <div className={`art art-${activeCategory.id} cat-${activeCategory.id}`}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-[1]">
                    <div className="bg-[#FFFDF6] text-[#14102A] rounded-2xl px-5 py-3.5 shadow-xl max-w-md">
                      <div
                        className="text-xs uppercase tracking-widest mb-1"
                        style={{ fontFamily: 'var(--f-mono)' }}
                      >
                        Scene {activeSceneIdx + 1} of {activeTrack.scenes.length}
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

              {/* Clean Details & Quick Playlist Column */}
              <div className="flex flex-col justify-between p-5 sm:p-7 gap-6 min-w-0">
                <div className="space-y-4">
                  <div
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-wider text-[#FFFDF6]/65"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    <span className="font-bold text-[#FFD21F]">{activeCategory.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTrack.aspect === 'vertical' ? '9:16 Vertical' : '16:9 Widescreen'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeTrack.duration}</span>
                  </div>

                  <h3
                    id="modalTrackTitle"
                    className="text-2xl sm:text-[30px] leading-[1.08] font-black uppercase text-[#FFFDF6]"
                    style={{ fontFamily: 'var(--f-display)', textWrap: 'balance' }}
                  >
                    {activeTrack.title}
                  </h3>

                  <p className="text-[15.5px] leading-relaxed text-[#FFFDF6]/80">
                    {activeTrack.notes}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/10">
                  {activePlaylist.length > 1 && (
                    <div>
                      <div
                        className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#FFFDF6]/55 mb-2.5"
                        style={{ fontFamily: 'var(--f-mono)' }}
                      >
                        <span>More in {selectedCat === 'all' ? 'this gallery' : activeCategory.label}</span>
                        <span className="tabular-nums">← / →</span>
                      </div>
                      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 modal-reel-strip">
                        {activePlaylist.map((item) => {
                          const isCurrent = item.id === activeTrack.id;
                          const itemCat = catMap.get(item.cat) ?? CATEGORIES[0];
                          return (
                            <button
                              key={item.id}
                              ref={isCurrent ? activeQueueBtnRef : undefined}
                              type="button"
                              onClick={() => selectTrackFromModal(item)}
                              aria-current={isCurrent ? 'true' : undefined}
                              className={`shrink-0 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer cat-${itemCat.id} ${
                                isCurrent
                                  ? 'bg-[#FFFDF6] text-[#14102A] border-[#FFD21F]'
                                  : 'bg-white/5 text-[#FFFDF6]/85 border-white/10 hover:bg-white/10'
                              }`}
                            >
                              <div className="text-xs font-bold whitespace-nowrap" style={{ fontFamily: 'var(--f-display)' }}>
                                {item.title}
                              </div>
                              <div className="text-[10px] opacity-70 tabular-nums mt-0.5" style={{ fontFamily: 'var(--f-mono)' }}>
                                {itemCat.label} · {item.duration}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {!activeVimeoId ? (
                      <button
                        type="button"
                        className="btn alt"
                        onClick={() => setIsPlayingPreview((prev) => !prev)}
                      >
                        <SvgIcon id={isPlayingPreview ? 'i-pause' : 'i-play'} className="w-4 h-4" />
                        {isPlayingPreview ? 'Pause timeline' : 'Play timeline'}
                      </button>
                    ) : (
                      <span
                        className="text-xs text-[#FFFDF6]/60 tabular-nums"
                        style={{ fontFamily: 'var(--f-mono)' }}
                      >
                        Deliverable: {activeTrack.deliverable}
                      </span>
                    )}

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
          </div>
        </div>
      )}
    </section>
  );
}
