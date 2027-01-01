import React, { useState } from 'react';
import { CATEGORIES, CONTACTS, CREDITS, VideoTrack, WHATSAPP_URL } from '../data/portfolio';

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
        data-track="Track 06 · About me"
        aria-labelledby="aboutTitle"
        style={{ paddingTop: 0 }}
      >
        <div className="about">
          <div className="me">
            <div className="frame">
              <img
                src="/assets/aistudio/6B01353C-F86C-4DDA-8A90-4E1D6E0FDCC9_59ed229e.jpg"
                alt="Portrait of Israel (Is_3real) in the studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[45%_15%] block"
              />
            </div>
            <span className="cap">hi, it&apos;s me</span>
          </div>

          <div>
            <h2 className="sec-title" id="aboutTitle" style={{ marginBottom: 24 }}>
              About <em>me</em>
            </h2>
            <p>
              I&apos;m Israel, and I post as <strong>Is_3real</strong>. I&apos;m a creative based
              in Abuja. I direct, shoot and edit videos, and I&apos;m great at storytelling.
            </p>
            <p>
              I studied International Relations, so I&apos;m also good at communication and building
              strong relationships with people. I&apos;m open to bookings for portrait films,
              creative shoots, birthday shoots, event coverage, campaigns, and long-form videos
              like YouTube vlogs, talking head videos, podcasts, etc.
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
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                className="btn"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "Hi Israel, I'd like to book a video project with you.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp →
              </a>
              <button
                type="button"
                className="btn alt"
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
                  {row.href ? (
                    <a
                      className="val underline decoration-white/40 underline-offset-4 hover:decoration-white"
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : undefined}
                      rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="val">{row.value}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {row.href && row.href.startsWith('https://wa.me/') && (
                    <a
                      className="copy-btn inline-flex items-center justify-center no-underline"
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat ↗
                    </a>
                  )}
                  <button
                    className="copy-btn"
                    type="button"
                    onClick={() => handleCopy(idx, row.value)}
                  >
                    {copiedIdx === idx ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="wrap">
        <div className="foot">
          <span>© {new Date().getFullYear()} Israel Edits</span>
          <div className="flex items-center gap-6">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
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
                    Brief ready for {name}
                  </p>
                  <p className="text-sm mt-1">
                    Project type: {projectType}. Send it directly to Israel on WhatsApp or email at{' '}
                    <strong>ameduisrael673@gmail.com</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    className="btn"
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      `Hi Israel, I'm ${name} (${email}). Project type: ${projectType}.${details ? ` Details: ${details}` : ''}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send on WhatsApp →
                  </a>
                  <button
                    type="button"
                    className="btn alt"
                    onClick={() => {
                      setBriefOpen(false);
                      setSubmitted(false);
                    }}
                  >
                    Back to portfolio
                  </button>
                </div>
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
