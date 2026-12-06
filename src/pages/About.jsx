import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Leaf, SunMedium, Warehouse } from 'lucide-react';
import FarmingImage from '../components/FarmingImage';
import AnimatedCounter from '../components/AnimatedCounter';
import { usePageTitle } from '../hooks/usePageTitle';

const HeritageGrainsCanvas = lazy(() => import('../components/three/HeritageGrainsCanvas'));
import { EDITORIAL_EASE, fadeInUp } from '../animations/variants';
import storyHarvestImg from '../assets/images/village-story-harvest.jpg';
import millingStorageImg from '../assets/images/rice-milling-storage.jpg';
import farmingWideImg from '../assets/images/village-farming-wide.jpg';
import './About.css';

const ABOUT_STATS = [
  {
    target: 25,
    suffix: '+',
    label: 'Traditional Rice Varieties',
    detail: 'Heirloom samba, red, black, and white landraces catalogued across delta clusters.',
  },
  {
    target: 100,
    suffix: '+',
    label: 'Happy Customers',
    detail: 'Families cooking traditional Tamil meals with authentic village harvests.',
  },
  {
    target: 10,
    suffix: '+',
    label: 'Years of Heritage',
    detail: 'Seasonal seed stewardship, courtyard sun-drying, and small-batch milling craft.',
  },
  {
    target: 50,
    suffix: '+',
    label: 'Farming Families',
    detail: 'Regional grower households keeping classic Tamil paddy varieties thriving.',
  },
];

const PILLARS = [
  {
    icon: Leaf,
    title: 'Seed Diversity First',
    desc: 'Tamil Nadu once grew thousands of traditional paddy landraces tailored to specific soils, river deltas, and seasonal rains.',
  },
  {
    icon: SunMedium,
    title: 'Patient Courtyard Drying',
    desc: 'Freshly cut paddy rests on woven palm mats under natural sunlight before careful single-hull milling.',
  },
  {
    icon: Warehouse,
    title: 'Thoughtful Grain Aging',
    desc: 'Aromatic samba varieties are rested in cool village granaries so cooked grains separate lightly without clumping.',
  },
  {
    icon: Compass,
    title: 'Regional Traceability',
    desc: 'Every pack notes its Tamil Nadu growing region—from Cauvery delta wetlands to Chettinad and Thamirabarani belts.',
  },
];

export default function About() {
  usePageTitle('Our Story | VAYAL');
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero__bg">
          <img src={farmingWideImg} alt="Tamil Nadu paddy fields and village bund paths" />
          <div className="about-hero__scrim" />
        </div>
        <div className="container about-hero__inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">நமது கிராமத்து கதை</span> · Our Village Story
            </span>
            <h1 className="display-heading display-heading--light about-hero__title">
              Guardians of Tamil Nadu&apos;s Traditional Paddy Heritage
            </h1>
            <p className="about-hero__desc">
              Every bowl of Mapillai Samba, Karuppu Kavuni, or Thooyamalli carries generations of
              village seed keeping, monsoon patience, and culinary memory.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section grain-surface">
        <div className="container about-split">
          <motion.div
            className="about-split__copy"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">Living Agrarian Roots</span>
            <h2 className="display-heading about-split__heading">
              Crafted by rhythm, never rushed by industrial polishing.
            </h2>
            <p>
              Across rural Tamil Nadu, rice was never a single uniform commodity. Festive biriyanis
              called for miniature, fragrance-holding Seeraga Samba; monsoon seasons welcomed rosy
              Poongar; wedding feasts celebrated hearty Mapillai Samba; and everyday family tables
              relied on pearl-white Thooyamalli.
            </p>
            <p>
              VAYAL works directly with village farming clusters to bring these distinctive regional
              harvests to contemporary kitchens without stripping away their natural bran character,
              aroma, or regional story.
            </p>
            <div className="about-3d-widget">
              <Suspense fallback={null}>
                <HeritageGrainsCanvas className="about-3d-widget__canvas" />
              </Suspense>
              <p className="about-3d-widget__caption">
                Interactive 3D heirloom grain study — move your cursor gently over the grains.
              </p>
            </div>
          </motion.div>

          <div className="about-split__media-stack">
            <FarmingImage
              src={storyHarvestImg}
              alt="Tamil farmers hand-harvesting mature golden-green paddy stalks"
              aspectRatio="4 / 3"
              variant="editorial"
              enableTilt
              captionTamil="அறுவடைத் திருவிழா"
              captionTitle="Hand-harvesting mature samba paddy at golden dawn."
            />
            <FarmingImage
              src={millingStorageImg}
              alt="Sun-drying paddy grains on woven palmyra mats in a village courtyard"
              aspectRatio="4 / 3"
              variant="timeline"
              captionTamil="களத்து முற்றம்"
              captionTitle="Traditional sun-drying and brass-measure sorting."
            />
          </div>
        </div>
      </section>

      <section className="section about-stats-section">
        <div className="container">
          <div className="about-stats-header">
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">நமது பாரம்பரிய மைல்கற்கள்</span> · Village Footprint
            </span>
            <h2 className="display-heading display-heading--light about-stats-title">
              Rooted in Community, Measured by Trust
            </h2>
            <p className="about-stats-note">
              Sample showcase figures representing VAYAL&apos;s village heritage network until final
              client audit.
            </p>
          </div>

          <div className="about-stats__grid">
            {ABOUT_STATS.map((stat, idx) => (
              <AnimatedCounter
                key={stat.label}
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
                detail={stat.detail}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="sourcing-standards" className="section about-pillars">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Sourcing Standards</span>
            <h2 className="display-heading section-header__title">
              From Village Bund to Sealed Pouch
            </h2>
            <p className="section-header__desc">
              Four practical commitments guiding how we select, sort, and pack every harvest lot.
            </p>
          </div>

          <div className="about-pillars__grid">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="about-pillar-card">
                  <div className="why-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="about-cta-row">
            <Link to="/products" className="btn btn--primary">
              <span>Explore Our 8 Varieties</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/farming" className="btn btn--outline-dark">
              <span>Explore Our Farming</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

