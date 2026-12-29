import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
  className?: string;
}

/**
 * Animates leading integer values like "30+", "6,000+", "3 Lakh+", "400+", "10"
 * while preserving commas, suffixes, and respecting prefers-reduced-motion.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  durationMs = 1100,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
  const hasComma = match ? match[1].includes(',') : false;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match || !isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * targetNum);
      const formatted = hasComma ? current.toLocaleString('en-IN') : String(current);
      setDisplay(`${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, targetNum, hasComma, suffix, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};
