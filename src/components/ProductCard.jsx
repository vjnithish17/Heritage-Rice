import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, ShoppingBag } from 'lucide-react';
import { getStartingPriceInr } from '../data/products';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const { format } = useCurrency();
  const { addItem } = useCart();
  const prefersReduced = useReducedMotionPref();
  const [justAdded, setJustAdded] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  const startingPriceInr = getStartingPriceInr(product);
  const defaultWeight = product.weights[1] || product.weights[0]; // 1kg default quick-add

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const sourceRect = e.currentTarget.getBoundingClientRect();
    addItem(product, defaultWeight, 1, { openDrawer: true, sourceRect });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.article
      className="product-card-wrap"
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.32), ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="product-card"
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReduced ? undefined : { scale: 1.018, y: -6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <span className="product-card__border-glow" aria-hidden="true" />

        <Link to={`/products/${product.slug}`} className="product-card__media">
          <img
            src={product.primaryImage}
            alt={`${product.name} (${product.tamilName}) traditional Tamil Nadu rice`}
            loading="lazy"
            className="product-card__img"
          />
          <span className="product-card__badge">{product.badge}</span>
        </Link>

        <div className="product-card__body">
          <div className="product-card__head">
            <div>
              <p className="product-card__tamil tamil-script">{product.tamilName}</p>
              <h3 className="product-card__title">
                <Link to={`/products/${product.slug}`}>{product.name}</Link>
              </h3>
            </div>
            <div className="product-card__price-col">
              <span className="product-card__from">From</span>
              <span className="product-card__price">{format(startingPriceInr)}</span>
            </div>
          </div>

          <p className="product-card__desc">{product.shortDescription}</p>

          <div className="product-card__weights" aria-label="Available pack weights">
            {product.weights.map((w) => (
              <span key={w.label} className="product-card__weight-chip">
                {w.label}
              </span>
            ))}
          </div>

          <div className="product-card__actions">
            <Link to={`/products/${product.slug}`} className="btn btn--primary product-card__details-btn">
              <span>View Details</span>
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`product-card__quick-btn ${justAdded ? 'is-added' : ''}`}
              aria-label={`Quick add ${product.name} ${defaultWeight.label} to cart`}
              title={`Add ${defaultWeight.label} pack`}
            >
              {justAdded ? <Check size={17} /> : <ShoppingBag size={17} />}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

