import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import ToastNotificationContainer from '../components/ToastNotification';

const ToastContext = createContext(null);

const DEFAULT_DURATIONS = {
  success: 3200,
  info: 2600,
  remove: 4200,
  error: 4000,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [flyingItem, setFlyingItem] = useState(null);
  const timersRef = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scheduleDismiss = useCallback(
    (id, duration) => {
      const prevTimer = timersRef.current.get(id);
      if (prevTimer) clearTimeout(prevTimer);
      if (!duration || duration <= 0) return;

      const timer = setTimeout(() => {
        dismissToast(id);
      }, duration);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const pauseTimer = useCallback((id) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
  }, []);

  const resumeTimer = useCallback(
    (id, duration) => {
      scheduleDismiss(id, duration);
    },
    [scheduleDismiss]
  );

  /**
   * Show or update a toast notification.
   * Deduplicates by `dedupeKey` when provided so rapid clicks never stack duplicates.
   */
  const showToast = useCallback(
    ({
      type = 'info',
      title,
      message,
      image,
      action,
      dedupeKey,
      duration = DEFAULT_DURATIONS[type] ?? 3200,
    }) => {
      const id =
        dedupeKey || `${type}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      setToasts((prev) => {
        const filtered = dedupeKey
          ? prev.filter((t) => t.dedupeKey !== dedupeKey && t.id !== id)
          : prev;

        const next = [
          ...filtered.slice(-3),
          {
            id,
            dedupeKey: dedupeKey || id,
            type,
            title,
            message,
            image,
            action,
            duration,
          },
        ];
        return next;
      });

      scheduleDismiss(id, duration);
      return id;
    },
    [scheduleDismiss]
  );

  /**
   * Triggers a subtle flying thumbnail micro-animation toward the navbar cart button.
   */
  const triggerFlyToCart = useCallback((imageSrc, sourceRect) => {
    if (!imageSrc || !sourceRect || typeof document === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const targetEl = document.querySelector('[data-cart-target="navbar"]');
    if (!targetEl) return;
    const targetRect = targetEl.getBoundingClientRect();

    setFlyingItem({
      id: Date.now(),
      imageSrc,
      fromX: sourceRect.left + sourceRect.width / 2,
      fromY: sourceRect.top + sourceRect.height / 2,
      toX: targetRect.left + targetRect.width / 2,
      toY: targetRect.top + targetRect.height / 2,
    });
  }, []);

  useEffect(() => {
    if (!flyingItem) return undefined;
    const timer = setTimeout(() => setFlyingItem(null), 650);
    return () => clearTimeout(timer);
  }, [flyingItem]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = useMemo(
    () => ({
      showToast,
      dismissToast,
      triggerFlyToCart,
    }),
    [showToast, dismissToast, triggerFlyToCart]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastNotificationContainer
        toasts={toasts}
        onDismiss={dismissToast}
        onPause={pauseTimer}
        onResume={resumeTimer}
        flyingItem={flyingItem}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
