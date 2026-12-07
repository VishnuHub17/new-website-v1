import { useCallback, useEffect, useRef, useState } from 'react';

const ROLES = ['AI engineer', 'FDE', 'agent builder', 'AI architect'] as const;
const INTERVAL_MS = 2500;

export function RotatingRole() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [widths, setWidths] = useState<number[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const measureWidths = useCallback(() => {
    const measured = ROLES.map((_, idx) => {
      const el = wordRefs.current[idx];
      return el ? el.getBoundingClientRect().width : 0;
    });
    if (measured.some((w) => w > 0)) {
      setWidths(measured);
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setActiveIndex(0);
        setPrevIndex(null);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    measureWidths();
    let cancelled = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureWidths();
      });
    }

    window.addEventListener('resize', measureWidths);
    return () => {
      cancelled = true;
      window.removeEventListener('resize', measureWidths);
    };
  }, [measureWidths]);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((curr) => {
        setPrevIndex(curr);
        return (curr + 1) % ROLES.length;
      });
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const currentRole = reducedMotion ? ROLES[0] : ROLES[activeIndex];
  const currentWidth = widths[reducedMotion ? 0 : activeIndex];

  return (
    <>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Become an {currentRole} one step at a time.
      </span>

      <span aria-hidden="true">
        Become an{' '}
        <span
          className="rot-slot"
          style={currentWidth ? { width: `${currentWidth}px` } : undefined}
        >
          {ROLES.map((role, idx) => {
            const isActive = reducedMotion ? idx === 0 : idx === activeIndex;
            const isExiting = !reducedMotion && idx === prevIndex && idx !== activeIndex;
            return (
              <span
                key={role}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className={`rot-word ${isActive ? 'on' : isExiting ? 'off' : ''}`}
              >
                {role}
              </span>
            );
          })}
        </span>
      </span>
    </>
  );
}
