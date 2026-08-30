const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dirs = [
  'public/assets/portfolio/vedix',
  'public/assets/portfolio/nivea',
  'public/assets/portfolio/mamaearth',
  'src/assets/portfolio/vedix',
  'src/assets/portfolio/nivea',
  'src/assets/portfolio/mamaearth'
];

dirs.forEach(d => {
  fs.mkdirSync(path.join(__dirname, '..', d), { recursive: true });
});

// ==========================================
// 1. VEDIX AYURVEDIC CAMPAIGN POSTER (2:3 Portrait)
// ==========================================
const vedixSvg = `
<svg width="1200" height="1800" viewBox="0 0 1200 1800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#02140D" />
      <stop offset="35%" stop-color="#041F14" />
      <stop offset="70%" stop-color="#03100A" />
      <stop offset="100%" stop-color="#010604" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFE89E" />
      <stop offset="30%" stop-color="#E8B735" />
      <stop offset="70%" stop-color="#FFF2B2" />
      <stop offset="100%" stop-color="#B8860B" />
    </linearGradient>
    <linearGradient id="goldSheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF9D2" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#996515" />
    </linearGradient>
    <radialGradient id="glowGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E8B735" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#E8B735" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="modelGlow" cx="60%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#FFE4B5" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#FFE4B5" stop-opacity="0" />
    </radialGradient>
    <filter id="dropGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000000" flood-opacity="0.8" />
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="1800" fill="url(#bgGrad)" />

  <!-- Botanical foliage background silhouettes & golden dust particles -->
  <g opacity="0.25">
    <path d="M-50,200 Q150,150 250,350 Q100,500 -50,450 Z" fill="#0D472B" />
    <path d="M-30,600 Q180,550 280,750 Q120,900 -30,850 Z" fill="#0B3822" />
    <path d="M1250,150 Q1050,100 950,300 Q1100,450 1250,400 Z" fill="#0D472B" />
    <path d="M1230,550 Q1020,500 920,700 Q1080,850 1230,800 Z" fill="#0B3822" />
  </g>

  <!-- Gold Dust Sparks -->
  <g fill="#E8B735" opacity="0.6">
    <circle cx="150" cy="300" r="3" />
    <circle cx="280" cy="450" r="2" />
    <circle cx="120" cy="720" r="4" />
    <circle cx="350" cy="850" r="2.5" />
    <circle cx="450" cy="220" r="3" />
    <circle cx="580" cy="1100" r="4" />
    <circle cx="220" cy="1350" r="3" />
    <circle cx="980" cy="1250" r="3.5" />
    <circle cx="850" cy="1400" r="2" />
    <circle cx="720" cy="1050" r="4" />
    <circle cx="1080" cy="650" r="2" />
    <circle cx="1120" cy="950" r="3" />
  </g>

  <!-- Ambient Glow Behind Product and Model -->
  <circle cx="600" cy="1150" r="320" fill="url(#glowGold)" />
  <circle cx="850" cy="550" r="400" fill="url(#modelGlow)" />

  <!-- TOP HEADER STRIP: Vedix Logo Left, ITC Emblem Right -->
  <g transform="translate(100, 70)">
    <text x="0" y="55" font-family="Georgia, serif" font-size="56" font-weight="900" fill="#FFFFFF" letter-spacing="4">vedix</text>
    <circle cx="160" cy="20" r="6" fill="#22C55E" />
    <text x="175" y="24" font-family="sans-serif" font-size="16" font-weight="bold" fill="#22C55E">®</text>
    <text x="2" y="85" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="4">CUSTOMISED AYURVEDA</text>
  </g>

  <!-- ITC Trusted Brand Right Strip -->
  <g transform="translate(970, 60)">
    <polygon points="65,10 25,75 105,75" fill="none" stroke="#E8B735" stroke-width="4" />
    <text x="65" y="60" font-family="Georgia, serif" font-size="28" font-weight="900" fill="#E8B735" text-anchor="middle">ITC</text>
    <text x="65" y="95" font-family="sans-serif" font-size="13" font-weight="bold" fill="#E8B735" text-anchor="middle" letter-spacing="1">Enduring Value</text>
    <text x="65" y="115" font-family="sans-serif" font-size="13" font-weight="600" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">ITC Trusted Brand</text>
  </g>

  <!-- MAIN CAMPAIGN HEADLINE -->
  <g transform="translate(100, 240)">
    <text x="0" y="50" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#FFFFFF" letter-spacing="2">REVEAL YOUR</text>
    
    <!-- Big Gold 'NATURAL GLOW' -->
    <text x="0" y="145" font-family="Georgia, serif" font-size="94" font-weight="900" fill="url(#goldGrad)" letter-spacing="4" filter="url(#dropGlow)">NATURAL</text>
    <text x="0" y="245" font-family="Georgia, serif" font-size="94" font-weight="900" fill="url(#goldGrad)" letter-spacing="4" filter="url(#dropGlow)">GLOW</text>
    
    <text x="0" y="325" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#FFFFFF" letter-spacing="3">WITH VEDIX</text>

    <!-- Subtitle and Flourish line -->
    <line x1="0" y1="365" x2="160" y2="365" stroke="#E8B735" stroke-width="1.5" />
    <circle cx="180" cy="365" r="4" fill="#E8B735" />
    <line x1="200" y1="365" x2="360" y2="365" stroke="#E8B735" stroke-width="1.5" />
    
    <text x="0" y="415" font-family="Georgia, serif" font-size="28" font-style="italic" fill="#E2E8F0" letter-spacing="1">Ancient Ayurvedic Science</text>
    <text x="0" y="455" font-family="Georgia, serif" font-size="28" font-style="italic" fill="#E2E8F0" letter-spacing="1">For Modern Skin Care</text>
  </g>

  <!-- RADIANT INDIAN MODEL SILHOUETTE & PORTRAIT ART -->
  <g transform="translate(680, 260)">
    <!-- Soft glowing silhouette with gold earring and radiance -->
    <ellipse cx="220" cy="280" rx="190" ry="240" fill="#D98A60" opacity="0.9" />
    <ellipse cx="220" cy="260" rx="160" ry="200" fill="#E5A078" />
    <ellipse cx="240" cy="240" rx="130" ry="160" fill="#F0B692" />
    <!-- Hair Waves -->
    <path d="M70,160 Q20,300 60,480 Q140,550 200,560 Q100,380 120,220 Z" fill="#1C1410" />
    <path d="M220,70 Q380,60 410,260 Q420,440 370,580 Q320,380 300,200 Z" fill="#1C1410" />
    <!-- Facial Features Profile & Radiance Highlight -->
    <ellipse cx="210" cy="240" rx="18" ry="10" fill="#4A2810" />
    <ellipse cx="300" cy="240" rx="18" ry="10" fill="#4A2810" />
    <path d="M250,230 L265,300 L245,310 Z" fill="#C97B50" />
    <path d="M230,340 Q260,370 290,340 Q260,355 230,340 Z" fill="#B83A4B" />
    <!-- Golden Jhumka Earring -->
    <g transform="translate(380, 290)">
      <circle cx="0" cy="0" r="10" fill="#E8B735" stroke="#FFFFFF" stroke-width="1.5" />
      <polygon points="-12,15 12,15 0,35" fill="#E8B735" />
      <circle cx="-8" cy="38" r="3" fill="#FFE89E" />
      <circle cx="0" cy="40" r="3.5" fill="#FFE89E" />
      <circle cx="8" cy="38" r="3" fill="#FFE89E" />
    </g>
    <!-- Saree Shimmer -->
    <path d="M120,530 Q280,480 430,550 L450,750 L80,750 Z" fill="url(#goldSheen)" opacity="0.65" />
  </g>

  <!-- 3 VALUE PILLARS ON THE LEFT -->
  <g transform="translate(100, 770)">
    <!-- 1. 100% Ayurvedic -->
    <g transform="translate(0, 0)">
      <circle cx="45" cy="45" r="45" fill="#082115" stroke="#E8B735" stroke-width="2" />
      <!-- Leaf icon -->
      <path d="M45,25 Q60,35 60,55 Q45,65 30,55 Q30,35 45,25 Z" fill="#E8B735" />
      <line x1="45" y1="25" x2="45" y2="65" stroke="#082115" stroke-width="2" />
      <text x="115" y="40" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">100% Ayurvedic</text>
      <text x="115" y="68" font-family="sans-serif" font-size="20" fill="#6EE7B7">Pure. Natural. Effective.</text>
    </g>

    <!-- 2. Dermatologically Tested -->
    <g transform="translate(0, 130)">
      <circle cx="45" cy="45" r="45" fill="#082115" stroke="#E8B735" stroke-width="2" />
      <!-- Dropper / Shield Icon -->
      <path d="M45,20 Q62,38 62,55 Q62,70 45,70 Q28,70 28,55 Q28,38 45,20 Z" fill="#E8B735" />
      <circle cx="45" cy="54" r="7" fill="#082115" />
      <text x="115" y="38" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">Dermatologically</text>
      <text x="115" y="68" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">Tested</text>
      <text x="115" y="98" font-family="sans-serif" font-size="20" fill="#6EE7B7">Safe For All Skin Types</text>
    </g>

    <!-- 3. Trusted By Thousands -->
    <g transform="translate(0, 280)">
      <circle cx="45" cy="45" r="45" fill="#082115" stroke="#E8B735" stroke-width="2" />
      <!-- Star / Users Icon -->
      <polygon points="45,20 52,36 68,36 55,47 60,63 45,52 30,63 35,47 22,36 38,36" fill="#E8B735" />
      <text x="115" y="40" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">Trusted By</text>
      <text x="115" y="70" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">Thousands</text>
      <text x="115" y="100" font-family="sans-serif" font-size="20" fill="#6EE7B7">Real People. Real Results.</text>
    </g>
  </g>

  <!-- CENTER PRODUCT HERO: VEDIX REJUVENATING SERUM BOTTLE -->
  <g transform="translate(520, 850)">
    <!-- Dropper Bulb & Gold Cap -->
    <rect x="75" y="0" width="30" height="40" rx="10" fill="#0A0A0A" />
    <path d="M40,35 L140,35 L135,80 L45,80 Z" fill="url(#goldSheen)" stroke="#E8B735" stroke-width="2" />
    
    <!-- Emerald Glass Bottle Body -->
    <rect x="20" y="75" width="140" height="240" rx="20" fill="#042113" stroke="#E8B735" stroke-width="3" filter="url(#dropGlow)" />
    <!-- Glass Refraction Highlight -->
    <rect x="30" y="85" width="20" height="220" rx="10" fill="#0D5A35" opacity="0.6" />
    <rect x="135" y="85" width="10" height="220" rx="5" fill="#0D5A35" opacity="0.4" />

    <!-- Label on Bottle -->
    <rect x="35" y="125" width="110" height="155" rx="8" fill="#021008" stroke="#E8B735" stroke-width="1.5" />
    <text x="90" y="148" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">vedix</text>
    <text x="90" y="160" font-family="sans-serif" font-size="7" font-weight="bold" fill="#E8B735" text-anchor="middle" letter-spacing="1">CUSTOMISED AYURVEDA</text>
    <line x1="45" y1="168" x2="135" y2="168" stroke="#E8B735" stroke-width="0.8" />
    <text x="90" y="184" font-family="sans-serif" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle">REJUVENATING</text>
    <text x="90" y="196" font-family="sans-serif" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle">FACE SERUM</text>
    <text x="90" y="212" font-family="sans-serif" font-size="7.5" font-weight="bold" fill="#E8B735" text-anchor="middle">KUMKUMADI &amp; 24K GOLD</text>
    <text x="90" y="228" font-family="Georgia, serif" font-size="8" font-style="italic" fill="#E2E8F0" text-anchor="middle">For Natural Radiance</text>
    <text x="90" y="255" font-family="monospace" font-size="8" fill="#A0AEC0" text-anchor="middle">30 ml e 1.01 fl. oz.</text>

    <!-- Base Podia and Saffron / Jasmine bowl -->
    <ellipse cx="90" cy="325" rx="140" ry="30" fill="#0B1C14" stroke="#E8B735" stroke-width="2" />
    <ellipse cx="90" cy="320" rx="120" ry="20" fill="#030A06" />

    <!-- Saffron bowl right -->
    <ellipse cx="230" cy="310" rx="45" ry="18" fill="url(#goldSheen)" stroke="#E8B735" />
    <path d="M200,305 Q230,290 260,305 Z" fill="#C53030" />
    <text x="230" y="306" font-family="sans-serif" font-size="10" fill="#FFF275" text-anchor="middle">Kumkumadi</text>
  </g>

  <!-- CIRCULAR SEAL ON RIGHT: POWER OF AYURVEDA -->
  <g transform="translate(900, 1080)">
    <circle cx="75" cy="75" r="75" fill="#042113" stroke="#E8B735" stroke-width="4" filter="url(#dropGlow)" />
    <circle cx="75" cy="75" r="66" fill="none" stroke="#E8B735" stroke-width="1.5" stroke-dasharray="4,4" />
    <!-- Botanical Leaf -->
    <path d="M75,35 Q95,50 95,75 Q75,90 55,75 Q55,50 75,35 Z" fill="#E8B735" />
    <line x1="75" y1="35" x2="75" y2="95" stroke="#042113" stroke-width="2" />
    <!-- Text arc simulated -->
    <text x="75" y="115" font-family="sans-serif" font-size="12" font-weight="900" fill="#E8B735" text-anchor="middle" letter-spacing="2">POWER OF</text>
    <text x="75" y="132" font-family="sans-serif" font-size="12" font-weight="900" fill="#E8B735" text-anchor="middle" letter-spacing="2">AYURVEDA</text>
  </g>

  <!-- BOTTOM BAR: ORDER NOW BUTTON & WEBSITE DETAILS -->
  <g transform="translate(100, 1430)">
    <!-- Order Now Pill Button -->
    <rect x="0" y="0" width="400" height="95" rx="47.5" fill="#03160D" stroke="#E8B735" stroke-width="3" filter="url(#dropGlow)" />
    <!-- Cart Icon inside circle -->
    <circle cx="55" cy="47.5" r="32" fill="#072A19" stroke="#E8B735" stroke-width="2" />
    <path d="M42,40 L48,40 L54,54 L66,54 L70,44 L50,44" fill="none" stroke="#E8B735" stroke-width="2.5" />
    <circle cx="54" cy="58" r="3" fill="#E8B735" />
    <circle cx="64" cy="58" r="3" fill="#E8B735" />
    <text x="110" y="58" font-family="sans-serif" font-size="34" font-weight="900" fill="#FFFFFF" letter-spacing="2">ORDER NOW</text>

    <!-- Website & Offer info -->
    <rect x="440" y="0" width="560" height="95" rx="20" fill="#051C12" stroke="#E8B735" stroke-width="1.5" />
    <!-- Globe Icon -->
    <circle cx="485" cy="47.5" r="18" fill="none" stroke="#E8B735" stroke-width="2" />
    <ellipse cx="485" cy="47.5" rx="8" ry="18" fill="none" stroke="#E8B735" stroke-width="2" />
    <line x1="467" y1="47.5" x2="503" y2="47.5" stroke="#E8B735" stroke-width="2" />
    
    <text x="520" y="44" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFFFFF">www.vedix.com</text>
    <text x="520" y="72" font-family="sans-serif" font-size="16" font-weight="700" fill="#E8B735" letter-spacing="1">VISIT OUR WEBSITE FOR EXCLUSIVE OFFERS &amp; ONLINE ORDER</text>
  </g>

  <!-- FOOTER TRUST GUARANTEES -->
  <g transform="translate(100, 1620)">
    <line x1="0" y1="0" x2="1000" y2="0" stroke="#E8B735" stroke-width="1" opacity="0.4" />
    
    <text x="0" y="40" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="2">🌿 NO PARABENS</text>
    <text x="180" y="40" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="2">⚗️ NO SULPHATES</text>
    <text x="380" y="40" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="2">💧 NO MINERAL OIL</text>
    <text x="600" y="40" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="2">🐰 CRUELTY FREE</text>
    <text x="820" y="40" font-family="sans-serif" font-size="16" font-weight="700" fill="#6EE7B7" letter-spacing="2">🇮🇳 MADE IN INDIA</text>
  </g>
</svg>
`;

