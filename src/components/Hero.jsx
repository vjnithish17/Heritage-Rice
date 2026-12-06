import { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import heroVillageImg from '../assets/images/hero-paddy-village.jpg';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { EDITORIAL_EASE } from '../animations/variants';
import './Hero.css';

const PaddyAtmosphereCanvas = lazy(() => import('./three/PaddyAtmosphereCanvas'));

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const sunlightRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !bgRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 16,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (sunlightRef.current) {
        gsap.to(sunlightRef.current, {
          opacity: 0.72,
          scale: 1.12,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handlePointerMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    pointerRef.current = { x: nx, y: ny };
  };

  const scrollToCollection = () => {
    const el = document.getElementById('rice-collection');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="hero"
      onPointerMove={handlePointerMove}
      aria-label="VAYAL | Traditional Tamil Village Heritage Rice"
    >
      {/* Background Photo Layer */}
      <div ref={bgRef} className="hero__bg-wrap">
        <img
          src={heroVillageImg}
          alt="Authentic Tamil Nadu village paddy fields bathed in golden morning sunlight and coconut groves"
          className="hero__bg-img"
        />
      </div>

      {/* Atmospheric Sunlight & Vignette Overlays */}
      <div ref={sunlightRef} className="hero__sunlight" aria-hidden="true" />
      <div className="hero__scrim" aria-hidden="true" />

      {/* Three.js / R3F Morning Mist, Floating Sunlit Dust & Swaying Paddy Stalks */}
      <Suspense fallback={null}>
        <PaddyAtmosphereCanvas pointerRef={pointerRef} />
      </Suspense>

      {/* Foreground Content */}
      <div className="container hero__content">
        <motion.div
          className="hero__text-block"
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
        >
          <span className="eyebrow eyebrow--gold hero__eyebrow">
            <span className="tamil-script">தமிழ் மண்ணின் மரபு</span> · Cauvery &amp; Delta Harvests
          </span>

          <h1 className="hero__title">
            Rediscover the Taste of Our Traditional Rice
          </h1>

          <p className="hero__subtitle">
            From the heart of Tamil villages to your family&apos;s dining table. Experience the
            heritage of traditional rice.
          </p>

          <div className="hero__cta-row">
            <Link to="/products" className="btn btn--gold">
              <span>Explore Rice Collection</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="btn btn--outline-light">
              <span>Our Village Story</span>
            </Link>
          </div>
        </motion.div>

        <motion.aside
          className="hero__harvest-badge"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: EDITORIAL_EASE }}
        >
          <p className="hero__badge-label">Seasonal Village Selection</p>
          <p className="hero__badge-value">8 Heirloom Varieties</p>
          <p className="hero__badge-meta tamil-script">
            மாப்பிள்ளை சம்பா · கருப்பு கவுனி · சீரக சம்பா
          </p>
        </motion.aside>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToCollection}
        className="hero__scroll-indicator"
        aria-label="Scroll down to explore rice collection"
      >
        <span className="hero__scroll-text">Scroll to harvest</span>
        <span className="hero__scroll-pill">
          <ArrowDown size={14} />
        </span>
      </button>
    </section>
  );
}
