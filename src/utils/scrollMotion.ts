export function initScrollMotion(): () => void {
  if (typeof window === 'undefined') return () => {};

  const root = document.documentElement;
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const revealTargets = Array.from(
    document.querySelectorAll<HTMLElement>(
      '.sec-head, .svc, .every, .step, .pads, .deck-note, .me, .credits, .contact',
    ),
  );

  // Stagger siblings cleanly within shared grids/lists
  document.querySelectorAll<HTMLElement>('.svc-grid, .steps').forEach((container) => {
    Array.from(container.children).forEach((child, index) => {
      if (child instanceof HTMLElement) {
        child.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 55}ms`);
      }
    });
  });

  revealTargets.forEach((el) => {
    el.setAttribute('data-reveal', '');
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-in');
    }
  });

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window && !reduceMotionQuery.matches) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    revealTargets.forEach((el) => {
      if (!el.classList.contains('is-in')) {
        io?.observe(el);
      }
    });
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  let rafId = 0;
  const updateScrollVars = () => {
    rafId = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollY = window.scrollY;
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    root.style.setProperty('--scroll-p', progress.toFixed(4));

    if (reduceMotionQuery.matches || root.classList.contains('still')) {
      root.style.setProperty('--hero-y', '0');
      root.style.setProperty('--band-shift', '0px');
      return;
    }

    const heroNorm = Math.min(1.4, Math.max(0, scrollY / Math.max(500, window.innerHeight)));
    root.style.setProperty('--hero-y', heroNorm.toFixed(4));
    root.style.setProperty('--band-shift', `${(scrollY * -0.18).toFixed(1)}px`);
  };

  const onScroll = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateScrollVars);
    }
  };

  updateScrollVars();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    io?.disconnect();
  };
}
