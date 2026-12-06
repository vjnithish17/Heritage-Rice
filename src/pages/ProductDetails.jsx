import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Clock,
  Droplets,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { usePageTitle } from '../hooks/usePageTitle';
import { EDITORIAL_EASE } from '../animations/variants';
import './ProductDetails.css';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  usePageTitle(product ? `${product.name} | VAYAL` : 'Variety Not Found | VAYAL');
  const { format, exchangeNote } = useCurrency();
  const { addItem } = useCart();

  const [selectedWeightIdx, setSelectedWeightIdx] = useState(1); // default 1kg
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('characteristics');
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedWeightIdx(1);
    setSelectedImageIdx(0);
    setQuantity(1);
    setActiveTab('characteristics');
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <section className="section product-not-found">
        <div className="container product-not-found__inner">
          <span className="eyebrow">Variety Not Found</span>
          <h1 className="display-heading">We couldn&apos;t locate that grain.</h1>
          <p>Explore our full Tamil village rice collection to discover available varieties.</p>
          <Link to="/products" className="btn btn--primary">
            Back to Rice Collections
          </Link>
        </div>
      </section>
    );
  }

  const selectedWeight = product.weights[selectedWeightIdx] || product.weights[0];
  const currentImage = product.gallery[selectedImageIdx] || product.gallery[0];
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleImagePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToCart = (e) => {
    const sourceRect = e?.currentTarget?.getBoundingClientRect?.() || null;
    addItem(product, selectedWeight, quantity, { openDrawer: true, sourceRect });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(product, selectedWeight, quantity, { openDrawer: false });
    navigate('/cart');
  };

  return (
    <div className="product-details-page grain-surface">
      <div className="container">
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Rice Collections</Link>
          <span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pd-main">
          {/* LEFT: GALLERY & INTERACTIVE ZOOM */}
          <div className="pd-gallery">
            <div
              className={`pd-gallery__stage ${isZooming ? 'is-zooming' : ''}`}
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleImagePointerMove}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="pd-gallery__main-img"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  }}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                />
              </AnimatePresence>

              <span className="pd-gallery__zoom-hint">
                <ZoomIn size={14} />
                <span>Hover to inspect grain texture</span>
              </span>
            </div>

            <div className="pd-gallery__thumbs" role="list" aria-label="Product gallery thumbnails">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${img.alt}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`pd-gallery__thumb ${idx === selectedImageIdx ? 'is-active' : ''}`}
                  aria-label={`View image ${idx + 1}: ${img.alt}`}
                  aria-pressed={idx === selectedImageIdx}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO & PURCHASE CONTROLS */}
          <div className="pd-info">
            <div className="pd-info__meta-row">
              <span className="pd-badge">{product.category}</span>
              <span className="pd-origin">
                <MapPin size={14} />
                {product.origin}
              </span>
            </div>

            <p className="pd-tamil tamil-script">{product.tamilName}</p>
            <h1 className="display-heading pd-title">{product.name}</h1>
            <p className="pd-english-label">{product.englishLabel}</p>

            <div className="pd-price-box">
              <motion.span
                key={`${selectedWeight.label}-${selectedWeight.priceInr}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="pd-price"
              >
                {format(selectedWeight.priceInr * quantity)}
              </motion.span>
              <span className="pd-price-unit">
                {quantity > 1
                  ? `${format(selectedWeight.priceInr)} per ${selectedWeight.label} pack`
                  : `for ${selectedWeight.label} pack`}
              </span>
            </div>

            <p className="pd-description">{product.description}</p>

            {/* ANIMATED WEIGHT SELECTOR */}
            <div className="pd-control-group">
              <div className="pd-control-label">
                <span>Select Pack Weight</span>
                <span className="pd-harvest-cycle">{product.harvestCycle}</span>
              </div>

              <div className="pd-weights" role="radiogroup" aria-label="Pack weight options">
                {product.weights.map((weight, idx) => {
                  const active = idx === selectedWeightIdx;
                  return (
                    <button
                      key={weight.label}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedWeightIdx(idx)}
                      className={`pd-weight-btn ${active ? 'is-active' : ''}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-weight-pill"
                          className="pd-weight-btn__bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="pd-weight-btn__text">
                        <strong>{weight.label}</strong>
                        <small>{format(weight.priceInr)}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* QUANTITY & ACTION BUTTONS */}
            <div className="pd-purchase-row">
              <div className="pd-qty" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn btn--primary pd-add-btn"
              >
                {addedFeedback ? <Check size={18} /> : <ShoppingBag size={18} />}
                <span>{addedFeedback ? 'Added to Basket' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn btn--terracotta pd-buy-btn"
              >
                <Sparkles size={17} />
                <span>Buy Now</span>
              </button>
            </div>

            <p className="pd-sample-note">
              Sample storefront pricing until client confirms harvest rates · {exchangeNote}
            </p>

            {/* GRAIN PROFILE QUICK SPECS */}
            <dl className="pd-profile-grid">
              <div>
                <dt>Grain Type</dt>
                <dd>{product.grainProfile.grainType}</dd>
              </div>
              <div>
                <dt>Aroma Profile</dt>
                <dd>{product.grainProfile.aroma}</dd>
              </div>
              <div>
                <dt>Cooked Texture</dt>
                <dd>{product.grainProfile.texture}</dd>
              </div>
              <div>
                <dt>Traditional Uses</dt>
                <dd>{product.grainProfile.culinaryUses}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* DETAILS TABS: CHARACTERISTICS / NUTRITION / COOKING */}
        <section className="pd-tabs-section" aria-label="Grain specifications and cooking guide">
          <div className="pd-tabs-nav" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'characteristics'}
              className={`pd-tab-btn ${activeTab === 'characteristics' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('characteristics')}
            >
              Rice Characteristics
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'nutrition'}
              className={`pd-tab-btn ${activeTab === 'nutrition' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('nutrition')}
            >
              Nutritional Information
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cooking'}
              className={`pd-tab-btn ${activeTab === 'cooking' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('cooking')}
            >
              Cooking Instructions
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'characteristics' && (
              <motion.div
                key="characteristics"
                className="pd-tab-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="pd-tab-two-col">
                  <div>
                    <h2 className="pd-tab-heading">Origin &amp; Heritage Traits</h2>
                    <p className="pd-tab-sub">
                      Cultivated in <strong>{product.origin}</strong> ({product.harvestCycle}).
                    </p>
                    <ul className="pd-char-list">
                      {product.characteristics.map((item) => (
                        <li key={item}>
                          <Check size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pd-origin-card">
                    <span className="eyebrow">Culinary Pairing</span>
                    <h3>Best Enjoyed With</h3>
                    <p>{product.grainProfile.culinaryUses}</p>
                    <p className="pd-origin-card__note">
                      Each batch is gravity-cleaned and packed in breathable food-safe kraft pouches
                      to maintain its natural village grain aroma.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'nutrition' && (
              <motion.div
                key="nutrition"
                className="pd-tab-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="pd-tab-heading">Nutritional Composition</h2>
                <p className="pd-tab-sub">{product.nutritionPer100g.note}</p>
                <div className="pd-nutrition-grid">
                  <div className="pd-nutri-cell">
                    <span>Energy</span>
                    <strong>{product.nutritionPer100g.energy}</strong>
                  </div>
                  <div className="pd-nutri-cell">
                    <span>Carbohydrates</span>
                    <strong>{product.nutritionPer100g.carbohydrates}</strong>
                  </div>
                  <div className="pd-nutri-cell">
                    <span>Protein</span>
                    <strong>{product.nutritionPer100g.protein}</strong>
                  </div>
                  <div className="pd-nutri-cell">
                    <span>Dietary Fiber</span>
                    <strong>{product.nutritionPer100g.dietaryFiber}</strong>
                  </div>
                  <div className="pd-nutri-cell">
                    <span>Total Fat</span>
                    <strong>{product.nutritionPer100g.fat}</strong>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'cooking' && (
              <motion.div
                key="cooking"
                className="pd-tab-panel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="pd-tab-heading">Traditional Village Preparation</h2>
                <div className="pd-cooking-cards">
                  <div className="pd-cooking-stat">
                    <Clock size={20} />
                    <div>
                      <span>Soaking Time</span>
                      <strong>{product.cookingInstructions.soakingTime}</strong>
                    </div>
                  </div>
                  <div className="pd-cooking-stat">
                    <Droplets size={20} />
                    <div>
                      <span>Water Ratio</span>
                      <strong>{product.cookingInstructions.waterRatio}</strong>
                    </div>
                  </div>
                  <div className="pd-cooking-stat pd-cooking-stat--wide">
                    <ChefHat size={20} />
                    <div>
                      <span>Cooking Method</span>
                      <p>{product.cookingInstructions.method}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* RELATED VARIETIES */}
        <section className="pd-related">
          <div className="pd-related__header">
            <div>
              <span className="eyebrow">Explore More Grains</span>
              <h2 className="display-heading pd-related__title">Companion Village Varieties</h2>
            </div>
            <Link to="/products" className="btn btn--outline-dark">
              <ArrowLeft size={16} />
              <span>All Rice Varieties</span>
            </Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

