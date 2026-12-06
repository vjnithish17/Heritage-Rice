import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './LoadingScreen.css';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          aria-live="polite"
          aria-label="Loading VAYAL heritage rice experience"
        >
          <motion.div
            className="loading-screen__inner"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="loading-screen__crest" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
                <circle cx="32" cy="32" r="29" stroke="#D6A84B" strokeWidth="1.2" strokeDasharray="4 4" />
                <path
                  d="M32 50V18M32 42C24 40 20 33 21 25C27 26 31 32 32 42ZM32 34C40 32 44 25 43 17C37 18 33 24 32 34Z"
                  stroke="#F7F2E7"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="loading-screen__brand">VAYAL</p>
            <p className="loading-screen__tamil tamil-script">வயல் · தமிழ் மரபு அரிசி</p>
            <div className="loading-screen__bar">
              <motion.span
                className="loading-screen__progress"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

