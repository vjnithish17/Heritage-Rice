import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'vayal_demo_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedKey, setLastAddedKey] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [items]);

  const addItem = (product, weightOption, quantity = 1, { openDrawer = true } = {}) => {
    if (!product || !weightOption) return;
    const key = `${product.id}__${weightOption.label}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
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
          quantity,
        },
      ];
    });

    setLastAddedKey(key);
    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const updateQuantity = (key, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeItem(key);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQuantity } : item))
    );
  };

  const clearCart = () => setItems([]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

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
      updateQuantity,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [items, itemCount, subtotalInr, shippingInr, totalInr, isDrawerOpen, lastAddedKey]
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

