import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Droplets,
  PackageCheck,
  Sprout,
  SunMedium,
  Utensils,
} from 'lucide-react';
import FarmingImage from '../components/FarmingImage';
import { PRODUCTS } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { usePageTitle } from '../hooks/usePageTitle';
import { EDITORIAL_EASE, fadeInUp } from '../animations/variants';

import farmingWideImg from '../assets/images/village-farming-wide.jpg';
import heroVillageImg from '../assets/images/hero-paddy-village.jpg';
import storyHarvestImg from '../assets/images/village-story-harvest.jpg';
import millingStorageImg from '../assets/images/rice-milling-storage.jpg';
import cookedBrassImg from '../assets/images/rice-cooked-brass.jpg';
import sigappuImg from '../assets/images/rice-sigappu-arisi.jpg';
import mapillaiImg from '../assets/images/rice-mapillai-samba.jpg';
import kattuyanamImg from '../assets/images/rice-kattuyanam.jpg';
import kichiliImg from '../assets/images/rice-kichili-samba.jpg';
import './OurFarming.css';

gsap.registerPlugin(ScrollTrigger);

const FARMING_TIMELINE = [
  {
    step: '01',
    id: 'soil-preparation',
    title: 'Soil Preparation',
    tamil: 'நிலம் பண்படுத்துதல்',
    subtitle: 'Traditional field conditioning & bunding',
    body: 'Before sowing begins, village wetlands are shaped with low earthen bunds (varappu) to hold seasonal rainwater and river canal flows evenly. Traditional land preparation works green leaf matter and natural silt into the topsoil so moisture and nutrients settle gently across the plot.',
    note: 'Traditional wetland stewardship practised across river deltas.',
    image: farmingWideImg,
    alt: 'Flooded Tamil Nadu paddy fields divided by narrow earthen bund pathways and coconut palms',
  },
  {
    step: '02',
    id: 'seed-selection',
    title: 'Seed Selection',
    tamil: 'மரபு விதைத் தேர்வு',
    subtitle: 'Preserving region-adapted heritage seed',
    body: 'Experienced seed keepers set aside plump, mature paddy panicles from healthy harvests—maintaining pure strains of Mapillai Samba, Karuppu Kavuni, Kattuyanam, and Seeraga Samba suited to local soil salinity, flood depth, and monsoon timing.',
    note: 'Careful seed separation prevents cross-mixing across heirloom varieties.',
    image: kattuyanamImg,
    alt: 'Traditional elongated heritage rice grains in a woven palmyra basket with wooden measure',
  },
  {
    step: '03',
    id: 'sowing-planting',
    title: 'Sowing & Planting',
    tamil: 'நாற்றங்கால் மற்றும் நடவு',
    subtitle: 'Nursery raising & careful transplanting',
    body: 'Depending on the variety and seasonal rainfall, seeds are either broadcast directly into prepared fields or nurtured first in shallow nursery beds before young seedlings are transplanted by hand with measured spacing for sunlight and airflow.',
    note: 'Proper spacing supports sturdy root systems and tall heritage stalks.',
    image: mapillaiImg,
    alt: 'Bold traditional red samba grains beside fresh green paddy leaves',
  },
  {
    step: '04',
    id: 'growing-caring',
    title: 'Growing & Caring',
    tamil: 'பயிர் வளர்ப்பும் நீர் மேலாண்மையும்',
    subtitle: 'Balanced water & attentive field watch',
    body: 'Long-duration samba crops take between 130 and 175 days to mature. Through shifting monsoon clouds and warm delta winds, growers regulate standing water levels, clear competing weeds manually, and monitor flowering panicles as grains fill.',
    note: 'Patience over seasonal cycles shapes each grain’s natural density and aroma.',
    image: heroVillageImg,
    alt: 'Expansive green Tamil village paddy fields catching warm golden morning sunbeams',
  },
  {
    step: '05',
    id: 'harvesting',
    title: 'Harvesting',
    tamil: 'அறுவடைத் திருவிழா',
    subtitle: 'Timely cutting at golden grain maturity',
    body: 'Once stalks turn warm gold and panicles bow with ripe kernels, harvesting crews cut the paddy at peak maturity—traditionally by hand in smaller heritage plots where tall stalks lodge unevenly—keeping each variety separate from neighbouring fields.',
    note: 'Harvest timing protects kernel integrity during later milling.',
    image: storyHarvestImg,
    alt: 'Tamil village farmers hand-harvesting ripe paddy stalks in soft morning light',
  },
  {
    step: '06',
    id: 'drying-processing',
    title: 'Drying & Processing',
    tamil: 'களத்து உலர்த்தல் மற்றும் அரிசி ஆலை',
    subtitle: 'Sun-curing & gentle hulling methods',
    body: 'Freshly threshed paddy is traditionally spread on clean courtyards or woven palmyra mats to sun-dry evenly before resting. Single-hull or lightly milled processing removes the outer husk while retaining natural red, black, or ivory bran character.',
    note: 'Processing level varies by variety—from unpolished red/black grains to delicately milled samba.',
    image: millingStorageImg,
    alt: 'Harvested paddy sun-drying on woven palm mats alongside terracotta vessels and brass measures',
  },
  {
    step: '07',
    id: 'quality-selection',
    title: 'Quality Selection',
    tamil: 'தரப் பிரிப்பும் தூய்மை சோதனையும்',
    subtitle: 'Winnowing, gravity grading & visual checks',
    body: 'Before packing, milled batches undergo traditional winnowing alongside modern destoning and gravity sorting to separate chaff, broken tips, and foreign stones—ensuring uniform grain size, clean fragrance, and dependable cooking behaviour.',
    note: 'Each batch is checked for moisture balance and visual uniformity.',
    image: sigappuImg,
    alt: 'Sorted unpolished Sigappu Arisi red rice grains in a dark wooden bowl with dried paddy stalks',
  },
  {
    step: '08',
    id: 'packaging-delivery',
    title: 'Packaging & Delivery',
    tamil: 'பாதுகாப்பான பொதியிடல்',
    subtitle: 'From village granary to your family kitchen',
    body: 'Selected rice lots are portioned into 500g tasting packs up to 10kg family sacks using protective, moisture-conscious pouches designed to guard natural grain aroma during transit—arriving ready for your soaking bowl and family stove.',
    note: 'Prepared in small batches to keep pantry stock fresh.',
    image: kichiliImg,
    alt: 'Cleanly graded Kichili Samba heirloom rice grains ready for household packing',
  },
];

