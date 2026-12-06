import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import FarmingImage from '../components/FarmingImage';
import { PRODUCTS } from '../data/products';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { usePageTitle } from '../hooks/usePageTitle';
import { EDITORIAL_EASE, fadeInUp } from '../animations/variants';
import storyHarvestImg from '../assets/images/village-story-harvest.jpg';
import farmingWideImg from '../assets/images/village-farming-wide.jpg';
import millingStorageImg from '../assets/images/rice-milling-storage.jpg';
import cookedBrassImg from '../assets/images/rice-cooked-brass.jpg';
import './Home.css';

const HeritageGrainsCanvas = lazy(() => import('../components/three/HeritageGrainsCanvas'));

gsap.registerPlugin(ScrollTrigger);

const FARMING_PREVIEW_STAGES = [
  {
    id: 'bunds',
    step: '01',
    title: 'Wetland Soil & Bunds',
    tamil: 'வளமான வரப்புகளும் வயல்களும்',
    summary:
      'Long-duration samba and tall-stalked landraces take root across traditional bunded fields fed by seasonal canal water and rains.',
    image: farmingWideImg,
    alt: 'Flooded traditional Tamil Nadu paddy fields with earthen bund pathways and coconut palms',
  },
  {
    id: 'harvest',
    step: '02',
    title: 'Seasonal Harvesting',
    tamil: 'அறுவடைத் திருவிழா',
    summary:
      'Mature panicles are cut at golden ripeness and kept strictly separated by heirloom variety across village harvest lots.',
    image: storyHarvestImg,
    alt: 'Tamil farmers harvesting golden-green paddy stalks in morning sunlight',
  },
  {
    id: 'drying',
    step: '03',
    title: 'Sun-Drying & Milling',
    tamil: 'களத்து வெயிலில் உலர்த்தல்',
    summary:
      'Paddy is traditionally sun-cured in village courtyards and gently hulled so natural bran colour and aroma remain intact.',
    image: millingStorageImg,
    alt: 'Heirloom paddy grains drying on woven palm mats beside clay pots and brass measures',
  },
  {
    id: 'table',
    step: '04',
    title: 'Sorted & Packed Fresh',
    tamil: 'பாரம்பரிய சமையல் சுவை',
    summary:
      'Gravity-cleaned, inspected for uniformity, and sealed in protective pouches ready for everyday family kitchens.',
    image: cookedBrassImg,
    alt: 'Freshly steamed traditional Tamil rice served in a hammered brass vessel on banana leaf',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sprout,
    title: 'Traditional Rice Varieties',
    desc: 'Rare Tamil landraces including Mapillai Samba, Karuppu Kavuni, Kattuyanam, Seeraga Samba, and Thooyamalli.',
  },
  {
    icon: ShieldCheck,
    title: 'Carefully Selected Grains',
    desc: 'Each harvest lot undergoes careful cleaning, winnowing, and gravity grading for uniform cooking performance.',
  },
  {
    icon: Compass,
    title: 'Authentic Sourcing',
    desc: 'Sourced directly alongside village farming clusters across Thanjavur, Sivaganga, Tirunelveli, and Erode.',
  },
  {
    icon: PackageCheck,
    title: 'Quality-Focused Packaging',
    desc: 'Packed in protective, moisture-conscious pouches designed to preserve natural bran texture and grain fragrance.',
  },
  {
    icon: Users,
    title: 'Direct Customer Experience',
    desc: 'Transparent weight tiers, clear origin notes, cooking ratios, and attentive direct-to-home dispatch.',
  },
];

const TRUST_GUARANTEES = [
  'Regional Tamil Nadu village origin notes on every grain',
  'Sample-transparent pricing in both INR ₹ and USD $',
  'Four household pack weights: 500g, 1kg, 5kg, and 10kg',
  'Clear soaking times & water ratios for consistent cooking',
];

