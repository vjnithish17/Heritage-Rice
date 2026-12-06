import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CurrencySwitcher from './CurrencySwitcher';
import BrandLogo from './BrandLogo';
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
        <Link to="/" className="navbar__brand" aria-label="VAYAL | Traditional Tamil Village Heritage Rice">
          <BrandLogo variant="navbar" />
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

          <motion.button
            type="button"
            data-cart-target="navbar"
            className="navbar__cart-btn"
            onClick={openDrawer}
            aria-label={`Open shopping cart (${itemCount} items)`}
            whileTap={{ scale: 0.96 }}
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
          </motion.button>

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

