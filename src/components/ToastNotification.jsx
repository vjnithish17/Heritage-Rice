import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, RotateCcw, Sparkles, Trash2, X } from 'lucide-react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { EDITORIAL_EASE } from '../animations/variants';
import './ToastNotification.css';

const TYPE_META = {
  success: {
    icon: CheckCircle2,
    role: 'status',
    live: 'polite',
  },
  info: {
    icon: Info,
    role: 'status',
    live: 'polite',
  },
  remove: {
    icon: Trash2,
    role: 'status',
    live: 'polite',
  },
  error: {
    icon: AlertCircle,
    role: 'alert',
    live: 'assertive',
  },
};

export default function ToastNotificationContainer({
  toasts = [],
  onDismiss,
  onPause,
  onResume,
  flyingItem,
}) {
  const prefersReduced = useReducedMotionPref();

  return (
    <>
      {/* Subtle flying rice thumbnail toward Cart icon */}
      <AnimatePresence>
        {flyingItem && !prefersReduced && (
          <motion.div
            key={flyingItem.id}
            className="fly-to-cart-orb"
            aria-hidden="true"
            initial={{
              x: flyingItem.fromX - 22,
              y: flyingItem.fromY - 22,
              scale: 1,
              opacity: 0.95,
            }}
            animate={{
              x: flyingItem.toX - 16,
              y: flyingItem.toY - 16,
              scale: 0.38,
              opacity: 0,
            }}
            transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
          >
            <img src={flyingItem.imageSrc} alt="" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stacked Toast Notifications */}
      <div className="toast-viewport" aria-label="Notifications">
        <AnimatePresence initial={false} mode="popLayout">
          {toasts.map((toast) => {
            const meta = TYPE_META[toast.type] || TYPE_META.info;
            const Icon = meta.icon;

            return (
              <motion.div
                key={toast.id}
                layout
                role={meta.role}
                aria-live={meta.live}
                className={`vayal-toast vayal-toast--${toast.type}`}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: toast.type === 'remove' ? -10 : 18, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: toast.type === 'remove' ? 14 : -10, scale: 0.95 }
                }
                transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                onMouseEnter={() => onPause?.(toast.id)}
                onMouseLeave={() => onResume?.(toast.id, toast.duration)}
                onFocus={() => onPause?.(toast.id)}
                onBlur={() => onResume?.(toast.id, toast.duration)}
              >
                <div className="vayal-toast__icon-wrap" aria-hidden="true">
                  {toast.image ? (
                    <img src={toast.image} alt="" className="vayal-toast__thumb" />
                  ) : (
                    <Icon size={19} strokeWidth={2} />
                  )}
                  {toast.type === 'success' && !prefersReduced && (
                    <motion.span
                      className="vayal-toast__sparkle"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: [0.8, 1.18, 1], opacity: [0, 1, 0.9] }}
                      transition={{ duration: 0.55 }}
                    >
                      <Sparkles size={11} />
                    </motion.span>
                  )}
                </div>

                <div className="vayal-toast__content">
                  {toast.title && <p className="vayal-toast__title">{toast.title}</p>}
                  {toast.message && <p className="vayal-toast__message">{toast.message}</p>}

                  {toast.action && (
                    <button
                      type="button"
                      className="vayal-toast__action"
                      onClick={() => {
                        toast.action.onClick?.();
                        onDismiss?.(toast.id);
                      }}
                    >
                      <RotateCcw size={13} />
                      <span>{toast.action.label}</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className="vayal-toast__close"
                  onClick={() => onDismiss?.(toast.id)}
                  aria-label="Dismiss notification"
                >
                  <X size={15} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
