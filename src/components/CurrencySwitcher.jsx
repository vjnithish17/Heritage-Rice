import { useCurrency } from '../context/CurrencyContext';
import { CURRENCIES } from '../utils/currency';
import './CurrencySwitcher.css';

export default function CurrencySwitcher({ variant = 'light', showNote = false }) {
  const { currency, setCurrency, exchangeNote } = useCurrency();

  return (
    <div className={`currency-switcher currency-switcher--${variant}`}>
      <div className="currency-switcher__pill" role="group" aria-label="Currency selector">
        {Object.values(CURRENCIES).map((item) => {
          const active = currency === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setCurrency(item.code)}
              className={`currency-switcher__btn ${active ? 'is-active' : ''}`}
              aria-pressed={active}
              title={`Switch prices to ${item.label}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {showNote && <span className="currency-switcher__note">{exchangeNote}</span>}
    </div>
  );
}

