import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { EyeIcon, EditIcon, PlusIcon } from '../components/Icons';
import './OwnerDashboard.css';

const LISTINGS = [
  { id: 1, title: 'The Skyline Penthouse', location: 'Downtown Financial District', status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=240&q=80', lifestyle: 3 },
  { id: 2, title: 'Sunset Villa Estate', location: 'Beverly Hills, CA', status: 'ACTIVE', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=240&q=80', lifestyle: 1 },
];

const MATCHES = [
  { id: 1, anon: 'Anonymous #8821', req: 'The Skyline Penthouse', match: 98, tags: ['Non-Smoker', 'No Pets', 'Tech Executive'], quote: "Looking for a quiet, professional space to work from home. I travel frequently for business…", color: '#8b5cf6' },
  { id: 2, anon: 'Anonymous #9042', req: 'Sunset Villa',          match: 92, tags: ['Small Dog', 'Artist', 'Long-term'],        quote: "I need an inspiring space with good natural light. My dog is very well trained…",         color: '#3b82f6' },
  { id: 3, anon: 'Anonymous #7731', req: 'The Skyline Penthouse', match: 85, tags: ['Couple', 'Entertainers'],                  quote: "We love hosting dinner parties and require a large dining area…",                       color: '#10b981' },
];

const STATS = [
  { icon: '👁', value: '1,240', label: 'Total Views',        delta: '+12%', color: '#8b5cf6' },
  { icon: '🎯', value: '45',    label: 'Potential Matches',  delta: '+5%',  color: '#3b82f6' },
  { icon: '🔒', value: '12',    label: 'Anonymous Requests', delta: '+9%',  color: '#f97316' },
];

export default function OwnerDashboard() {
  const [listings, setListings] = useState(LISTINGS);

  return (
    <div className="owner-page">
      <Navbar variant="owner" />
      <div className="owner-layout container">

        {/* ── Main column ── */}
        <main className="owner-main">
          <div className="owner-welcome">
            <div>
              <h1>Welcome back, James</h1>
              <p>Manage your high-end properties and connect with verified tenants privately.</p>
            </div>
            <div className="owner-free-badge card">
              <span className="owner-free-badge__icon">✅</span>
              <div>
                <div className="owner-free-badge__title">Free Forever for Owners</div>
                <div className="owner-free-badge__sub">List unlimited properties without broker fees.</div>
              </div>
            </div>
          </div>

          {/* List new property card */}
          <div className="card new-listing-card">
            <div className="new-listing-card__left">
              <h2>List a new property in minutes</h2>
              <p>Start with photos, add location, and set your lifestyle rules. No brokers, just direct connections.</p>
              <div className="new-listing-steps">
                <span>📷 1. Photos</span>
                <span className="new-listing-arrow">—</span>
                <span>📍 2. Location</span>
                <span className="new-listing-arrow">—</span>
                <span>🎚 3. Lifestyle</span>
              </div>
              <button className="btn-dark new-listing-btn"><PlusIcon size={16}/> Start Easy Listing</button>
            </div>
          </div>

          {/* Stats */}
          <div className="owner-stats">
            {STATS.map(s => (
              <div key={s.label} className="stat-card card">
                <div className="stat-card__top">
                  <div className="stat-card__icon" style={{ background: s.color + '18', color: s.color }}>{s.icon}</div>
                  <span className="stat-card__delta">{s.delta}</span>
                </div>
                <div className="stat-card__value">{s.value}</div>
                <div className="stat-card__label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Active Listings */}
          <div className="owner-listings-section">
            <div className="owner-listings-header">
              <h2>Your Active Listings</h2>
              <button className="btn-outline-dark" style={{ fontSize: 13, padding: '7px 16px' }}>View All</button>
            </div>
            <div className="owner-listings">
              {listings.map(l => (
                <div key={l.id} className="owner-listing-card card">
                  <img src={l.image} alt={l.title} />
                  <div className="owner-listing-card__body">
                    <div className="owner-listing-card__status">{l.status}</div>
                    <div className="owner-listing-card__title">{l.title}</div>
                    <div className="owner-listing-card__loc">📍 {l.location}</div>
                    <div className="owner-listing-card__lifestyle">
                      <div className="lifestyle-avatars">
                        {Array.from({ length: Math.min(l.lifestyle, 3) }).map((_, i) => (
                          <div key={i} className="lifestyle-avatar" style={{ background: `hsl(${i * 60 + 200},60%,60%)` }}>{String.fromCharCode(65+i)}</div>
                        ))}
                      </div>
                      <span className="owner-listing-card__lc-text">{l.lifestyle} New Lifestyle Cards</span>
                    </div>
                  </div>
                  <div className="owner-listing-card__actions">
                    <button className="btn-outline-dark" style={{ fontSize: 12, padding: '5px 14px' }}><EditIcon size={13}/> Edit</button>
                    <Link to="/chat" className="btn-dark" style={{ fontSize: 13, padding: '8px 16px' }}>Manage</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* ── Sidebar: Recent Matches ── */}
        <aside className="owner-sidebar">
          <div className="owner-matches-header">
            <h2>Recent Matches</h2>
            <button className="owner-matches-filter">⋯</button>
          </div>
          <p className="owner-matches-sub">Review lifestyle compatibility before unlocking full identities.</p>
          <div className="owner-matches">
            {MATCHES.map(m => (
              <div key={m.id} className="match-card card">
                <div className="match-card__top">
                  <div className="match-card__avatar" style={{ background: m.color }}>
                    {m.anon.slice(-4, -3)}
                  </div>
                  <div className="match-card__info">
                    <div className="match-card__name">{m.anon}</div>
                    <div className="match-card__req">Requesting: {m.req}</div>
                  </div>
                  <span className="match-card__pct">{m.match}% Match</span>
                </div>
                <div className="match-card__tags">
                  {m.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <p className="match-card__quote">"{m.quote}"</p>
                <div className="match-card__actions">
                  <button className="btn-dark" style={{ fontSize: 12, padding: '7px 14px', borderRadius: 8, width: '100%' }}>
                    <EyeIcon size={14}/> View Lifestyle Card
                  </button>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
