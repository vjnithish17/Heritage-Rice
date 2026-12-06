import officialLogo from '../assets/images/heritage-rice-logo.png';
import './BrandLogo.css';

/**
 * Single source of truth for the official VAYAL central circular rice emblem.
 * Keeps the extracted transparent-background PNG unchanged across
 * Navbar, Footer, and LoadingScreen.
 */
export default function BrandLogo({ variant = 'navbar', showWordmark = true, className = '' }) {
  const subText =
    variant === 'navbar'
      ? 'Traditional Tamil Village Heritage Rice'
      : 'வயல் · Traditional Tamil Village Heritage Rice';

  return (
    <span className={`brand-logo brand-logo--${variant} ${className}`.trim()}>
      <img
        src={officialLogo}
        alt="VAYAL official emblem"
        className="brand-logo__img"
        decoding="async"
      />
      {showWordmark && (
        <span className="brand-logo__text">
          <span className="brand-logo__name">VAYAL</span>
          <span className={`brand-logo__sub ${variant !== 'navbar' ? 'tamil-script' : ''}`.trim()}>
            {subText}
          </span>
        </span>
      )}
    </span>
  );
}
