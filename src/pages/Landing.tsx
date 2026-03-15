import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SearchIcon, ShieldIcon, CheckCircleIcon, TagIcon, ArrowRightIcon } from '../components/Icons';
import './Landing.css';

const FEATURED = [
  { id: 1, title: 'Modern Loft in Downtown', price: 2500, beds: 1, baths: 1, sqft: 850, trust: 88, tags: ['Sunlight-Drenched', 'Quiet'], image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80' },
  { id: 2, title: 'Cozy Cottage by the Park', price: 3200, beds: 2, baths: 1, sqft: 1100, trust: 95, tags: ['Pet-Friendly', 'Green'], image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80' },
  { id: 3, title: 'Minimalist Studio', price: 1600, beds: 'Studio', baths: 1, sqft: 500, trust: 99, tags: ['High-Tech', 'Secure'], image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80' },
];

const VIBES = ['☀ Sunlight-Drenched', '🐾 Pet Friendly', '🎨 Creative Loft'];

export default function Landing() {
  const [query, setQuery] = useState('');

  return (
    <div className="landing">
      <Navbar variant="landing" />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__overlay" />
        <div className="hero__content">
          <h1>Find Your Sanctuary.<br /><span className="hero__accent">Privately.</span></h1>
          <p>Direct connections between owners and tenants. No brokers. No spam.<br />Just verified homes.</p>
          <div className="hero__search-bar">
            <SearchIcon size={18} className="hero__search-icon" />
            <input
              value={query} onChange={e => setQuery(e.target.value)}
              placeholder="City, neighborhood, or vibe (e.g. Sunlight-Drenched)"
            />
            <Link to="/discover" className="btn-dark hero__search-btn">Search</Link>
          </div>
          <div className="hero__vibes">
            {VIBES.map(v => (
              <span key={v} className="hero__vibe-tag">{v}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why TrustHome ── */}
      <section className="section why-section">
        <div className="container">
          <div className="why__grid">
            <div className="why__text">
              <h2>Why TrustHome?</h2>
              <p>We are redefining the rental market with privacy and transparency at the core. Say goodbye to hidden fees and hello to direct connections.</p>
              <a href="#" className="why__link">Learn more about our mission <ArrowRightIcon size={14} /></a>
            </div>
            <div className="why__stats">
              <div className="why__stat card">
                <span className="why__stat-num">0%</span>
                <span className="why__stat-label">Broker Fees</span>
              </div>
              <div className="why__stat card">
                <span className="why__stat-num green">100%</span>
                <span className="why__stat-label">Verified Profiles</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="section features-section">
        <div className="container">
          <div className="features__grid">
            <div className="feature card">
              <div className="feature__icon"><ShieldIcon size={22} /></div>
              <h3>Privacy-First</h3>
              <p>Your contact details are encrypted and never shared until you explicitly decide to connect with a potential match.</p>
            </div>
            <div className="feature card">
              <div className="feature__icon green"><CheckCircleIcon size={22} /></div>
              <h3>Trust Meter™</h3>
              <p>Verified owner and tenant profiles with community-backed trust scores. See who you're dealing with instantly.</p>
            </div>
            <div className="feature card">
              <div className="feature__icon blue"><TagIcon size={22} /></div>
              <h3>Vibe Tags</h3>
              <p>Search homes by feeling—cozy, creative, minimalist, or pet-friendly. Find a space that matches your lifestyle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Listings ── */}
      <section className="section listings-section">
        <div className="container">
          <div className="listings__header">
            <div>
              <h2>Featured Listings</h2>
              <p>Hand-picked homes with high Trust Meter scores.</p>
            </div>
            <Link to="/discover" className="listings__view-all">View all listings <ArrowRightIcon size={14} /></Link>
          </div>
          <div className="listings__grid">
            {FEATURED.map(p => (
              <Link to="/discover" key={p.id} className="prop-card card">
                <div className="prop-card__img-wrap">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="prop-card__price">${p.price.toLocaleString()}/mo</span>
                  <span className="prop-card__verified badge-green">✓ Verified</span>
                </div>
                <div className="prop-card__body">
                  <div className="prop-card__title-row">
                    <h3>{p.title}</h3>
                    <span className="prop-card__trust">{p.trust}% Trust</span>
                  </div>
                  <p className="prop-card__meta">{p.beds} Bed · {p.baths} Bath · {p.sqft.toLocaleString()} sqft</p>
                  <div className="prop-card__tags">
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-section__inner">
          <h2>Ready to find your happy place?</h2>
          <p>Join thousands of verified owners and tenants connecting directly on TrustHome today.</p>
          <div className="cta-section__btns">
            <Link to="/discover" className="btn-primary">Start Searching</Link>
            <Link to="/owner" className="btn-outline">List Your Home</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
