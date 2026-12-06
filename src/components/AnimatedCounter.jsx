import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { EDITORIAL_EASE } from '../animations/variants';

/**
 * Smoothly animates a numeric statistic from 0 to `target` once when scrolled into view.
 * Uses IntersectionObserver + requestAnimationFrame with clean observer/frame teardown.
 */
export default function AnimatedCounter({
  target,
  suffix = '+',
  label,
  detail,
  duration = 1500,
  delay = 0,
}) {
  const prefersReduced = useReducedMotionPref();
  const [count, setCount] = useState(prefersReduced ? target : 0);
  const [visible, setVisible] = useState(prefersReduced);
  const containerRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) {
      setCount(target);
      setVisible(true);
      hasAnimatedRef.current = true;
      return undefined;
    }

    const el = containerRef.current;
    if (!el || hasAnimatedRef.current) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setCount(target);
      setVisible(true);
      hasAnimatedRef.current = true;
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        setVisible(true);
        observer.disconnect();

        const startTime = performance.now();

        const step = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          // Smooth cubic ease-out so counting decelerates naturally to exact target
          const eased = 1 - Math.pow(1 - progress, 3);
          const nextValue = Math.round(eased * target);
          setCount(nextValue);

          if (progress < 1) {
            rafRef.current = requestAnimationFrame(step);
          } else {
            setCount(target);
            rafRef.current = null;
          }
        };

        rafRef.current = requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [duration, prefersReduced, target]);

  return (
    <motion.div
      ref={containerRef}
      className="about-stat-card"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 14 }}
      animate={visible ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      <div className="about-stat-card__value" aria-label={`${target}${suffix} ${label}`}>
        <span className="about-stat-card__number">{count}</span>
        {suffix && <span className="about-stat-card__suffix">{suffix}</span>}
      </div>
      <h3 className="about-stat-card__label">{label}</h3>
      {detail && <p className="about-stat-card__detail">{detail}</p>}
    </motion.div>
  );
}
