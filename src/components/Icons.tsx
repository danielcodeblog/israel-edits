import React from 'react';
import { IconId } from '../data/portfolio';

export function IconSymbols(): React.JSX.Element {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-cassette" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="9" width="40" height="30" rx="3" />
            <circle cx="17" cy="23" r="5" />
            <circle cx="31" cy="23" r="5" />
            <path d="M12 39l4-7h16l4 7" />
          </g>
        </symbol>
        <symbol id="i-drum" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="9" rx="14" ry="4" />
            <ellipse cx="24" cy="39" rx="14" ry="4" />
            <path d="M10 9C18 18 18 30 10 39M38 9C30 18 30 30 38 39M18 13l12 22M30 13L18 35" />
          </g>
        </symbol>
        <symbol id="i-mic" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="17" y="4" width="14" height="24" rx="7" />
            <path d="M10 22a14 14 0 0 0 28 0M24 36v8M16 44h16" />
          </g>
        </symbol>
        <symbol id="i-vinyl" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="19" />
            <circle cx="24" cy="24" r="7" />
            <circle cx="24" cy="24" r="1.6" fill="currentColor" />
            <path d="M10 14a17 17 0 0 1 8-6" />
          </g>
        </symbol>
        <symbol id="i-keys" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="10" width="40" height="28" rx="2" />
            <path d="M12 24v14M20 24v14M28 24v14M36 24v14" />
            <path d="M10 10v14h5V10M23 10v14h5V10M34 10v14h5V10" fill="currentColor" />
          </g>
        </symbol>
        <symbol id="i-phones" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 28v-4a16 16 0 0 1 32 0v4" />
            <rect x="5" y="27" width="10" height="15" rx="3" />
            <rect x="33" y="27" width="10" height="15" rx="3" />
          </g>
        </symbol>
        <symbol id="i-bell" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8h16l8 28H8z" />
            <path d="M20 36v4h8v-4M20 8V5h8v3" />
          </g>
        </symbol>
        <symbol id="i-shaker" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="16" rx="11" ry="12" />
            <path d="M24 28v14M19 42h10" />
            <circle cx="20" cy="13" r="1.3" fill="currentColor" />
            <circle cx="27" cy="11" r="1.3" fill="currentColor" />
            <circle cx="26" cy="19" r="1.3" fill="currentColor" />
          </g>
        </symbol>
        <symbol id="i-cymbal" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="18" rx="18" ry="5" />
            <path d="M24 23v20M16 43h16" />
          </g>
        </symbol>
        <symbol id="i-speaker" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="10" y="4" width="28" height="40" rx="3" />
            <circle cx="24" cy="30" r="8" />
            <circle cx="24" cy="13" r="3" />
          </g>
        </symbol>
        <symbol id="i-snare" viewBox="0 0 48 48">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="18" rx="18" ry="6" />
            <path d="M6 18v14c0 3 8 6 18 6s18-3 18-6V18M14 24v13M24 25v14M34 24v13" />
          </g>
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="currentColor" />
        </symbol>
        <symbol id="i-pause" viewBox="0 0 24 24">
          <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M7 3.5v17l14-8.5z" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}

export function SvgIcon({
  id,
  className,
}: {
  id: IconId;
  className?: string;
}): React.JSX.Element {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
