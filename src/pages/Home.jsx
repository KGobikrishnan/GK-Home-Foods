import React, { useState, useEffect, useRef } from 'react';

/* =====================================================
   GK HOME FOODS — Premium Glassmorphism Redesign
   Fonts: Hind Madurai (Tamil), Playfair Display (EN)
   Theme: Deep Forest Green + Liquid Gold + Glass
   ===================================================== */

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --g1: #041a04;
      --g2: #0a2e0a;
      --g3: #133813;
      --g4: #1b5e20;
      --gold: #FFD700;
      --gold2: #FFC200;
      --gold-glow: rgba(255,215,0,0.35);
      --glass: rgba(255,255,255,0.07);
      --glass-border: rgba(255,255,255,0.12);
      --glass-hover: rgba(255,255,255,0.12);
      --text-primary: #fff;
      --text-secondary: rgba(255,255,255,0.72);
      --text-muted: rgba(255,255,255,0.42);
      --font-tamil: 'Hind Madurai', sans-serif;
      --font-display: 'Playfair Display', serif;
      --font-body: 'DM Sans', sans-serif;
      --radius-xl: 24px;
      --radius-2xl: 36px;
    }

    html { scroll-behavior: smooth; }
    body {
      background: linear-gradient(145deg, var(--g1) 0%, var(--g2) 30%, var(--g3) 65%, var(--g4) 100%);
      background-attachment: fixed;
      min-height: 100vh;
      font-family: var(--font-tamil);
      color: var(--text-primary);
      overflow-x: hidden;
    }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--g1); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 10px; }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
    @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 0 0 var(--gold-glow); } 50% { box-shadow: 0 0 0 14px rgba(255,215,0,0); } }
    @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes badge-float { 0%,100% { transform: translate(-50%,-100%) rotate(0deg); } 50% { transform: translate(-50%,-108%) rotate(0deg); } }
    @keyframes reveal { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
    @keyframes slide-in-left { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }

    .anim-fade-up { animation: fadeUp 0.7s cubic-bezier(.22,.68,0,1.2) both; }
    .d1 { animation-delay: 0.08s; } .d2 { animation-delay: 0.18s; }
    .d3 { animation-delay: 0.3s; }  .d4 { animation-delay: 0.44s; }
    .d5 { animation-delay: 0.58s; }

    .glass-card {
      background: var(--glass);
      backdrop-filter: blur(22px) saturate(1.5);
      -webkit-backdrop-filter: blur(22px) saturate(1.5);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-xl);
      transition: background 0.28s, transform 0.28s ease, box-shadow 0.28s;
    }
    .glass-card:hover {
      background: var(--glass-hover);
      transform: translateY(-5px);
      box-shadow: 0 24px 64px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,215,0,0.1);
    }

    .gold-text {
      background: linear-gradient(90deg, #FFD700, #FFF9C4, #FFD700, #FFC200);
      background-size: 220% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3.5s linear infinite;
    }

    .bg-orb {
      position: absolute; border-radius: 50%;
      filter: blur(90px); pointer-events: none; z-index: 0;
    }

    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(.22,.68,0,1.2); }
    .reveal.in { opacity: 1; transform: none; }

    .nav-glass {
      background: rgba(4,26,4,0.72);
      backdrop-filter: blur(28px) saturate(2);
      -webkit-backdrop-filter: blur(28px) saturate(2);
      border-bottom: 1px solid rgba(255,215,0,0.1);
    }

    .btn-gold {
      background: linear-gradient(135deg, #FFD700 0%, #FFC200 100%);
      color: #0a2e0a; border: none;
      font-family: var(--font-tamil); font-weight: 700;
      font-size: 1rem; padding: 15px 34px;
      border-radius: 100px; cursor: pointer;
      box-shadow: 0 8px 24px rgba(255,215,0,0.38);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .btn-gold:hover { transform: scale(1.04); box-shadow: 0 14px 36px rgba(255,215,0,0.55); }

    .btn-ghost {
      background: transparent; color: var(--gold);
      border: 1.5px solid rgba(255,215,0,0.45);
      font-family: var(--font-tamil); font-weight: 600;
      font-size: 0.95rem; padding: 13px 30px;
      border-radius: 100px; cursor: pointer;
      transition: background 0.2s, border-color 0.2s;
    }
    .btn-ghost:hover { background: rgba(255,215,0,0.1); border-color: var(--gold); }

    .chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 5px 13px; border-radius: 100px;
      font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
    }

    .gold-line { width: 44px; height: 3px; background: linear-gradient(90deg, var(--gold), transparent); border-radius: 10px; margin: 10px 0 22px; }
    .gold-line.c { margin: 10px auto 22px; }

    .shine {
      position: relative; overflow: hidden;
    }
    .shine::after {
      content: '';
      position: absolute; top: 0; left: -120%;
      width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
      transition: left 0.6s ease;
    }
    .shine:hover::after { left: 150%; }

    /* Responsive */
    @media (min-width: 768px) {
      .grid-2 { grid-template-columns: repeat(2, 1fr) !important; }
      .grid-3 { grid-template-columns: repeat(3, 1fr) !important; }
      .flex-row { flex-direction: row !important; }
      .hero-layout { flex-direction: row !important; text-align: left !important; align-items: center; }
      .hero-text { max-width: 58%; }
      .hero-img-box { display: block !important; }
      .stats-row { flex-direction: row !important; }
    }
    @media (min-width: 1024px) {
      .grid-3-lg { grid-template-columns: repeat(3, 1fr) !important; }
    }
  `}</style>
);

/* ── Icons ─────────────────────────────────────────── */
const ILeaf = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z" /><path d="M11 20s-1-4-1-7" /></svg>;
const IFlame = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>;
const IHeart = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
const ITruck = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>;
const ICheck = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>;
const IStar = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
const IPhone = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
const IMap = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
const IArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;

/* ── Scroll Reveal Hook ─────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Products Data ──────────────────────────────────── */
const PRODUCTS = [
  { name: 'இடியாப்ப மாவு', en: 'Idiyappam Flour', desc: 'கல்லில் ஆட்டிய தூய அரிசி மாவு', emoji: '🌾', badge: 'Best Seller', price: '₹80 / 500g' },
  { name: 'கொத்தமல்லி பொடி', en: 'Coriander Powder', desc: 'சுட்டு பொடித்த மணமணக்கும் தனியா', emoji: '🌿', badge: 'Fresh', price: '₹60 / 100g' },
  { name: 'மிளகாய் பொடி', en: 'Chilli Powder', desc: 'கன்னிய செம்மிளகாய் பொடி', emoji: '🌶️', badge: 'Spicy', price: '₹70 / 100g' },
  { name: 'ரவா', en: 'Rava / Sooji', desc: 'தூய கோதுமையில் இருந்து தயாரிக்கப்பட்டது', emoji: '🫓', badge: 'Pure', price: '₹65 / 500g' },
  { name: 'சாம்பார் பொடி', en: 'Sambar Powder', desc: 'பாரம்பரிய செய்முறையில் கைவினை பொடி', emoji: '🍲', badge: 'Traditional', price: '₹90 / 100g' },
  { name: 'துவரம் பருப்பு', en: 'Toor Dal', desc: 'ஆரோக்கியமான, கேடயமற்ற பருப்பு வகை', emoji: '🫘', badge: 'Organic', price: '₹120 / 500g' },
];

const FEATURES = [
  { icon: <ILeaf />, title: 'இயற்கையானது', desc: 'ரசாயனம் சேர்க்காத, தூய இயற்கை முறையில் தயாரிப்பு.' },
  { icon: <IFlame />, title: 'கைமுறை தயாரிப்பு', desc: 'பாரம்பரிய கல் ஆட்டு முறையில் பக்குவமாக தயாரிக்கப்படுகிறது.' },
  { icon: <IHeart />, title: 'அன்போடு தயாரிக்கப்பட்டது', desc: 'உங்கள் குடும்பத்தை மனதில் வைத்து, அக்கறையுடன் செய்யப்படுகிறது.' },
  { icon: <ITruck />, title: 'வீட்டு டெலிவரி', desc: 'கம்பம் மற்றும் சுற்றுப்பட்ட பகுதிகளில் நேரடி டெலிவரி.' },
  { icon: <ICheck />, title: '100% சுத்தம்', desc: 'சுகாதாரமான சூழலில் அனைத்து தரக்கட்டுப்பாட்டுடன் தயாரிக்கிறோம்.' },
  { icon: <IStar />, title: '7+ வருட நம்பகம்', desc: 'ஆயிரக்கணக்கான குடும்பங்களின் நம்பிக்கையான தேர்வு.' },
];

/* ── Navbar ─────────────────────────────────────────── */
const Navbar = ({ onOrderClick }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={scrolled ? 'nav-glass' : ''} style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
      padding: '0 clamp(16px,4vw,40px)', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.35s',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 13,
          background: 'linear-gradient(135deg,var(--gold) 0%,var(--gold2) 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 14, color: '#0a2e0a',
          boxShadow: '0 4px 18px var(--gold-glow)', flexShrink: 0,
        }}>GK</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.1 }}>GK HOME FOODS</div>
          <div style={{ fontSize: 9, letterSpacing: '2px', color: 'var(--gold)', fontWeight: 700, opacity: 0.8 }}>HEALTHY & NATURAL</div>
        </div>
      </div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
        {[['தயாரிப்புகள்', '#products'], ['சிறப்பம்சங்கள்', '#features'], ['தொடர்பு', '#contact']].map(([l, h]) => (
          <a key={l} href={h} style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', cursor: 'pointer', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            className="desktop-only">
            {l}
          </a>
        ))}
        <button className="btn-gold" onClick={onOrderClick} style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
          ஆர்டர் →
        </button>
      </div>

      <style>{`.desktop-only { display: none; } @media(min-width:768px){.desktop-only{display:block;}}`}</style>
    </nav>
  );
};

/* ── Hero ───────────────────────────────────────────── */
const Hero = ({ onOrderClick }) => (
  <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 64, overflow: 'hidden' }}>
    {/* Orbs */}
    <div className="bg-orb" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(27,94,32,0.55) 0%, transparent 70%)', top: -120, right: -200 }} />
    <div className="bg-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,215,0,0.07) 0%, transparent 70%)', bottom: 0, left: -100 }} />

    {/* BG image */}
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200" alt=""
        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(170deg, rgba(4,26,4,0.2) 0%, rgba(4,26,4,0.92) 100%)' }} />
    </div>

    <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: 'clamp(60px,10vw,100px) clamp(24px,6vw,80px)' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>

        {/* Eyebrow */}
        <div className="anim-fade-up chip" style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.28)', color: 'var(--gold)', marginBottom: 28, display: 'inline-flex' }}>
          ✦ 100% இயற்கை தயாரிப்பு ✦
        </div>

        {/* Headline */}
        <h1 className="anim-fade-up d1" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,9vw,5.5rem)', fontWeight: 900, lineHeight: 1.02, marginBottom: 24 }}>
          <span style={{ display: 'block', fontStyle: 'italic', fontSize: '0.5em', color: 'var(--text-secondary)', letterSpacing: '0.08em', marginBottom: 6 }}>ஆரோக்கியமான</span>
          <span className="gold-text">சுவை!</span>
        </h1>

        {/* Sub */}
        <p className="anim-fade-up d2" style={{ fontFamily: 'var(--font-tamil)', fontSize: 'clamp(0.95rem,2.2vw,1.1rem)', color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 44, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
          நமது பாரம்பரிய முறையில் கல்லில் ஆட்டிய மாவு மற்றும் கைப்பட வறுத்த மணமணக்கும் பொடி வகைகள் — உங்கள் வீட்டிற்கே டெலிவரி!
        </p>

        {/* CTAs */}
        <div className="anim-fade-up d3" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-gold" onClick={onOrderClick}>ஆர்டர் செய்ய 🍱</button>
          <button className="btn-ghost" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            தயாரிப்புகள் பார்க்க
          </button>
        </div>

        {/* Stats */}
        <div className="anim-fade-up d4" style={{ display: 'flex', justifyContent: 'center', marginTop: 64, gap: 0 }}>
          {[['7+', 'ஆண்டு அனுபவம்'], ['100%', 'இயற்கை'], ['1000+', 'குடும்பங்கள்']].map(([v, l], i) => (
            <div key={i} style={{ textAlign: 'center', padding: '0 clamp(16px,4vw,36px)', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,4vw,2.2rem)', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>{v}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: 5, letterSpacing: 0.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Scroll line */}
    <div style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
      <div style={{ width: 1, height: 42, background: 'linear-gradient(180deg,var(--gold),transparent)', margin: '0 auto', animation: 'fadeIn 1.5s ease infinite alternate' }} />
    </div>
  </section>
);

/* ── Section Header ─────────────────────────────────── */
const SecHead = ({ chip, title, sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 52 }}>
    {chip && <div className="chip" style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)', color: 'var(--gold)', marginBottom: 16, display: 'inline-flex' }}>{chip}</div>}
    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,4vw,2.8rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 10 }}>{title}</h2>
    <div className="gold-line c" />
    {sub && <p style={{ color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto', fontSize: '1rem', lineHeight: 1.7 }}>{sub}</p>}
  </div>
);

/* ── Products ───────────────────────────────────────── */
const Products = () => {
  const ref = useReveal();
  return (
    <section id="products" ref={ref} className="reveal" style={{ padding: 'clamp(64px,9vw,110px) clamp(20px,5vw,64px)' }}>
      <SecHead chip="✦ எங்கள் தயாரிப்புகள்" title="சுத்தமான சுவை" sub="கல்லில் ஆட்டிய மாவு மற்றும் கைவினை பொடி வகைகள் — அனைத்தும் இயற்கையான முறையில்." />
      <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }} className="grid-3-lg">
        {PRODUCTS.map((p, i) => (
          <div key={i} className="glass-card shine" style={{ padding: '28px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <span style={{ fontSize: '2.7rem', lineHeight: 1, display: 'block', animation: `float 3s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>{p.emoji}</span>
              <span className="chip" style={{ background: 'rgba(255,215,0,0.12)', color: 'var(--gold)', border: '1px solid rgba(255,215,0,0.22)', fontSize: 9 }}>{p.badge}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-tamil)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 3 }}>{p.name}</h3>
            <p style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', marginBottom: 12 }}>{p.en}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: 20 }}>{p.desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: '1px solid var(--glass-border)' }}>
              <span style={{ color: 'var(--gold)', fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '1rem' }}>{p.price}</span>
              <button style={{ background: 'rgba(255,215,0,0.12)', color: 'var(--gold)', border: '1px solid rgba(255,215,0,0.25)', borderRadius: 100, padding: '7px 15px', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, transition: 'background 0.2s', fontFamily: 'var(--font-tamil)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,215,0,0.28)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,215,0,0.12)'}>
                ஆர்டர் <IArrow />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── Features ───────────────────────────────────────── */
const Features = () => {
  const ref = useReveal();
  return (
    <section id="features" ref={ref} className="reveal" style={{ padding: 'clamp(64px,9vw,110px) clamp(20px,5vw,64px)', background: 'rgba(0,0,0,0.12)' }}>
      <SecHead chip="✦ ஏன் GK?" title="எங்கள் சிறப்பம்சங்கள்" />
      <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))' }} className="grid-3">
        {FEATURES.map((f, i) => (
          <div key={i} className="glass-card" style={{ padding: '30px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}>{f.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-tamil)', fontWeight: 700, fontSize: '1.05rem' }}>{f.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>{f.desc}</p>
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
    <section ref={ref} className="reveal" style={{ padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,64px)' }}>
      <div style={{
        borderRadius: 'var(--radius-2xl)', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(255,215,0,0.1) 0%, rgba(27,94,32,0.22) 100%)',
        border: '1px solid rgba(255,215,0,0.2)',
        padding: 'clamp(44px,6vw,72px) clamp(28px,5vw,72px)',
        textAlign: 'center',
      }}>
        {/* Decorative rings */}
        {[200, 140, 80].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: -s / 3, right: -s / 3, width: s, height: s, borderRadius: '50%', border: `1px solid rgba(255,215,0,${0.06 + i * 0.03})`, animation: `spin-slow ${15 + i * 5}s linear ${i % 2 ? 'reverse' : ''} infinite`, pointerEvents: 'none' }} />
        ))}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
          {[...Array(5)].map((_, i) => <span key={i} style={{ color: 'var(--gold)' }}><IStar /></span>)}
        </div>
        <blockquote style={{ fontFamily: 'var(--font-tamil)', fontSize: 'clamp(1.05rem,2.5vw,1.35rem)', fontStyle: 'italic', lineHeight: 1.8, maxWidth: 580, margin: '0 auto 20px', color: 'var(--text-secondary)' }}>
          "GK Home Foods-இன் இடியாப்ப மாவு அருமையாக இருந்தது! சுத்தம், மணம், சுவை — எல்லாமே perfect. இனி இங்கிருந்துதான் வாங்குவேன்."
        </blockquote>
        <p style={{ fontSize: '0.85rem', color: 'var(--gold)', fontWeight: 700 }}>— Priya S., கம்பம்</p>
      </div>
    </section>
  );
};

