import React, { useState } from 'react';

/* =====================================================
   GK HOME FOODS — Order Page v2
   Real product data | Mobile-app UX | Glassmorphism
   ===================================================== */

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --g1: #030f03; --g2: #071c07; --g3: #0d2b0d; --g4: #163816;
      --gold: #F5C842; --gold2: #E8A800; --gold-light: #FFF3B0;
      --gold-glow: rgba(245,200,66,0.32);
      --glass: rgba(255,255,255,0.06); --glass-border: rgba(255,255,255,0.10);
      --glass-hover: rgba(255,255,255,0.10);
      --text-primary: #fff; --text-secondary: rgba(255,255,255,0.70);
      --text-muted: rgba(255,255,255,0.40);
      --font-tamil: 'Hind Madurai', sans-serif;
      --font-display: 'Playfair Display', serif;
      --font-body: 'DM Sans', sans-serif;
      --radius-xl: 20px; --radius-2xl: 32px;
      --safe-bottom: env(safe-area-inset-bottom, 0px);
    }

    html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
    body {
      background: linear-gradient(160deg, var(--g1) 0%, var(--g2) 25%, var(--g3) 60%, var(--g4) 100%);
      background-attachment: fixed;
      min-height: 100vh; font-family: var(--font-tamil);
      color: var(--text-primary); overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--g1); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 10px; }

    @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
    @keyframes slideUp  { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes pop      { 0%{transform:scale(1)} 50%{transform:scale(1.2)} 100%{transform:scale(1)} }
    @keyframes bounce-in{ 0%{transform:scale(0.85);opacity:0} 100%{transform:scale(1);opacity:1} }

    .glass-card {
      background: var(--glass);
      backdrop-filter: blur(20px) saturate(1.4);
      -webkit-backdrop-filter: blur(20px) saturate(1.4);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-xl);
      transition: background .25s, transform .25s, box-shadow .25s;
    }
    .glass-card:hover {
      background: var(--glass-hover);
      transform: translateY(-3px);
      box-shadow: 0 18px 52px rgba(0,0,0,.32), 0 0 0 1px rgba(245,200,66,.08);
    }
    .gold-text {
      background: linear-gradient(90deg,#F5C842,#FFF9C4,#F5C842,#E8A800);
      background-size: 220% auto;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: shimmer 3.5s linear infinite;
    }
    .nav-glass {
      background: rgba(3,15,3,0.82);
      backdrop-filter: blur(28px) saturate(2);
      -webkit-backdrop-filter: blur(28px) saturate(2);
      border-bottom: 1px solid rgba(245,200,66,0.09);
    }
    .btn-gold {
      background: linear-gradient(135deg,#F5C842 0%,#E8A800 100%);
      color: #071c07; border: none;
      font-family: var(--font-tamil); font-weight: 700;
      border-radius: 100px; cursor: pointer;
      box-shadow: 0 8px 22px rgba(245,200,66,.36);
      transition: transform .18s, box-shadow .18s;
      -webkit-tap-highlight-color: transparent;
    }
    .btn-gold:hover { transform:scale(1.04); box-shadow:0 12px 32px rgba(245,200,66,.52); }
    .btn-gold:active { transform:scale(0.96); }

    .chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 11px; border-radius: 100px;
      font-size: 9.5px; font-weight: 700; letter-spacing: .7px; text-transform: uppercase;
    }
    .gold-line { width:38px; height:3px; background:linear-gradient(90deg,var(--gold),transparent); border-radius:10px; margin:8px auto 18px; }

    .qty-btn {
      width:32px; height:32px; border-radius:10px;
      background: rgba(245,200,66,0.1); color:var(--gold);
      font-weight:900; font-size:18px; cursor:pointer;
      display:flex; align-items:center; justify-content:center;
      border:1px solid rgba(245,200,66,0.2);
      transition: background .18s, transform .12s;
      -webkit-tap-highlight-color:transparent;
      line-height:1; font-family:var(--font-body);
    }
    .qty-btn:hover { background:rgba(245,200,66,0.28); transform:scale(1.1); }
    .qty-btn:active { transform:scale(0.9); animation:pop .2s ease; }

    .gk-input {
      width:100%; padding:13px 16px;
      /* FORCE box-sizing to stop global resets from breaking inputs */
      box-sizing:border-box !important;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius:14px; color:#fff;
      font-family:var(--font-tamil); font-size:.88rem;
      outline:none; transition:border-color .2s, background .2s;
      -webkit-appearance:none;
    }
    .gk-input::placeholder { color:var(--text-muted); }
    .gk-input:focus { border-color:rgba(245,200,66,.42); background:rgba(255,255,255,0.09); }

    .bg-orb { position:absolute; border-radius:50%; filter:blur(80px); pointer-events:none; z-index:0; }
    .shine { position:relative; overflow:hidden; }
    .shine::after {
      content:''; position:absolute; top:0; left:-120%;
      width:55%; height:100%;
      background:linear-gradient(90deg,transparent,rgba(255,255,255,0.048),transparent);
      transition:left .5s;
    }
    .shine:hover::after { left:155%; }

    /* Category tabs */
    .cat-tab {
      padding:9px 18px; border-radius:100px;
      font-family:var(--font-tamil); font-size:.78rem; font-weight:600;
      cursor:pointer; border:1px solid rgba(255,255,255,0.09);
      background:rgba(255,255,255,0.04); color:var(--text-secondary);
      transition:all .18s; white-space:nowrap; flex-shrink:0;
      -webkit-tap-highlight-color:transparent;
    }
    .cat-tab.active { background:rgba(245,200,66,0.14); color:var(--gold); border-color:rgba(245,200,66,0.36); }
    .cat-tab:hover { background:rgba(255,255,255,0.09); }

    /* Cart bar */
    .cart-bar {
      position:fixed; bottom:0; left:0; right:0; z-index:200;
      animation:slideUp .4s cubic-bezier(.22,.68,0,1.2) both;
    }
    .cart-inner {
      background:rgba(4,14,4,0.95);
      backdrop-filter:blur(30px) saturate(2);
      -webkit-backdrop-filter:blur(30px) saturate(2);
      border-top:1px solid rgba(245,200,66,0.18);
      border-radius:28px 28px 0 0;
      padding:18px clamp(16px,4vw,40px) calc(18px + var(--safe-bottom));
      box-shadow:0 -18px 55px rgba(0,0,0,.6);
    }

    .form-overlay {
      position:fixed; top:0; left:0; width:100vw; height:100vh; z-index:500;
      background:rgba(2,8,2,0.92);
      backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px);
      display:flex; align-items:center; justify-content:center;
      animation:fadeIn .25s ease both;
      padding: 16px; box-sizing: border-box !important;
    }
    .form-sheet {
      width:100%; max-width:min(480px, 100vw - 32px); height:auto; max-height:calc(100vh - 32px);
      display:flex; flex-direction:column;
      background:linear-gradient(160deg,#0b2c0b 0%,#122e12 100%);
      border:1px solid rgba(245,200,66,0.16);
      border-radius:26px;
      padding:24px 22px;
      box-shadow:0 30px 80px rgba(0,0,0,.9);
      animation:bounce-in .4s cubic-bezier(.17,.89,.32,1.2) both;
      box-sizing: border-box !important; margin: 0; min-height: 0; /* Flex fix */
    }
    .form-scroll {
      overflow-y: auto; overflow-x: hidden; flex: 1; padding-bottom: 20px;
      scrollbar-width: none; min-height: 0; box-sizing: border-box !important;
    }
    .form-scroll::-webkit-scrollbar { display: none; }

    /* WA button */
    .waBtn {
      background:linear-gradient(135deg,#25D366 0%,#128C7E 100%);
      color:#fff; border:none; border-radius:100px;
      font-family:var(--font-tamil); font-weight:700;
      font-size:.96rem; cursor:pointer;
      box-shadow:0 8px 22px rgba(37,211,102,.38);
      transition:transform .18s, box-shadow .18s;
      width:100%; padding:17px;
      box-sizing: border-box !important;
      display:flex; align-items:center; justify-content:center; gap:9px;
      -webkit-tap-highlight-color:transparent;
      white-space:normal; text-align:center; line-height:1.3;
    }
    .waBtn:hover { transform:scale(1.03); box-shadow:0 12px 32px rgba(37,211,102,.52); }
    .waBtn:active { transform:scale(0.97); }

    .badge-added { background:rgba(37,211,102,0.12); border:1px solid rgba(37,211,102,0.30); color:#4caf50; }

    /* Divider for category groups */
    .section-divider {
      display:flex; align-items:center; gap:12; margin:28px 0 16px;
    }
    .section-divider span { font-family:var(--font-display); font-weight:700; font-size:.92rem; color:var(--gold); white-space:nowrap; }
    .section-divider::before, .section-divider::after { content:''; flex:1; height:1px; background:rgba(245,200,66,0.15); }

    @media(min-width:600px)  { .grid-products { grid-template-columns:repeat(2,1fr) !important; } }
    @media(min-width:1024px) { .grid-products { grid-template-columns:repeat(3,1fr) !important; } }
    @media(min-width:640px)  {
      .form-sheet { padding:30px 32px; max-height:calc(100vh - 40px); }
      .form-2col  { display:grid !important; grid-template-columns:1fr 1fr; gap:11px; }
    }
  `}</style>
);

/* ── Icons ──────────────────────────────────────────── */
const IBack = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>;
const ICart = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>;
const IClose = () => <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
const ICheck = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>;
const IStar = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
const IWA = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>;
const IWheat = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22 22 2" /><path d="M18.8 8.2c-.8-1.5-2.2-2.8-4-3.5-3.3-1.2-7.2-.1-9.5 2.2C3 9.2 1.9 13.1 3.1 16.4c.7 1.8 2 3.2 3.5 4" /><path d="m11 13 4-4" /><path d="M8 10a1 1 0 0 1 1-1h1" /><path d="M10 8a1 1 0 0 1 1-1h1" /><path d="M14 12a1 1 0 0 1 1-1h1" /><path d="M16 10a1 1 0 0 1 1-1h1" /></svg>;
const IFlame = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>;
const ILeaf = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z" /><path d="M11 20s-1-4-1-7" /></svg>;
const IDrop = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /></svg>;
const IJar = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 2v5" /><path d="M14 2v5" /><path d="M6 3h12a1 1 0 0 1 1 1v4H5V4a1 1 0 0 1 1-1z" /></svg>;
const IBowl = ({ size = 22 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v4" /><path d="M8 3v5" /><path d="M16 3v5" /><path d="M2 13h20" /><path d="M22 13c0 5.5-4.5 10-10 10S2 18.5 2 13" /></svg>;

/* ── Full Real Product Data ─────────────────────────── */
const PRODUCTS = [
  // சத்துமாவு வகைகள்
  { id: 1, name: 'முளைகட்டிய தானிய சத்துமாவு', en: 'Sprouted Grain Sathu Maavu', price: 500, unit: 'per kg', category: 'சத்துமாவு', desc: 'முளைகட்டிய தானியங்களிலிருந்து தயாரிக்கப்பட்ட சத்தான மாவு.', emoji: '🌾', badge: 'Nutritious' },
  { id: 2, name: 'குழந்தைகளுக்கான ஸ்பெஷல் சத்துமாவு', en: 'Kids Special Sathu Maavu', price: 800, unit: 'per kg', category: 'சத்துமாவு', desc: 'குழந்தைகளின் வளர்ச்சிக்கு தேவையான சத்துக்கள் நிறைந்தது.', emoji: '👶', badge: 'Kids Special' },
  { id: 3, name: 'ராகி மால்ட்', en: 'Ragi Malt', price: 300, unit: 'per kg', category: 'சத்துமாவு', desc: 'ராகியிலிருந்து தயாரிக்கப்பட்ட ஆரோக்கியமான மால்ட் தூள்.', emoji: '🥤', badge: 'Healthy' },
  // மாவு வகைகள்
  { id: 4, name: 'இடியாப்ப மாவு', en: 'Idiyappam Flour', price: 110, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'கல்லில் ஆட்டிய தூய அரிசி மாவு — மொறுமொறுப்பான இடியாப்பத்திற்கு.', emoji: '🌾', badge: 'Best Seller' },
  { id: 5, name: 'கோதுமை மாவு', en: 'Wheat Flour', price: 90, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'தூய கோதுமையில் இருந்து பிசைந்த மாவு.', emoji: '🫓', badge: 'Pure' },
  { id: 6, name: 'ராகி மாவு', en: 'Ragi Flour', price: 100, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'கால்சியம் நிறைந்த ராகியிலிருந்து தயாரிக்கப்பட்டது.', emoji: '🟤', badge: 'Calcium Rich' },
  { id: 7, name: 'கம்பு மாவு', en: 'Pearl Millet Flour', price: 150, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'இரும்பு சத்து நிறைந்த கம்பிலிருந்து தயாரித்த மாவு.', emoji: '🌿', badge: 'Iron Rich' },
  { id: 8, name: 'அரிசி மாவு', en: 'Rice Flour', price: 80, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'பல்வேறு நொறுக்குத்தீனி மற்றும் கொழுக்கட்டைக்கு ஏற்றது.', emoji: '🍚', badge: 'Versatile' },
  { id: 9, name: 'இட்லி தோசை மாவு', en: 'Idli Dosa Batter', price: 60, unit: 'per kg', category: 'மாவு வகைகள்', desc: 'இயற்கையான முறையில் புளித்தது, ரசாயனம் அற்றது.', emoji: '🥣', badge: 'Fresh' },
  // மசாலா பொடி வகைகள்
  { id: 10, name: 'சாம்பார் பொடி', en: 'Sambar Powder', price: 50, unit: 'per 100g', category: 'மசாலா பொடி', desc: 'மணமணக்கும் தரமான மசாலா பொருட்களின் பாரம்பரிய கலவை.', emoji: '🌶️', badge: 'Traditional' },
  { id: 11, name: 'ரசம் பொடி', en: 'Rasam Powder (Instant Idli)', price: 60, unit: 'per 100g', category: 'மசாலா பொடி', desc: 'இன்ஸ்டன்ட் இட்லி ரசத்திற்கு ஏற்ற சுவையான பொடி.', emoji: '🍲', badge: 'Instant' },
  { id: 12, name: 'குழம்பு பொடி', en: 'Kuzhambu Powder', price: 50, unit: 'per 100g', category: 'மசாலா பொடி', desc: 'அனைத்து குழம்பு வகைகளுக்கும் ஏற்ற சிறப்பு மசாலா.', emoji: '🫙', badge: 'Aromatic' },
  { id: 13, name: 'புளிக்குழம்பு பொடி', en: 'Puli Kuzhambu Powder', price: 50, unit: 'per 100g', category: 'மசாலா பொடி', desc: 'புளியோடு சேர்த்த குழம்புக்கு சிறப்பு மணம் தரும் பொடி.', emoji: '🟤', badge: 'Special' },
  { id: 14, name: 'மிளகாய்த்தூள்', en: 'Chilli Powder', price: 60, unit: 'per 100g', category: 'மசாலா பொடி', desc: 'கன்னிய செம்மிளகாயிலிருந்து தயாரிக்கப்பட்ட தூள்.', emoji: '🌶', badge: 'Spicy' },
  // இட்லி மற்றும் சாத பொடி வகைகள்
  { id: 15, name: 'இட்லி பொடி', en: 'Idli Podi', price: 50, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'பாரம்பரிய முறையில் கைப்படத் தயாரிக்கப்பட்டது.', emoji: '🫙', badge: 'Classic' },
  { id: 16, name: 'கருவேப்பிலை பொடி', en: 'Curry Leaf Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'நல்ல மணமுடைய கருவேப்பிலையிலிருந்து தயாரித்த சத்தான பொடி.', emoji: '🌿', badge: 'Aromatic' },
  { id: 17, name: 'முருங்கைக்கீரை பொடி', en: 'Drumstick Leaf Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'இரும்பு மற்றும் வைட்டமின் நிறைந்த முருங்கைக்கீரை பொடி.', emoji: '💚', badge: 'Iron Rich' },
  { id: 18, name: 'முடக்கத்தான் கீரை பொடி', en: 'Mudakathan Keerai Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'மூட்டு வலி நிவாரணத்திற்கு உதவும் மூலிகை பொடி.', emoji: '🌱', badge: 'Medicinal' },
  { id: 19, name: 'வாதநாராயணன் கீரை பொடி', en: 'Vathanarayan Keerai Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'நரம்பு வலுப்படுத்தும் அரிய மூலிகை கீரை பொடி.', emoji: '🌿', badge: 'Rare Herb' },
  { id: 20, name: 'பருப்பு பொடி', en: 'Dal Powder', price: 60, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'புரதம் நிறைந்தது, நெய்யுடன் சேர்த்துண்ண சிறந்தது.', emoji: '🫘', badge: 'Protein' },
  { id: 21, name: 'பிரண்டை பொடி', en: 'Pirandai Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'எலும்பு வலுப்படுத்தும் பிரண்டை மூலிகை பொடி.', emoji: '🌾', badge: 'Medicinal' },
  { id: 22, name: 'வெந்தய கீரை பொடி', en: 'Fenugreek Leaf Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'சர்க்கரை அளவை கட்டுப்படுத்த உதவும் மூலிகை பொடி.', emoji: '💛', badge: 'Diabetic' },
  { id: 23, name: 'வேப்பம்பூ சாதப்பொடி', en: 'Neem Flower Rice Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'வேப்பம்பூவிலிருந்து தயாரிக்கப்பட்ட தனித்துவமான பொடி.', emoji: '🌸', badge: 'Unique' },
  { id: 24, name: 'புதினா பொடி', en: 'Mint Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'மணமணக்கும் புதினாவிலிருந்து தயாரிக்கப்பட்ட பொடி.', emoji: '🌿', badge: 'Fresh' },
  { id: 25, name: 'மணத்தக்காளி கீரை பொடி', en: 'Black Nightshade Powder', price: 70, unit: 'per 100g', category: 'இட்லி/சாத பொடி', desc: 'வயிற்று புண் குணப்படுத்தும் மூலிகை கீரை பொடி.', emoji: '🖤', badge: 'Medicinal' },
  // இனிப்பு உருண்டை வகைகள்
  { id: 26, name: 'சத்துமாவு உருண்டை', en: 'Sathu Maavu Ladoo', price: 125, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'பல்வேறு தானியங்களின் சத்துக்கள் நிறைந்த ஆரோக்கியமான உருண்டை.', emoji: '🍯', badge: 'Nutritious' },
  { id: 27, name: 'நிலக்கடலை உருண்டை', en: 'Groundnut Ladoo', price: 100, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'நிலக்கடலையின் புரதம் மற்றும் ஆரோக்கியகரமான கொழுப்புகள் நிறைந்தது.', emoji: '🥜', badge: 'Protein' },
  { id: 28, name: 'கருப்பு உளுந்து உருண்டை', en: 'Black Urad Ladoo', price: 125, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'கருப்பு உளுந்தின் சத்துக்கள் நிறைந்த பாரம்பரிய உருண்டை.', emoji: '⚫', badge: 'Traditional' },
  { id: 29, name: 'பாசிப்பயிறு உருண்டை', en: 'Green Moong Ladoo', price: 125, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'பாசிப்பயிறின் புரதம் மற்றும் நார்ச்சத்து நிறைந்தது.', emoji: '🟢', badge: 'Healthy' },
  { id: 30, name: 'ராகி உருண்டை', en: 'Ragi Ladoo', price: 125, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'கால்சியம் நிறைந்த ராகியிலிருந்து தயாரிக்கப்பட்ட உருண்டை.', emoji: '🤎', badge: 'Calcium' },
  { id: 31, name: 'கம்பு உருண்டை', en: 'Kambu Ladoo', price: 125, unit: 'per 250g', category: 'இனிப்பு உருண்டை', desc: 'இரும்பு சத்து நிறைந்த கம்பிலிருந்து தயாரித்த உருண்டை.', emoji: '🌾', badge: 'Iron Rich' },
  // ஊறுகாய் வகைகள்
  { id: 32, name: 'வெங்காய ஊறுகாய்', en: 'Onion Pickle', price: 0, unit: 'order only', category: 'ஊறுகாய் & பிற', desc: 'ஆர்டரின் பேரில் செய்து கொடுக்கப்படும் தனித்துவமான ஊறுகாய்.', emoji: '🧅', badge: 'Order Only' },
  { id: 33, name: 'தக்காளி ஊறுகாய்', en: 'Tomato Pickle', price: 0, unit: 'order only', category: 'ஊறுகாய் & பிற', desc: 'புதிய தக்காளியில் தயாரிக்கப்படும் சுவையான ஊறுகாய்.', emoji: '🍅', badge: 'Order Only' },
  { id: 34, name: 'பூண்டு ஊறுகாய்', en: 'Garlic Pickle', price: 0, unit: 'order only', category: 'ஊறுகாய் & பிற', desc: 'பூண்டின் மருத்துவ குணங்களுடன் தயாரிக்கப்படும் ஊறுகாய்.', emoji: '🧄', badge: 'Order Only' },
  // பிற தயாரிப்புகள்
  { id: 35, name: 'ஆர்கானிக் மஞ்சள் தூள்', en: 'Organic Turmeric Powder', price: 80, unit: 'per 100g', category: 'ஊறுகாய் & பிற', desc: 'கரிம முறையில் வளர்க்கப்பட்ட மஞ்சளிலிருந்து தயாரித்த தூள்.', emoji: '🌕', badge: 'Organic' },
  { id: 36, name: 'நார்த்தங்காய் ஜீரண உருண்டை', en: 'Citron Digestive Ball', price: 50, unit: 'per 25g', category: 'ஊறுகாய் & பிற', desc: 'செரிமானத்திற்கு உதவும் நார்த்தங்காய் மூலிகை உருண்டை.', emoji: '🍋', badge: 'Digestive' },
  { id: 37, name: 'சுக்கு மல்லி காபி தூள்', en: 'Sukku Malli Coffee', price: 80, unit: 'per 100g', category: 'ஊறுகாய் & பிற', desc: 'பாரம்பரிய சுக்கு மல்லி காபி — சளி, இருமலுக்கு சிறந்தது.', emoji: '☕', badge: 'Medicinal' },
  { id: 38, name: 'குல்கந்து', en: 'Gulkand', price: 200, unit: 'per 250g', category: 'ஊறுகாய் & பிற', desc: 'ரோஜா இதழிலிருந்து தயாரிக்கப்பட்ட இயற்கை குளிர்ச்சி மருந்து.', emoji: '🌹', badge: 'Cooling' },
  { id: 39, name: 'மிளகாய் வடகம்', en: 'Chilli Vadam', price: 50, unit: 'per 100g', category: 'ஊறுகாய் & பிற', desc: 'சிறந்த மிளகாயிலிருந்து தயாரிக்கப்பட்ட பாரம்பரிய வடகம்.', emoji: '🌶', badge: 'Crispy' },
  { id: 40, name: 'கார பொரி', en: 'Spicy Pori', price: 0, unit: 'order only', category: 'ஊறுகாய் & பிற', desc: 'மொறுமொறுப்பான, காரமான பொரி — ஆர்டரின் பேரில் தயாரிக்கப்படும்.', emoji: '🍿', badge: 'Order Only' },
  { id: 41, name: 'Hair Growth Oil', en: 'Hair Growth Oil', price: 150, unit: 'per 250ml', category: 'ஊறுகாய் & பிற', desc: 'இயற்கை மூலிகைகளிலிருந்து தயாரிக்கப்பட்ட கூந்தல் வளர்ச்சி எண்ணெய்.', emoji: '💆', badge: 'Natural' },
  { id: 42, name: 'மசாலா நெல்லிக்காய் வத்தல்', en: 'Masala Amla Vathal', price: 100, unit: 'per 100g', category: 'ஊறுகாய் & பிற', desc: 'வைட்டமின் C நிறைந்த நெல்லிக்காயில் மசாலா சேர்த்து உலர்த்தியது.', emoji: '🟢', badge: 'Vitamin C' },
];

const CATEGORIES = ['அனைத்தும்', 'சத்துமாவு', 'மாவு வகைகள்', 'மசாலா பொடி', 'இட்லி/சாத பொடி', 'இனிப்பு உருண்டை', 'ஊறுகாய் & பிற'];

const CATEGORY_META = {
  'சத்துமாவு': { icon: <IWheat size={18} />, color: 'rgba(245,200,66,0.12)' },
  'மாவு வகைகள்': { icon: <IWheat size={18} />, color: 'rgba(80,200,80,0.10)' },
  'மசாலா பொடி': { icon: <IFlame size={18} />, color: 'rgba(255,100,60,0.10)' },
  'இட்லி/சாத பொடி': { icon: <IBowl size={18} />, color: 'rgba(60,160,255,0.08)' },
  'இனிப்பு உருண்டை': { icon: <IDrop size={18} />, color: 'rgba(255,180,50,0.10)' },
  'ஊறுகாய் & பிற': { icon: <IJar size={18} />, color: 'rgba(140,220,80,0.08)' },
};

/* ── Main Component ─────────────────────────────────── */
export default function Order({ onBack }) {
  const [cart, setCart] = useState({});
  const [activeTab, setActiveTab] = useState('அனைத்தும்');
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '', area: '', landmark: '' });

  const updateQty = (id, d) => setCart(p => ({ ...p, [id]: Math.max(0, (p[id] || 0) + d) }));
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = PRODUCTS.reduce((s, p) => s + (cart[p.id] || 0) * (p.price || 0), 0);
  const filtered = activeTab === 'அனைத்தும்' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeTab);

  // Group filtered products by category for "all" view
  const grouped = activeTab === 'அனைத்தும்'
    ? CATEGORIES.slice(1).map(cat => ({ cat, items: PRODUCTS.filter(p => p.category === cat && (cart[p.id] || 0) >= 0) }))
    : [{ cat: activeTab, items: filtered }];

  const sendOrder = () => {
    const items = PRODUCTS.filter(p => cart[p.id] > 0);
    if (!items.length) { alert('ஒரு பொருளைத் தேர்ந்தெடுக்கவும்!'); return; }
    if (!customer.name || !customer.address || !customer.area) { alert('பெயர், முகவரி மற்றும் பகுதி கட்டாயம்!'); return; }

    let m = `*🌿 GK HOME FOODS - புதிய ஆர்டர்*\n━━━━━━━━━━━━━━━━━━━━\n`;
    m += `👤 *பெயர்:* ${customer.name}\n`;
    if (customer.phone) m += `📞 *தொலைபேசி:* ${customer.phone}\n`;
    m += `📍 *பகுதி:* ${customer.area}\n🏠 *முகவரி:* ${customer.address}\n`;
    if (customer.landmark) m += `🏢 *அடையாளம்:* ${customer.landmark}\n`;
    m += `━━━━━━━━━━━━━━━━━━━━\n*📦 ஆர்டர் விவரம்:*\n`;
    items.forEach(p => {
      const lineTotal = p.price ? `₹${p.price * cart[p.id]}` : 'விலை கேட்க';
      m += `✅ ${p.name} (${p.unit}) × ${cart[p.id]} = ${lineTotal}\n`;
    });
    m += `━━━━━━━━━━━━━━━━━━━━\n`;
    if (totalPrice > 0) m += `*💰 மொத்தம்: ₹${totalPrice}*\n`;
    m += `_உறுதிப்படுத்தவும்!_`;
    window.open(`https://wa.me/917010925240?text=${encodeURIComponent(m)}`, '_blank');
  };

  const ProductCard = ({ p, idx }) => {
    const qty = cart[p.id] || 0;
    const meta = CATEGORY_META[p.category] || {};
    return (
      <div className="glass-card shine" style={{ overflow: 'hidden', animation: `slideUp .42s cubic-bezier(.22,.68,0,1.2) ${idx * .06}s both` }}>
        <div style={{ padding: '18px 18px 0', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, background: meta.color || 'rgba(245,200,66,0.08)', border: '1px solid rgba(245,200,66,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0, animation: `float ${3.2 + idx * .25}s ease-in-out infinite`, animationDelay: `${idx * .18}s` }}>
            {meta.icon ? React.cloneElement(meta.icon, { size: 26 }) : null}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 7, marginBottom: 4 }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'var(--font-tamil)', fontWeight: 700, fontSize: '.94rem', lineHeight: 1.3, marginBottom: 2 }}>{p.name}</h3>
                <p style={{ fontSize: '.67rem', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>{p.en}</p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                {p.price > 0 ? (
                  <>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: '1.05rem', color: 'var(--gold)' }}>₹{p.price}</div>
                    <div style={{ fontSize: '.62rem', color: 'var(--text-muted)' }}>{p.unit}</div>
                  </>
                ) : (
                  <div className="chip" style={{ background: 'rgba(245,200,66,0.1)', color: 'var(--gold)', border: '1px solid rgba(245,200,66,0.2)', fontSize: 8 }}>விலை கேட்க</div>
                )}
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '.8rem', lineHeight: 1.6, marginBottom: 9, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.desc}</p>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              <span className="chip" style={{ background: 'rgba(245,200,66,0.1)', color: 'var(--gold)', border: '1px solid rgba(245,200,66,0.18)', fontSize: 8 }}>{p.badge}</span>
              {qty > 0 && <span className="chip badge-added" style={{ fontSize: 8, animation: 'bounce-in .25s ease both' }}><ICheck /> சேர்க்கப்பட்டது</span>}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.055)', background: 'rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', gap: 3 }}>
            {[...Array(5)].map((_, i) => <span key={i} style={{ color: 'rgba(245,200,66,0.38)' }}><IStar /></span>)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="qty-btn" onClick={() => updateQty(p.id, -1)}>−</button>
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: '1.05rem', color: qty > 0 ? 'var(--gold)' : 'var(--text-muted)', minWidth: 20, textAlign: 'center', transition: 'color .18s' }}>{qty}</span>
            <button className="qty-btn" onClick={() => updateQty(p.id, +1)}>+</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <GlobalStyles />

      <div className="bg-orb" style={{ width: 480, height: 480, background: 'radial-gradient(circle,rgba(22,56,22,.55),transparent 70%)', top: -70, right: -150 }} />
      <div className="bg-orb" style={{ width: 320, height: 320, background: 'radial-gradient(circle,rgba(245,200,66,.065),transparent 70%)', bottom: 100, left: -70 }} />

      {/* ── Sticky Header ── */}
      <header className="nav-glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '0 clamp(14px,3.5vw,36px)', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.22)', color: 'var(--gold)', padding: '8px 15px', borderRadius: 100, fontFamily: 'var(--font-tamil)', fontWeight: 600, fontSize: '.82rem', cursor: 'pointer', transition: 'background .18s', WebkitTapHighlightColor: 'transparent' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,200,66,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,200,66,0.1)'}>
          <IBack /> பின்னால்
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.88rem', lineHeight: 1.1 }}>GK HOME FOODS</div>
          <div style={{ fontSize: 8, letterSpacing: '2px', color: 'var(--gold)', fontWeight: 700, opacity: .8 }}>MENU</div>
        </div>
        <button onClick={() => totalItems > 0 && setShowForm(true)}
          style={{ position: 'relative', background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.22)', color: 'var(--gold)', width: 43, height: 43, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background .18s', WebkitTapHighlightColor: 'transparent' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,200,66,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,200,66,0.1)'}>
          <ICart />
          {totalItems > 0 && (
            <span style={{ position: 'absolute', top: -5, right: -5, width: 19, height: 19, borderRadius: '50%', background: 'linear-gradient(135deg,var(--gold),var(--gold2))', color: '#071c07', fontSize: 9.5, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-body)', animation: 'bounce-in .25s ease both' }}>
              {totalItems}
            </span>
          )}
        </button>
      </header>

      {/* ── Hero Strip ── */}
      <div style={{ padding: 'clamp(30px,5vw,52px) clamp(18px,4.5vw,60px) 0', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className="chip" style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.24)', color: 'var(--gold)', marginBottom: 16, display: 'inline-flex' }}>
          ✦ 100% இயற்கை மற்றும் கைத்தயாரிப்பு ✦
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,5.5vw,3rem)', fontWeight: 900, lineHeight: 1.06, marginBottom: 8 }}>
          <span className="gold-text">சுவையான மெனு</span>
        </h1>
        <div className="gold-line" />
        <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(.84rem,1.9vw,.96rem)', lineHeight: 1.78, maxWidth: 440, margin: '0 auto' }}>
          35+ வகை தயாரிப்புகள் — கல்லில் ஆட்டிய மாவு, கைவினை பொடி, உருண்டை, ஊறுகாய்.<br />
          <span style={{ color: 'var(--gold)', fontSize: '.8rem' }}>⚠ ஊறுகாய் & சில பொருட்கள் ஆர்டரின் பேரில் தயாரிக்கப்படும்</span>
        </p>
      </div>

      {/* ── Category Tabs ── */}
      <div style={{ padding: '20px clamp(18px,4.5vw,60px) 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 3, scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {CATEGORIES.map(c => (
            <button key={c} className={`cat-tab${activeTab === c ? ' active' : ''}`} onClick={(e) => { setActiveTab(c); e.target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }}>
              {CATEGORY_META[c] ? <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>{React.cloneElement(CATEGORY_META[c].icon, { size: 14 })} {c}</span> : c}
            </button>
          ))}
        </div>
      </div>

      {/* ── Products ── */}
      <main style={{ padding: '18px clamp(18px,4.5vw,60px)', paddingBottom: totalItems > 0 ? 140 : 60, position: 'relative', zIndex: 1 }}>
        {grouped.map(({ cat, items }) => (
          <div key={cat}>
            {activeTab === 'அனைத்தும்' && (
              <div className="section-divider" style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '28px 0 14px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '.9rem', color: 'var(--gold)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {CATEGORY_META[cat]?.icon} {cat}
                </span>
                <div style={{ flex: 1, height: 1, background: 'rgba(245,200,66,0.14)' }} />
              </div>
            )}
            <div className="grid-products" style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
              {items.map((p, i) => <ProductCard key={p.id} p={p} idx={i} />)}
            </div>
          </div>
        ))}
      </main>

      {/* ── Floating Cart Bar ── */}
      {totalItems > 0 && !showForm && (
        <div className="cart-bar">
          <div className="cart-inner">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div style={{ fontSize: '.65rem', color: 'var(--text-muted)', letterSpacing: .9, fontWeight: 600, marginBottom: 2, textTransform: 'uppercase' }}>கார்ட்</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>₹{totalPrice}</div>
                <div style={{ fontSize: '.7rem', color: 'var(--text-secondary)', marginTop: 2 }}>{totalItems} பொருட்கள்</div>
              </div>
              <button className="btn-gold" onClick={() => setShowForm(true)} style={{ fontSize: '.9rem', padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <IWA /> ஆர்டர் செய்ய
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delivery Form Sheet ── */}
      {showForm && (
        <div className="form-overlay" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="form-sheet">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, paddingBottom: 16 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: 3 }}>டெலிவரி விபரங்கள்</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '.79rem' }}>உங்கள் முகவரி உள்ளிடவும்</p>
              </div>
              <button onClick={() => setShowForm(false)} style={{ width: 40, height: 40, borderRadius: 13, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.11)', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .18s', flexShrink: 0 }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.13)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}>
                <IClose />
              </button>
            </div>

            <div className="form-scroll">
              {/* Order Summary */}
              <div style={{ background: 'rgba(245,200,66,0.06)', border: '1px solid rgba(245,200,66,0.14)', borderRadius: 17, padding: '14px 16px', marginBottom: 20, boxSizing: 'border-box', width: '100%' }}>
                <div style={{ fontSize: '.68rem', color: 'var(--gold)', fontWeight: 700, letterSpacing: .9, marginBottom: 9, textTransform: 'uppercase' }}>ஆர்டர் சுருக்கம்</div>
                {PRODUCTS.filter(p => cart[p.id] > 0).map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10, gap: 8, fontSize: '.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start', gap: 6, flex: 1, minWidth: 0, lineHeight: 1.4 }}>
                      <span style={{ flexShrink: 0, marginTop: 2 }}>{CATEGORY_META[p.category]?.icon ? React.cloneElement(CATEGORY_META[p.category].icon, { size: 14 }) : null}</span>
                      <span style={{ wordBreak: 'break-word' }}>{p.name} <span style={{ color: 'var(--gold)', fontWeight: 700, whiteSpace: 'nowrap' }}>× {cart[p.id]}</span></span>
                    </span>
                    <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>
                      {p.price > 0 ? `₹${p.price * cart[p.id]}` : '—'}
                    </span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid rgba(245,200,66,0.14)', paddingTop: 9, marginTop: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700 }}>மொத்தம்</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontWeight: 900, fontSize: '1.15rem', color: 'var(--gold)' }}>₹{totalPrice}</span>
                </div>
              </div>

              {/* Form Fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, width: '100%', boxSizing: 'border-box' }}>
                <input className="gk-input" type="text" placeholder="உங்கள் பெயர் *" onChange={e => setCustomer({ ...customer, name: e.target.value })} />
                <input className="gk-input" type="tel" placeholder="தொலைபேசி எண் (optional)" onChange={e => setCustomer({ ...customer, phone: e.target.value })} />
                <input className="gk-input" type="text" placeholder="டெலிவரி முகவரி (கதவு எண், தெரு) *" onChange={e => setCustomer({ ...customer, address: e.target.value })} />
                <div className="form-2col" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <input className="gk-input" type="text" placeholder="பகுதி (உதாரணம்: கம்பம்) *" onChange={e => setCustomer({ ...customer, area: e.target.value })} />
                  <input className="gk-input" type="text" placeholder="அடையாளம் (Landmark)" onChange={e => setCustomer({ ...customer, landmark: e.target.value })} />
                </div>
              </div>
            </div>

            <div style={{ flexShrink: 0, paddingTop: 10, width: '100%', boxSizing: 'border-box' }}>
              <button className="waBtn" onClick={sendOrder}>
                <IWA /> வாட்ஸ்அப்பில் ஆர்டர் உறுதி செய்ய
              </button>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '.72rem', marginTop: 10 }}>
                திங்கள் – ஞாயிறு: காலை 8 மணி – இரவு 8 மணி
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}