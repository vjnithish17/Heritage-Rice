import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CurrencySwitcher from './CurrencySwitcher';
import './Navbar.css';

export default function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isTransparentHeroPage = location.pathname === '/' || location.pathname === '/farming';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navClasses = [
    'navbar',
    scrolled || !isTransparentHeroPage ? 'navbar--sticky' : 'navbar--transparent',
  ].join(' ');

  return (
    <header className={navClasses}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="VAYAL Home">
          <span className="navbar__crest" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeOpacity="0.45" />
              <path
                d="M18 28V9M18 23.5C13.5 22.3 11 18.2 11.6 13.8C15 14.4 17.5 17.8 18 23.5ZM18 19C22.5 17.8 25 13.7 24.4 9.3C21 9.9 18.5 13.3 18 19Z"
                stroke="#D6A84B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__logo">VAYAL</span>
            <span className="navbar__sub tamil-script">வயல் · Heritage Rice</span>
          </span>
        </Link>

        <nav className="navbar__links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Our Story
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Rice Collections
          </NavLink>
          <NavLink to="/farming" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Our Farming
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
            Contact
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <div className="navbar__currency-desktop">
            <CurrencySwitcher variant={scrolled || !isTransparentHeroPage ? 'dark' : 'light'} />
          </div>

          <button
            type="button"
            className="navbar__cart-btn"
            onClick={openDrawer}
            aria-label={`Open shopping cart (${itemCount} items)`}
          >
            <ShoppingBag size={19} strokeWidth={1.8} />
            <span className="navbar__cart-label">Cart</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={itemCount}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 460, damping: 22 }}
                className="navbar__cart-badge"
              >
                {itemCount}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            className="navbar__menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container navbar__mobile-inner">
              <NavLink to="/" end className="navbar__mobile-link">
                Home
              </NavLink>
              <NavLink to="/about" className="navbar__mobile-link">
                Our Story
              </NavLink>
              <NavLink to="/products" className="navbar__mobile-link">
                Rice Collections
              </NavLink>
              <NavLink to="/farming" className="navbar__mobile-link">
                Our Farming
              </NavLink>
              <NavLink to="/contact" className="navbar__mobile-link">
                Contact
              </NavLink>
              <NavLink to="/cart" className="navbar__mobile-link">
                Cart &amp; Checkout ({itemCount})
              </NavLink>

              <div className="navbar__mobile-currency">
                <span>Currency</span>
                <CurrencySwitcher variant="dark" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

