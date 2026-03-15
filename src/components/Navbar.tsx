import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, MessageIcon, UserIcon, BellIcon } from './Icons';
import './Navbar.css';

interface NavbarProps { variant?: 'landing' | 'app' | 'owner'; }

export default function Navbar({ variant = 'landing' }: NavbarProps) {
  const loc = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (variant === 'landing') {
    return (
      <nav className="navbar navbar--landing">
        <div className="navbar__inner">
          <Link to="/" className="navbar__logo">
            <ShieldLogo /> TrustHome
          </Link>
          <div className={`navbar__links ${menuOpen ? 'open' : ''}`}>
            <Link to="/discover">Explore</Link>
            <Link to="/owner">List Your Home (Free)</Link>
            <a href="#">How it Works</a>
            <Link to="/login" className="btn-dark" style={{fontSize:14,padding:'9px 20px'}}>Login / Sign Up</Link>
          </div>
          <button className="navbar__burger" onClick={() => setMenuOpen(o => !o)} aria-label="menu">
            <span/><span/><span/>
          </button>
        </div>
      </nav>
    );
  }

  if (variant === 'owner') {
    return (
      <nav className="navbar navbar--app">
        <div className="navbar__inner">
          <Link to="/" className="navbar__logo"><ShieldLogo /> TrustHome</Link>
          <div className="navbar__app-links">
            <Link to="/owner" className={loc.pathname === '/owner' ? 'active' : ''}>Dashboard</Link>
            <Link to="/chat" className={loc.pathname === '/chat' ? 'active' : ''}>Messages</Link>
            <Link to="/owner" className="">My Listings</Link>
            <a href="#">Resources</a>
          </div>
          <div className="navbar__actions">
            <div className="navbar__search-sm"><input placeholder="Search tenants…" /></div>
            <button className="icon-btn"><BellIcon size={18}/><span className="dot"/></button>
            <Avatar initials="JO" color="#f97316"/>
          </div>
        </div>
      </nav>
    );
  }

  // app (tenant) variant
  return (
    <nav className="navbar navbar--app">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo"><HomeIcon size={20}/> TrustHome</Link>
        <div className="navbar__search">
          <input placeholder="Search by city, neighborhood, or school" />
        </div>
        <div className="navbar__app-links">
          <Link to="/discover" className={loc.pathname === '/discover' ? 'active' : ''}>Discover</Link>
          <a href="#">Saved</a>
          <Link to="/chat" className={loc.pathname === '/chat' ? 'active' : ''}>Messages</Link>
        </div>
        <div className="navbar__actions">
          <Link to="/owner" className="btn-dark" style={{fontSize:14,padding:'9px 18px'}}>List Property</Link>
          <img src="https://i.pravatar.cc/36?img=47" alt="avatar" className="navbar__avatar"/>
        </div>
      </div>
    </nav>
  );
}

function ShieldLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  );
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <div style={{width:34,height:34,borderRadius:'50%',background:color,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:13}}>
      {initials}
    </div>
  );
}

export { Avatar };
