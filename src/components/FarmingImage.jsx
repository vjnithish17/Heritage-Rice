import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import './FarmingImage.css';

/**
 * Reusable interactive photograph frame for farming & village imagery.
 *
 * Isolates optional 3D pointer tilt on an outer motion wrapper from the CSS
 * `.farming-image-wrapper:hover img` scale transform so GSAP/Framer inline
 * transforms never conflict with image zoom on hover.
 */
export default function FarmingImage({
  src,
  alt,
  aspectRatio = '4 / 3',
  variant = 'timeline', // 'editorial' | 'timeline' | 'portrait'
  enableTilt = false,
  badge,
  captionTamil,
  captionTitle,
  className = '',
  loading = 'lazy',
}) {
  const prefersReduced = useReducedMotionPref();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 210,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 210,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    if (!enableTilt || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className={`farming-image-stage farming-image-stage--${variant} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="farming-image-tilt"
        style={
          enableTilt && !prefersReduced
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
      >
        <div
          className={`farming-image-wrapper farming-image-wrapper--${variant}`}
          style={{ aspectRatio }}
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            className="farming-image-wrapper__img"
          />

          <div className="farming-image-wrapper__scrim" aria-hidden="true" />

          {badge && <span className="farming-image-wrapper__badge">{badge}</span>}

          {(captionTamil || captionTitle) && (
            <div className="farming-image-wrapper__caption">
              {captionTamil && (
                <span className="farming-image-wrapper__tamil tamil-script">{captionTamil}</span>
              )}
              {captionTitle && <strong className="farming-image-wrapper__title">{captionTitle}</strong>}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

