import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import CurrencySwitcher from './CurrencySwitcher';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand">
              <span className="footer__logo">VAYAL</span>
              <span className="footer__tamil tamil-script">வயல் · தமிழ் மரபு அரிசி</span>
            </Link>
            <p className="footer__mission">
              Bringing hand-harvested heritage rice varieties directly from traditional Tamil Nadu
              village farming communities to modern family tables with transparency and care.
            </p>
            <div className="footer__socials" aria-label="Social media links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/farming">Our Farming</Link></li>
              <li><Link to="/products">Rice Collections</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Heritage Grains</h3>
            <ul className="footer__list">
              <li><Link to="/products/sigappu-arisi">Sigappu Arisi</Link></li>
              <li><Link to="/products/mapillai-samba">Mapillai Samba</Link></li>
              <li><Link to="/products/karuppu-kavuni">Karuppu Kavuni</Link></li>
              <li><Link to="/products/seeraga-samba">Seeraga Samba</Link></li>
              <li><Link to="/products/thooyamalli">Thooyamalli</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Village Desk</h3>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={16} />
                <span>No. 14, Agraharam &amp; Namkal Road, Trichy District, Tamil Nadu 620001</span>
              </li>
              <li>
                <Phone size={16} />
                <span>+91 6379410214 </span>
              </li>
              <li>
                <Mail size={16} />
                <span>hello@vayalheritage.com</span>
              </li>
            </ul>
            <div className="footer__currency">
              <CurrencySwitcher variant="light" showNote />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} VAYAL Heritage Grains. All rights reserved. Sample storefront demonstration.
          </p>
          <div className="footer__policies">
            <Link to="/about#sourcing-standards">Sourcing Standards</Link>
            <Link to="/contact#shipping-policy">Shipping &amp; Dispatch</Link>
            <Link to="/contact#privacy-policy">Privacy &amp; Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

