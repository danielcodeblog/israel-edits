import React, { useState } from 'react';
import { CATEGORIES, CONTACTS, CREDITS, VideoTrack } from '../data/portfolio';
import { createTilt3DHandlers } from '../hooks/useTilt3D';

interface AboutAndContactProps {
  preselectedTrack: VideoTrack | null;
  onClearPreselected: () => void;
}

export function AboutAndContact({
  preselectedTrack,
  onClearPreselected,
}: AboutAndContactProps): React.JSX.Element {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Event highlights');
  const [details, setDetails] = useState('');

  React.useEffect(() => {
    if (preselectedTrack) {
      const catLabel =
        CATEGORIES.find((c) => c.id === preselectedTrack.cat)?.label ?? 'Event highlights';
      setProjectType(catLabel);
      setDetails(
        `Looking for an edit similar to "${preselectedTrack.title}" (${preselectedTrack.deliverable}).`,
      );
      setSubmitted(false);
      setBriefOpen(true);
      onClearPreselected();
    }
  }, [preselectedTrack, onClearPreselected]);

  const handleCopy = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      window.setTimeout(() => {
        setCopiedIdx((prev) => (prev === idx ? null : prev));
      }, 1600);
    } catch {
      setCopiedIdx(idx);
      window.setTimeout(() => {
        setCopiedIdx((prev) => (prev === idx ? null : prev));
      }, 1600);
    }
  };

  const handleSubmitBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        className="section wrap"
        id="about"
        data-track="Track 06 · Liner notes"
        aria-labelledby="aboutTitle"
        style={{ paddingTop: 0 }}
      >
        <div className="about about-3d">
          <div
            className="me me-3d"
            role="img"
            aria-label="Illustrated studio portrait of Israel"
            {...createTilt3DHandlers(9, 14)}
          >
            <div className="frame">
              <svg viewBox="0 0 240 300" className="w-full h-full" aria-hidden="true">
                <defs>
                  <pattern id="ankaraGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="#14102A" strokeWidth="1.5" opacity="0.16" />
                  </pattern>
                </defs>
                <rect width="240" height="300" fill="#FFD21F" />
                <rect width="240" height="300" fill="url(#ankaraGrid)" />
                <circle cx="120" cy="130" r="68" fill="#FF4FA3" stroke="#14102A" strokeWidth="4" />
                <path
                  d="M52 290 C52 215 188 215 188 290 Z"
                  fill="#2F4BFF"
                  stroke="#14102A"
                  strokeWidth="4"
                />
                <circle cx="120" cy="136" r="40" fill="#14102A" />
                <path
                  d="M72 130 C72 86 168 86 168 130"
                  fill="none"
                  stroke="#FFFDF6"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <rect x="64" y="122" width="14" height="32" rx="6" fill="#C6F432" stroke="#14102A" strokeWidth="3" />
                <rect x="162" y="122" width="14" height="32" rx="6" fill="#C6F432" stroke="#14102A" strokeWidth="3" />
                <rect x="92" y="124" width="24" height="14" rx="4" fill="#FFFDF6" stroke="#14102A" strokeWidth="3" />
                <rect x="124" y="124" width="24" height="14" rx="4" fill="#FFFDF6" stroke="#14102A" strokeWidth="3" />
                <path d="M116 130 L124 130" stroke="#FFFDF6" strokeWidth="3" />
                <path
                  d="M106 154 Q120 165 134 154"
                  fill="none"
                  stroke="#FFD21F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <rect x="34" y="222" width="60" height="38" rx="4" fill="#FFFDF6" stroke="#14102A" strokeWidth="3" />
                <circle cx="52" cy="241" r="7" fill="none" stroke="#14102A" strokeWidth="2.5" />
                <circle cx="76" cy="241" r="7" fill="none" stroke="#14102A" strokeWidth="2.5" />
                <path d="M44 260 L49 250 H79 L84 260" fill="none" stroke="#14102A" strokeWidth="2.5" />
              </svg>
            </div>
            <span className="cap">hi, it&apos;s me</span>
          </div>

          <div>
            <h2 className="sec-title" id="aboutTitle" style={{ marginBottom: 24 }}>
              Liner <em>notes</em>
            </h2>
            <p>
              I&apos;m Israel, a video editor in Nigeria. I cut events, vlogs, interviews and couple
              films, and I care about pacing, sound and a look that matches the mood of the day.
            </p>
            <p>
              If you have footage and a feeling you want people to get, I can shape it into the
              video.
            </p>

            <dl className="credits">
              <h3>Credits</h3>
              {CREDITS.map((credit) => (
                <div key={credit.role}>
                  <dt>{credit.role}</dt>
                  <dd>{credit.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        className="section wrap"
        id="contact"
        data-track="Track 07 · Let's talk"
        aria-labelledby="contactTitle"
        style={{ paddingTop: 0 }}
      >
        <div className="contact">
          <div>
            <h2 id="contactTitle">
              Let&apos;s make <em>something.</em>
            </h2>
            <p className="sub">
              Tell me about your event, your channel or your story. I will reply with questions and
              a quote.
            </p>
            <div className="mt-7">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setSubmitted(false);
                  setBriefOpen(true);
                }}
              >
                Send a project brief →
              </button>
            </div>
          </div>

          <div className="rows">
            {CONTACTS.map((row, idx) => (
              <div key={row.label} className="contact-row">
                <div className="txt">
                  <span className="lab">{row.label}</span>
                  <span className="val">{row.value}</span>
                </div>
                <button
                  className="copy-btn"
                  type="button"
                  onClick={() => handleCopy(idx, row.value)}
                >
                  {copiedIdx === idx ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="wrap">
        <div className="foot">
          <span>© {new Date().getFullYear()} Israel Edits</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {briefOpen && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-[#14102A]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefDialogTitle"
          onClick={() => setBriefOpen(false)}
        >
          <div
            className="w-full max-w-lg border-2 border-[var(--line)] bg-[var(--card)] text-[var(--card-fg)] shadow-[10px_10px_0_var(--line)] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p
                  className="text-xs uppercase tracking-widest text-[var(--muted)]"
                  style={{ fontFamily: 'var(--f-mono)' }}
                >
                  Booking inquiry
                </p>
                <h3
                  id="briefDialogTitle"
                  className="text-2xl font-black uppercase mt-1"
                  style={{ fontFamily: 'var(--f-display)' }}
                >
                  Start a project
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBriefOpen(false)}
                className="min-h-[40px] px-3 border-2 border-[var(--line)] bg-[var(--yellow)] text-[#14102A] font-bold text-xs uppercase cursor-pointer"
                style={{ fontFamily: 'var(--f-mono)' }}
              >
                Close ✕
              </button>
            </div>

            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="p-4 border-2 border-[var(--line)] bg-[var(--lime)] text-[#14102A]">
                  <p className="font-bold text-lg" style={{ fontFamily: 'var(--f-display)' }}>
                    Brief logged for {name}
                  </p>
                  <p className="text-sm mt-1">
                    Project type: {projectType}. You can also message directly at{' '}
                    <strong>ameduisrael673@gmail.com</strong> with your footage drive link.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setBriefOpen(false);
                    setSubmitted(false);
                  }}
                >
                  Back to portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitBrief} className="space-y-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block text-xs font-bold uppercase mb-1.5"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    Your name
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tolu Adeyemi"
                    className="w-full min-h-[44px] px-3 border-2 border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-email"
                    className="block text-xs font-bold uppercase mb-1.5"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    Email or WhatsApp
                  </label>
                  <input
                    id="brief-email"
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com or +234..."
                    className="w-full min-h-[44px] px-3 border-2 border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-type"
                    className="block text-xs font-bold uppercase mb-1.5"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    Lane
                  </label>
                  <select
                    id="brief-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full min-h-[44px] px-3 border-2 border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.label}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block text-xs font-bold uppercase mb-1.5"
                    style={{ fontFamily: 'var(--f-mono)' }}
                  >
                    Footage, deadline &amp; vibe
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share target platform, turnaround date, or reference links..."
                    className="w-full p-3 border-2 border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" className="btn alt" onClick={() => setBriefOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn">
                    Send brief →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
