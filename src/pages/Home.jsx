import React, { useState, useEffect, useRef } from 'react';

/* =====================================================
   GK HOME FOODS — Premium Glassmorphism Redesign v2
   Real product data | Improved mobile-app UX
   Fonts: Hind Madurai (Tamil), Playfair Display (EN)
   Theme: Deep Forest Green + Liquid Gold + Glass
   ===================================================== */

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --g1: #030f03;
      --g2: #071c07;
      --g3: #0d2b0d;
      --g4: #163816;
      --gold: #F5C842;
      --gold2: #E8A800;
      --gold-light: #FFF3B0;
      --gold-glow: rgba(245,200,66,0.32);
      --glass: rgba(255,255,255,0.06);
      --glass-border: rgba(255,255,255,0.10);
      --glass-hover: rgba(255,255,255,0.11);
      --text-primary: #fff;
      --text-secondary: rgba(255,255,255,0.70);
      --text-muted: rgba(255,255,255,0.40);
      --font-tamil: 'Hind Madurai', sans-serif;
      --font-display: 'Playfair Display', serif;
      --font-body: 'DM Sans', sans-serif;
      --radius-xl: 20px;
      --radius-2xl: 32px;
      --safe-bottom: env(safe-area-inset-bottom, 0px);
    }

    html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
    body {
      background: linear-gradient(160deg, var(--g1) 0%, var(--g2) 25%, var(--g3) 60%, var(--g4) 100%);
      background-attachment: fixed;
      min-height: 100vh;
      font-family: var(--font-tamil);
      color: var(--text-primary);
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--g1); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 10px; }

    @keyframes fadeUp     { from{opacity:0;transform:translateY(26px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn     { from{opacity:0} to{opacity:1} }
    @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes float      { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes pulse-glow { 0%,100%{box-shadow:0 0 0 0 var(--gold-glow)} 50%{box-shadow:0 0 0 12px rgba(245,200,66,0)} }
    @keyframes spin-slow  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes badge-float{ 0%,100%{transform:translate(-50%,-100%) rotate(0)} 50%{transform:translate(-50%,-109%) rotate(0)} }
    @keyframes marquee    { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

    .anim-fade-up { animation: fadeUp 0.65s cubic-bezier(.22,.68,0,1.2) both; }
    .d1{animation-delay:.08s} .d2{animation-delay:.18s} .d3{animation-delay:.30s} .d4{animation-delay:.44s}

    .glass-card {
      background: var(--glass);
      backdrop-filter: blur(20px) saturate(1.4);
      -webkit-backdrop-filter: blur(20px) saturate(1.4);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-xl);
      transition: background .25s, transform .25s ease, box-shadow .25s;
    }
    .glass-card:hover {
      background: var(--glass-hover);
      transform: translateY(-4px);
      box-shadow: 0 20px 56px rgba(0,0,0,.32), 0 0 0 1px rgba(245,200,66,.1);
    }

    .gold-text {
      background: linear-gradient(90deg, #F5C842, #FFF9C4, #F5C842, #E8A800);
      background-size: 220% auto;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3.5s linear infinite;
    }

    .bg-orb { position:absolute; border-radius:50%; filter:blur(80px); pointer-events:none; z-index:0; }

    .reveal { opacity:0; transform:translateY(26px); transition:opacity .65s ease, transform .65s cubic-bezier(.22,.68,0,1.2); }
    .reveal.in { opacity:1; transform:none; }

    .nav-glass {
      background: rgba(3,15,3,0.80);
      backdrop-filter: blur(28px) saturate(2);
      -webkit-backdrop-filter: blur(28px) saturate(2);
      border-bottom: 1px solid rgba(245,200,66,0.08);
    }

    .btn-gold {
      background: linear-gradient(135deg, #F5C842 0%, #E8A800 100%);
      color: #071c07; border: none;
      font-family: var(--font-tamil); font-weight: 700;
      font-size: .95rem; padding: 14px 30px;
      border-radius: 100px; cursor: pointer;
      box-shadow: 0 8px 22px rgba(245,200,66,.36);
      transition: transform .18s, box-shadow .18s;
      -webkit-tap-highlight-color: transparent;
    }
    .btn-gold:hover { transform: scale(1.04); box-shadow: 0 12px 32px rgba(245,200,66,.52); }
    .btn-gold:active { transform: scale(0.97); }

    .btn-ghost {
      background: transparent; color: var(--gold);
      border: 1.5px solid rgba(245,200,66,.40);
      font-family: var(--font-tamil); font-weight: 600;
      font-size: .9rem; padding: 13px 28px;
      border-radius: 100px; cursor: pointer;
      transition: background .2s, border-color .2s;
      -webkit-tap-highlight-color: transparent;
    }
    .btn-ghost:hover { background: rgba(245,200,66,.08); border-color: var(--gold); }

    .chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 12px; border-radius: 100px;
      font-size: 9.5px; font-weight: 700; letter-spacing: .9px; text-transform: uppercase;
    }

    .gold-line { width: 40px; height: 3px; background: linear-gradient(90deg, var(--gold), transparent); border-radius: 10px; margin: 8px 0 20px; }
    .gold-line.c { margin: 8px auto 20px; }

    .shine { position:relative; overflow:hidden; }
    .shine::after {
      content:''; position:absolute; top:0; left:-120%;
      width:55%; height:100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.055), transparent);
      transition: left .55s ease;
    }
    .shine:hover::after { left:155%; }

    /* Marquee ticker */
    .marquee-wrap { overflow:hidden; width:100%; }
    .marquee-track { display:flex; width:max-content; animation:marquee 28s linear infinite; }
    .marquee-track:hover { animation-play-state:paused; }

    /* Mobile nav bottom */
    @media (max-width:767px) {
      .mobile-bottom-nav {
        position: fixed; bottom:0; left:0; right:0; z-index:200;
        background: rgba(3,15,3,0.92);
        backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
        border-top: 1px solid rgba(245,200,66,.1);
        padding: 10px 0 calc(10px + var(--safe-bottom));
        display: flex; justify-content: space-around; align-items: center;
      }
      .mobile-bottom-nav a {
        display:flex; flex-direction:column; align-items:center; gap:4px;
        text-decoration:none; color:var(--text-muted); font-size:9px; font-weight:700; letter-spacing:.6px;
        text-transform:uppercase; transition:color .2s;
        -webkit-tap-highlight-color:transparent;
      }
      .mobile-bottom-nav a.active, .mobile-bottom-nav a:hover { color:var(--gold); }
      .desktop-nav-links { display:none !important; }
      section, main { padding-bottom: calc(80px + var(--safe-bottom)) !important; }
    }
    @media (min-width:768px) {
      .mobile-bottom-nav { display:none !important; }
      .grid-2 { grid-template-columns: repeat(2,1fr) !important; }
      .grid-3 { grid-template-columns: repeat(3,1fr) !important; }
      .flex-row { flex-direction:row !important; }
    }
    @media (min-width:1024px) {
      .grid-4 { grid-template-columns: repeat(4,1fr) !important; }
    }

    /* Enhanced Hero Background */
    .hero-bg {
      position: absolute; inset: 0; z-index: 0;
      background-image: url('https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200');
      background-size: cover; background-position: center;
      opacity: 0.15;
      animation: zoomInBg 25s ease-out infinite alternate;
    }
    @keyframes zoomInBg { 0% { transform: scale(1); } 100% { transform: scale(1.15); } }
  `}</style>
);

/* ── Icons ─────────────────────────────────────────── */
const ILeaf = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z" /><path d="M11 20s-1-4-1-7" /></svg>;
const IFlame = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>;
const IWheat = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22 22 2" /><path d="M18.8 8.2c-.8-1.5-2.2-2.8-4-3.5-3.3-1.2-7.2-.1-9.5 2.2C3 9.2 1.9 13.1 3.1 16.4c.7 1.8 2 3.2 3.5 4" /><path d="m11 13 4-4" /><path d="M8 10a1 1 0 0 1 1-1h1" /><path d="M10 8a1 1 0 0 1 1-1h1" /><path d="M14 12a1 1 0 0 1 1-1h1" /><path d="M16 10a1 1 0 0 1 1-1h1" /></svg>;
const IDrop = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /></svg>;
const IJar = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 2v5" /><path d="M14 2v5" /><path d="M6 3h12a1 1 0 0 1 1 1v4H5V4a1 1 0 0 1 1-1z" /></svg>;
const IBowl = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v4" /><path d="M8 3v5" /><path d="M16 3v5" /><path d="M2 13h20" /><path d="M22 13c0 5.5-4.5 10-10 10S2 18.5 2 13" /></svg>;
const ICart = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>;
const IBag = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>;
const IHeart = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
const ITruck = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>;
const ICheck = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>;
const IStar = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
const IPhone = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
const IMap = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
const IArrow = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
const IHome = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>;
const IGrid = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>;
const IInfo = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>;

/* ── Scroll Reveal Hook ─────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Real Product Categories ────────────────────────── */
const CATEGORIES_PREVIEW = [
  { label: 'சத்துமாவு', icon: <IWheat size={34} />, desc: 'Sprouted grain & special nutrition flours', count: 3, color: 'rgba(245,200,66,0.12)' },
  { label: 'மாவு வகைகள்', icon: <IWheat size={34} />, desc: 'Idiyappam, wheat, ragi, kambu & rice flours', count: 6, color: 'rgba(100,200,100,0.1)' },
  { label: 'மசாலா பொடி', icon: <IFlame size={34} />, desc: 'Sambar, rasam, kuzhambu powders', count: 5, color: 'rgba(255,120,80,0.1)' },
  { label: 'இட்லி/சாத பொடி', icon: <IBowl size={34} />, desc: '11 varieties of nutritious rice & idli powders', count: 11, color: 'rgba(80,180,255,0.08)' },
  { label: 'இனிப்பு உருண்டை', icon: <IDrop size={34} />, desc: 'Sathu, groundnut, ulunthu & more ladoos', count: 6, color: 'rgba(255,180,50,0.1)' },
  { label: 'ஊறுகாய் & பிற', icon: <IJar size={34} />, desc: 'Pickles, oils, gulkand, vadam & more', count: 8, color: 'rgba(180,255,100,0.08)' },
];

const FEATURES = [
  { icon: <ILeaf />, title: 'இயற்கையானது', desc: 'ரசாயனம் சேர்க்காத, தூய இயற்கை முறையில் தயாரிப்பு.' },
  { icon: <IFlame />, title: 'கைமுறை தயாரிப்பு', desc: 'பாரம்பரிய கல் ஆட்டு முறையில் பக்குவமாக தயாரிக்கப்படுகிறது.' },
  { icon: <IHeart />, title: 'அன்போடு செய்தது', desc: 'உங்கள் குடும்பத்தை மனதில் வைத்து, அக்கறையுடன் செய்யப்படுகிறது.' },
  { icon: <ITruck />, title: 'வீட்டு டெலிவரி', desc: 'கம்பம் மற்றும் சுற்றுப்பட்ட பகுதிகளில் நேரடி டெலிவரி.' },
  { icon: <ICheck />, title: '100% சுத்தம்', desc: 'சுகாதாரமான சூழலில் அனைத்து தரக்கட்டுப்பாட்டுடன் தயாரிக்கிறோம்.' },
  { icon: <IStar />, title: '7+ வருட நம்பகம்', desc: 'ஆயிரக்கணக்கான குடும்பங்களின் நம்பிக்கையான தேர்வு.' },
];

const TICKER_ITEMS = ['முளைகட்டிய தானிய சத்துமாவு', 'குழந்தைகளுக்கான ஸ்பெஷல் சத்துமாவு', 'ராகி மால்ட்', 'இடியாப்ப மாவு', 'சாம்பார் பொடி', 'இட்லி பொடி', 'கருவேப்பிலை பொடி', 'முருங்கைக்கீரை பொடி', 'நிலக்கடலை உருண்டை', 'வெங்காய ஊறுகாய்', 'ஆர்கானிக் மஞ்சள் தூள்', 'சுக்கு மல்லி காபி', 'Hair Growth Oil', 'குல்கந்து'];

/* ── Navbar ─────────────────────────────────────────── */
const Navbar = ({ onOrderClick }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={scrolled ? 'nav-glass' : ''} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300, padding: '0 clamp(16px,4vw,40px)', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all .3s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,var(--gold) 0%,var(--gold2) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 13, color: '#071c07', boxShadow: '0 4px 16px var(--gold-glow)', flexShrink: 0 }}>GK</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.88rem', lineHeight: 1.1 }}>GK HOME FOODS</div>
          <div style={{ fontSize: 8, letterSpacing: '2px', color: 'var(--gold)', fontWeight: 700, opacity: .8 }}>HEALTHY & NATURAL</div>
        </div>
      </div>
      <div className="desktop-nav-links" style={{ display: 'flex', gap: 26, alignItems: 'center' }}>
        {[['தயாரிப்புகள்', '#products'], ['சிறப்பம்சங்கள்', '#features'], ['தொடர்பு', '#contact']].map(([l, h]) => (
          <a key={l} href={h} style={{ color: 'var(--text-secondary)', fontSize: '.84rem', cursor: 'pointer', fontWeight: 500, textDecoration: 'none', transition: 'color .2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>{l}</a>
        ))}
        <button className="btn-gold" onClick={onOrderClick} style={{ padding: '9px 20px', fontSize: '.82rem' }}>ஆர்டர் →</button>
      </div>
      <style>{`@media(min-width:768px){.desktop-nav-links{display:flex !important;}}`}</style>
    </nav>
  );
};

/* ── Mobile Bottom Nav ──────────────────────────────── */
const MobileNav = ({ onOrderClick }) => (
  <nav className="mobile-bottom-nav">
    <a href="#" className="active"><IHome /><span>Home</span></a>
    <a href="#products"><IGrid /><span>மெனு</span></a>
    <a href="#features"><IInfo /><span>பற்றி</span></a>
    <a href="#contact" onClick={e => { e.preventDefault(); onOrderClick(); }} style={{ background: 'linear-gradient(135deg,var(--gold),var(--gold2))', color: '#071c07', borderRadius: '50%', width: 52, height: 52, padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, marginTop: -14, boxShadow: '0 0 0 4px rgba(3,15,3,0.85),0 8px 20px rgba(245,200,66,.45)' }}>
      <IPhone /><span style={{ fontSize: 8, fontWeight: 900, letterSpacing: .5 }}>ஆர்டர்</span>
    </a>
    <a href="#contact"><IMap /><span>இடம்</span></a>
    <a href="tel:+917010925240"><IPhone /><span>Call</span></a>
  </nav>
);

/* ── Ticker ─────────────────────────────────────────── */
const Ticker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ background: 'rgba(245,200,66,0.07)', borderTop: '1px solid rgba(245,200,66,0.12)', borderBottom: '1px solid rgba(245,200,66,0.12)', padding: '9px 0', overflow: 'hidden' }}>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {items.map((t, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '0 22px', fontSize: '.78rem', fontWeight: 600, color: 'var(--gold)', whiteSpace: 'nowrap', opacity: .85 }}>
              ✦ {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Hero ───────────────────────────────────────────── */
const Hero = ({ onOrderClick }) => (
  <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 62, overflow: 'hidden' }}>
    <div className="bg-orb" style={{ width: 580, height: 580, background: 'radial-gradient(circle, rgba(22,80,22,0.60) 0%, transparent 70%)', top: -100, right: -180 }} />
    <div className="bg-orb" style={{ width: 360, height: 360, background: 'radial-gradient(circle, rgba(245,200,66,0.06) 0%, transparent 70%)', bottom: 40, left: -80 }} />
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
      <div className="hero-bg" />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(170deg, rgba(2,10,2,0.6) 0%, rgba(3,15,3,0.95) 100%)' }} />
    </div>

    <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: 'clamp(56px,10vw,96px) clamp(22px,6vw,80px)' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <div className="anim-fade-up chip" style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.28)', color: 'var(--gold)', marginBottom: 26, display: 'inline-flex' }}>
          ✦ கம்பத்தின் நம்பகமான இல்ல உணவு ✦
        </div>
        <h1 className="anim-fade-up d1" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem,8.5vw,5rem)', fontWeight: 900, lineHeight: 1.03, marginBottom: 22 }}>
          <span style={{ display: 'block', fontStyle: 'italic', fontSize: '.48em', color: 'var(--text-secondary)', letterSpacing: '.08em', marginBottom: 4 }}>ஆரோக்கியமான</span>
          <span className="gold-text">சுவை!</span>
        </h1>
        <p className="anim-fade-up d2" style={{ fontFamily: 'var(--font-tamil)', fontSize: 'clamp(.9rem,2.1vw,1.05rem)', color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: 40, maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
          பாரம்பரிய முறையில் தயாரிக்கப்பட்ட மாவு வகைகள், பொடி வகைகள், உருண்டை, ஊறுகாய் — உங்கள் வீட்டிற்கே டெலிவரி!
        </p>
        <div className="anim-fade-up d3" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-gold" onClick={onOrderClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>ஆர்டர் செய்ய <ICart size={15} /></button>
          <button className="btn-ghost" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>மெனு பார்க்க</button>
        </div>
        <div className="anim-fade-up d4" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', marginTop: 56, gap: '12px clamp(12px, 3vw, 24px)' }}>
          {[['7+', 'ஆண்டுகள்'], ['35+', 'தயாரிப்புகள்'], ['1000+', 'வாடிக்கையாளர்கள்']].map(([v, l], i) => (
            <div key={i} className="glass-card" style={{ textAlign: 'center', padding: '14px clamp(16px,4vw,34px)', flex: '1 1 auto', maxWidth: '150px', background: 'rgba(245,200,66,0.03)', border: '1px solid rgba(245,200,66,0.08)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,4.5vw,2.2rem)', fontWeight: 900, color: 'var(--gold)', lineHeight: 1, animation: 'float 3s ease-in-out infinite', animationDelay: `${i * 0.2}s` }}>{v}</div>
              <div style={{ fontSize: 'clamp(0.62rem, 1.8vw, 0.72rem)', color: 'var(--text-secondary)', fontWeight: 600, marginTop: 6, letterSpacing: .4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
      <div style={{ width: 1, height: 38, background: 'linear-gradient(180deg,var(--gold),transparent)', margin: '0 auto', animation: 'fadeIn 1.5s ease infinite alternate' }} />
    </div>
  </section>
);

/* ── Section Header ─────────────────────────────────── */
const SecHead = ({ chip, title, sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 48 }}>
    {chip && <div className="chip" style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)', color: 'var(--gold)', marginBottom: 14, display: 'inline-flex' }}>{chip}</div>}
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3.8vw,2.6rem)', fontWeight: 900, lineHeight: 1.12, marginBottom: 8 }}>{title}</h2>
    <div className="gold-line c" />
    {sub && <p style={{ color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto', fontSize: '.96rem', lineHeight: 1.72 }}>{sub}</p>}
  </div>
);

/* ── Products Overview ──────────────────────────────── */
const Products = ({ onOrderClick }) => {
  const ref = useReveal();
  return (
    <section id="products" ref={ref} className="reveal" style={{ padding: 'clamp(60px,8vw,100px) clamp(20px,5vw,60px)' }}>
      <SecHead chip="✦ எங்கள் தயாரிப்புகள்" title="35+ வகை சுத்தமான சுவை" sub="கல்லில் ஆட்டிய மாவு, கைவினை பொடி, உருண்டை, ஊறுகாய் — அனைத்தும் இயற்கையான முறையில்." />
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
        {CATEGORIES_PREVIEW.map((c, i) => (
          <div key={i} className="glass-card shine" style={{ padding: '22px 20px', cursor: 'pointer', background: c.color + ' !important' }}
            onClick={onOrderClick}>
            <div style={{ color: 'var(--gold)', marginBottom: 12, animation: `float ${3 + i * .3}s ease-in-out infinite`, display: 'block', lineHeight: 1 }}>{c.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-tamil)', fontWeight: 700, fontSize: '.95rem', marginBottom: 5 }}>{c.label}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '.72rem', lineHeight: 1.55, marginBottom: 12 }}>{c.desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="chip" style={{ background: 'rgba(245,200,66,0.1)', color: 'var(--gold)', border: '1px solid rgba(245,200,66,0.2)', fontSize: 8 }}>{c.count} வகைகள்</span>
              <span style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '.75rem', fontWeight: 700 }}>பார்க்க <IArrow /></span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 36 }}>
        <button className="btn-gold" onClick={onOrderClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          முழு மெனு & ஆர்டர் செய்ய <IArrow />
        </button>
      </div>
    </section>
  );
};

/* ── Features ───────────────────────────────────────── */
const Features = () => {
  const ref = useReveal();
  return (
    <section id="features" ref={ref} className="reveal" style={{ padding: 'clamp(60px,8vw,100px) clamp(20px,5vw,60px)', background: 'rgba(0,0,0,0.10)' }}>
      <SecHead chip="✦ ஏன் GK?" title="எங்கள் சிறப்பம்சங்கள்" />
      <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {FEATURES.map((f, i) => (
          <div key={i} className="glass-card" style={{ padding: '26px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ width: 46, height: 46, borderRadius: 14, background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}>{f.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-tamil)', fontWeight: 700, fontSize: '1rem' }}>{f.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '.85rem', lineHeight: 1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── Testimonial ────────────────────────────────────── */
const Testimonial = () => {
  const ref = useReveal();
  return (
    <section ref={ref} className="reveal" style={{ padding: 'clamp(36px,5vw,70px) clamp(20px,5vw,60px)' }}>
      <div style={{ borderRadius: 'var(--radius-2xl)', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, rgba(245,200,66,0.09) 0%, rgba(22,56,22,0.24) 100%)', border: '1px solid rgba(245,200,66,0.18)', padding: 'clamp(40px,5.5vw,68px) clamp(26px,4.5vw,68px)', textAlign: 'center' }}>
        {[180, 120, 70].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: -s / 3, right: -s / 3, width: s, height: s, borderRadius: '50%', border: `1px solid rgba(245,200,66,${0.06 + i * .025})`, animation: `spin-slow ${14 + i * 5}s linear ${i % 2 ? 'reverse' : ''} infinite`, pointerEvents: 'none' }} />
        ))}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 18 }}>
          {[...Array(5)].map((_, i) => <span key={i} style={{ color: 'var(--gold)' }}><IStar /></span>)}
        </div>
        <blockquote style={{ fontFamily: 'var(--font-tamil)', fontSize: 'clamp(1rem,2.4vw,1.28rem)', fontStyle: 'italic', lineHeight: 1.82, maxWidth: 560, margin: '0 auto 18px', color: 'var(--text-secondary)' }}>
          "GK Home Foods-இன் சத்துமாவு மற்றும் பொடி வகைகள் அருமையாக இருந்தன! குழந்தைகளுக்கான ஸ்பெஷல் சத்துமாவு கண்டிப்பாக வாங்க வேண்டியது."
        </blockquote>
        <p style={{ fontSize: '.83rem', color: 'var(--gold)', fontWeight: 700 }}>— Kavitha R., கம்பம்</p>
      </div>
    </section>
  );
};

/* ── Location ───────────────────────────────────────── */
const Location = () => {
  const ref = useReveal();
  const mapEmbedUrl = "https://maps.google.com/maps?q=146+Odaikarai+Street+Cumbum+Tamil+Nadu+625516&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const url = "https://www.google.com/maps/search/?api=1&query=146+Odaikarai+Street+Cumbum+Tamil+Nadu+625516";

  return (
    <section ref={ref} className="reveal" style={{ padding: 'clamp(56px,7vw,90px) clamp(20px,5vw,60px)' }}>
      <SecHead chip="✦ இருப்பிடம்" title="எங்களை எங்கே காணலாம்?" />
      <div className="glass-card" style={{ overflow: 'hidden', borderRadius: 'var(--radius-2xl)' }}>

        <div style={{ height: 320, background: 'rgba(0,0,0,0.5)', position: 'relative', borderRadius: 'var(--radius-2xl) var(--radius-2xl) 0 0' }}>
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(100%)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 40px rgba(3,15,3,1)' }}></div>
        </div>

        <div style={{ padding: '20px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, cursor: 'pointer', transition: 'background-color 0.2s' }}
          onClick={() => window.open(url, '_blank')}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}><IMap /></div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '.95rem', marginBottom: 2 }}>146, ஓடைக்கரை தெரு</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '.8rem' }}>கம்பம், தமிழ்நாடு — 625 516</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold)', fontSize: '.83rem', fontWeight: 700 }}>Google Maps-இல் பார்க்க <IArrow /></div>
        </div>
      </div>
    </section>
  );
};

/* ── Contact ────────────────────────────────────────── */
const Contact = ({ onOrderClick }) => {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="reveal" style={{ padding: 'clamp(36px,5vw,70px) clamp(20px,5vw,60px) clamp(80px,10vw,110px)' }}>
      <SecHead chip="✦ தொடர்பு கொள்ளுங்கள்" title="இப்போதே அழைக்கவும்!" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22 }}>
        <div style={{ flex: '1 1 300px', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(145deg,#0d3010 0%,#163818 55%,#28682c 100%)', border: '1px solid rgba(245,200,66,0.22)', padding: '40px 34px', boxShadow: '0 28px 72px rgba(0,0,0,0.42)', animation: 'fadeUp 0.8s ease-out' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200, background: 'radial-gradient(circle at 100% 0%,rgba(245,200,66,0.09),transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, paddingBottom: 22, borderBottom: '1px solid rgba(245,200,66,0.12)' }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, border: '2px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, color: 'var(--gold)', flexShrink: 0, animation: 'pulse-glow 2.5s ease infinite' }}>GK</div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 5 }}>GK HOME FOODS</h3>
              <div className="chip" style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)', color: 'var(--gold)', fontSize: 8, letterSpacing: '2px', padding: '3px 10px' }}>HEALTHY & NATURAL</div>
            </div>
          </div>
          {[{ icon: <IMap />, content: '146, ஓடைக்கரை தெரு, கம்பம் - 625 516.' }, { icon: <IPhone />, content: '70109 25240', big: true }].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
              <div style={{ width: 40, height: 40, borderRadius: 13, background: 'rgba(245,200,66,0.08)', border: '1px solid rgba(245,200,66,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}>{row.icon}</div>
              <span style={{ fontFamily: row.big ? 'var(--font-body)' : 'var(--font-tamil)', fontSize: row.big ? '1.28rem' : '.92rem', fontWeight: row.big ? 800 : 400, color: row.big ? '#fff' : 'var(--text-secondary)' }}>{row.content}</span>
            </div>
          ))}
        </div>
        <div className="glass-card" style={{ flex: '1 1 300px', padding: '40px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 16, textAlign: 'center' }}>
          <div style={{ color: 'var(--gold)' }}><IBag size={48} /></div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 }}>இப்போதே ஆர்டர் செய்யுங்கள்!</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.82, fontSize: '.88rem', maxWidth: 300 }}>
            கம்பம் மற்றும் சுற்றுப்பட்ட பகுதிகளில் நேரடி டெலிவரி வசதி உள்ளது. வீட்டிலிருந்தே ஆர்டர் செய்யலாம்.
          </p>
          <button className="btn-gold" onClick={onOrderClick} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <IPhone /> 70109 25240
          </button>
          <p style={{ fontSize: '.76rem', color: 'var(--text-muted)' }}>திங்கள் – ஞாயிறு: காலை 8 மணி – இரவு 8 மணி</p>
        </div>
      </div>
    </section>
  );
};

/* ── Footer ─────────────────────────────────────────── */
const Footer = () => (
  <footer style={{ padding: '26px 22px', borderTop: '1px solid rgba(255,255,255,0.055)', textAlign: 'center' }}>
    <p style={{ fontFamily: 'var(--font-display)', fontSize: '.96rem', marginBottom: 5 }}>
      <span className="gold-text">GK HOME FOODS</span>
    </p>
    <p style={{ color: 'var(--text-muted)', fontSize: '.72rem', letterSpacing: .4 }}>© 2026 GK Home Foods. All Rights Reserved. | கம்பம், தமிழ்நாடு.</p>
  </footer>
);

/* ── Root ───────────────────────────────────────────── */
export default function Home({ onOrderClick }) {
  const handleOrder = onOrderClick || (() => window.open('tel:+917010925240'));
  return (
    <div style={{ position: 'relative' }}>
      <GlobalStyles />
      <Navbar onOrderClick={handleOrder} />
      <Hero onOrderClick={handleOrder} />
      <Ticker />
      <Products onOrderClick={handleOrder} />
      <Features />
      <Testimonial />
      <Location />
      <Contact onOrderClick={handleOrder} />
      <Footer />
      <MobileNav onOrderClick={handleOrder} />
    </div>
  );
}