// ==========================================
// 2. NIVEA BENGALI SOCIAL AD (1:1 Square)
// ==========================================
const niveaSvg = `
<svg width="1400" height="1400" viewBox="0 0 1400 1400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7EAEE6" />
      <stop offset="35%" stop-color="#C2D9F5" />
      <stop offset="70%" stop-color="#E8F1FC" />
      <stop offset="100%" stop-color="#FFFFFF" />
    </linearGradient>
    <linearGradient id="niveaBlueGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#003882" />
      <stop offset="60%" stop-color="#002257" />
      <stop offset="100%" stop-color="#001438" />
    </linearGradient>
    <linearGradient id="goldSeal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFEFA6" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#996515" />
    </linearGradient>
    <radialGradient id="podiumGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4A90E2" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Daylight Blue Sky Backdrop -->
  <rect width="1400" height="1400" fill="url(#skyGrad)" />

  <!-- Floating soft pink rose petals in air -->
  <g fill="#F472B6" opacity="0.65">
    <ellipse cx="680" cy="180" rx="14" ry="8" transform="rotate(25, 680, 180)" />
    <ellipse cx="780" cy="380" rx="18" ry="10" transform="rotate(-35, 780, 380)" />
    <ellipse cx="600" cy="520" rx="15" ry="9" transform="rotate(45, 600, 520)" />
    <ellipse cx="850" cy="720" rx="20" ry="12" transform="rotate(15, 850, 720)" />
  </g>

  <!-- NIVEA Round Dark Blue Logo Top Left -->
  <g transform="translate(100, 80)">
    <circle cx="65" cy="65" r="65" fill="#002257" stroke="#FFFFFF" stroke-width="4" />
    <text x="65" y="76" font-family="'Arial Black', sans-serif" font-size="28" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">NIVEA</text>
  </g>

  <!-- 48h Moisture Care Gold Seal Bottom Right -->
  <g transform="translate(1120, 1100)">
    <circle cx="85" cy="85" r="85" fill="#FFFFFF" stroke="url(#goldSeal)" stroke-width="6" />
    <circle cx="85" cy="85" r="72" fill="none" stroke="#003882" stroke-width="1.5" />
    <!-- 3 Water droplets -->
    <g transform="translate(62, 35)">
      <path d="M10,0 Q18,12 18,18 Q18,26 10,26 Q2,26 2,18 Q2,12 10,0 Z" fill="#0056B3" />
      <path d="M24,4 Q30,14 30,19 Q30,25 24,25 Q18,25 18,19 Q18,14 24,4 Z" fill="#4A90E2" />
      <path d="M38,8 Q42,15 42,19 Q42,24 38,24 Q34,24 34,19 Q34,15 38,8 Z" fill="#6BA4EC" />
    </g>
    <text x="85" y="105" font-family="'Arial Black', sans-serif" font-size="44" font-weight="900" fill="#002257" text-anchor="middle">48h</text>
    <text x="85" y="128" font-family="sans-serif" font-size="14" font-weight="bold" fill="#D4AF37" text-anchor="middle" letter-spacing="1">MOISTURE</text>
    <text x="85" y="145" font-family="sans-serif" font-size="14" font-weight="bold" fill="#002257" text-anchor="middle" letter-spacing="1">CARE</text>
  </g>

  <!-- BENGALI CAMPAIGN HEADLINE & CALLIGRAPHY -->
  <g transform="translate(100, 260)">
    <text x="0" y="70" font-family="'Hind Siliguri', 'Noto Sans Bengali', sans-serif" font-size="78" font-weight="900" fill="#002257" letter-spacing="1">ত্বকের গভীর</text>
    <text x="0" y="165" font-family="'Hind Siliguri', 'Noto Sans Bengali', sans-serif" font-size="86" font-weight="900" fill="#002257" letter-spacing="1">যত্নে নিভিয়া</text>

    <!-- Ornamental divider with droplet -->
    <line x1="0" y1="210" x2="160" y2="210" stroke="#003882" stroke-width="2" />
    <circle cx="175" cy="210" r="6" fill="#003882" />
    <circle cx="195" cy="210" r="4" fill="#4A90E2" />
    <circle cx="210" cy="210" r="2.5" fill="#4A90E2" />
    <line x1="225" y1="210" x2="385" y2="210" stroke="#003882" stroke-width="2" />

    <text x="0" y="270" font-family="'Hind Siliguri', sans-serif" font-size="30" font-weight="700" fill="#003882">নরম, উজ্জ্বল ও স্বাস্থ্যকর</text>
    <text x="0" y="315" font-family="'Hind Siliguri', sans-serif" font-size="30" font-weight="700" fill="#003882">ত্বকের জন্য প্রতিদিনের সেরা সমাধান</text>

    <!-- CTA Pill -->
    <rect x="0" y="365" width="280" height="70" rx="35" fill="#002257" stroke="#FFFFFF" stroke-width="2.5" />
    <text x="140" y="412" font-family="'Hind Siliguri', sans-serif" font-size="28" font-weight="900" fill="#FFFFFF" text-anchor="middle">আজই ব্যবহার করুন</text>
  </g>

  <!-- GLOWING INDIAN WOMAN MODEL PORTRAIT ON RIGHT -->
  <g transform="translate(680, 80)">
    <ellipse cx="380" cy="460" rx="260" ry="340" fill="#F0B796" />
    <ellipse cx="390" cy="440" rx="220" ry="290" fill="#F8C9AD" />
    <ellipse cx="400" cy="420" rx="180" ry="240" fill="#FDE1CF" />
    <!-- Hair with floral accents -->
    <path d="M180,320 Q220,120 440,110 Q620,120 620,400 Q620,620 540,780 Q480,500 460,300 Q360,200 240,240 Z" fill="#1A120B" />
    <!-- Pink and White Flowers in Hair -->
    <circle cx="580" cy="220" r="18" fill="#F472B6" />
    <circle cx="565" cy="245" r="15" fill="#FFFFFF" />
    <circle cx="595" cy="255" r="16" fill="#F472B6" />
    <!-- Facial Features Profile & Radiance Hand to Cheek -->
    <ellipse cx="340" cy="380" rx="22" ry="12" fill="#3D200E" />
    <ellipse cx="460" cy="360" rx="22" ry="12" fill="#3D200E" />
    <path d="M400,370 L415,440 L385,455 Z" fill="#D89270" />
    <path d="M370,490 Q410,530 450,490 Q410,508 370,490 Z" fill="#C53030" />
    <!-- Radiant Hand touching cheek -->
    <path d="M320,460 Q340,430 350,470 Q360,510 330,560 Z" fill="#F0B796" />
    <!-- White Lace Dress -->
    <path d="M220,780 Q450,680 660,780 L680,1200 L180,1200 Z" fill="#FFFFFF" opacity="0.9" />
  </g>

  <!-- NIVEA CREME TUB & RICH CREAM SWIRL PODIUM -->
  <g transform="translate(240, 720)">
    <!-- Glass Podium -->
    <ellipse cx="320" cy="460" rx="300" ry="70" fill="url(#podiumGlow)" stroke="#4A90E2" stroke-width="2" />
    <ellipse cx="320" cy="450" rx="260" ry="50" fill="#E8F1FC" />

    <!-- Blooming Pink Roses around base -->
    <g transform="translate(60, 360)">
      <circle cx="40" cy="40" r="45" fill="#EC4899" />
      <circle cx="40" cy="40" r="32" fill="#F472B6" />
      <circle cx="40" cy="40" r="18" fill="#FBCFE8" />
    </g>
    <g transform="translate(500, 370)">
      <circle cx="40" cy="40" r="50" fill="#EC4899" />
      <circle cx="40" cy="40" r="36" fill="#F472B6" />
      <circle cx="40" cy="40" r="20" fill="#FBCFE8" />
    </g>

    <!-- NIVEA Classic Blue Container Body -->
    <ellipse cx="320" cy="340" rx="190" ry="60" fill="#001438" />
    <path d="M130,220 L510,220 L490,340 Q320,390 150,340 Z" fill="url(#niveaBlueGrad)" stroke="#4A90E2" stroke-width="3" />

    <!-- Cream Swirl Peak -->
    <path d="M220,220 Q280,130 330,100 Q350,150 420,220 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" />
    <path d="M280,170 Q320,120 340,140 Q310,180 280,170 Z" fill="#F8FAFC" />

    <!-- NIVEA Creme Branding on Front -->
    <circle cx="210" cy="275" r="28" fill="#002257" stroke="#FFFFFF" stroke-width="2" />
    <text x="210" y="282" font-family="'Arial Black', sans-serif" font-size="12" font-weight="900" fill="#FFFFFF" text-anchor="middle">NIVEA</text>
    
    <text x="340" y="275" font-family="Georgia, serif" font-size="44" font-style="italic" font-weight="bold" fill="#FFFFFF">Creme</text>
    <text x="340" y="298" font-family="sans-serif" font-size="11" font-weight="bold" fill="#93C5FD" letter-spacing="2">NOURISHING MOISTURIZER</text>
    <text x="340" y="312" font-family="sans-serif" font-size="9" font-weight="bold" fill="#FFFFFF">FOR SOFT &amp; HEALTHY SKIN</text>
  </g>
</svg>
`;

