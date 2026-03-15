import { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { SendIcon, LockIcon, ShieldIcon } from '../components/Icons';
import './Chat.css';

interface Msg { id: number; sender: 'me' | 'other'; text: string; time: string; }

const CONVERSATIONS = [
  { id: 1, name: 'Sarah Jenkins', avatar: 'https://i.pravatar.cc/40?img=47', lastMsg: "That sounds great! I'm available...", time: '10:42 AM', role: 'Applicant', online: true },
  { id: 2, name: 'Michael Chen',  avatar: 'https://i.pravatar.cc/40?img=12', lastMsg: 'Is the parking spot included in ...', time: 'Yesterday', role: '', online: false },
  { id: 3, name: 'James Wilson',  avatar: 'https://i.pravatar.cc/40?img=68', lastMsg: 'Application withdrawn.', time: 'Oct 24', role: '', online: false },
];

const INITIAL_MSGS: Msg[] = [
  { id: 1, sender: 'other', text: "Hi! I saw your listing for the loft in the Art District. It looks amazing! I'm a Senior Architect working downtown, so the location is perfect for me. Is it still available?", time: '10:30 AM' },
  { id: 2, sender: 'me', text: "Hello Sarah! Thanks for reaching out. Yes, the loft is still available. Being an architect, you'd definitely appreciate the exposed brickwork!", time: '10:35 AM' },
  { id: 3, sender: 'other', text: "That sounds great! I'm available for a viewing this weekend. Would Saturday morning work for you?", time: '10:42 AM' },
];

const TRUST_SCORE = 60;
const UNLOCK_AT = 80;

export default function Chat() {
  const [activeId, setActiveId] = useState(1);
  const [msgs, setMsgs] = useState(INITIAL_MSGS);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs(m => [...m, { id: Date.now(), sender: 'me', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInput('');
  };

  const active = CONVERSATIONS.find(c => c.id === activeId)!;

  return (
    <div className="chat-page">
      <Navbar variant="app" />
      <div className="chat-layout container">

        {/* ── Conversation List ── */}
        <aside className="chat-list">
          <div className="chat-list__search">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations" />
          </div>
          {CONVERSATIONS.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map(c => (
            <button key={c.id} className={`conv-item ${c.id === activeId ? 'active' : ''}`} onClick={() => setActiveId(c.id)}>
              <div className="conv-item__avatar-wrap">
                <img src={c.avatar} alt={c.name} />
                {c.online && <span className="conv-item__dot" />}
              </div>
              <div className="conv-item__info">
                <div className="conv-item__top">
                  <span className="conv-item__name">{c.name}</span>
                  <span className="conv-item__time">{c.time}</span>
                </div>
                <div className="conv-item__last">{c.lastMsg}</div>
                {c.role && <span className="badge-outline" style={{ fontSize: 11, marginTop: 4 }}>{c.role}</span>}
              </div>
            </button>
          ))}
        </aside>

        {/* ── Chat Window ── */}
        <main className="chat-main">
          {/* Trust Meter bar */}
          <div className="chat-trust-bar">
            <div className="chat-trust-bar__left">
              <div className="chat-trust-bar__icon"><ShieldIcon size={18} /></div>
              <div>
                <div className="chat-trust-bar__title">Safe-Zone Chat</div>
                <div className="chat-trust-bar__sub">Encrypted &amp; Monitors for Safety</div>
              </div>
            </div>
            <div className="chat-trust-bar__meter">
              <div className="chat-trust-bar__meter-labels">
                <span>Trust Meter™</span>
                <span>{TRUST_SCORE}% Score</span>
              </div>
              <div className="trust-bar-track">
                <div className="trust-bar-fill" style={{ width: `${TRUST_SCORE}%` }} />
                <div className="trust-bar-unlock-marker" style={{ left: `${UNLOCK_AT}%` }} title={`Unlock at ${UNLOCK_AT}%`} />
              </div>
              <div className="trust-bar-new-match">New Match</div>
              <button className="trust-bar-unlock-btn">Unlock Contact Info ({UNLOCK_AT}%)</button>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {/* Hidden contact info notice */}
            <div className="chat-hidden-notice">
              <LockIcon size={28} className="chat-hidden-notice__icon" />
              <h3>Contact Info Hidden</h3>
              <p>For your safety, phone numbers and emails are hidden until the Trust Meter reaches 80%. Keep chatting to build trust!</p>
              <a href="#">Learn more about TrustHome Safety</a>
            </div>

            {msgs.map(m => (
              <div key={m.id} className={`chat-msg ${m.sender === 'me' ? 'me' : 'other'}`}>
                {m.sender === 'other' && <img src={active.avatar} alt={active.name} className="chat-msg__avatar" />}
                <div className="chat-msg__bubble-wrap">
                  {m.sender === 'other' && <span className="chat-msg__name">{active.name} <span className="chat-msg__time">{m.time}</span></span>}
                  <div className="chat-msg__bubble">{m.text}</div>
                  {m.sender === 'me' && <span className="chat-msg__time" style={{ textAlign: 'right' }}>You &nbsp;{m.time}</span>}
                </div>
                {m.sender === 'me' && <img src="https://i.pravatar.cc/36?img=3" alt="you" className="chat-msg__avatar" />}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="chat-input-bar">
            <button className="chat-input-attach">＋</button>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message…"
            />
            <button className="chat-input-send" onClick={send} disabled={!input.trim()}>
              <SendIcon size={16} />
            </button>
          </div>
          <div className="chat-e2e">🔒 Chats are end-to-end encrypted</div>
        </main>

        {/* ── Context Panel ── */}
        <aside className="chat-context">
          <h3>Chat Context</h3>
          <div className="context-property card">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" alt="property" />
            <div className="context-property__overlay">
              <span>Industrial Loft in Art District</span>
              <span className="context-property__price">$2,400 / mo</span>
            </div>
          </div>

          <div className="context-section">
            <div className="context-section__header">
              <h4>Lifestyle Profile</h4>
              <span className="badge-green">✓ Verified</span>
            </div>
            <div className="context-profile card">
              <div className="context-profile__top">
                <img src={active.avatar} alt={active.name} className="context-profile__avatar" />
                <div>
                  <div className="context-profile__name">{active.name}</div>
                  <div className="context-profile__active">Active 2m ago</div>
                </div>
              </div>
              <div className="context-profile__detail"><span>💼</span><div><div className="context-profile__label">Occupation</div><div>Senior Architect</div></div></div>
              <div className="context-profile__detail"><span>🐾</span><div><div className="context-profile__label">Pets</div><div>1 Dog (Small, hypoallergenic)</div></div></div>
              <div className="context-profile__detail"><span>🗓</span><div><div className="context-profile__label">Move-in Date</div><div>Nov 1st, 2023</div></div></div>
              <button className="btn-outline-dark" style={{ width: '100%', marginTop: 4 }}>View Full Profile</button>
            </div>
          </div>

          <div className="context-locked-notice">
            <span>🔒</span>
            <div>
              <div className="context-locked-title">Contact Sharing Locked</div>
              <div className="context-locked-sub">Requires 60% Trust Score to share phone number or email directly</div>
            </div>
          </div>

          <button className="btn-outline-dark" style={{ width: '100%' }}>👤 Consent to Share Contact</button>
          <button className="btn-outline-dark" style={{ width: '100%' }}>🗓 Schedule Viewing</button>
          <button className="context-report">🚩 Report Suspicious Activity</button>
        </aside>
      </div>
    </div>
  );
}
