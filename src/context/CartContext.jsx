import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'vayal_demo_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { showToast, triggerFlyToCart } = useToast();

  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const itemsRef = useRef(items);
  itemsRef.current = items;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedKey, setLastAddedKey] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [items]);

  const restoreItem = useCallback(
    (snapshot) => {
      if (!snapshot) return;
      setItems((prev) => {
        const existing = prev.find((item) => item.key === snapshot.key);
        if (existing) {
          return prev.map((item) =>
            item.key === snapshot.key
              ? { ...item, quantity: item.quantity + snapshot.quantity }
              : item
          );
        }
        return [...prev, snapshot];
      });

      showToast({
        type: 'success',
        title: 'Item restored to your basket',
        message: `${snapshot.name} (${snapshot.weight}) is back in your cart.`,
        image: snapshot.image,
        dedupeKey: `restore_${snapshot.key}`,
      });
    },
    [showToast]
  );

  const addItem = useCallback(
    (product, weightOption, quantity = 1, { openDrawer = true, sourceRect = null } = {}) => {
      if (!product || !weightOption) {
        showToast({
          type: 'error',
          title: 'Could not add item',
          message: 'Please select a valid rice variety and pack weight.',
          dedupeKey: 'cart_add_error',
        });
        return;
      }

      const safeQty = Math.max(1, Number(quantity) || 1);
      const key = `${product.id}__${weightOption.label}`;
      const existing = itemsRef.current.find((item) => item.key === key);

      setItems((prev) => {
        const found = prev.find((item) => item.key === key);
        if (found) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + safeQty } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            tamilName: product.tamilName,
            image: product.primaryImage,
            weight: weightOption.label,
            grams: weightOption.grams,
            unitPriceInr: weightOption.priceInr,
            quantity: safeQty,
          },
        ];
      });

      setLastAddedKey(key);

      if (sourceRect) {
        triggerFlyToCart(product.primaryImage, sourceRect);
      }

      showToast({
        type: 'success',
        title: existing
          ? 'Added with love! Quantity updated'
          : 'Wonderful choice! Added to your cart',
        message: existing
          ? `${product.name} (${weightOption.label}) — now ${existing.quantity + safeQty} in your harvest basket.`
          : `${product.name} (${weightOption.label}) — ready for your next delicious meal.`,
        image: product.primaryImage,
        dedupeKey: `add_${key}`,
      });

      if (openDrawer) {
        setIsDrawerOpen(true);
      }
    },
    [showToast, triggerFlyToCart]
  );

  const removeItem = useCallback(
    (key) => {
      const target = itemsRef.current.find((item) => item.key === key);
      if (!target) return;

      setItems((prev) => prev.filter((item) => item.key !== key));

      showToast({
        type: 'remove',
        title: 'Your item has been removed',
        message: `${target.name} (${target.weight}) was removed. We hope to see it in your cart again!`,
        dedupeKey: `remove_${key}`,
        action: {
          label: 'Undo',
          onClick: () => restoreItem(target),
        },
      });
    },
    [restoreItem, showToast]
  );

  const updateQuantity = useCallback(
    (key, nextQuantity) => {
      if (nextQuantity <= 0) {
        removeItem(key);
        return;
      }

      const target = itemsRef.current.find((item) => item.key === key);
      setItems((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity: nextQuantity } : item))
      );

      if (target) {
        showToast({
          type: 'info',
          title: 'Cart updated',
          message: `${target.name} (${target.weight}) · Quantity: ${nextQuantity}`,
          dedupeKey: `qty_${key}`,
        });
      }
    },
    [removeItem, showToast]
  );

  const clearCart = useCallback(
    ({ silent = false } = {}) => {
      const snapshot = itemsRef.current;
      setItems([]);

      if (!silent && snapshot.length > 0) {
        showToast({
          type: 'remove',
          title: 'Your harvest basket was cleared',
          message: 'Removed items from your basket. We hope to see them again soon!',
          dedupeKey: 'clear_cart',
          action: {
            label: 'Undo',
            onClick: () => {
              setItems((prev) => (prev.length === 0 ? snapshot : prev));
              showToast({
                type: 'success',
                title: 'Basket restored',
                message: 'Your previous rice selection has been restored.',
                dedupeKey: 'restore_all',
              });
            },
          },
        });
      }
    },
    [showToast]
  );

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  // Subtotal in base INR currency
  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPriceInr * item.quantity, 0),
    [items]
  );

  // Demo shipping threshold: complimentary village dispatch over ₹1,500 INR (demo threshold)
  const FREE_SHIPPING_THRESHOLD_INR = 1500;
  const STANDARD_SHIPPING_INR = 120;

  const shippingInr = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotalInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_INR;
  }, [items.length, subtotalInr]);

  const totalInr = subtotalInr + shippingInr;

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotalInr,
      shippingInr,
      totalInr,
      freeShippingThresholdInr: FREE_SHIPPING_THRESHOLD_INR,
      isDrawerOpen,
      lastAddedKey,
      addItem,
      removeItem,
      restoreItem,
      updateQuantity,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      itemCount,
      subtotalInr,
      shippingInr,
      totalInr,
      isDrawerOpen,
      lastAddedKey,
      addItem,
      removeItem,
      restoreItem,
      updateQuantity,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