/* ── Location ───────────────────────────────────────── */
const Location = () => {
  const ref = useReveal();
  const url = "https://www.google.com/maps/search/?api=1&query=146+Odaikarai+Street+Cumbum+Tamil+Nadu+625516";
  return (
    <section ref={ref} className="reveal" style={{ padding: 'clamp(60px,8vw,100px) clamp(20px,5vw,64px)' }}>
      <SecHead chip="✦ இருப்பிடம்" title="எங்களை எங்கே காணலாம்?" />
      <div className="glass-card" style={{ overflow: 'hidden', cursor: 'pointer', borderRadius: 'var(--radius-2xl)', transition: 'transform 0.3s' }}
        onClick={() => window.open(url, '_blank')}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.015)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
        {/* Faux map */}
        <div style={{ height: 200, background: 'linear-gradient(135deg,#0b2e0b,#193a19)', position: 'relative', overflow: 'hidden' }}>
          {[...Array(9)].map((_, i) => <div key={i} style={{ position: 'absolute', left: `${i * 12}%`, top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.04)' }} />)}
          {[...Array(7)].map((_, i) => <div key={i} style={{ position: 'absolute', top: `${i * 16}%`, left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.04)' }} />)}
          {/* "roads" */}
          <div style={{ position: 'absolute', top: '48%', left: 0, right: 0, height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3 }} />
          <div style={{ position: 'absolute', left: '42%', top: 0, bottom: 0, width: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3 }} />
          {/* pin */}
          <div style={{ position: 'absolute', top: '48%', left: '42%', transform: 'translate(-50%,-100%)', animation: 'badge-float 2s ease-in-out infinite', zIndex: 5 }}>
            <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,var(--gold),var(--gold2))', borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(255,215,0,0.55)' }}>
              <div style={{ transform: 'rotate(45deg)', color: '#0a2e0a' }}><IMap /></div>
            </div>
          </div>
          {/* Glow under pin */}
          <div style={{ position: 'absolute', top: '52%', left: '42%', transform: 'translateX(-50%)', width: 60, height: 16, background: 'radial-gradient(ellipse, rgba(255,215,0,0.35) 0%, transparent 80%)', borderRadius: '50%' }} />
        </div>
        {/* Address row */}
        <div style={{ padding: '22px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}><IMap /></div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>146, ஓடைக்கரை தெரு</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem' }}>கம்பம், தமிழ்நாடு — 625 516</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 700 }}>மேப்-இல் பார்க்க <IArrow /></div>
        </div>
      </div>
    </section>
  );
};