const FEATURED_FARMING_VARIETIES = [
  'mapillai-samba',
  'karuppu-kavuni',
  'sigappu-arisi',
  'kattuyanam',
  'seeraga-samba',
  'thooyamalli',
];

const FARM_TO_HOME_STEPS = [
  {
    icon: Sprout,
    label: 'Village Field',
    desc: 'Grown across Tamil Nadu’s seasonal samba and monsoon belts.',
  },
  {
    icon: SunMedium,
    label: 'Courtyard Drying',
    desc: 'Sun-cured and carefully hulled to preserve grain character.',
  },
  {
    icon: PackageCheck,
    label: 'Sorted & Packed',
    desc: 'Cleaned, weighed, and sealed in protective family pouches.',
  },
  {
    icon: Utensils,
    label: 'Family Table',
    desc: 'Steamed fresh for puttu, biriyani, sadam, and festive feasts.',
  },
];

export default function OurFarming() {
  usePageTitle('Our Farming | VAYAL');
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const prefersReduced = useReducedMotionPref();
  const { format } = useCurrency();

  const showcaseVarieties = FEATURED_FARMING_VARIETIES.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  useEffect(() => {
    if (prefersReduced || !pageRef.current || !heroBgRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroBgRef.current,
        { yPercent: 0, scale: 1.04 },
        {
          yPercent: 18,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.farming-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const scrollToPhilosophy = () => {
    const el = document.getElementById('farming-philosophy');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div ref={pageRef} className="farming-page">
      {/* SECTION 1 – FARMING HERO */}
      <section className="farming-hero" aria-label="Traditional Tamil Nadu Farming">
        <div ref={heroBgRef} className="farming-hero__bg">
          <img
            src={farmingWideImg}
            alt="Lush green Tamil Nadu paddy fields with earthen bund pathways, coconut trees, and morning light"
            className="farming-hero__img"
          />
        </div>
        <div className="farming-hero__scrim" aria-hidden="true" />

        <div className="container farming-hero__content">
          <motion.div
            className="farming-hero__text"
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">தமிழ் வேளாண் மரபு</span> · Our Farming Heritage
            </span>
            <h1 className="display-heading display-heading--light farming-hero__title">
              Rooted in Tradition, Grown with Care
            </h1>
            <p className="farming-hero__subtitle">
              Every grain carries the story of our soil, our farmers, and generations of traditional
              farming wisdom.
            </p>
            <div className="farming-hero__actions">
              <a href="#farming-journey" className="btn btn--gold">
                <span>Follow the 8-Stage Journey</span>
                <ArrowRight size={17} />
              </a>
              <Link to="/products" className="btn btn--outline-light">
                <span>Explore Rice Collection</span>
              </Link>
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={scrollToPhilosophy}
          className="farming-hero__scroll"
          aria-label="Scroll to Our Farming Philosophy"
        >
          <span>Scroll to explore</span>
          <span className="farming-hero__scroll-circle">
            <ArrowDown size={14} />
          </span>
        </button>
      </section>

      {/* SECTION 2 – OUR FARMING PHILOSOPHY */}
      <section id="farming-philosophy" className="section farming-philosophy grain-surface">
        <div className="container farming-philosophy__grid">
          <motion.div
            className="farming-philosophy__media"
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          >
            <FarmingImage
              src={heroVillageImg}
              alt="Golden morning sunlight across traditional Tamil Nadu village paddy fields and coconut palms"
              aspectRatio="4 / 3"
              variant="editorial"
              enableTilt
              badge="Living Heritage"
              captionTamil="மண்ணும் விதையும்"
              captionTitle="Respecting Seasonal Rhythm Over Speed"
            />
          </motion.div>

          <motion.div
            className="farming-philosophy__copy"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">வேளாண் தத்துவம்</span> · Our Farming Philosophy
            </span>
            <h2 className="display-heading farming-philosophy__heading">
              Why preserving traditional rice varieties matters for soil, culture, and kitchen.
            </h2>
            <p className="farming-philosophy__lead">
              Unlike fast-yielding commercial hybrids bred solely for volume, traditional Tamil Nadu
              landraces evolved over centuries alongside local monsoons, river silts, and regional
              cooking customs.
            </p>
            <p>
              Tall varieties such as Kattuyanam and Mapillai Samba naturally withstand seasonal water
              fluctuations, while aromatic samba grains like Seeraga Samba and Kichili Samba mature
              slowly to develop delicate culinary fragrance. Preserving demand for these grains helps
              keep living heirloom seed lines active in village granaries rather than forgotten.
            </p>
            <div className="farming-philosophy__pillars">
              <div>
                <Droplets size={18} />
                <span>Monsoon &amp; river-delta adapted seed diversity</span>
              </div>
              <div>
                <Compass size={18} />
                <span>Distinct regional varieties matched to Tamil culinary craft</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 – THE COMPLETE FARMING JOURNEY */}
      <section id="farming-journey" className="section farming-journey">
        <div className="container">
          <motion.div
            className="section-header"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">விதை முதல் சமையல் வரை</span> · 8 Stages of Cultivation
            </span>
            <h2 className="display-heading section-header__title">
              The Complete Traditional Farming Journey
            </h2>
            <p className="section-header__desc">
              An editorial look at how traditional Tamil rice moves through soil, water, sun, and
              careful sorting—from wetland preparation to protective pantry pouches.
            </p>
          </motion.div>

          <div className="farming-timeline">
            <div className="farming-timeline__spine" aria-hidden="true" />

            {FARMING_TIMELINE.map((stage, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={stage.id}
                  className={`timeline-item ${isReversed ? 'is-reversed' : ''}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
                >
                  <div className="timeline-item__marker" aria-hidden="true">
                    <span>{stage.step}</span>
                  </div>

                  <div className="timeline-item__media">
                    <FarmingImage
                      src={stage.image}
                      alt={stage.alt}
                      aspectRatio="4 / 3"
                      variant="timeline"
                      badge={`Stage ${stage.step}`}
                    />
                  </div>

                  <div className="timeline-item__content">
                    <p className="timeline-item__tamil tamil-script">{stage.tamil}</p>
                    <h3 className="display-heading timeline-item__title">{stage.title}</h3>
                    <p className="timeline-item__subtitle">{stage.subtitle}</p>
                    <p className="timeline-item__body">{stage.body}</p>
                    <p className="timeline-item__note">{stage.note}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 – OUR FARMERS */}
      <section className="section our-farmers">
        <div className="container our-farmers__grid">
          <motion.div
            className="our-farmers__story"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">நமது உழவர்கள்</span> · Custodians of the Grain
            </span>
            <h2 className="display-heading display-heading--light our-farmers__title">
              Hands that read the sky, the water, and the ripening stalk.
            </h2>
            <p className="our-farmers__lead">
              Behind every traditional Tamil rice variety stands generational knowledge—knowing when
              to open field bunds, how to tell grain maturity by touch, and how long paddy should
              rest under courtyard sunlight.
            </p>
            <p className="our-farmers__body">
              Working alongside small village farming collectives across Thanjavur, Sivaganga,
              Tirunelveli, and Erode helps keep these regional agricultural skills economically
              meaningful for rural households. When families choose heritage grains, village
              growers gain steady reasons to plant traditional seeds season after season.
            </p>

            <blockquote className="our-farmers__quote">
              “A good paddy grain remembers the patience of its field—never hurried, always
              grateful to the sun and rain.”
              <footer>— Traditional Tamil agrarian proverb</footer>
            </blockquote>
          </motion.div>

          <div className="our-farmers__gallery">
            <motion.div
              className="our-farmers__primary-photo"
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            >
              <FarmingImage
                src={storyHarvestImg}
                alt="Tamil village farmers harvesting mature paddy stalks together in morning sunlight"
                aspectRatio="3 / 4"
                variant="editorial"
                enableTilt
                captionTamil="உழவர் பெருமை"
                captionTitle="Generational Harvest Craft"
              />
            </motion.div>

            <motion.div
              className="our-farmers__secondary-photo"
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
            >
              <FarmingImage
                src={millingStorageImg}
                alt="Traditional Tamil village courtyard sun-drying paddy with terracotta vessels and brass measures"
                aspectRatio="4 / 3"
                variant="timeline"
                captionTamil="களத்து வேலை"
                captionTitle="Courtyard Sun-Drying & Brass Measures"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – PRESERVING TRADITIONAL RICE */}
      <section className="section preserving-rice grain-surface">
        <div className="container">
          <motion.div
            className="section-header"
            variants={fadeInUp}
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow">
              <span className="tamil-script">பாரம்பரிய நெல் வகைகள்</span> · Preserving Traditional Rice
            </span>
            <h2 className="display-heading section-header__title">
              Signature Landraces From Tamil Villages
            </h2>
            <p className="section-header__desc">
              Select any traditional rice variety below to explore its regional origin, cooking
              ratios, and available pack weights.
            </p>
          </motion.div>

          <div className="preserving-grid">
            {showcaseVarieties.map((rice, idx) => (
              <motion.div
                key={rice.id}
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              >
                <Link to={`/products/${rice.slug}`} className="preserving-card">
                  <div className="farming-image-wrapper preserving-card__media">
                    <img
                      src={rice.primaryImage}
                      alt={`${rice.name} (${rice.tamilName}) traditional rice`}
                      loading="lazy"
                      className="farming-image-wrapper__img"
                    />
                    <span className="preserving-card__badge">{rice.category}</span>
                  </div>

                  <div className="preserving-card__body">
                    <div className="preserving-card__top">
                      <div>
                        <p className="preserving-card__tamil tamil-script">{rice.tamilName}</p>
                        <h3 className="preserving-card__title">{rice.name}</h3>
                      </div>
                      <span className="preserving-card__price">
                        From {format(Math.min(...rice.weights.map((w) => w.priceInr)))}
                      </span>
                    </div>
                    <p className="preserving-card__desc">{rice.shortDescription}</p>
                    <span className="preserving-card__link">
                      <span>Explore Variety Details</span>
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 – FARM TO HOME */}
      <section className="section farm-to-home">
        <div className="container">
          <div className="farm-to-home__layout">
            <motion.div
              className="farm-to-home__media"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            >
              <FarmingImage
                src={cookedBrassImg}
                alt="Freshly steamed Tamil heritage rice served in a hammered brass vessel on a green banana leaf"
                aspectRatio="4 / 3"
                variant="editorial"
                enableTilt
                badge="Farm to Table"
                captionTamil="வயல் முதல் வீடு வரை"
                captionTitle="Authentic Aroma Ready for Your Dining Leaf"
              />
            </motion.div>

            <motion.div
              className="farm-to-home__copy"
              variants={fadeInUp}
              initial={prefersReduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <span className="eyebrow">Connected Journey</span>
              <h2 className="display-heading farm-to-home__title">
                From Quiet Paddy Bunds to Warm Family Meals
              </h2>
              <p className="farm-to-home__desc">
                Every stage—patient field growth, gentle drying, careful sorting, and protective
                packaging—works toward a single moment: lifting the lid on fragrant, flavourful rice
                at home.
              </p>

              <div className="farm-to-home__flow">
                {FARM_TO_HOME_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="farm-flow-step">
                      <div className="farm-flow-step__icon">
                        <Icon size={18} />
                      </div>
                      <div>
                        <span className="farm-flow-step__idx">0{idx + 1}</span>
                        <h4>{item.label}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – FINAL CALL TO ACTION */}
      <section className="section farming-cta">
        <div className="container">
          <motion.div
            className="farming-cta__card"
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">மரபு அரிசியை சுவைக்க</span> · Harvest Collection
            </span>
            <h2 className="display-heading display-heading--light farming-cta__title">
              Experience the Heritage of Traditional Rice
            </h2>
            <p className="farming-cta__desc">
              Explore all 8 traditional Tamil Nadu rice varieties in convenient 500g, 1kg, 5kg, and
              10kg packs.
            </p>
            <Link to="/products" className="btn btn--gold">
              <span>Explore Our Rice Collection</span>
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

