import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CURRENCIES, DEMO_EXCHANGE_CONFIG, convertFromInr, formatPrice } from '../utils/currency';

const CURRENCY_STORAGE_KEY = 'vayal_preferred_currency';

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved && CURRENCIES[saved] ? saved : 'INR';
    } catch {
      return 'INR';
    }
  });

  const [inrPerUsd, setInrPerUsd] = useState(DEMO_EXCHANGE_CONFIG.inrPerUsd);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [currency]);

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      toggleCurrency: () => setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR')),
      currencyMeta: CURRENCIES[currency],
      inrPerUsd,
      setInrPerUsd,
      exchangeNote: DEMO_EXCHANGE_CONFIG.note,
      isDemoRate: DEMO_EXCHANGE_CONFIG.isDemoRate,
      format: (amountInInr) => formatPrice(amountInInr, currency, inrPerUsd),
      convert: (amountInInr) => convertFromInr(amountInInr, currency, inrPerUsd),
    }),
    [currency, inrPerUsd]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}