// ==========================================
// 3. MAMAEARTH PACKAGING DIELINE BOX (3:2 Landscape)
// ==========================================
const mamaearthSvg = `
<svg width="1800" height="1200" viewBox="0 0 1800 1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mamaGreen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0F4229" />
      <stop offset="100%" stop-color="#082A1A" />
    </linearGradient>
    <linearGradient id="goldAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D4AF37" />
      <stop offset="50%" stop-color="#FFE89E" />
      <stop offset="100%" stop-color="#D4AF37" />
    </linearGradient>
    <linearGradient id="lightBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#F4F8F5" />
    </linearGradient>
  </defs>

  <!-- Neutral Canvas Backdrop -->
  <rect width="1800" height="1200" fill="#E8EFEA" />

  <!-- Dieline Outer Card Box -->
  <g transform="translate(100, 60)">
    
    <!-- -------------------------------------------------------------
         PANEL 1 (SIDE LEFT): GOODNESS INSIDE & OUR PROMISE (Width: 320)
         ------------------------------------------------------------- -->
    <rect x="0" y="70" width="340" height="920" fill="url(#lightBg)" stroke="#CBD5E1" stroke-width="1.5" />
    
    <!-- Top Flap -->
    <path d="M20,0 L320,0 L340,70 L0,70 Z" fill="#F1F5F9" stroke="#CBD5E1" />
    <!-- Bottom Flap -->
    <path d="M0,990 L340,990 L320,1060 L20,1060 Z" fill="#F1F5F9" stroke="#CBD5E1" />

    <!-- Panel 1 Header: GOODNESS INSIDE -->
    <g transform="translate(30, 110)">
      <text x="140" y="40" font-family="'Arial Black', sans-serif" font-size="22" font-weight="900" fill="#0F4229" text-anchor="middle" letter-spacing="1">GOODNESS</text>
      <text x="140" y="70" font-family="'Arial Black', sans-serif" font-size="22" font-weight="900" fill="#0F4229" text-anchor="middle" letter-spacing="1">INSIDE</text>

      <!-- 4 Ingredients list with icons -->
      <g transform="translate(0, 100)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🌿</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Neem</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Fights acne causing</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">bacteria &amp; purifies skin</text>
      </g>

      <g transform="translate(0, 180)">
        <circle cx="25" cy="25" r="25" fill="#FFF9C4" stroke="#FBC02D" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🫚</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Turmeric</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Helps reduce blemishes</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">and brightens skin</text>
      </g>

      <g transform="translate(0, 260)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🌱</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Aloe Vera</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Soothes, hydrates and</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">rejuvenates skin</text>
      </g>

      <g transform="translate(0, 340)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🍃</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Tulsi</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Protects skin from</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">harmful pollutants</text>
      </g>
    </g>

    <!-- OUR PROMISE Dark Green Box -->
    <g transform="translate(0, 560)">
      <rect x="0" y="0" width="340" height="430" fill="url(#mamaGreen)" />
      <text x="170" y="45" font-family="sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">OUR PROMISE</text>
      <line x1="80" y1="58" x2="260" y2="58" stroke="#E8B735" stroke-width="1.5" />

      <!-- 6 Badges -->
      <g transform="translate(30, 80)" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">
        <circle cx="35" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="35" y="34" font-size="14">⚗️</text>
        <text x="35" y="65">PARABEN</text>
        <text x="35" y="77">FREE</text>

        <circle cx="140" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="140" y="34" font-size="14">🧪</text>
        <text x="140" y="65">SULPHATE</text>
        <text x="140" y="77">FREE</text>

        <circle cx="245" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="245" y="34" font-size="14">💧</text>
        <text x="245" y="65">SILICONE</text>
        <text x="245" y="77">FREE</text>
      </g>

      <g transform="translate(30, 180)" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">
        <circle cx="35" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="35" y="34" font-size="14">🛢️</text>
        <text x="35" y="65">MINERAL OIL</text>
        <text x="35" y="77">FREE</text>

        <circle cx="140" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="140" y="34" font-size="14">🩺</text>
        <text x="140" y="65">DERMA</text>
        <text x="140" y="77">TESTED</text>

        <circle cx="245" cy="30" r="22" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="245" y="34" font-size="14">🐰</text>
        <text x="245" y="65">CRUELTY</text>
        <text x="245" y="77">FREE</text>
      </g>

      <text x="170" y="390" font-family="sans-serif" font-size="13" font-weight="bold" fill="#6EE7B7" text-anchor="middle" letter-spacing="1">MADE WITH ❤️ IN INDIA</text>
    </g>


    <!-- -------------------------------------------------------------
         PANEL 2 (BACK): ABOUT, DIRECTIONS, INGREDIENTS, BARCODE (Width: 320)
         ------------------------------------------------------------- -->
    <rect x="340" y="70" width="340" height="920" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
    
    <g transform="translate(360, 110)">
      <text x="0" y="25" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F4229" letter-spacing="1">ABOUT MAMAEARTH</text>
      <text x="0" y="48" font-family="sans-serif" font-size="10.5" fill="#4B5563" width="300">At Mamaearth, we believe in the power of</text>
      <text x="0" y="63" font-family="sans-serif" font-size="10.5" fill="#4B5563">nature and Ayurveda. Our products are</text>
      <text x="0" y="78" font-family="sans-serif" font-size="10.5" fill="#4B5563">thoughtfully crafted with natural ingredients</text>
      <text x="0" y="93" font-family="sans-serif" font-size="10.5" fill="#4B5563">to bring out the best in you. Safe, effective</text>
      <text x="0" y="108" font-family="sans-serif" font-size="10.5" fill="#4B5563">and gentle for everyday use.</text>

      <text x="0" y="150" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F4229" letter-spacing="1">DIRECTIONS FOR USE</text>
      <text x="0" y="173" font-family="sans-serif" font-size="10.5" fill="#4B5563">Wet your face. Take a small amount of</text>
      <text x="0" y="188" font-family="sans-serif" font-size="10.5" fill="#4B5563">facewash and gently massage onto your</text>
      <text x="0" y="203" font-family="sans-serif" font-size="10.5" fill="#4B5563">face in circular motion. Rinse thoroughly</text>
      <text x="0" y="218" font-family="sans-serif" font-size="10.5" fill="#4B5563">and pat dry. Use twice daily for best results.</text>

      <text x="0" y="260" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F4229" letter-spacing="1">INGREDIENTS</text>
      <text x="0" y="283" font-family="sans-serif" font-size="9.5" fill="#6B7280">Aqua, Neem Extract, Turmeric Extract,</text>
      <text x="0" y="297" font-family="sans-serif" font-size="9.5" fill="#6B7280">Aloe Vera Extract, Tulsi Extract, Glycerin,</text>
      <text x="0" y="311" font-family="sans-serif" font-size="9.5" fill="#6B7280">Cocamidopropyl Betaine, Sodium Lauroyl</text>
      <text x="0" y="325" font-family="sans-serif" font-size="9.5" fill="#6B7280">Sarcosinate, Decyl Glucoside, Coco</text>
      <text x="0" y="339" font-family="sans-serif" font-size="9.5" fill="#6B7280">Glucoside, Glyceryl Oleate, Lemon Extract,</text>
      <text x="0" y="353" font-family="sans-serif" font-size="9.5" fill="#6B7280">Potassium Hydroxide, Phenoxyethanol,</text>
      <text x="0" y="367" font-family="sans-serif" font-size="9.5" fill="#6B7280">Ethylhexylglycerin, Fragrance, Disodium</text>
      <text x="0" y="381" font-family="sans-serif" font-size="9.5" fill="#6B7280">EDTA, Citric Acid.</text>

      <g transform="translate(0, 420)">
        <text x="50" y="45" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0F4229" text-anchor="middle">NATURAL INGREDIENTS</text>
        <text x="230" y="45" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0F4229" text-anchor="middle">AYURVEDIC GOODNESS</text>
      </g>

      <line x1="0" y1="490" x2="300" y2="490" stroke="#E2E8F0" stroke-width="1" />
      <text x="0" y="515" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0F4229">NET CONTENT (WHEN PACKED): 100 ml</text>
      <text x="0" y="538" font-family="monospace" font-size="10" fill="#6B7280">BATCH NO.   : ME-2026-N08</text>
      <text x="0" y="555" font-family="monospace" font-size="10" fill="#6B7280">MFG. DATE   : 08/2026</text>
      <text x="0" y="572" font-family="monospace" font-size="10" fill="#6B7280">USE BEFORE  : 08/2028</text>
      <text x="0" y="589" font-family="monospace" font-size="10" fill="#6B7280">MRP ₹       : 249.00 (Incl. of all taxes)</text>

      <!-- Barcode -->
      <g transform="translate(20, 620)">
        <rect x="0" y="0" width="160" height="60" fill="#FFFFFF" />
        <rect x="5" y="5" width="4" height="45" fill="#000000" />
        <rect x="12" y="5" width="2" height="45" fill="#000000" />
        <rect x="18" y="5" width="6" height="45" fill="#000000" />
        <rect x="28" y="5" width="3" height="45" fill="#000000" />
        <rect x="36" y="5" width="5" height="45" fill="#000000" />
        <rect x="45" y="5" width="2" height="45" fill="#000000" />
        <rect x="52" y="5" width="6" height="45" fill="#000000" />
        <rect x="62" y="5" width="4" height="45" fill="#000000" />
        <rect x="70" y="5" width="3" height="45" fill="#000000" />
        <rect x="78" y="5" width="5" height="45" fill="#000000" />
        <rect x="88" y="5" width="2" height="45" fill="#000000" />
        <rect x="94" y="5" width="6" height="45" fill="#000000" />
        <rect x="104" y="5" width="3" height="45" fill="#000000" />
        <rect x="112" y="5" width="5" height="45" fill="#000000" />
        <rect x="122" y="5" width="2" height="45" fill="#000000" />
        <rect x="128" y="5" width="6" height="45" fill="#000000" />
        <text x="70" y="58" font-family="monospace" font-size="11" font-weight="bold" fill="#000000" text-anchor="middle">8 906087 772345</text>
      </g>
    </g>


    <!-- -------------------------------------------------------------
         PANEL 3 (FRONT): HERO MAMAEARTH LOGO, TITLE, BOTANICALS (Width: 440)
         ------------------------------------------------------------- -->
    <rect x="680" y="70" width="460" height="920" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" />
    
    <!-- Top Green Flap -->
    <path d="M700,0 L1120,0 L1140,70 L680,70 Z" fill="url(#mamaGreen)" />
    <text x="910" y="38" font-family="'Arial Black', sans-serif" font-size="20" font-weight="900" fill="#FFFFFF" text-anchor="middle">mamaearth®</text>
    <text x="910" y="54" font-family="sans-serif" font-size="12" fill="#A7F3D0" text-anchor="middle">goodness inside</text>

    <!-- Front Content -->
    <g transform="translate(710, 110)">
      <!-- Main Brand Logo -->
      <text x="200" y="50" font-family="'Arial Black', sans-serif" font-size="44" font-weight="900" fill="#0EA5E9" text-anchor="middle" letter-spacing="-1">mama<tspan fill="#10B981">earth</tspan><tspan font-size="20" dy="-20">®</tspan></text>
      <text x="200" y="85" font-family="sans-serif" font-size="18" font-weight="600" fill="#065F46" text-anchor="middle" letter-spacing="1">goodness inside</text>
      
      <!-- Leaf symbol -->
      <path d="M190,105 Q200,95 210,105 Q200,115 190,105 Z" fill="#84CC16" />

      <!-- Product Title -->
      <text x="200" y="170" font-family="Georgia, serif" font-size="48" font-weight="bold" fill="#0F4229" text-anchor="middle">Ayurvedic</text>
      <text x="200" y="225" font-family="Georgia, serif" font-size="48" font-weight="bold" fill="#0F4229" text-anchor="middle">Facewash</text>
      
      <text x="200" y="265" font-family="sans-serif" font-size="18" font-weight="bold" fill="#4B5563" text-anchor="middle">with Neem &amp; Turmeric</text>

      <!-- Pill: FOR CLEAR & GLOWING SKIN -->
      <rect x="50" y="285" width="300" height="42" rx="21" fill="#0F4229" />
      <text x="200" y="312" font-family="sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">FOR CLEAR &amp; GLOWING SKIN</text>

      <!-- Botanical Illustration: Neem Leaves, Turmeric in Bowl, Aloe Vera -->
      <g transform="translate(0, 340)">
        <!-- Neem Foliage Left -->
        <path d="M60,180 Q30,100 20,40 Q60,80 80,140 Z" fill="#10B981" />
        <path d="M80,140 Q60,60 70,10 Q100,60 95,120 Z" fill="#059669" />
        <path d="M95,120 Q120,40 140,20 Q130,80 110,140 Z" fill="#047857" />
        
        <!-- Turmeric Bowl Center -->
        <ellipse cx="190" cy="180" rx="60" ry="25" fill="#78350F" />
        <ellipse cx="190" cy="175" rx="55" ry="20" fill="#D97706" />
        <!-- Raw turmeric roots -->
        <ellipse cx="170" cy="165" rx="20" ry="12" fill="#F59E0B" transform="rotate(-20, 170, 165)" />
        <ellipse cx="200" cy="160" rx="22" ry="14" fill="#F59E0B" transform="rotate(15, 200, 160)" />

        <!-- Aloe Vera Stalks Right -->
        <path d="M240,180 Q250,90 270,10 Q280,80 270,180 Z" fill="#84CC16" />
        <path d="M270,180 Q300,80 340,30 Q330,100 300,180 Z" fill="#65A30D" />
        <path d="M290,180 Q340,120 380,80 Q360,140 320,180 Z" fill="#4D7C0F" />
      </g>

      <!-- 3 Badges Box -->
      <g transform="translate(-30, 560)">
        <rect x="0" y="0" width="460" height="90" fill="url(#mamaGreen)" />
        
        <g transform="translate(60, 45)" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">
          <circle cx="0" cy="-8" r="16" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
          <text x="0" y="-3" font-size="10">🌿</text>
          <text x="0" y="24">PARABEN FREE</text>
        </g>

        <g transform="translate(230, 45)" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">
          <circle cx="0" cy="-8" r="16" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
          <text x="0" y="-3" font-size="10">💧</text>
          <text x="0" y="24">SULPHATE FREE</text>
        </g>

        <g transform="translate(400, 45)" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">
          <circle cx="0" cy="-8" r="16" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
          <text x="0" y="-3" font-size="10">👩</text>
          <text x="0" y="20">SUITS ALL</text>
          <text x="0" y="32">SKIN TYPES</text>
        </g>
      </g>

      <text x="200" y="690" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F4229" text-anchor="middle">NET CONTENT (WHEN PACKED): 100 ml</text>
      
      <!-- Gold band: NATURE. CARE. GOODNESS. -->
      <rect x="-30" y="710" width="460" height="36" fill="url(#goldAccent)" />
      <text x="200" y="734" font-family="sans-serif" font-size="14" font-weight="900" fill="#0F4229" text-anchor="middle" letter-spacing="3">NATURE. CARE. GOODNESS.</text>
    </g>

    <!-- Bottom Flap with Certifications -->
    <path d="M680,990 L1140,990 L1120,1110 L700,1110 Z" fill="url(#mamaGreen)" />
    <g transform="translate(710, 1020)" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">
      <g transform="translate(80, 20)">
        <circle cx="0" cy="0" r="14" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="0" y="4" font-size="10">🛡️</text>
        <text x="0" y="28">SAFE</text>
        <text x="0" y="40">INGREDIENTS</text>
      </g>
      <g transform="translate(200, 20)">
        <circle cx="0" cy="0" r="14" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="0" y="4" font-size="10">🩺</text>
        <text x="0" y="28">DERMATOLOGICALLY</text>
        <text x="0" y="40">TESTED</text>
      </g>
      <g transform="translate(320, 20)">
        <circle cx="0" cy="0" r="14" fill="none" stroke="#6EE7B7" stroke-width="1.5" />
        <text x="0" y="4" font-size="10">🚫</text>
        <text x="0" y="28">TOXIN</text>
        <text x="0" y="40">FREE</text>
      </g>
    </g>


    <!-- -------------------------------------------------------------
         PANEL 4 (SIDE RIGHT): BENEFITS & PLASTIC POSITIVE (Width: 320)
         ------------------------------------------------------------- -->
    <rect x="1140" y="70" width="340" height="920" fill="url(#lightBg)" stroke="#CBD5E1" stroke-width="1.5" />
    <path d="M1160,0 L1460,0 L1480,70 L1140,70 Z" fill="#F1F5F9" stroke="#CBD5E1" />
    <path d="M1140,990 L1480,990 L1460,1060 L1160,1060 Z" fill="#F1F5F9" stroke="#CBD5E1" />

    <g transform="translate(1170, 110)">
      <text x="140" y="40" font-family="'Arial Black', sans-serif" font-size="22" font-weight="900" fill="#0F4229" text-anchor="middle" letter-spacing="2">BENEFITS</text>
      <line x1="90" y1="52" x2="190" y2="52" stroke="#D4AF37" stroke-width="2" />

      <!-- 5 Benefits with icons -->
      <g transform="translate(0, 90)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">✨</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Deep Cleanses</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Removes dirt, excess oil</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">and impurities</text>
      </g>

      <g transform="translate(0, 175)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🛡️</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Fights Acne</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Neem helps fight acne</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">causing bacteria</text>
      </g>

      <g transform="translate(0, 260)">
        <circle cx="25" cy="25" r="25" fill="#FFF9C4" stroke="#FBC02D" />
        <text x="25" y="32" font-size="20" text-anchor="middle">🌟</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Brightens Skin</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Turmeric helps improve</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">skin tone and glow</text>
      </g>

      <g transform="translate(0, 345)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">💧</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Soothes &amp; Hydrates</text>
        <text x="65" y="38" font-family="sans-serif" font-size="12" fill="#556B2F">Aloe Vera soothes and</text>
        <text x="65" y="52" font-family="sans-serif" font-size="12" fill="#556B2F">keeps skin hydrated</text>
      </g>

      <g transform="translate(0, 430)">
        <circle cx="25" cy="25" r="25" fill="#E8F5E9" stroke="#81C784" />
        <text x="25" y="32" font-size="20" text-anchor="middle">☀️</text>
        <text x="65" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F4229">Suitable for</text>
        <text x="65" y="38" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0F4229">Daily Use</text>
        <text x="65" y="54" font-family="sans-serif" font-size="12" fill="#556B2F">Gentle formula for all skin types</text>
      </g>

      <!-- Plastic Positive Box -->
      <g transform="translate(0, 580)">
        <rect x="0" y="0" width="280" height="95" rx="8" fill="#E2EFE7" stroke="#A7D7BC" />
        <!-- Recycle icon -->
        <text x="35" y="55" font-size="34">♻️</text>
        <text x="75" y="38" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0F4229">PLASTIC POSITIVE :</text>
        <text x="75" y="56" font-family="sans-serif" font-size="11" fill="#065F46">WE RECYCLE MORE PLASTIC</text>
        <text x="75" y="72" font-family="sans-serif" font-size="11" fill="#065F46">THAN WE USE.</text>
      </g>
    </g>

  </g>
</svg>
`;

