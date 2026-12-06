import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import CurrencySwitcher from '../components/CurrencySwitcher';
import { usePageTitle } from '../hooks/usePageTitle';
import { EDITORIAL_EASE } from '../animations/variants';
import './Cart.css';

export default function Cart() {
  usePageTitle('Shopping Cart | VAYAL');
  const {
    items,
    subtotalInr,
    shippingInr,
    totalInr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const { format, exchangeNote } = useCurrency();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [orderPlaced, setOrderPlaced] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDemoCheckout = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderRef = `VYL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      orderRef,
      customer: formData.fullName,
      totalDisplay: format(totalInr),
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
    clearCart({ silent: true });
  };

  if (orderPlaced) {
    return (
      <section className="section cart-page grain-surface">
        <div className="container">
          <motion.div
            className="cart-confirmation"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          >
            <div className="cart-confirmation__icon">
              <CheckCircle2 size={42} />
            </div>
            <span className="eyebrow">Demo Order Recorded</span>
            <h1 className="display-heading">Nandri, {orderPlaced.customer}!</h1>
            <p className="cart-confirmation__ref">
              Reference ID: <strong>{orderPlaced.orderRef}</strong>
            </p>
            <p className="cart-confirmation__text">
              Your demonstration harvest order ({orderPlaced.itemCount} packs ·{' '}
              <strong>{orderPlaced.totalDisplay}</strong>) has been simulated in this frontend-only
              storefront. No real payment or backend dispatch was processed.
            </p>
            <div className="cart-confirmation__actions">
              <Link to="/products" className="btn btn--primary">
                Continue Exploring Rice
              </Link>
              <Link to="/" className="btn btn--outline-dark">
                Return Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="section cart-page grain-surface">
      <div className="container">
        <div className="cart-header">
          <div>
            <span className="eyebrow">Harvest Basket &amp; Demo Checkout</span>
            <h1 className="display-heading cart-header__title">Your Rice Selection</h1>
          </div>
          <CurrencySwitcher variant="dark" showNote />
        </div>

        {items.length === 0 ? (
          <div className="cart-empty-card">
            <ShoppingBag size={36} strokeWidth={1.5} />
            <h2>Your basket is currently empty</h2>
            <p>
              Browse our Tamil Nadu heirloom rice collection and choose your preferred pack weights
              (500g, 1kg, 5kg, or 10kg).
            </p>
            <Link to="/products" className="btn btn--primary">
              Browse Rice Collections
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* LEFT: CART ITEMS */}
            <div className="cart-items-panel">
              <ul className="cart-list">
                <AnimatePresence initial={false} mode="popLayout">
                  {items.map((item) => (
                    <motion.li
                      layout
                      key={item.key}
                      className="cart-item"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 14, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Link to={`/products/${item.slug}`} className="cart-item__img-wrap">
                        <img src={item.image} alt={item.name} />
                      </Link>

                      <div className="cart-item__details">
                        <p className="cart-item__tamil tamil-script">{item.tamilName}</p>
                        <Link to={`/products/${item.slug}`} className="cart-item__name">
                          {item.name}
                        </Link>
                        <p className="cart-item__meta">
                          Pack: <strong>{item.weight}</strong> · Unit: {format(item.unitPriceInr)}
                        </p>
                      </div>

                      <div className="cart-item__qty">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={15} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <div className="cart-item__right">
                        <span className="cart-item__line-total">
                          {format(item.unitPriceInr * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="cart-item__remove"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={16} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="cart-items-panel__footer">
                <Link to="/products" className="btn btn--outline-dark">
                  <ArrowLeft size={16} />
                  <span>Add More Rice Varieties</span>
                </Link>
                <button type="button" onClick={() => clearCart()} className="cart-clear-btn">
                  Clear Basket
                </button>
              </div>
            </div>

            {/* RIGHT: SUMMARY & DEMO CHECKOUT */}
            <aside className="cart-checkout-panel">
              <div className="cart-summary-card">
                <h2 className="cart-summary-card__title">Order Summary</h2>
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>{format(subtotalInr)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Village Dispatch</span>
                  <span>{shippingInr === 0 ? 'Complimentary' : format(shippingInr)}</span>
                </div>
                <div className="cart-summary-row cart-summary-total">
                  <span>Total</span>
                  <span>{format(totalInr)}</span>
                </div>
                <p className="cart-summary-note">
                  Sample storefront prices · {exchangeNote}
                </p>
              </div>

              <form onSubmit={handleDemoCheckout} className="cart-checkout-form">
                <h3>Demo Delivery Details</h3>
                <p className="cart-checkout-disclaimer">
                  Frontend demo checkout only — no real payments or external orders are submitted.
                </p>

                <div className="cart-form-grid">
                  <label>
                    <span>Full Name</span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Aravindhan Natarajan"
                    />
                  </label>
                  <label>
                    <span>Email Address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </label>
                  <label>
                    <span>Phone Number</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98400 00000"
                    />
                  </label>
                  <label>
                    <span>City / Town</span>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Chennai / Madurai / Thanjavur"
                    />
                  </label>
                  <label className="cart-form-full">
                    <span>Street Address</span>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House No., Street, Landmark"
                    />
                  </label>
                  <label>
                    <span>Postal / PIN Code</span>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="600001"
                    />
                  </label>
                  <label>
                    <span>Kitchen Note (Optional)</span>
                    <input
                      type="text"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Delivery preference"
                    />
                  </label>
                </div>

                <button type="submit" className="btn btn--primary cart-submit-btn">
                  Place Demo Order ({format(totalInr)})
                </button>
              </form>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