export default function Home() {
  usePageTitle('VAYAL | Traditional Tamil Village Heritage Rice');
  const [activeStage, setActiveStage] = useState(0);
  const homeRef = useRef(null);
  const farmingBgRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  const featuredCollection = PRODUCTS.slice(0, 4);
  const companionCollection = PRODUCTS.slice(4);

  useEffect(() => {
    if (prefersReduced || !homeRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (farmingBgRef.current) {
        gsap.fromTo(
          farmingBgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: '#village-farming',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, homeRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const currentStage = FARMING_PREVIEW_STAGES[activeStage];

  return (
    <div ref={homeRef} className="home-page">
      {/* 1. CINEMATIC HERO */}
      <Hero />

      {/* 2. BRAND INTRODUCTION */}
      <section id="brand-story" className="section brand-story grain-surface">
        <div className="container brand-story__grid">
          <motion.div
            className="brand-story__visual"
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          >
            <FarmingImage
              src={storyHarvestImg}
              alt="Tamil village farmers harvesting heirloom paddy stalks in golden morning light"
              aspectRatio="3 / 4"
              variant="editorial"
              enableTilt
              className="brand-story__photo-frame"
            />

            <div className="brand-story__3d-float">
              <Suspense fallback={null}>
                <HeritageGrainsCanvas className="brand-story__3d-canvas" />
              </Suspense>
            </div>

            <div className="brand-story__caption-card">
              <Award size={18} className="brand-story__caption-icon" />
              <div>
                <p className="brand-story__caption-title">Living Seed Stewardship</p>
                <p className="brand-story__caption-text">
                  Preserving heritage paddy cycles across Tamil Nadu river valleys.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="brand-story__content"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">மரபு விதைகளின் கதை</span> · Brand Introduction
            </span>

            <h2 className="display-heading brand-story__heading">
              Before rice became uniform and hurried, every Tamil village had its own grain.
            </h2>

            <p className="brand-story__lead">
              For centuries, farming families along the Cauvery, Thamirabarani, and Vaigai basins
              nurtured hundreds of distinct paddy varieties—each shaped by local soil, monsoon
              rhythm, and culinary tradition.
            </p>

            <p className="brand-story__body">
              VAYAL brings these treasured Tamil landraces back to modern dining tables. From
              fragrant cumin-shaped Seeraga Samba celebrated in festive feasts to hearty Mapillai
              Samba and lustrous Karuppu Kavuni, every grain is carefully sorted and lightly milled so
              its natural village character stays alive in your kitchen.
            </p>

            <div className="brand-story__stats">
              <div className="brand-story__stat">
                <strong>8</strong>
                <span>Curated Heirloom Varieties</span>
              </div>
              <div className="brand-story__stat">
                <strong>6+</strong>
                <span>Tamil Nadu Village Belts</span>
              </div>
              <div className="brand-story__stat">
                <strong>4</strong>
                <span>Household Pack Weights</span>
              </div>
            </div>

            <div className="brand-story__actions">
              <Link to="/about" className="btn btn--primary">
                <span>Read Our Full Story</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/farming" className="btn btn--outline-dark">
                <span>Explore Our Farming</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TRADITIONAL RICE COLLECTION PREVIEW */}
      <section id="rice-collection" className="section collection-section">
        <div className="container">
          <motion.div
            className="section-header"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">பாரம்பரிய அரிசி வகைகள்</span> · Collection Preview
            </span>
            <h2 className="display-heading section-header__title">
              Signature Tamil Heritage Rice
            </h2>
            <p className="section-header__desc">
              Begin with four celebrated village grains below, or step into our full 8-variety
              marketplace to compare red, black, aromatic samba, and pearl-white harvests.
            </p>
          </motion.div>

          <ProductGrid products={featuredCollection} enableFilter={false} />

          <div className="collection-companion-strip" aria-label="More heritage varieties">
            <span className="collection-companion-strip__label">Also in this season&apos;s granary:</span>
            <div className="collection-companion-strip__links">
              {companionCollection.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.slug}`}
                  className="collection-companion-pill"
                >
                  <span>{item.name}</span>
                  <small className="tamil-script">{item.tamilName}</small>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>

          <div className="collection-section__footer">
            <Link to="/products" className="btn btn--primary">
              <span>Explore All 8 Rice Varieties</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SHORT FARMING PROCESS PREVIEW */}
      <section id="village-farming" className="section farming-story">
        <div className="farming-story__bg-layer" aria-hidden="true">
          <img
            ref={farmingBgRef}
            src={farmingWideImg}
            alt=""
            className="farming-story__bg-img"
            loading="lazy"
          />
          <div className="farming-story__bg-scrim" />
        </div>

        <div className="container farming-story__inner">
          <motion.div
            className="farming-story__header-row"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="farming-story__header">
              <span className="eyebrow eyebrow--gold">
                <span className="tamil-script">கிராமத்து வேளாண்மை</span> · Farming Process Preview
              </span>
              <h2 className="display-heading display-heading--light farming-story__title">
                Rooted in patience, sun-cured in village courtyards.
              </h2>
              <p className="farming-story__subtitle">
                A concise glimpse at how traditional Tamil rice journeys from wetland bunds to your
                stove. Explore all 8 cultivation stages on our dedicated Our Farming page.
              </p>
            </div>

            <Link to="/farming" className="btn btn--gold farming-story__cta">
              <span>View Complete Farming Journey</span>
              <ArrowRight size={17} />
            </Link>
          </motion.div>

          <div className="farming-story__showcase">
            <div className="farming-story__steps" role="tablist" aria-label="Traditional farming preview stages">
              {FARMING_PREVIEW_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(idx)}
                    className={`farming-step ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="farming-step__num">{stage.step}</span>
                    <div className="farming-step__copy">
                      <span className="farming-step__tamil tamil-script">{stage.tamil}</span>
                      <h3 className="farming-step__title">{stage.title}</h3>
                      <p className="farming-step__summary">{stage.summary}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="farming-story__media-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                >
                  <FarmingImage
                    src={currentStage.image}
                    alt={currentStage.alt}
                    aspectRatio="4 / 3"
                    variant="editorial"
                    enableTilt
                    badge={`Stage ${currentStage.step}`}
                    captionTamil={currentStage.tamil}
                    captionTitle={currentStage.title}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VILLAGE HERITAGE STORY PREVIEW */}
      <section className="section village-heritage grain-surface">
        <div className="container village-heritage__grid">
          <motion.div
            className="village-heritage__copy"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">கிராமத்து வாழ்வியல்</span> · Village Heritage Preview
            </span>
            <h2 className="display-heading village-heritage__title">
              Where brass measures, palmyra mats, and banana-leaf meals meet.
            </h2>
            <p className="village-heritage__desc">
              In rural Tamil Nadu, rice is inseparable from seasonal rhythm—drying freshly cut
              paddy in sunlit earthen courtyards, measuring grain with heirloom brass <em>padi</em>{' '}
              vessels, and serving steaming harvest rice on fresh green plantain leaves.
            </p>
            <p className="village-heritage__desc">
              Our village story honours the farmers, millers, and home cooks who have kept this
              culinary knowledge alive across generations.
            </p>
            <div className="village-heritage__actions">
              <Link to="/about" className="btn btn--primary">
                <span>Discover Our Village Story</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/farming" className="btn btn--outline-dark">
                <span>Meet Our Farming Heritage</span>
              </Link>
            </div>
          </motion.div>

          <div className="village-heritage__duo">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            >
              <FarmingImage
                src={millingStorageImg}
                alt="Traditional Tamil courtyard sun-drying paddy on palmyra mats with brass grain measures"
                aspectRatio="4 / 3"
                variant="timeline"
                captionTamil="களத்து முற்றம்"
                captionTitle="Sun-Cured Granary Craft"
              />
            </motion.div>

            <motion.div
              className="village-heritage__duo-offset"
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
            >
              <FarmingImage
                src={cookedBrassImg}
                alt="Steaming heirloom Tamil Nadu rice in hammered brass uruli on green banana leaf"
                aspectRatio="4 / 3"
                variant="timeline"
                captionTamil="வாழை இலை விருந்து"
                captionTitle="From Harvest to Dining Leaf"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TRUST & QUALITY SECTIONS */}
      <section className="section why-choose">
        <div className="container">
          <motion.div
            className="section-header"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">நம்பிக்கையின் அடித்தளம்</span> · Trust &amp; Quality
            </span>
            <h2 className="display-heading section-header__title">
              Crafted with Village Integrity
            </h2>
            <p className="section-header__desc">
              Every pack reflects careful selection, regional authenticity, and respect for both
              farmer and household.
            </p>
          </motion.div>

          <div className="why-choose__grid">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="why-card"
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                >
                  <div className="why-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                  <h3 className="why-card__title">{item.title}</h3>
                  <p className="why-card__desc">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="trust-banner">
            <div className="trust-banner__head">
              <span className="eyebrow">Household Assurance</span>
              <h3>Transparent Pantry Standards</h3>
            </div>
            <ul className="trust-banner__list">
              {TRUST_GUARANTEES.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. STRONG CALL-TO-ACTION LINKING TO OUR FARMING */}
      <section className="section harvest-cta">
        <div className="container harvest-cta__card">
          <div>
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">வயல் முதல் வீடு வரை</span> · Our Farming Story
            </span>
            <h2 className="display-heading display-heading--light harvest-cta__title">
              Walk through all 8 stages of traditional Tamil rice cultivation.
            </h2>
            <p className="harvest-cta__desc">
              From soil preparation and heirloom seed selection to courtyard sun-drying and village
              packing—explore how heritage grains are grown and cared for.
            </p>
          </div>
          <div className="harvest-cta__actions">
            <Link to="/farming" className="btn btn--gold">
              <span>Explore Our Farming</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/products" className="btn btn--outline-light">
              <span>Shop Rice Collection</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
