import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalInr,
    shippingInr,
    totalInr,
    freeShippingThresholdInr,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  const { format, exchangeNote } = useCurrency();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  const remainingForFreeShipping = Math.max(0, freeShippingThresholdInr - subtotalInr);
  const progressPct = Math.min(100, (subtotalInr / freeShippingThresholdInr) * 100);

  const handleCheckout = () => {
    closeDrawer();
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            className="cart-drawer__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
          />
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="cart-drawer__header">
              <div>
                <h2 className="cart-drawer__title">Your Harvest Basket</h2>
                <p className="cart-drawer__subtitle">
                  {itemCount} {itemCount === 1 ? 'pack' : 'packs'} selected
                </p>
              </div>
              <button
                type="button"
                className="cart-drawer__close"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
              >
                <X size={20} />
              </button>
            </div>

            {items.length > 0 && (
              <div className="cart-drawer__shipping-bar">
                <p>
                  {remainingForFreeShipping === 0
                    ? 'Complimentary village dispatch unlocked'
                    : `Add ${format(remainingForFreeShipping)} more for complimentary village dispatch`}
                </p>
                <div className="cart-drawer__track">
                  <span style={{ width: `${progressPct}%` }} />
                </div>
              </div>
            )}

            <div className="cart-drawer__body">
              {items.length === 0 ? (
                <div className="cart-drawer__empty">
                  <div className="cart-drawer__empty-icon">
                    <ShoppingBag size={30} strokeWidth={1.5} />
                  </div>
                  <h3>Your basket is empty</h3>
                  <p>
                    Explore our heritage Tamil Nadu rice varieties — from nutty Mapillai Samba to
                    fragrant Seeraga Samba.
                  </p>
                  <Link
                    to="/products"
                    className="btn btn--primary"
                    onClick={closeDrawer}
                  >
                    Explore Rice Collection
                  </Link>
                </div>
              ) : (
                <ul className="cart-drawer__list">
                  <AnimatePresence initial={false} mode="popLayout">
                    {items.map((item) => (
                      <motion.li
                        layout
                        key={item.key}
                        className="cart-drawer__item"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 14, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                      >
                        <Link
                          to={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="cart-drawer__thumb"
                        >
                          <img src={item.image} alt={item.name} />
                        </Link>

                        <div className="cart-drawer__info">
                          <div className="cart-drawer__row">
                            <Link
                              to={`/products/${item.slug}`}
                              onClick={closeDrawer}
                              className="cart-drawer__name"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              className="cart-drawer__remove"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name} (${item.weight})`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <p className="cart-drawer__meta">
                            <span className="tamil-script">{item.tamilName}</span> · Pack: {item.weight}
                          </p>

                          <div className="cart-drawer__row cart-drawer__controls-row">
                            <div className="cart-drawer__qty">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <span className="cart-drawer__price">
                              {format(item.unitPriceInr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer__footer">
                <div className="cart-drawer__summary-row">
                  <span>Subtotal</span>
                  <span>{format(subtotalInr)}</span>
                </div>
                <div className="cart-drawer__summary-row">
                  <span>Village Dispatch</span>
                  <span>{shippingInr === 0 ? 'Complimentary' : format(shippingInr)}</span>
                </div>
                <div className="cart-drawer__summary-row cart-drawer__summary-total">
                  <span>Estimated Total</span>
                  <span>{format(totalInr)}</span>
                </div>
                <p className="cart-drawer__note">Sample prices · {exchangeNote}</p>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn btn--primary cart-drawer__checkout-btn"
                >
                  <span>Proceed to Cart &amp; Checkout</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

