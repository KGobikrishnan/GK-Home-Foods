import React, { useState } from 'react';

/* =====================================================
   GK HOME FOODS — Order Page (Glassmorphism Theme)
   Perfectly matches Home.jsx design system
   ===================================================== */

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --g1: #041a04; --g2: #0a2e0a; --g3: #133813; --g4: #1b5e20;
      --gold: #FFD700; --gold2: #FFC200; --gold-glow: rgba(255,215,0,0.35);
      --glass: rgba(255,255,255,0.07); --glass-border: rgba(255,255,255,0.12);
      --glass-hover: rgba(255,255,255,0.12);
      --text-primary: #fff; --text-secondary: rgba(255,255,255,0.72);
      --text-muted: rgba(255,255,255,0.42);
      --font-tamil: 'Hind Madurai', sans-serif;
      --font-display: 'Playfair Display', serif;
      --font-body: 'DM Sans', sans-serif;
      --radius-xl: 24px; --radius-2xl: 36px;
    }

    html { scroll-behavior: smooth; }
    body {
      background: linear-gradient(145deg,var(--g1) 0%,var(--g2) 30%,var(--g3) 65%,var(--g4) 100%);
      background-attachment: fixed;
      min-height: 100vh; font-family: var(--font-tamil);
      color: var(--text-primary); overflow-x: hidden;
    }
    ::-webkit-scrollbar { width:5px; }
    ::-webkit-scrollbar-track { background:var(--g1); }
    ::-webkit-scrollbar-thumb { background:var(--gold); border-radius:10px; }

    @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes slideUp { from{opacity:0;transform:translateY(36px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
    @keyframes pop     { 0%{transform:scale(1)} 50%{transform:scale(1.18)} 100%{transform:scale(1)} }

    .glass-card {
      background: var(--glass);
      backdrop-filter: blur(22px) saturate(1.5);
      -webkit-backdrop-filter: blur(22px) saturate(1.5);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-xl);
      transition: background 0.28s, transform 0.28s, box-shadow 0.28s;
    }
    .glass-card:hover {
      background: var(--glass-hover);
      transform: translateY(-4px);
      box-shadow: 0 22px 60px rgba(0,0,0,0.38), 0 0 0 1px rgba(255,215,0,0.1);
    }
    .gold-text {
      background: linear-gradient(90deg,#FFD700,#FFF9C4,#FFD700,#FFC200);
      background-size: 220% auto;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: shimmer 3.5s linear infinite;
    }
    .nav-glass {
      background: rgba(4,26,4,0.78);
      backdrop-filter: blur(28px) saturate(2);
      -webkit-backdrop-filter: blur(28px) saturate(2);
      border-bottom: 1px solid rgba(255,215,0,0.1);
    }
    .btn-gold {
      background: linear-gradient(135deg,#FFD700 0%,#FFC200 100%);
      color: #0a2e0a; border: none;
      font-family: var(--font-tamil); font-weight: 700;
      border-radius: 100px; cursor: pointer;
      box-shadow: 0 8px 24px rgba(255,215,0,0.38);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .btn-gold:hover { transform:scale(1.04); box-shadow:0 14px 36px rgba(255,215,0,0.55); }

    .chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 11px; border-radius: 100px;
      font-size: 10px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase;
    }
    .gold-line { width:40px; height:3px; background:linear-gradient(90deg,var(--gold),transparent); border-radius:10px; margin:8px auto 20px; }

    .qty-btn {
      width:34px; height:34px; border-radius:10px; border:none;
      background: rgba(255,215,0,0.1); color:var(--gold);
      font-weight:900; font-size:20px; cursor:pointer;
      display:flex; align-items:center; justify-content:center;
      border:1px solid rgba(255,215,0,0.2);
      transition: background 0.2s, transform 0.15s;
      line-height:1;
    }
    .qty-btn:hover { background:rgba(255,215,0,0.28); transform:scale(1.12); }
    .qty-btn:active { transform:scale(0.92); animation:pop 0.2s ease; }

    .gk-input {
      width:100%; padding:14px 18px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius:14px; color:#fff;
      font-family:var(--font-tamil); font-size:0.92rem;
      outline:none; transition:border-color 0.2s, background 0.2s;
    }
    .gk-input::placeholder { color:var(--text-muted); }
    .gk-input:focus { border-color:rgba(255,215,0,0.45); background:rgba(255,255,255,0.1); }

    .bg-orb {
      position:absolute; border-radius:50%;
      filter:blur(90px); pointer-events:none; z-index:0;
    }
    .shine { position:relative; overflow:hidden; }
    .shine::after {
      content:''; position:absolute; top:0; left:-120%;
      width:60%; height:100%;
      background:linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent);
      transition:left 0.55s;
    }
    .shine:hover::after { left:150%; }

    .cat-tab {
      padding:8px 18px; border-radius:100px;
      font-family:var(--font-tamil); font-size:0.8rem; font-weight:600;
      cursor:pointer; border:1px solid rgba(255,255,255,0.1);
      background:rgba(255,255,255,0.05); color:var(--text-secondary);
      transition:all 0.2s; white-space:nowrap; flex-shrink:0;
    }
    .cat-tab.active { background:rgba(255,215,0,0.14); color:var(--gold); border-color:rgba(255,215,0,0.38); }
    .cat-tab:hover { background:rgba(255,255,255,0.1); }

    .cart-bar {
      position:fixed; bottom:0; left:0; right:0; z-index:200;
      animation:slideUp 0.4s cubic-bezier(.22,.68,0,1.2) both;
    }
    .cart-inner {
      background:rgba(5,20,5,0.94);
      backdrop-filter:blur(30px) saturate(2);
      -webkit-backdrop-filter:blur(30px) saturate(2);
      border-top:1px solid rgba(255,215,0,0.2);
      border-radius:30px 30px 0 0;
      padding:20px clamp(16px,4vw,40px) clamp(20px,3vw,28px);
      box-shadow:0 -20px 60px rgba(0,0,0,0.65);
    }

    .form-overlay {
      position:fixed; inset:0; z-index:500;
      background:rgba(3,10,3,0.88);
      backdrop-filter:blur(18px);
      -webkit-backdrop-filter:blur(18px);
      display:flex; align-items:flex-end;
      animation:fadeIn 0.28s ease both;
    }
    .form-sheet {
      width:100%; max-height:92vh; overflow-y:auto;
      background:linear-gradient(160deg,#0c2e0c 0%,#143814 100%);
      border:1px solid rgba(255,215,0,0.18);
      border-radius:32px 32px 0 0;
      padding:clamp(28px,5vw,44px) clamp(20px,5vw,40px) 40px;
      box-shadow:0 -28px 80px rgba(0,0,0,0.75);
      animation:slideUp 0.42s cubic-bezier(.22,.68,0,1.2) both;
    }

    .waBtn {
      background:linear-gradient(135deg,#25D366 0%,#128C7E 100%);
      color:#fff; border:none; border-radius:100px;
      font-family:var(--font-tamil); font-weight:700;
      font-size:1rem; cursor:pointer;
      box-shadow:0 8px 24px rgba(37,211,102,0.4);
      transition:transform 0.2s, box-shadow 0.2s;
      width:100%; padding:18px;
      display:flex; align-items:center; justify-content:center; gap:10px;
    }
    .waBtn:hover { transform:scale(1.03); box-shadow:0 14px 36px rgba(37,211,102,0.55); }

    .badge-added { background:rgba(37,211,102,0.12); border:1px solid rgba(37,211,102,0.32); color:#4caf50; }

    @media(min-width:600px)  { .grid-products { grid-template-columns:repeat(2,1fr) !important; } }
    @media(min-width:1024px) { .grid-products { grid-template-columns:repeat(3,1fr) !important; } }
    @media(min-width:640px)  {
      .form-sheet { max-width:560px; margin:auto; border-radius:32px; margin-bottom:24px; max-height:88vh; }
      .form-2col  { display:grid !important; grid-template-columns:1fr 1fr; gap:12px; }
    }
  `}</style>
);

/* ── Icons ──────────────────────────────────────────── */
const IBack  = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>;
const ICart  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;
const IClose = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const ICheck = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IStar  = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IWA    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>;

/* ── Data ───────────────────────────────────────────── */
const PRODUCTS = [
  { id:1, name:'இட்லி பொடி',           en:'Idly Podi',          price:20,  unit:'250g',      category:'பொடி வகைகள்', desc:'பாரம்பரிய முறையில் கைப்படத் தயாரிக்கப்பட்டது.',     emoji:'🫙', badge:'Popular'    },
  { id:2, name:'இட்லி மாவு',           en:'Idly Batter',        price:50,  unit:'1 லிட்டர்', category:'மாவு வகைகள்', desc:'இயற்கையான முறையில் புளித்தது, ரசாயனம் அற்றது.',    emoji:'🥣', badge:'Fresh'      },
  { id:3, name:'சாம்பார் பொடி',        en:'Sambar Powder',      price:70,  unit:'200g',      category:'பொடி வகைகள்', desc:'மணமணக்கும் தரமான மசாலா பொருட்களின் கலவை.',          emoji:'🌶️', badge:'Spicy'      },
  { id:4, name:'தோசை பொடி',            en:'Dosa Podi',          price:70,  unit:'250g',      category:'பொடி வகைகள்', desc:'மொறுமொறுப்பான தோசைக்கு ஏற்ற சுவை.',                emoji:'🫓', badge:'Crispy'     },
  { id:5, name:'தோசை மாவு',            en:'Dosa Batter',        price:55,  unit:'1 லிட்டர்', category:'மாவு வகைகள்', desc:'மெல்லிய மற்றும் ருசியான தோசைக்கான மாவு.',           emoji:'🥞', badge:'Soft'       },
  { id:6, name:'பருப்பு பொடி',         en:'Lentil Powder',      price:45,  unit:'100g',      category:'பொடி வகைகள்', desc:'புரதம் நிறைந்தது, நெய்யுடன் சேர்த்துண்ண சிறந்தது.', emoji:'✨', badge:'Healthy'    },
  { id:7, name:'அரிசி கஞ்சி மாவு',    en:'Kanji Maavu',        price:90,  unit:'500g',      category:'சத்து மாவு',  desc:'பாரம்பரிய தானியங்களின் சத்துக்கள் நிறைந்தது.',       emoji:'🌾', badge:'Nutritious' },
  { id:8, name:'குழம்பு மிளகாய் தூள்', en:'Kuzhambu Chilli',  price:65,  unit:'250g',      category:'பொடி வகைகள்', desc:'அனைத்து குழம்பு வகைகளுக்கும் ஏற்ற காரம்.',          emoji:'🌿', badge:'Aromatic'   },
];

const CATEGORIES = ['அனைத்தும்', ...new Set(PRODUCTS.map(p => p.category))];

/* ── Main Component ─────────────────────────────────── */
export default function Order({ onBack }) {
  const [cart, setCart]               = useState({});
  const [activeTab, setActiveTab]     = useState('அனைத்தும்');
  const [showForm, setShowForm]       = useState(false);
  const [customer, setCustomer]       = useState({ name:'', address:'', area:'', landmark:'' });

  const updateQty  = (id, d) => setCart(p => ({ ...p, [id]: Math.max(0, (p[id] || 0) + d) }));
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = PRODUCTS.reduce((s, p) => s + (cart[p.id] || 0) * p.price, 0);
  const filtered   = activeTab === 'அனைத்தும்' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeTab);

  const sendOrder = () => {
    const items = PRODUCTS.filter(p => cart[p.id] > 0);
    if (!items.length)                            { alert('ஒரு பொருளைத் தேர்ந்தெடுக்கவும்!'); return; }
    if (!customer.name||!customer.address||!customer.area){ alert('பெயர், முகவரி, பகுதி கட்டாயம்!'); return; }

    let m = `*🌿 GK HOME FOODS - புதிய ஆர்டர்*\n━━━━━━━━━━━━━━━━━━\n`;
    m    += `👤 *பெயர்:* ${customer.name}\n📍 *பகுதி:* ${customer.area}\n🏠 *முகவரி:* ${customer.address}\n`;
    if (customer.landmark) m += `🏢 *அடையாளம்:* ${customer.landmark}\n`;
    m    += `━━━━━━━━━━━━━━━━━━\n`;
    items.forEach(p => { m += `✅ ${p.name} (${p.unit}) × ${cart[p.id]} = ₹${p.price * cart[p.id]}\n`; });
    m    += `━━━━━━━━━━━━━━━━━━\n*💰 மொத்தம்: ₹${totalPrice}*\n_உறுதிப்படுத்தவும்!_`;
    window.open(`https://wa.me/917010925240?text=${encodeURIComponent(m)}`, '_blank');
  };

  return (
    <div style={{ position:'relative', minHeight:'100vh' }}>
      <GlobalStyles />

      {/* Orbs */}
      <div className="bg-orb" style={{ width:500,height:500,background:'radial-gradient(circle,rgba(27,94,32,0.52),transparent 70%)',top:-80,right:-180 }} />
      <div className="bg-orb" style={{ width:350,height:350,background:'radial-gradient(circle,rgba(255,215,0,0.07),transparent 70%)',bottom:120,left:-80 }} />

      {/* ── Navbar ── */}
      <header className="nav-glass" style={{ position:'sticky',top:0,zIndex:100,padding:'0 clamp(16px,4vw,40px)',height:64,display:'flex',alignItems:'center',justifyContent:'space-between' }}>
        {/* Back */}
        <button onClick={onBack} style={{ display:'flex',alignItems:'center',gap:7,background:'rgba(255,215,0,0.1)',border:'1px solid rgba(255,215,0,0.25)',color:'var(--gold)',padding:'8px 15px',borderRadius:100,fontFamily:'var(--font-tamil)',fontWeight:600,fontSize:'0.85rem',cursor:'pointer',transition:'background 0.2s' }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,215,0,0.22)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,215,0,0.1)'}>
          <IBack /> பின்னால்
        </button>

        {/* Brand */}
        <div style={{ textAlign:'center' }}>
          <div style={{ fontFamily:'var(--font-display)',fontWeight:700,fontSize:'0.9rem',lineHeight:1.1 }}>GK HOME FOODS</div>
          <div style={{ fontSize:9,letterSpacing:'2px',color:'var(--gold)',fontWeight:700,opacity:0.8 }}>MENU</div>
        </div>

        {/* Cart icon */}
        <button onClick={() => totalItems > 0 && setShowForm(true)}
          style={{ position:'relative',background:'rgba(255,215,0,0.1)',border:'1px solid rgba(255,215,0,0.25)',color:'var(--gold)',width:44,height:44,borderRadius:13,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'background 0.2s' }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(255,215,0,0.22)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(255,215,0,0.1)'}>
          <ICart />
          {totalItems > 0 && (
            <span style={{ position:'absolute',top:-6,right:-6,width:20,height:20,borderRadius:'50%',background:'linear-gradient(135deg,var(--gold),var(--gold2))',color:'#0a2e0a',fontSize:10,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-body)' }}>
              {totalItems}
            </span>
          )}
        </button>
      </header>

      {/* ── Hero Strip ── */}
      <div style={{ padding:'clamp(36px,6vw,60px) clamp(20px,5vw,64px) 0',textAlign:'center',position:'relative',zIndex:1 }}>
        <div className="chip" style={{ background:'rgba(255,215,0,0.1)',border:'1px solid rgba(255,215,0,0.25)',color:'var(--gold)',marginBottom:18,display:'inline-flex' }}>
          ✦ 100% இயற்கை மற்றும் கைத்தயாரிப்பு ✦
        </div>
        <h1 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(2.1rem,6vw,3.2rem)',fontWeight:900,lineHeight:1.05,marginBottom:10 }}>
          <span className="gold-text">சுவையான மெனு</span>
        </h1>
        <div className="gold-line" />
        <p style={{ color:'var(--text-secondary)',fontSize:'clamp(0.88rem,2vw,1rem)',lineHeight:1.75,maxWidth:460,margin:'0 auto' }}>
          கல்லில் ஆட்டிய மாவு, கைவினை பொடி வகைகள் — நேரடியாக உங்கள் வீட்டிற்கு!
        </p>
      </div>

      {/* ── Category Tabs ── */}
      <div style={{ padding:'24px clamp(20px,5vw,64px) 0',position:'relative',zIndex:1 }}>
        <div style={{ display:'flex',gap:10,overflowX:'auto',paddingBottom:4,scrollbarWidth:'none' }}>
          {CATEGORIES.map(c => (
            <button key={c} className={`cat-tab${activeTab===c?' active':''}`} onClick={() => setActiveTab(c)}>{c}</button>
          ))}
        </div>
      </div>

      {/* ── Products ── */}
      <main style={{ padding:'22px clamp(20px,5vw,64px)',paddingBottom:totalItems>0?130:64,position:'relative',zIndex:1 }}>
        <div className="grid-products" style={{ display:'grid',gap:20,gridTemplateColumns:'1fr' }}>
          {filtered.map((p, i) => {
            const qty = cart[p.id] || 0;
            return (
              <div key={p.id} className="glass-card shine" style={{ overflow:'hidden' }}>
                {/* Card top */}
                <div style={{ padding:'22px 22px 0',display:'flex',gap:16,alignItems:'flex-start' }}>
                  {/* Emoji */}
                  <div style={{ width:58,height:58,borderRadius:18,background:'rgba(255,215,0,0.08)',border:'1px solid rgba(255,215,0,0.18)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.85rem',flexShrink:0,animation:`float 3s ease-in-out infinite`,animationDelay:`${i*0.22}s` }}>
                    {p.emoji}
                  </div>
                  {/* Info */}
                  <div style={{ flex:1,minWidth:0 }}>
                    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:8,marginBottom:5 }}>
                      <div>
                        <h3 style={{ fontFamily:'var(--font-tamil)',fontWeight:700,fontSize:'1rem',lineHeight:1.3,marginBottom:2 }}>{p.name}</h3>
                        <p style={{ fontSize:'0.7rem',color:'var(--text-muted)',fontFamily:'var(--font-body)' }}>{p.en}</p>
                      </div>
                      <div style={{ textAlign:'right',flexShrink:0 }}>
                        <div style={{ fontFamily:'var(--font-body)',fontWeight:800,fontSize:'1.1rem',color:'var(--gold)' }}>₹{p.price}</div>
                        <div style={{ fontSize:'0.67rem',color:'var(--text-muted)' }}>{p.unit}</div>
                      </div>
                    </div>
                    <p style={{ color:'var(--text-secondary)',fontSize:'0.83rem',lineHeight:1.65,marginBottom:10 }}>{p.desc}</p>
                    {/* Chips */}
                    <div style={{ display:'flex',gap:6,flexWrap:'wrap' }}>
                      <span className="chip" style={{ background:'rgba(255,215,0,0.1)',color:'var(--gold)',border:'1px solid rgba(255,215,0,0.2)',fontSize:9 }}>{p.badge}</span>
                      <span className="chip" style={{ background:'rgba(255,255,255,0.04)',color:'var(--text-muted)',border:'1px solid rgba(255,255,255,0.08)',fontSize:9 }}>{p.category}</span>
                      {qty > 0 && <span className="chip badge-added" style={{ fontSize:9 }}><ICheck /> சேர்க்கப்பட்டது</span>}
                    </div>
                  </div>
                </div>

                {/* Actions row */}
                <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 22px',marginTop:14,borderTop:'1px solid rgba(255,255,255,0.06)',background:'rgba(0,0,0,0.1)' }}>
                  <div style={{ display:'flex',gap:6,alignItems:'center' }}>
                    {[...Array(5)].map((_,i)=><span key={i} style={{ color:'rgba(255,215,0,0.4)' }}><IStar /></span>)}
                    <span style={{ fontSize:'0.7rem',color:'var(--text-muted)',marginLeft:4 }}>5.0</span>
                  </div>
                  <div style={{ display:'flex',alignItems:'center',gap:12 }}>
                    <button className="qty-btn" onClick={() => updateQty(p.id,-1)}>−</button>
                    <span style={{ fontFamily:'var(--font-body)',fontWeight:800,fontSize:'1.1rem',color:qty>0?'var(--gold)':'var(--text-muted)',minWidth:22,textAlign:'center',transition:'color 0.2s' }}>{qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(p.id,+1)}>+</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* ── Floating Cart Bar ── */}
      {totalItems > 0 && !showForm && (
        <div className="cart-bar">
          <div className="cart-inner">
            <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',gap:16 }}>
              <div>
                <div style={{ fontSize:'0.68rem',color:'var(--text-muted)',letterSpacing:1,fontWeight:600,marginBottom:2 }}>கார்ட்</div>
                <div style={{ fontFamily:'var(--font-display)',fontSize:'1.7rem',fontWeight:900,color:'var(--gold)',lineHeight:1 }}>₹{totalPrice}</div>
                <div style={{ fontSize:'0.73rem',color:'var(--text-secondary)',marginTop:2 }}>{totalItems} பொருட்கள்</div>
              </div>
              <button className="btn-gold" onClick={() => setShowForm(true)} style={{ fontSize:'0.95rem',padding:'15px 28px',display:'flex',alignItems:'center',gap:9 }}>
                <IWA /> ஆர்டர் செய்ய
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delivery Form Sheet ── */}
      {showForm && (
        <div className="form-overlay" onClick={e => { if(e.target===e.currentTarget) setShowForm(false); }}>
          <div className="form-sheet">

            {/* Sheet header */}
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:26 }}>
              <div>
                <h2 style={{ fontFamily:'var(--font-display)',fontSize:'1.55rem',fontWeight:800,lineHeight:1.1,marginBottom:4 }}>டெலிவரி விபரங்கள்</h2>
                <p style={{ color:'var(--text-muted)',fontSize:'0.82rem' }}>உங்கள் முகவரி உள்ளிடவும்</p>
              </div>
              <button onClick={() => setShowForm(false)} style={{ width:42,height:42,borderRadius:13,background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.12)',color:'var(--text-secondary)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',transition:'background 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.14)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.07)'}>
                <IClose />
              </button>
            </div>

            {/* Order Summary */}
            <div style={{ background:'rgba(255,215,0,0.06)',border:'1px solid rgba(255,215,0,0.15)',borderRadius:18,padding:'16px 18px',marginBottom:22 }}>
              <div style={{ fontSize:'0.7rem',color:'var(--gold)',fontWeight:700,letterSpacing:1,marginBottom:10,textTransform:'uppercase' }}>ஆர்டர் சுருக்கம்</div>
              {PRODUCTS.filter(p=>cart[p.id]>0).map(p=>(
                <div key={p.id} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:7,fontSize:'0.88rem' }}>
                  <span style={{ color:'var(--text-secondary)' }}>{p.emoji} {p.name} × {cart[p.id]}</span>
                  <span style={{ color:'var(--gold)',fontFamily:'var(--font-body)',fontWeight:700 }}>₹{p.price*cart[p.id]}</span>
                </div>
              ))}
              <div style={{ borderTop:'1px solid rgba(255,215,0,0.15)',paddingTop:10,marginTop:4,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                <span style={{ fontWeight:700 }}>மொத்தம்</span>
                <span style={{ fontFamily:'var(--font-body)',fontWeight:900,fontSize:'1.2rem',color:'var(--gold)' }}>₹{totalPrice}</span>
              </div>
            </div>

            {/* Fields */}
            <div style={{ display:'flex',flexDirection:'column',gap:12 }}>
              <input className="gk-input" type="text" placeholder="உங்கள் பெயர் *" onChange={e=>setCustomer({...customer,name:e.target.value})} />
              <input className="gk-input" type="text" placeholder="டெலிவரி முகவரி (கதவு எண், தெரு) *" onChange={e=>setCustomer({...customer,address:e.target.value})} />
              <div className="form-2col" style={{ display:'flex',flexDirection:'column',gap:12 }}>
                <input className="gk-input" type="text" placeholder="பகுதி (உதாரணம்: கம்பம்) *" onChange={e=>setCustomer({...customer,area:e.target.value})} />
                <input className="gk-input" type="text" placeholder="அடையாளம் (Landmark)" onChange={e=>setCustomer({...customer,landmark:e.target.value})} />
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button className="waBtn" onClick={sendOrder} style={{ marginTop:22 }}>
              <IWA /> வாட்ஸ்அப்பில் ஆர்டர் உறுதி செய்ய
            </button>
            <p style={{ textAlign:'center',color:'var(--text-muted)',fontSize:'0.74rem',marginTop:12 }}>
              திங்கள் – ஞாயிறு: காலை 8 மணி – இரவு 8 மணி
            </p>
          </div>
        </div>
      )}
    </div>
  );
}