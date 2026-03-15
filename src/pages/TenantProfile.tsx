import { useState } from 'react';
import Navbar from '../components/Navbar';
import { EditIcon, PlusIcon, MapPinIcon } from '../components/Icons';
import './TenantProfile.css';

interface Pref { id: string; label: string; sub: string; icon: string; on: boolean; }

const INIT_PREFS: Pref[] = [
  { id: 'wfh',    label: 'Work From Home', sub: 'Need quiet workspace', icon: '🏢', on: true },
  { id: 'pet',    label: 'Pet Owner',       sub: 'Have pets with me',   icon: '🐾', on: true },
  { id: 'smoke',  label: 'Smoking',         sub: 'Do you smoke?',       icon: '🚬', on: false },
  { id: 'park',   label: 'Vehicle Parking', sub: 'Require a parking spot', icon: '🚗', on: true },
];

export default function TenantProfile() {
  const [prefs, setPrefs] = useState(INIT_PREFS);
  const [petTags, setPetTags] = useState(['Dog', 'Medium (20-50 lbs)']);
  const [editing, setEditing] = useState(false);

  const togglePref = (id: string) =>
    setPrefs(ps => ps.map(p => p.id === id ? { ...p, on: !p.on } : p));

  const removeTag = (t: string) => setPetTags(ts => ts.filter(x => x !== t));

  const strength = Math.round((prefs.filter(p => p.on).length / prefs.length) * 70 + 30);

  return (
    <div className="profile-page">
      <Navbar variant="app" />
      <div className="profile-layout container">

        {/* ── Left card ── */}
        <aside className="profile-left">
          <div className="profile-card card">
            <div className="profile-card__banner" />
            <div className="profile-card__avatar-wrap">
              <img src="https://i.pravatar.cc/80?img=47" alt="Alex Morgan" className="profile-card__avatar" />
              <span className="profile-card__verified-dot">✓</span>
            </div>
            <div className="profile-card__info">
              <h2>Alex Morgan <span className="profile-card__badge">✓</span></h2>
              <p>Product Designer @ TechFlow</p>
              <span className="badge-green">✓ Verified Renter</span>
            </div>
            <div className="profile-card__stats">
              <div><div className="profile-card__stat-num">98</div><div className="profile-card__stat-label">TRUST SCORE</div></div>
              <div><div className="profile-card__stat-num">2023</div><div className="profile-card__stat-label">JOINED</div></div>
            </div>
            <button className="btn-outline-dark profile-card__edit" onClick={() => setEditing(!editing)}>
              <EditIcon size={14} /> Edit Public Profile
            </button>
          </div>

          <div className="profile-occupation card">
            <h3>💼 Occupation &amp; Income</h3>
            <div className="profile-field">
              <label>CURRENT EMPLOYER</label>
              <div className="profile-field__value">TechFlow Inc. <span className="field-verified">✓</span></div>
            </div>
            <div className="profile-field">
              <label>ANNUAL INCOME RANGE</label>
              <div className="profile-field__value">$120k – $150k <span className="field-lock">🔒</span></div>
              <div className="profile-field__hint">Only shown to verified landlords upon application</div>
            </div>
          </div>
        </aside>

        {/* ── Right content ── */}
        <main className="profile-main">
          {/* Profile Strength */}
          <div className="profile-strength">
            <span className="profile-strength__label">Profile Strength:</span>
            <div className="profile-strength__bar">
              <div className="profile-strength__fill" style={{ width: `${strength}%` }} />
            </div>
          </div>

          {/* Lifestyle Preferences */}
          <div className="profile-section card">
            <div className="profile-section__header">
              <h2>🎚 Lifestyle Preferences</h2>
              <span className="profile-section__vis">Visible on applications</span>
            </div>
            <div className="prefs-grid">
              {prefs.map(p => (
                <div key={p.id} className="pref-item">
                  <div className="pref-item__icon">{p.icon}</div>
                  <div className="pref-item__text">
                    <div className="pref-item__label">{p.label}</div>
                    <div className="pref-item__sub">{p.sub}</div>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" checked={p.on} onChange={() => togglePref(p.id)} />
                    <span className="toggle-slider" />
                  </label>
                </div>
              ))}
            </div>

            {/* Pet Details */}
            <div className="pet-details">
              <div className="pet-details__header">ℹ Pet Details</div>
              <div className="pet-details__tags">
                {petTags.map(t => (
                  <span key={t} className="pet-tag">
                    {t}
                    <button onClick={() => removeTag(t)} aria-label="remove">×</button>
                  </span>
                ))}
                <button className="pet-tag-add"><PlusIcon size={13} /> Add Detail</button>
              </div>
            </div>
          </div>

          {/* My Requirements */}
          <div className="profile-section card">
            <div className="profile-section__header">
              <h2>🏠 My Requirements</h2>
              <button className="btn-outline-dark" style={{ fontSize: 13, padding: '7px 16px' }}>
                <PlusIcon size={14} /> Create New Request
              </button>
            </div>
            <div className="requirement-card">
              <div className="requirement-card__map">
                <img src="https://api.mapbox.com/styles/v1/mapbox/light-v11/static/-118.4912,34.0195,10,0/380x200?access_token=pk.placeholder" alt="map"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&q=60'; }} />
                <span className="requirement-card__active-badge">ACTIVE REQUEST</span>
                <div className="requirement-card__actions">
                  <button><EditIcon size={14}/></button>
                  <button style={{ color: '#ef4444' }}>🗑</button>
                </div>
              </div>
              <div className="requirement-card__body">
                <h3>Modern 2-Bed near Tech Hub</h3>
                <p>Looking for a bright, modern apartment with good natural light. Ideally close to Silicon Beach area. Must have reliable internet and EV charging is a plus.</p>
                <div className="requirement-meta">
                  <div><div className="requirement-meta__label">BUDGET</div><div className="requirement-meta__val">$3.2k – $4k</div></div>
                  <div><div className="requirement-meta__label">MOVE-IN</div><div className="requirement-meta__val">Oct 1st</div></div>
                  <div><div className="requirement-meta__label">TERM</div><div className="requirement-meta__val">12+ Mos</div></div>
                  <div><div className="requirement-meta__label">BEDROOMS</div><div className="requirement-meta__val">2 Bed</div></div>
                </div>
                <div className="requirement-footer">
                  <div className="requirement-landlords">
                    {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/28?img=${i+10}`} alt="" />)}
                    <span className="requirement-landlords__more">+3</span>
                  </div>
                  <div className="requirement-matched">5 Landlords matched</div>
                  <div className="requirement-loc"><MapPinIcon size={13}/> Santa Monica, CA</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
