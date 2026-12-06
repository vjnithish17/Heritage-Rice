/**
 * Centralized Currency Configuration & Formatting Utilities
 *
 * All base product prices are stored in INR (Indian Rupee) in src/data/products.js.
 * USD prices are computed dynamically from the configurable INR_PER_USD rate below.
 *
 * NOTE: Exchange rates here are configurable demo values until connected to a live FX source.
 */

export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    label: 'INR ₹',
    locale: 'en-IN',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD $',
    locale: 'en-US',
  },
};

// Configurable demo exchange rate: 1 USD = 84.50 INR (demo value)
export const DEMO_EXCHANGE_CONFIG = {
  baseCurrency: 'INR',
  inrPerUsd: 84.5,
  isDemoRate: true,
  note: 'Demo conversion rate (1 USD = ₹84.50). Configurable until live FX source is connected.',
};

/**
 * Convert an INR base amount to the target currency.
 * Never hardcode independent currency prices.
 */
export function convertFromInr(amountInInr, targetCurrency, inrPerUsd = DEMO_EXCHANGE_CONFIG.inrPerUsd) {
  const numericAmount = Number(amountInInr) || 0;
  if (targetCurrency === 'USD') {
    return numericAmount / inrPerUsd;
  }
  return numericAmount;
}

/**
 * Format an INR base amount into the active display currency.
 */
export function formatPrice(amountInInr, currencyCode = 'INR', inrPerUsd = DEMO_EXCHANGE_CONFIG.inrPerUsd) {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const converted = convertFromInr(amountInInr, currency.code, inrPerUsd);

  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: currency.code === 'USD' ? 2 : 0,
    maximumFractionDigits: currency.code === 'USD' ? 2 : 0,
  }).format(converted);
}

