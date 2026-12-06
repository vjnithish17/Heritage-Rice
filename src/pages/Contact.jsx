import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { EDITORIAL_EASE } from '../animations/variants';
import { usePageTitle } from '../hooks/usePageTitle';
import './Contact.css';

export default function Contact() {
  usePageTitle('Contact | VAYAL');
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Family Order Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page grain-surface">
      <section className="contact-hero">
        <div className="container">
          <motion.div
            className="contact-hero__inner"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow eyebrow--gold">
              <span className="tamil-script">தொடர்புக்கு</span> · Village Desk
            </span>
            <h1 className="display-heading display-heading--light contact-hero__title">
              Connect With Our Harvest Team
            </h1>
            <p className="contact-hero__desc">
              Questions on seasonal rice batches, bulk family sacks, or regional kitchen sourcing?
              Send us a message below.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info-col">
            <div className="contact-card">
              <span className="eyebrow">Direct Details (Placeholders)</span>
              <h2 className="display-heading contact-card__title">VAYAL Village Granary Desk</h2>

              <ul className="contact-list">
                <li>
                  <MapPin size={19} />
                  <div>
                    <strong>Granary &amp; Sorting Address</strong>
                    <p>No. 14, Agraharam &amp; Namakal Road, Trichy District, Tamil Nadu 620001</p>
                  </div>
                </li>
                <li>
                  <Phone size={19} />
                  <div>
                    <strong>Telephone</strong>
                    <p>+91 6379410214</p>
                  </div>
                </li>
                <li>
                  <Mail size={19} />
                  <div>
                    <strong>Email</strong>
                    <p>hello@vayalheritage.com</p>
                  </div>
                </li>
                <li>
                  <Clock size={19} />
                  <div>
                    <strong>Hours</strong>
                    <p>Monday – Saturday, 9:00 AM to 6:30 PM IST</p>
                  </div>
                </li>
              </ul>
            </div>

            <div id="shipping-policy" className="contact-policy-card">
              <h3>Shipping &amp; Dispatch</h3>
              <p>
                In this demonstration frontend, complimentary village dispatch applies over ₹1,500
                INR (converted dynamically in USD). Confirm final courier regions before production
                launch.
              </p>
            </div>

            <div id="privacy-policy" className="contact-policy-card">
              <h3>Privacy &amp; Demo Notice</h3>
              <p>
                Cart selections and currency preferences are stored locally in your browser via
                localStorage. No personal data is transmitted to external servers.
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={38} />
                <h3>Message Received (Demo)</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Your inquiry regarding{' '}
                  <em>{form.topic}</em> has been recorded in this frontend preview.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', topic: 'Family Order Inquiry', message: '' });
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h2 className="display-heading">Send a Note</h2>
                <p className="contact-form__sub">
                  We welcome household orders, cultural events, and restaurant pantry inquiries.
                </p>

                <label>
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </label>

                <label>
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </label>

                <label>
                  <span>Topic</span>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option>Family Order Inquiry</option>
                    <option>Bulk / Festive Supply</option>
                    <option>Cooking &amp; Variety Guidance</option>
                    <option>General Feedback</option>
                  </select>
                </label>

                <label>
                  <span>Message</span>
                  <textarea
                    rows="5"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us which rice varieties or pack weights you are looking for..."
                  />
                </label>

                <button type="submit" className="btn btn--primary contact-submit-btn">
                  <Send size={16} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

