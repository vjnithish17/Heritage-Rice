import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CurrencyProvider } from './context/CurrencyContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import About from './pages/About';
import OurFarming from './pages/OurFarming';
import Contact from './pages/Contact';
import { pageTransition } from './animations/variants';
import { useReducedMotionPref } from './hooks/useReducedMotionPref';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReduced = useReducedMotionPref();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={prefersReduced ? false : pageTransition.initial}
        animate={pageTransition.animate}
        exit={prefersReduced ? undefined : pageTransition.exit}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/farming" element={<OurFarming />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <LoadingScreen />
            <ScrollManager />
            <Navbar />
            <AnimatedRoutes />
            <CartDrawer />
            <Footer />
          </BrowserRouter>
        </CartProvider>
      </ToastProvider>
    </CurrencyProvider>
  );
}