/* ── Contact ────────────────────────────────────────── */
const Contact = ({ onOrderClick }) => {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="reveal" style={{ padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,64px) clamp(80px,10vw,120px)' }}>
      <SecHead chip="✦ தொடர்பு கொள்ளுங்கள்" title="இப்போதே அழைக்கவும்!" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="flex-row">

        {/* Digital Card */}
        <div style={{
          flex: 1, borderRadius: 'var(--radius-2xl)', overflow: 'hidden', position: 'relative',
          background: 'linear-gradient(145deg,#0e3412 0%,#1b5e20 55%,#2e7d32 100%)',
          border: '1px solid rgba(255,215,0,0.22)', padding: '44px 36px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.45)'
        }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: 220, height: 220, background: 'radial-gradient(circle at 100% 0%,rgba(255,215,0,0.1),transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: 160, height: 160, background: 'radial-gradient(circle at 0% 100%,rgba(255,215,0,0.05),transparent 65%)', pointerEvents: 'none' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 32, paddingBottom: 24, borderBottom: '1px solid rgba(255,215,0,0.14)' }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, border: '2px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 24, color: 'var(--gold)', flexShrink: 0, animation: 'pulse-glow 2.5s ease infinite' }}>GK</div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, marginBottom: 5 }}>GK HOME FOODS</h3>
              <div className="chip" style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)', color: 'var(--gold)', fontSize: 9, letterSpacing: '2px', padding: '3px 10px' }}>HEALTHY & NATURAL</div>
            </div>
          </div>

          {[
            { icon: <IMap />, content: '146, ஓடைக்கரை தெரு, கம்பம் - 625 516.' },
            { icon: <IPhone />, content: '70109 25240', big: true },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}>{row.icon}</div>
              <span style={{ fontFamily: row.big ? 'var(--font-body)' : 'var(--font-tamil)', fontSize: row.big ? '1.35rem' : '0.95rem', fontWeight: row.big ? 800 : 400, color: row.big ? '#fff' : 'var(--text-secondary)' }}>{row.content}</span>
            </div>
          ))}
        </div>

        {/* CTA Glass Card */}
        <div className="glass-card" style={{ flex: 1, padding: '44px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 18, textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem' }}>🛒</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800 }}>இப்போதே ஆர்டர் செய்யுங்கள்!</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.92rem', maxWidth: 320 }}>
            கம்பம் மற்றும் சுற்றுப்பட்ட பகுதிகளில் நேரடி டெலிவரி வசதி உள்ளது. அன்றாட தேவைக்கேற்ற தயாரிப்புகளை வீட்டிலிருந்தே ஆர்டர் செய்யலாம்.
          </p>
          <button className="btn-gold" onClick={onOrderClick} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <IPhone /> 70109 25240
          </button>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>திங்கள் – ஞாயிறு: காலை 8 மணி – இரவு 8 மணி</p>
        </div>

      </div>
    </section>
  );
};

/* ── Footer ─────────────────────────────────────────── */
const Footer = () => (
  <footer style={{ padding: '28px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 6 }}>
      <span className="gold-text">GK HOME FOODS</span>
    </p>
    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', letterSpacing: 0.5 }}>© 2026 GK Home Foods. All Rights Reserved. | கம்பம், தமிழ்நாடு.</p>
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
      <Products />
      <Features />
      <Testimonial />
      <Location />
      <Contact onOrderClick={handleOrder} />
      <Footer />
    </div>
  );
}