/* ============================================================
   KARO PITCH — EXPLORE STARTUPS JAVASCRIPT (explore.js)
   ============================================================ */

/* ── STARTUP DATA ── */
const startups = [
  {
    id: 1, name: "GrainFirst Foods", cat: "D2C",
    logo: "GF", color: "linear-gradient(135deg,#FF6B00,#FF3D00)",
    city: "Jaipur, Rajasthan", founder: "Ananya Sharma",
    funded: true, raise: "₹1.2 Cr", stage: "Seed",
    desc: "Artisanal millet-based snack brand targeting health-conscious urban consumers. Built on Bharat's rich grain heritage.",
    about: "GrainFirst Foods is redefining Indian snacking with nutritious, delicious millet-based products sourced directly from farmers in Rajasthan and MP.",
    problem: "Urban Indians want healthy snacks but existing options are expensive or tasteless. GrainFirst bridges tradition and modern nutrition at accessible price points.",
    traction: [{ n: "₹8L", l: "MRR" }, { n: "12K+", l: "Customers" }, { n: "4", l: "D2C Channels" }]
  },
  {
    id: 2, name: "KhetPro Technologies", cat: "AgriTech",
    logo: "KP", color: "linear-gradient(135deg,#4A90FF,#7B2FFF)",
    city: "Pune, Maharashtra", founder: "Vikram Nair",
    funded: true, raise: "₹80L", stage: "Pre-Seed",
    desc: "Farm-to-fork SaaS platform helping agri-supply chains manage procurement and logistics digitally.",
    about: "KhetPro digitizes the messy world of agricultural supply chains — from farmer onboarding to FPO management to retail distribution.",
    problem: "India loses 30% of agricultural produce to supply chain inefficiencies. KhetPro's platform reduces waste and improves farmer incomes.",
    traction: [{ n: "200+", l: "FPOs" }, { n: "₹3Cr", l: "GMV" }, { n: "8", l: "States" }]
  },
  {
    id: 3, name: "Zivar Health", cat: "HealthTech",
    logo: "ZH", color: "linear-gradient(135deg,#00C48C,#00A0DC)",
    city: "Lucknow, UP", founder: "Dr. Priya Menon",
    funded: true, raise: "₹2.5 Cr", stage: "Series A",
    desc: "Affordable diagnostics for Tier 3 India, combining AI symptom checking with local lab partnerships.",
    about: "Zivar Health makes quality healthcare diagnostics accessible and affordable across underserved districts of India.",
    problem: "70% of India lives in areas without reliable diagnostic services. Zivar's AI-powered kiosks + local lab network solve this at scale.",
    traction: [{ n: "50K+", l: "Tests Done" }, { n: "120", l: "Partner Labs" }, { n: "12", l: "Districts" }]
  },
  {
    id: 4, name: "Nayab Utsav", cat: "D2C",
    logo: "NU", color: "linear-gradient(135deg,#FF6B6B,#FF0080)",
    city: "Jodhpur, Rajasthan", founder: "Sunita Kalra",
    funded: true, raise: "₹60L", stage: "Angel",
    desc: "Online marketplace for handcrafted ethnic wear directly from artisan clusters across Rajasthan.",
    about: "Nayab Utsav connects urban buyers with skilled artisans from Jodhpur, Barmer, and Jaipur — preserving craft while building livelihoods.",
    problem: "Traditional artisans struggle to reach urban markets. Nayab creates direct-to-consumer pipelines eliminating middlemen.",
    traction: [{ n: "3000+", l: "SKUs" }, { n: "₹6L", l: "MRR" }, { n: "500+", l: "Artisans" }]
  },
  {
    id: 5, name: "BoltMake Industries", cat: "MSME",
    logo: "BM", color: "linear-gradient(135deg,#FFD700,#FF6B00)",
    city: "Coimbatore, TN", founder: "Rajan Krishnan",
    funded: true, raise: "₹3 Cr", stage: "Debt+Equity",
    desc: "B2B precision parts manufacturer with IoT-enabled quality control for automotive and aerospace clients.",
    about: "BoltMake modernizes Indian precision manufacturing with Industry 4.0 tools, making SME factories globally competitive.",
    problem: "Indian SME manufacturers lose export orders due to inconsistent quality. BoltMake's IoT QC system reduces rejection rates by 80%.",
    traction: [{ n: "40+", l: "Clients" }, { n: "₹1.2Cr", l: "MRR" }, { n: "ISO 9001", l: "Certified" }]
  },
  {
    id: 6, name: "EchoVolt Energy", cat: "CleanTech",
    logo: "EV", color: "linear-gradient(135deg,#a855f7,#6366f1)",
    city: "Bhopal, MP", founder: "Nikhil Gupta",
    funded: true, raise: "₹1.8 Cr", stage: "Seed",
    desc: "Micro solar leasing for rural households — pay-as-you-go clean energy infrastructure for Bharat.",
    about: "EchoVolt makes clean energy accessible to the 300M Indians without reliable power through asset-light solar leasing models.",
    problem: "Rural households pay more for kerosene than solar would cost. EchoVolt's PAYG model removes upfront cost barriers entirely.",
    traction: [{ n: "5000+", l: "Households" }, { n: "3", l: "States" }, { n: "₹45L", l: "ARR" }]
  },
  {
    id: 7, name: "TiffinBox Cloud", cat: "SaaS",
    logo: "TB", color: "linear-gradient(135deg,#FF8C38,#FFD700)",
    city: "Ahmedabad, Gujarat", founder: "Meera Patel",
    funded: false, raise: "Seeking ₹50L", stage: "MVP",
    desc: "Restaurant management SaaS for cloud kitchens and tiffin services — inventory, orders, and delivery in one dashboard.",
    about: "TiffinBox Cloud is built specifically for India's massive unorganized food delivery market, especially home-based and MSME food businesses.",
    problem: "70% of cloud kitchens use WhatsApp to manage orders. TiffinBox replaces this chaos with a simple ₹999/month SaaS tool.",
    traction: [{ n: "180", l: "Clients" }, { n: "₹1.8L", l: "MRR" }, { n: "NPS 72", l: "Score" }]
  },
  {
    id: 8, name: "Shiksha Path", cat: "SaaS",
    logo: "SP", color: "linear-gradient(135deg,#00C48C,#4A90FF)",
    city: "Patna, Bihar", founder: "Amit Kumar",
    funded: false, raise: "Seeking ₹1.2 Cr", stage: "Early Revenue",
    desc: "Vernacular EdTech platform delivering K-12 exam prep in Hindi, Bhojpuri, and 8 regional languages.",
    about: "Shiksha Path brings high-quality competitive exam preparation to students in Bihar, UP, and MP in their native languages.",
    problem: "Most EdTech platforms ignore vernacular learners. Shiksha Path's bilingual AI tutor achieves 3x better outcomes vs English-only platforms.",
    traction: [{ n: "25K+", l: "Students" }, { n: "₹4.2L", l: "MRR" }, { n: "9", l: "Languages" }]
  },
  {
    id: 9, name: "RuralCart", cat: "D2C",
    logo: "RC", color: "linear-gradient(135deg,#FF6B00,#a855f7)",
    city: "Indore, MP", founder: "Deepa Verma",
    funded: false, raise: "Seeking ₹2 Cr", stage: "Growing Revenue",
    desc: "Hyperlocal last-mile commerce network connecting rural kirana stores to D2C brands across central India.",
    about: "RuralCart runs a network of 800+ rural kiranas as distribution hubs, helping D2C brands reach villages that Flipkart/Amazon don't serve.",
    problem: "D2C brands have zero rural distribution. RuralCart's kirana network gives them instant reach to 50M rural consumers.",
    traction: [{ n: "800+", l: "Kiranas" }, { n: "35", l: "D2C Brands" }, { n: "₹18L", l: "MRR" }]
  }
];

