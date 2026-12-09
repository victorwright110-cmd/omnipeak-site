// Shared configuration and interactive behaviors for A Southern Soul
window.SOUTHERN_SOUL_CONFIG = {
  // Set to a verified Formspree/Web3Forms/API URL once client email delivery is configured.
  formEndpoint: null,
  brandEmailDomain: 'JillAlisonHatcher.com',
  // Terminology configuration: keep "Divisions" active until client approves suggested alternative ("The Spaces of A Southern Soul").
  divisionTerm: 'Divisions'
};

tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        plum: {
          950: '#170915',
          900: '#210E1E',
          850: '#301722',
          800: '#3D1E2C',
          700: '#532A3C',
        },
        gold: {
          200: '#F2E3B6',
          300: '#E5CB80',
          400: '#D4B25C',
          500: '#C8A34A',
          600: '#A47F30',
          700: '#7D5E1E',
        },
        amber: {
          400: '#E59F52',
          500: '#C88038',
          600: '#A66A32',
          700: '#824F20',
        },
        parchment: {
          50: '#FCF9F4',
          100: '#FAF6EE',
          200: '#F6F0E7',
          300: '#F0E8DA',
          400: '#DFD2BC',
          700: '#5E5140',
          800: '#3F3428',
          900: '#271E16',
        },
        botanical: {
          900: '#242C1F',
          800: '#343F2C',
          700: '#48543E',
          600: '#617055',
          100: '#EAEFE6',
        }
      }
    }
  }
};

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('hidden');
}

let dropdownHoverOpen = false;
let dropdownPinned = false;