async function generateAll() {
  console.log('Rendering high-resolution artwork files via sharp...');

  // 1. Vedix Assets
  const vedixPng = await sharp(Buffer.from(vedixSvg)).png().toBuffer();
  fs.writeFileSync(path.join(__dirname, '../public/assets/portfolio/vedix/vedix-01.png'), vedixPng);
  fs.writeFileSync(path.join(__dirname, '../src/assets/portfolio/vedix/vedix-01.png'), vedixPng);

  // 2. NIVEA Assets
  const niveaPng = await sharp(Buffer.from(niveaSvg)).png().toBuffer();
  fs.writeFileSync(path.join(__dirname, '../public/assets/portfolio/nivea/nivea-01.png'), niveaPng);
  fs.writeFileSync(path.join(__dirname, '../src/assets/portfolio/nivea/nivea-01.png'), niveaPng);

  // 3. Mamaearth Assets
  const mamaPng = await sharp(Buffer.from(mamaearthSvg)).png().toBuffer();
  fs.writeFileSync(path.join(__dirname, '../public/assets/portfolio/mamaearth/mamaearth-01.png'), mamaPng);
  fs.writeFileSync(path.join(__dirname, '../src/assets/portfolio/mamaearth/mamaearth-01.png'), mamaPng);

  console.log('All authentic portfolio PNG assets successfully rendered and saved!');
}

generateAll().catch(err => {
  console.error(err);
  process.exit(1);
});