/* ── CATEGORY COLOUR MAP ── */
const catColors = {
  "D2C":       "#FF6B00",
  "SaaS":      "#4A90FF",
  "MSME":      "#FFD700",
  "HealthTech":"#00C48C",
  "AgriTech":  "#7B2FFF",
  "CleanTech": "#a855f7"
};

/* ── HELPERS ── */
function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r
    ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}`
    : '255,107,0';
}

/* ── RENDER CARDS ── */
function renderCards(list) {
  const grid = document.getElementById('grid');
  const noResults = document.getElementById('noResults');
  grid.innerHTML = '';
  noResults.style.display = list.length ? 'none' : 'block';

  list.forEach((s, i) => {
    const color = catColors[s.cat] || '#FF6B00';
    const rgb   = hexToRgb(color);

    const card = document.createElement('div');
    card.className = 'startup-card';
    card.style.animationDelay = `${i * 0.06}s`;

    card.innerHTML = `
      <div class="card-header">
        <div class="startup-logo" style="background:${s.color}">${s.logo}</div>
        ${s.funded
          ? `<span class="funded-tag">✓ Funded</span>`
          : `<span class="funded-tag pitching">🔍 Pitching</span>`
        }
      </div>
      <div class="startup-cat" style="
        background:rgba(${rgb},0.1);
        border-color:rgba(${rgb},0.2);
        color:${color}
      ">${s.cat}</div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <div class="card-footer">
        <span class="founder">👤 ${s.founder}</span>
        <span class="raise-amt">${s.raise}</span>
      </div>
      <span class="city-tag">📍 ${s.city}</span>
    `;

    // Hover border colour
    card.addEventListener('mouseenter', () => card.style.borderColor = `rgba(${rgb},0.35)`);
    card.addEventListener('mouseleave', () => card.style.borderColor = 'rgba(255,255,255,0.07)');

    // Open modal on click
    card.addEventListener('click', () => openModal(s));

    grid.appendChild(card);
  });
}

/* ── FILTER & SEARCH STATE ── */
let currentFilter = 'All';
let currentSearch = '';

window.filter = function (cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
};

window.searchStartups = function (val) {
  currentSearch = val.toLowerCase();
  applyFilters();
};

function applyFilters() {
  let list = startups;
  if (currentFilter !== 'All') list = list.filter(s => s.cat === currentFilter);
  if (currentSearch)           list = list.filter(s =>
    s.name.toLowerCase().includes(currentSearch) ||
    s.desc.toLowerCase().includes(currentSearch) ||
    s.city.toLowerCase().includes(currentSearch)
  );
  renderCards(list);
}

/* ── MODAL ── */
function openModal(s) {
  document.getElementById('m-logo').style.background = s.color;
  document.getElementById('m-logo').textContent      = s.logo;
  document.getElementById('m-cat').textContent       = s.cat;
  document.getElementById('m-name').textContent      = s.name;
  document.getElementById('m-about').textContent     = s.about;
  document.getElementById('m-problem').textContent   = s.problem;

  document.getElementById('m-meta').innerHTML = `
    <span class="meta-chip">📍 ${s.city}</span>
    <span class="meta-chip">👤 ${s.founder}</span>
    <span class="meta-chip">📊 ${s.stage}</span>
    <span class="meta-chip" style="color:${s.funded ? '#00C48C' : '#4A90FF'}">
      ${s.funded ? '✓ Funded: ' + s.raise : '🔍 Seeking: ' + s.raise}
    </span>
  `;

  document.getElementById('m-traction').innerHTML = s.traction
    .map(t => `
      <div class="traction-item">
        <div class="t-num">${t.n}</div>
        <div class="t-label">${t.l}</div>
      </div>
    `).join('');

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

window.closeModal = function (e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalDirect();
};

window.closeModalDirect = function () {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
};

/* ── KEYBOARD ESC ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModalDirect();
});

/* ── NAV SCROLL ── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 60
    ? 'rgba(13,13,13,0.97)'
    : 'rgba(13,13,13,0.95)';
});

/* ── INIT ── */
renderCards(startups);
