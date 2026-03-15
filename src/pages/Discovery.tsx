import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { HeartIcon, MapPinIcon, GridIcon, ListIcon } from '../components/Icons';
import './Discovery.css';

interface Prop {
  id: number; title: string; location: string; price: number;
  beds: number | string; baths: number; sqft: number; match: number;
  trust: number; verified: boolean; rareFind?: boolean; tags: string[];
  image: string; liked: boolean;
}

const PROPS: Prop[] = [
  { id: 1, title: 'Modern Loft in Downtown', location: 'Soho, New York', price: 3200, beds: 2, baths: 2, sqft: 1200, match: 98, trust: 88, verified: true, tags: ['Plant-Friendly', 'Gigabit Internet', 'Gym'], image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=80', liked: false },
  { id: 2, title: 'Sunny Spacious Apartment', location: 'Williamsburg, Brooklyn', price: 2800, beds: 1, baths: 1, sqft: 850, match: 88, trust: 90, verified: false, rareFind: true, tags: ['Cat Friendly', 'WFH Ready', 'Balcony'], image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80', liked: false },
  { id: 3, title: 'The Garden Suite', location: 'Greenwich Village', price: 3500, beds: 'Studio', baths: 1, sqft: 600, match: 92, trust: 95, verified: true, tags: ['Private Garden', 'No Fee'], image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80', liked: false },
  { id: 4, title: 'Historic Brownstone', location: 'Harlem, New York', price: 2600, beds: 3, baths: 1, sqft: 1400, match: 85, trust: 91, verified: true, tags: ['Pet-Friendly', 'Laundry', 'Historic'], image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=700&q=80', liked: false },
  { id: 5, title: 'Glass Tower Penthouse', location: 'Midtown, New York', price: 5800, beds: 2, baths: 2, sqft: 1800, match: 79, trust: 97, verified: true, tags: ['Rooftop', 'Concierge', 'Gym'], image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=700&q=80', liked: false },
  { id: 6, title: 'Cozy Brooklyn Hideaway', location: 'DUMBO, Brooklyn', price: 2200, beds: 1, baths: 1, sqft: 720, match: 83, trust: 86, verified: false, tags: ['Quiet', 'WFH Ready', 'Sunlight'], image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=700&q=80', liked: false },
];

const SMART_FILTERS = [
  { id: 'metro', label: 'Metro Nearby', sub: '< 10 min walk', icon: '🚇' },
  { id: 'pet', label: 'Pet Friendly', sub: 'Cats & Dogs ok', icon: '🐾', checked: true },
  { id: 'wfh', label: 'WFH Ready', sub: 'Gigabit Fiber', icon: '📶' },
  { id: 'laundry', label: 'In-Unit Laundry', sub: 'Washer & Dryer', icon: '🧺' },
];

export default function Discovery() {
  const [props, setProps] = useState(PROPS);
  const [filters, setFilters] = useState(SMART_FILTERS);
  const [viewGrid, setViewGrid] = useState(true);

  const toggleLike = (id: number) =>
    setProps(ps => ps.map(p => p.id === id ? { ...p, liked: !p.liked } : p));

  const toggleFilter = (fid: string) =>
    setFilters(fs => fs.map(f => f.id === fid ? { ...f, checked: !f.checked } : f));

  return (
    <div className="discovery">
      <Navbar variant="app" />
      <div className="discovery__layout container">
        {/* ── Sidebar ── */}
        <aside className="discovery__sidebar">
          <div className="sidebar__nav">
            <button className="sidebar__nav-item active">
              <span className="sidebar__nav-icon">🔍</span> Discover Feed
            </button>
            <button className="sidebar__nav-item">
              <span className="sidebar__nav-icon">❤️</span> Matches
              <span className="sidebar__badge">12</span>
            </button>
            <button className="sidebar__nav-item">
              <span className="sidebar__nav-icon">🗺</span> Map View
            </button>
          </div>

          <div className="sidebar__filters">
            <div className="sidebar__filters-header">
              <span className="sidebar__filters-title">SMART FILTERS</span>
              <button className="sidebar__reset">Reset</button>
            </div>
            {filters.map(f => (
              <label key={f.id} className={`sidebar__filter-item ${f.checked ? 'checked' : ''}`}>
                <div className="sidebar__filter-left">
                  <div className={`sidebar__filter-checkbox ${f.checked ? 'checked' : ''}`}>
                    {f.checked && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <div>
                    <div className="sidebar__filter-name">{f.label}</div>
                    <div className="sidebar__filter-sub">{f.sub}</div>
                  </div>
                </div>
                <span className="sidebar__filter-icon">{f.icon}</span>
                <input type="checkbox" checked={!!f.checked} onChange={() => toggleFilter(f.id)} style={{ display: 'none' }} />
              </label>
            ))}
          </div>

          <div className="sidebar__trust-badge card">
            <div className="sidebar__trust-icon">✅</div>
            <div>
              <div className="sidebar__trust-title">TrustHome Verified</div>
              <div className="sidebar__trust-sub">All owners are identity-verified. No broker fees, ever.</div>
            </div>
          </div>
        </aside>

        {/* ── Main feed ── */}
        <main className="discovery__main">
          <div className="discovery__main-header">
            <div>
              <h1>Welcome back, Alex</h1>
              <p>We found <strong>14 new homes</strong> that match your lifestyle preferences.</p>
            </div>
            <div className="discovery__view-toggle">
              <button className={`view-btn ${!viewGrid ? 'active' : ''}`} onClick={() => setViewGrid(false)}><ListIcon size={16}/></button>
              <button className={`view-btn ${viewGrid ? 'active' : ''}`} onClick={() => setViewGrid(true)}><GridIcon size={16}/></button>
            </div>
          </div>

          <div className={`discovery__grid ${viewGrid ? 'grid' : 'list'}`}>
            {props.map(p => (
              <div key={p.id} className="disc-card card">
                <div className="disc-card__img-wrap">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  {p.verified && <span className="disc-card__verified badge-green">✓ Verified Owner</span>}
                  {p.rareFind && <span className="disc-card__rare badge-dark">⭐ Rare Find</span>}
                  <button className={`disc-card__heart ${p.liked ? 'liked' : ''}`} onClick={() => toggleLike(p.id)}>
                    <HeartIcon size={16} fill={p.liked ? '#ef4444' : 'none'} stroke={p.liked ? '#ef4444' : 'currentColor'} />
                  </button>
                </div>
                <div className="disc-card__body">
                  <div className="disc-card__title-row">
                    <h3>{p.title}</h3>
                    <span className="disc-card__match">{p.match}% Match</span>
                  </div>
                  <div className="disc-card__loc"><MapPinIcon size={13}/> {p.location}</div>
                  <div className="disc-card__stats">
                    <span>🛏 {p.beds} {typeof p.beds === 'number' ? 'Bed' : ''}</span>
                    <span>🚿 {p.baths} Bath{p.baths > 1 ? 's' : ''}</span>
                    <span>📐 {p.sqft.toLocaleString()} sqft</span>
                  </div>
                  <div className="disc-card__tags">
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div className="disc-card__footer">
                    <div>
                      <div className="disc-card__rent-label">Rent</div>
                      <div className="disc-card__price">${p.price.toLocaleString()}<span>/mo</span></div>
                    </div>
                    <Link to="/chat" className="btn-dark" style={{ fontSize: 13, padding: '9px 18px' }}>View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