function toggleMoreExperiences(forceState) {
  const panel = document.getElementById('moreExperiencesPanel');
  const btn = document.getElementById('moreExperiencesBtn');
  if (!panel) return;

  if (forceState === true) {
    dropdownHoverOpen = true;
    panel.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    return;
  }

  if (forceState === false) {
    dropdownHoverOpen = false;
    if (!dropdownPinned) {
      panel.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    return;
  }

  // Click interaction on More Experiences button:
  if (!panel.classList.contains('hidden')) {
    if (!dropdownPinned) {
      // Hovered open, now clicked -> pin it open instead of snapping shut
      dropdownPinned = true;
      panel.classList.remove('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
      // Already pinned open -> toggle shut cleanly
      dropdownPinned = false;
      dropdownHoverOpen = false;
      panel.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  } else {
    dropdownPinned = true;
    panel.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }
}

document.addEventListener('click', (e) => {
  const wrap = document.getElementById('moreExperiencesWrap');
  if (wrap && !wrap.contains(e.target)) {
    dropdownPinned = false;
    dropdownHoverOpen = false;
    const panel = document.getElementById('moreExperiencesPanel');
    const btn = document.getElementById('moreExperiencesBtn');
    if (panel) panel.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    dropdownPinned = false;
    dropdownHoverOpen = false;
    const panel = document.getElementById('moreExperiencesPanel');
    const btn = document.getElementById('moreExperiencesBtn');
    if (panel) panel.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
});

// Sanctuary 8-modality interactive panel (used on The Sanctuary page & homepage preview)
const SANCTUARY_MODALITIES = {
  angel: {
    num: '01',
    title: 'Angel Energy Healing',
    desc: 'A calm, welcoming space created for spiritual peace, emotional steadiness, and thoughtful gentle guidance.',
    note: 'Coming soon — private consultation details and availability are shared directly upon inquiry.'
  },
  crystal: {
    num: '02',
    title: 'Crystal Healing',
    desc: 'Intentional crystal curation and quiet energetic balancing celebrating natural mineral beauty and meditative focus.',
    note: 'Offered with unhurried reflection and personal care in a serene setting.'
  },
  flower: {
    num: '03',
    title: 'Flower Therapy',
    desc: 'Botanical-centered reflective guidance drawing on floral symbolism, natural serenity, and heartfelt renewal.',
    note: 'Connects nature’s restorative rhythms with thoughtful everyday self-care.'
  },
  hypnosis: {
    num: '04',
    title: 'Hypnosis',
    desc: 'Focused relaxation guiding calm inward clarity, supportive mindset shifts, and quiet personal reflection.',
    note: 'Consultation notes and session scheduling are shared privately upon personal inquiry.'
  },
  trauma: {
    num: '05',
    title: 'Trauma Work',
    desc: 'Grounded personal-growth support centered on emotional safety, compassionate listening, and respectful pacing.',
    note: 'Focused on personal restoration; not a substitute for licensed clinical or medical care.'
  },
  humandesign: {
    num: '06',
    title: 'Human Design',
    desc: 'Thoughtful exploration of personal design insights to encourage self-understanding and intentional daily alignment.',
    note: 'Personalized consultation details and inquiry availability upon request.'
  },
  relationships: {
    num: '07',
    title: 'Relationships',
    desc: 'Compassionate guidance around healthy boundaries, sincere communication, and meaningful interpersonal grace.',
    note: 'Offered in a respectful, confidential one-to-one format.'
  },
  confidence: {
    num: '08',
    title: 'Confidence',
    desc: 'Encouraging soul coaching designed to nurture quiet assurance, personal clarity, and self-respect.',
    note: 'Inquire directly for upcoming availability and individualized session details.'
  }
};

function selectSanctuaryService(key) {
  const d = SANCTUARY_MODALITIES[key];
  if (!d) return;
  const label = document.getElementById('sanctuaryCategoryLabel');
  const title = document.getElementById('sanctuaryTitle');
  const desc = document.getElementById('sanctuaryDesc');
  const note = document.getElementById('sanctuaryVirtualNote');
  const cta = document.getElementById('sanctuaryInquiryLink');

  if (label) label.innerText = 'Sanctuary Modality • ' + d.num;
  if (title) title.innerText = d.title;
  if (desc) desc.innerText = d.desc;
  if (note) note.innerText = d.note;
  if (cta) cta.href = '/mockups/ritual-reiki-and-bath/contact?topic=' + encodeURIComponent('The Sanctuary — ' + d.title);

  document.querySelectorAll('.sanctuary-tab').forEach(btn => {
    if (btn.getAttribute('data-sanctuary') === key) {
      btn.className = 'sanctuary-tab text-left px-5 py-3.5 rounded-xl border border-gold-400 bg-plum-850 text-gold-200 flex items-center justify-between transition';
    } else {
      btn.className = 'sanctuary-tab text-left px-5 py-3.5 rounded-xl border border-gold-500/25 bg-plum-900/50 text-parchment-200 hover:border-gold-400 flex items-center justify-between transition';
    }
  });
}

// Studio filter (The Studio page)
function selectStudioPractice(filter) {
  document.querySelectorAll('.studio-pill').forEach(btn => {
    btn.className = btn.getAttribute('data-studio') === filter
      ? 'studio-pill px-4 py-2 rounded-full bg-botanical-700 text-white text-xs uppercase tracking-wider font-semibold transition'
      : 'studio-pill px-4 py-2 rounded-full bg-white border border-botanical-700/25 text-botanical-900 hover:border-botanical-700 text-xs uppercase tracking-wider transition';
  });
  document.querySelectorAll('[data-studio-card]').forEach(card => {
    card.style.display = (filter === 'all' || card.getAttribute('data-studio-card') === filter) ? 'flex' : 'none';
  });
}

// Miss Mom's Moonshine Bottle Hotspots (Soaking House)
const MOONSHINE_HOTSPOTS = {
  magnolia: {
    title: 'Detail 01 — Southern Magnolia Artwork',
    body: 'Creamy Southern magnolia blooms and mountain lavender frame the antique parchment label—connecting The Soaking House to its Ritual Reiki & Bath roots.'
  },
  charm: {
    title: 'Detail 02 — Crescent Charm & Twine',
    body: 'Hand-finished twine and an antique crescent medallion evoke quiet Southern evenings and unhurried restoration.'
  },
  label: {
    title: 'Detail 03 — Vintage Apothecary Label',
    body: 'Distressed heritage lettering reading "Soak in a Little Magic" on heavy amber glass.'
  }
};

function showMoonshineNote(part) {
  const item = MOONSHINE_HOTSPOTS[part];
  if (!item) return;
  const t = document.getElementById('moonshineHotspotTitle');
  const b = document.getElementById('moonshineHotspotBody');
  if (t) t.innerText = item.title;
  if (b) b.innerText = item.body;
}

// Soaking House Categories Presentation Filter
const SOAKING_CATEGORIES = [
  { id: 'moonshine', name: "Miss Mom's Moonshine", tag: 'Signature Collection', icon: 'fa-moon', desc: 'Signature amber-glass bubble bath presentation — Soak in a Little Magic.' },
  { id: 'teas', name: 'Teas', tag: 'Botanical Steep', icon: 'fa-mug-hot', desc: 'Botanical and floral soaking infusions crafted to nourish soul and skin.' },
  { id: 'soaks', name: 'Soaks', tag: 'Apothecary Blend', icon: 'fa-water', desc: 'Small batch handcrafted soaking blends made with love and intention.' },
  { id: 'milks', name: 'Milks', tag: 'Velvet Replenishment', icon: 'fa-mortar-pestle', desc: 'All-natural soaking milks for a luxurious soak to savor, cleanse, and renew.' },
  { id: 'salts', name: 'Salts', tag: 'Mineral Replenishment', icon: 'fa-gem', desc: 'Small batch mineral salts created with botanicals and all natural ingredients.' },
  { id: 'oils', name: 'Oils', tag: 'Golden Elixir', icon: 'fa-droplet', desc: 'Botanical bath and body oils crafted to nourish soul and skin.' },
  { id: 'bombs', name: 'Bath Bombs', tag: 'Botanical Effervescence', icon: 'fa-circle-dot', desc: 'Handcrafted all-natural bath bombs created with love and intention.' },
  { id: 'gentlemens', name: 'For The Gentleman', tag: 'For The Gentleman', icon: 'fa-tree', desc: 'Dedicated gentleman offerings featuring Shower Steamers, Shave Salve, and Soak.' },
  { id: 'steamers', name: 'Shower Steamers', tag: 'For The Gentleman', icon: 'fa-wind', desc: 'Small batch aromatic shower steamers crafted with all natural ingredients.' },
  { id: 'shave', name: 'Shave Salve', tag: 'For The Gentleman', icon: 'fa-feather', desc: 'Handcrafted small batch shave salve created for gentle skin nourishment.' },
  { id: 'gentlemens-soak', name: 'Soak', tag: 'For The Gentleman', icon: 'fa-spa', desc: 'Apothecary soaking preparation curated for The Gentleman.' },
  { id: 'trays', name: 'Trays for the bath', tag: 'Bath Sanctuary', icon: 'fa-table', desc: 'Thoughtful trays for the bath crafted for an unhurried soaking ritual.' }
];

function renderSoakingCards(filter) {
  const grid = document.getElementById('soakingCardsGrid');
  if (!grid) return;
  const items = filter === 'all'
    ? SOAKING_CATEGORIES
    : (filter === 'gentlemens'
      ? SOAKING_CATEGORIES.filter(c => c.id === 'gentlemens' || c.tag === 'For The Gentleman')
      : SOAKING_CATEGORIES.filter(c => c.id === filter));
  grid.innerHTML = items.map(item => `
    <article class="dark-sanctuary-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-[10px] uppercase tracking-[0.22em] text-gold-400 font-semibold">${item.tag}</span>
          <span class="w-8 h-8 rounded-full bg-plum-950 border border-gold-500/35 flex items-center justify-center text-gold-300 text-xs">
            <i class="fa-solid ${item.icon}"></i>
          </span>
        </div>
        <h3 class="font-serif text-2xl font-bold text-parchment-50">${item.name}</h3>
        <p class="text-xs text-parchment-300 font-light leading-relaxed">${item.desc}</p>
      </div>
      <div class="pt-4 border-t border-gold-500/20 flex items-center justify-between gap-2 text-[11px]">
        <span class="italic text-parchment-400">Collection Showcase</span>
        <a href="/mockups/ritual-reiki-and-bath/contact?topic=${encodeURIComponent('The Soaking House — ' + item.name)}" class="px-3.5 py-1.5 rounded-full border border-gold-400/60 text-gold-300 hover:bg-gold-500 hover:text-plum-950 font-semibold uppercase tracking-wider transition">
          Inquire &rarr;
        </a>
      </div>
    </article>
  `).join('');
}

function filterSoaking(filter) {
  document.querySelectorAll('.soak-pill').forEach(btn => {
    btn.className = btn.getAttribute('data-soak') === filter
      ? 'soak-pill px-3.5 py-2 rounded-full bg-gold-500 text-plum-950 font-bold text-xs uppercase tracking-wider transition'
      : 'soak-pill px-3.5 py-2 rounded-full bg-plum-950/70 border border-gold-500/30 text-parchment-200 hover:border-gold-400 text-xs uppercase tracking-wider transition';
  });
  renderSoakingCards(filter);
}

// Ritual Room Lunar Reflection Switcher
const MOON_PHASES = {
  new: {
    title: 'New Moon — Quiet Intentions',
    kit: 'Collection Highlight: Meditation Kits',
    desc: 'A darkened night sky invites unhurried stillness, a clean page inside your Reflection Kit, and a candle lit in quiet gratitude.'
  },
  waxing: {
    title: 'Waxing Crescent — Gentle Becoming',
    kit: 'Collection Highlight: Reflection Kits',
    desc: 'A reflective lunar window for journaling, setting peaceful intentions, lighting an Illume Intention candle, and taking an unhurried soak.'
  },
  full: {
    title: 'Full Moon — Release & Light',
    kit: 'Collection Highlight: Ritual & Cleansing Tools',
    desc: 'Illuminate the evening with warm amber glass, aromatic herbs, and cleansing rituals that close a chapter with grace.'
  },
  waning: {
    title: 'Waning Moon — Restorative Pause',
    kit: 'Collection Highlight: Soaking & Stillness',
    desc: 'Slow the evening rhythm with quiet screen-free rest, calming botanical warmth, and thankful pause.'
  }
};

function selectMoonPhase(phase) {
  const m = MOON_PHASES[phase];
  if (!m) return;
  const t = document.getElementById('moonPhaseTitle');
  const k = document.getElementById('moonPhaseKit');
  const d = document.getElementById('moonPhaseDesc');
  if (t) t.innerText = m.title;
  if (k) k.innerText = m.kit;
  if (d) d.innerText = m.desc;

  document.querySelectorAll('.moon-btn').forEach(btn => {
    btn.className = btn.getAttribute('data-moon') === phase
      ? 'moon-btn p-4 rounded-xl border-2 border-gold-400 bg-plum-850 text-center transition'
      : 'moon-btn p-4 rounded-xl border border-gold-500/25 bg-plum-900/60 hover:border-gold-400 text-center transition';
  });
}

// Contact Form Handler with Validation, Pre-fill & Honest Pending Integration Handling
function initContactForm() {
  const form = document.getElementById('southernSoulContactForm');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const topicParam = params.get('topic');
  const selectEl = document.getElementById('contactDivision');
  const topicNoteEl = document.getElementById('prefilledTopicNote');

  if (topicParam && selectEl) {
    let matched = false;
    for (const opt of selectEl.options) {
      if (topicParam.toLowerCase().includes(opt.value.toLowerCase()) || opt.value.toLowerCase().includes(topicParam.toLowerCase())) {
        selectEl.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      const customOpt = document.createElement('option');
      customOpt.value = topicParam;
      customOpt.text = topicParam;
      selectEl.insertBefore(customOpt, selectEl.firstChild);
      selectEl.value = topicParam;
    }
    if (topicNoteEl) {
      topicNoteEl.innerText = 'Inquiry topic pre-selected: ' + topicParam;
      topicNoteEl.classList.remove('hidden');
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('contactFormError');
    const pendingBox = document.getElementById('contactFormPending');
    const successBox = document.getElementById('contactFormSuccess');
    const submitBtn = document.getElementById('contactSubmitBtn');

    [errBox, pendingBox, successBox].forEach(el => { if (el) el.classList.add('hidden'); });

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const division = selectEl ? selectEl.value : 'General Inquiry';
    const message = document.getElementById('contactMessage').value.trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
      if (errBox) {
        errBox.innerText = 'Please provide your full name, a valid email address, and a brief inquiry message.';
        errBox.classList.remove('hidden');
      }
      return;
    }

    const endpoint = window.SOUTHERN_SOUL_CONFIG && window.SOUTHERN_SOUL_CONFIG.formEndpoint;
    if (!endpoint) {
      const summaryText = `To: A Southern Soul (Jill Alison Hatcher)\nFrom: ${name} (${email})\nTopic: ${division}\n\nMessage:\n${message}`;
      const summaryPre = document.getElementById('contactCopySummary');
      if (summaryPre) summaryPre.innerText = summaryText;
      if (pendingBox) pendingBox.classList.remove('hidden');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Sending...';
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, division, message })
      });
      if (!res.ok) throw new Error('Delivery endpoint returned HTTP ' + res.status);
      form.reset();
      if (successBox) successBox.classList.remove('hidden');
    } catch (err) {
      if (errBox) {
        errBox.innerText = 'Unable to deliver inquiry right now (' + err.message + '). Please try again shortly.';
        errBox.classList.remove('hidden');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = 'Submit Inquiry';
      }
    }
  });
}

function copyContactSummary() {
  const pre = document.getElementById('contactCopySummary');
  const status = document.getElementById('copySummaryStatus');
  if (!pre || !navigator.clipboard) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
    if (status) {
      status.classList.remove('hidden');
      setTimeout(() => status.classList.add('hidden'), 2500);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderSoakingCards('all');
  initContactForm();
});
