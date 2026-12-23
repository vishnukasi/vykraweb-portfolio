/* ==========================================================================
   VYKRA WEB STUDIO — INTERACTIVE EXPERIENCE & MOTION ENGINE
   ========================================================================== */

const PROJECTS = [
  {
    id: 'mlf',
    category: 'fashion',
    categoryLabel: 'Fashion & Boutique · Chennai Flagship',
    title: 'My Love Fashion (MLF) Boutique',
    desc: 'A vibrant, Pinterest-inspired digital storefront built for Anna Nagar’s beloved western and Korean-style boutique. Designed around visual discovery, curated collections, reel highlights, and direct WhatsApp customer ordering.',
    cover: 'assets/images/projects/mlf-cover.jpg',
    full: 'assets/images/projects/mlf-full.jpg',
    tech: ['React 18', 'Tailwind CSS', 'Vite', 'Responsive Design', 'Netlify Edge'],
    highlights: [
      'Curated western & Korean-style apparel catalog with category filtering',
      'Editorial lookbook aesthetic inspired by social fashion discovery',
      'Instagram reels showcase and verified customer review wall',
      'Anna Nagar flagship store locator, hours, and instant WhatsApp ordering',
      'Fluid mobile-first experience built for rapid thumb browsing'
    ],
    live: 'https://hilarious-lamington-d35e36.netlify.app/',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'serenity',
    category: 'wellness',
    categoryLabel: 'Luxury Salon & Spa',
    title: 'Serenity — Luxury Salon & Spa',
    desc: 'A calm, editorial sanctuary experience crafted for a luxury salon and spa brand. Balanced serif typography, soft atmospheric tones, and an uncluttered appointment booking journey.',
    cover: 'assets/images/projects/serenity-cover.jpg',
    full: 'assets/images/projects/serenity-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Editorial Typography', 'Responsive'],
    highlights: [
      'Luxury editorial brand presentation and calm visual pacing',
      'Signature treatment showcase designed for effortless scanning',
      'Direct appointment request flow tuned for mobile visitors',
      'Atmospheric imagery framed with refined contrast'
    ],
    live: 'https://serenity-spa-saloon.netlify.app/',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'mansion',
    category: 'interiors',
    categoryLabel: 'Architecture & Interiors · Chennai',
    title: 'Mansion Decorators — Chennai Interiors',
    desc: 'A refined digital showcase for modular kitchens, bespoke woodwork, and residential interior transformations across Chennai, pairing bold editorial typography with consultation booking.',
    cover: 'assets/images/projects/mansion-cover.jpg',
    full: 'assets/images/projects/interiors-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Local SEO'],
    highlights: [
      'Minimalist architectural presentation highlighting finished spaces',
      'Service pathways across modular kitchens, storage, and woodwork',
      'Clear consultation booking and project inquiry touchpoints',
      'Tailored structured data for Chennai interior search discovery'
    ],
    live: 'https://chennai-interiors.higgsfield.app/',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'foodies',
    category: 'hospitality',
    categoryLabel: 'Restaurant & Hospitality',
    title: 'Foodie’s Restaurant',
    desc: 'A warm, inviting dining website built to make menus come alive online — complete with categorized dishes, chef specials, photography galleries, table reservations, and location directions.',
    cover: 'assets/images/projects/foodies-cover.jpg',
    full: 'assets/images/projects/foodies-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Animation', 'Google Maps'],
    highlights: [
      'Rich food hero storytelling that immediately sets the appetite',
      'Categorized digital menu designed for quick mobile scanning',
      'Online table reservation calls-to-action throughout the page',
      'Optimized photography and crisp smooth-scroll transitions'
    ],
    live: 'https://vishnukasi.github.io/Foodies-Restaurant/',
    github: 'https://github.com/vishnukasi/Foodies-Restaurant'
  },
  {
    id: 'luxwear',
    category: 'fashion',
    categoryLabel: 'Fashion Retail · Concept Build',
    title: 'LUXEWEAR — Apparel Storefront',
    desc: 'A clean, monochrome fashion storefront concept focused on timeless seasonal drops, editorial lookbook framing, crisp navigation, and uncluttered product discovery.',
    cover: 'assets/images/projects/luxwear-cover.jpg',
    full: 'assets/images/projects/corporate-full.jpg',
    tech: ['HTML5', 'Modern CSS', 'JavaScript', 'Responsive Grid', 'Retail UX'],
    highlights: [
      'High-contrast editorial hero designed around portrait photography',
      'Men, Women, and New Arrivals quick-access navigation architecture',
      'Streamlined shopping, wishlist, and search header interactions',
      'Scalable product grid layout built for modern retail brands'
    ],
    live: '',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'sensoria',
    category: 'wellness',
    categoryLabel: 'Beauty & Wellness · Arumbakkam, Chennai',
    title: 'Sensoria Spa & Salon',
    desc: 'An intimate, warm-lit web presence crafted for a women-only luxury spa and beauty sanctuary in Arumbakkam, Chennai — guiding visitors calmly from discovery to booking.',
    cover: 'assets/images/projects/sensoria-cover.jpg',
    full: 'assets/images/projects/sensoria-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Booking UX'],
    highlights: [
      'Candlelit luxury ambiance establishing immediate visual warmth',
      'Women-only spa positioning with clear treatment discovery',
      'Prominent yet refined appointment booking actions',
      'Smooth responsive experience tuned for smartphone guests'
    ],
    live: 'https://sensoria-spa-saloon.netlify.app/',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'glowspa',
    category: 'wellness',
    categoryLabel: 'Luxury Salon & Wellness',
    title: 'Glow Spa & Beauty Studio',
    desc: 'A rejuvenating salon and spa experience built with soft warm accents, curated treatment menus, specialist profiles, visual galleries, and direct appointment triggers.',
    cover: 'assets/images/projects/glowspa-cover.jpg',
    full: 'assets/images/projects/glowspa-full.jpg',
    tech: ['HTML5', 'CSS Grid', 'JavaScript', 'UX Design'],
    highlights: [
      'Soft luxury visual identity balancing calm whitespace and warmth',
      'Organized service menus and beauty expert showcases',
      'Gallery storytelling paired with clear booking actions',
      'Mobile-first interactions engineered for quick touch browsing'
    ],
    live: 'https://vishnukasi.github.io/salon-spa/',
    github: 'https://github.com/vishnukasi/salon-spa'
  },
  {
    id: 'vykra-archive',
    category: 'brand',
    categoryLabel: 'Brand & Studio · Earlier Edition',
    title: 'VYKRA Web Studio — Earlier Edition',
    desc: 'An earlier studio portfolio release showcasing dark-theme UI craft, live category filtering, detail modals, EmailJS contact dispatch, and direct WhatsApp outreach.',
    cover: 'assets/images/projects/portfolio-cover.jpg',
    full: 'assets/images/projects/vykra-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript ES6+', 'EmailJS', 'SEO Schema'],
    highlights: [
      'Responsive studio architecture with structured semantic SEO',
      'Interactive project filtering and high-resolution preview modals',
      'Serverless EmailJS inquiry flow paired with direct WhatsApp links',
      'Clean modular CSS design token architecture'
    ],
    live: 'https://www.vykraweb.in/',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'flexfit',
    category: 'fitness',
    categoryLabel: 'Fitness & Gym · Choolaimedu, Chennai',
    title: 'FlexFit Unisex Gym',
    desc: 'A high-energy, dark-mode gym website crafted for Choolaimedu’s 4.8★ rated unisex fitness studio. Built with electric volt accents, training programs, a live-style Google Popular Times crowd guide, facility gallery, member reviews, and WhatsApp trial bookings.',
    cover: 'assets/images/projects/flexfit-cover.jpg',
    full: 'assets/images/projects/flexfit-full.jpg',
    tech: ['HTML5', 'Modular CSS', 'JavaScript ES6+', 'ExerciseGym Schema', 'Netlify'],
    highlights: [
      'Bold dark obsidian & electric volt aesthetic with masked headline reveal and infinite marquee',
      'Interactive Google Popular Times crowd bar chart helping members pick less-busy hours',
      'Structured training programs, flexible membership plan cards, and clickable facility gallery',
      'Direct WhatsApp free-trial inquiry form, Google Maps directions, and interactive map toggle',
      'Local SEO architecture featuring ExerciseGym JSON-LD schema and Open Graph metadata'
    ],
    live: 'https://flextfit-unisex-gym.netlify.app',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'vigrama',
    category: 'hospitality',
    categoryLabel: 'Restaurant & Hospitality · Arumbakkam, Chennai',
    title: 'Vigrama Restaurant (விக்ரமா ஹோட்டல்)',
    desc: 'A warm, heritage-inspired South Indian dining website built for MMDA Colony’s beloved Arumbakkam restaurant. Features bilingual Tamil-English branding, signature dishes, a searchable full kitchen menu with Veg/Non-Veg filters and order list builder, plus a 200-guest banquet hall showcase.',
    cover: 'assets/images/projects/vigrama-cover.jpg',
    full: 'assets/images/projects/vigrama-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Menu Filters', 'Netlify'],
    highlights: [
      'Editorial warm-alabaster & terracotta palette with Fraunces and Noto Serif Tamil typography',
      'Live open-status bar, Google & Swiggy rating strip, and quick-call takeaway actions',
      'Searchable categorized digital menu with Veg/Non-Veg toggles and interactive Order List builder',
      'Dedicated story, 200-guest banquet hall celebration section, diner reviews, and Arumbakkam location details',
      'Mobile-first performance engineered for fast browsing and repeat local customers'
    ],
    live: 'https://vigrama.netlify.app',
    github: 'https://github.com/vishnukasi'
  },
  {
    id: 'aleyamma',
    category: 'hospitality',
    categoryLabel: 'Cloud Kitchen & Kerala Dining · Choolaimedu, Chennai',
    title: "Aleyamma's Kitchen",
    desc: 'An inviting home-kitchen website crafted for Choolaimedu’s traditional Kerala cloud kitchen. Pairs banana-leaf editorial food photography with house signature cards, an orderable WhatsApp menu bag, Veg filter, search, Swiggy/Zomato links, and 2,500+ community ratings.',
    cover: 'assets/images/projects/aleyamma-cover.jpg',
    full: 'assets/images/projects/aleyamma-full.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript ES6+', 'WhatsApp Ordering', 'Netlify'],
    highlights: [
      'Authentic Kerala home-kitchen aesthetic using deep forest green, cream parchment, and Fraunces serif type',
      'House signature cards (Pothichoru, Beef Ularthiyathu, Ayala Mulakittathu, Kappa) with quick add-to-order actions',
      'Interactive searchable menu with category tabs, Veg filter, and WhatsApp order bag checkout',
      'Trusted social proof across Google, Swiggy, Zomato, and Justdial alongside kitchen timings and FSSAI badge',
      'Crisp mobile-first ordering flow built to convert local Choolaimedu & Kodambakkam diners'
    ],
    live: 'https://aleyammas-kitchen.netlify.app/',
    github: 'https://github.com/vishnukasi'
  }
];

const SERVICE_META = [
  { label: 'Service 01', title: 'Website Development', href: 'services/website-development/' },
  { label: 'Service 02', title: 'Web Applications', href: 'services/web-applications/' },
  { label: 'Service 03', title: 'CRM & Business Solutions', href: 'services/crm-business-solutions/' },
  { label: 'Service 04', title: 'SEO & Digital Growth', href: 'services/seo-digital-growth/' },
  { label: 'Service 05', title: 'Domain & Hosting', href: 'services/domain-hosting/' },
  { label: 'Service 06', title: 'Redesign & Maintenance', href: 'services/website-redesign-maintenance/' }
];

const WHATSAPP_NUMBER = '917904753462';

document.addEventListener('DOMContentLoaded', () => {
  initEmailJS();
  initPreloader();
  initCursor();
  initMagneticButtons();
  initHeaderAndNav();
  initScrollProgressAndRing();
  initHeroParallax();
  initRevealObserver();
  initCounters();
  initProjectFilters();
  initProjectModal();
  initServicesShowcase();
  initHoverPan();
  initProcessRail();
  initVoicesCarousel();
  initFaqAccordion();
  initContactForm();
  initChennaiClock();
  updateFooterYear();
});

/* ================= EMAILJS INIT ================= */
function initEmailJS() {
  try {
    if (window.emailjs) {
      window.emailjs.init({ publicKey: '_92623ObgfDRz2wEd' });
    }
  } catch (err) {
    console.warn('EmailJS init skipped:', err);
  }
}

/* ================= SPLIT-CURTAIN PRELOADER ================= */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  const count = document.getElementById('preloaderCount');
  const hero = document.getElementById('hero');

  if (!preloader) {
    hero?.classList.add('is-ready');
    return;
  }

  let progress = 0;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (fill) fill.style.width = '100%';
    if (count) count.textContent = '100';
    preloader.classList.add('is-done');
    setTimeout(() => hero?.classList.add('is-ready'), 260);
    setTimeout(() => preloader.remove(), 1150);
  };

  const timer = setInterval(() => {
    progress += Math.random() * 20 + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      setTimeout(finish, 180);
    }
    if (fill) fill.style.width = `${progress}%`;
    if (count) count.textContent = String(Math.floor(progress)).padStart(2, '0');
  }, 65);

  setTimeout(() => {
    clearInterval(timer);
    finish();
  }, 1600);
}

/* ================= CUSTOM MAGNETIC CURSOR ================= */
function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let visible = false;

  document.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    if (!visible) {
      visible = true;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }
  });

  document.addEventListener('pointerleave', () => {
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
    visible = false;
  });

  function render() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(render);
  }
  render();

  const attachHover = () => {
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring.setAttribute('data-label', el.getAttribute('data-cursor') || '');
        ring.classList.add('is-label');
        dot.classList.add('is-hidden');
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('is-label');
        dot.classList.remove('is-hidden');
      });
    });

    document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor])').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hovering'));
    });
  };

  attachHover();
}

/* ================= MAGNETIC BUTTON PULL ================= */
function initMagneticButtons() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ================= HEADER & MOBILE MENU ================= */
function initHeaderAndNav() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);
    };

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
    });
  }

  // Active nav highlight on scroll (only inspect in-page hash links)
  const sections = Array.from(navLinks)
    .map((l) => {
      const href = l.getAttribute('href') || '';
      if (!href.startsWith('#') || href.length <= 1) return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  if (sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }
}

/* ================= SCROLL PROGRESS & BACK TO TOP ================= */
function initScrollProgressAndRing() {
  const line = document.querySelector('.scroll-line');
  const backTop = document.getElementById('backToTop');
  const ring = document.getElementById('scrollRingCircle');
  const circumference = 157;

  const update = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (line) line.style.transform = `scaleX(${ratio})`;
    if (ring) ring.style.strokeDashoffset = String(circumference - circumference * ratio);
    if (backTop) backTop.classList.toggle('is-visible', window.scrollY > 420);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ================= HERO POINTER PARALLAX ================= */
function initHeroParallax() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const stage = document.getElementById('heroStage');
  if (!stage) return;

  const cards = stage.querySelectorAll('.stage-card, .stage-pill');
  const depths = [16, 26, -18, 20];

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card, i) => {
      const d = depths[i % depths.length];
      card.style.marginLeft = `${nx * d}px`;
      card.style.marginTop = `${ny * d}px`;
    });
  });

  stage.addEventListener('pointerleave', () => {
    cards.forEach((card) => {
      card.style.marginLeft = '0px';
      card.style.marginTop = '0px';
    });
  });
}

/* ================= INTERSECTION REVEAL ================= */
function initRevealObserver() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => io.observe(el));
}

/* ================= ANIMATED COUNTERS ================= */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'), 10);
        if (Number.isNaN(target)) return;

        const duration = 1200;
        const start = performance.now();

        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = String(target);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => io.observe(c));
}

/* ================= FILTER RAIL WITH SLIDING PILL ================= */
function initProjectFilters() {
  const rail = document.getElementById('filterRail');
  const indicator = document.getElementById('filterIndicator');
  const tabs = rail ? Array.from(rail.querySelectorAll('.filter-tab')) : [];
  const cards = Array.from(document.querySelectorAll('#workGrid .work-card'));

  if (!rail || !tabs.length) return;

  const syncExact = () => {
    const active = rail.querySelector('.filter-tab.is-active') || tabs[0];
    const padLeft = parseFloat(getComputedStyle(rail).paddingLeft) || 6;
    if (indicator && active) {
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft - padLeft}px)`;
    }
  };

  const applyFilter = (filter) => {
    const ctaCard = document.querySelector('.work-cta-card');
    if (ctaCard) {
      ctaCard.classList.toggle('is-hidden', filter !== 'all');
    }
    cards.forEach((card, idx) => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;
      card.classList.remove('is-filtering-in');
      if (show) {
        card.classList.remove('is-hidden');
        card.classList.add('is-in');
        void card.offsetWidth;
        card.style.animationDelay = `${Math.min(idx, 5) * 45}ms`;
        card.classList.add('is-filtering-in');
      } else {
        card.classList.add('is-hidden');
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      requestAnimationFrame(syncExact);
      applyFilter(tab.getAttribute('data-filter'));
    });
  });

  syncExact();
  window.addEventListener('resize', syncExact);
  setTimeout(syncExact, 250);
}

/* ================= PROJECT CASE-STUDY MODAL ================= */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const closeBtn = document.getElementById('modalClose');
  const prevBtn = document.getElementById('modalPrev');
  const nextBtn = document.getElementById('modalNext');
  const imgEl = document.getElementById('modalImage');
  const imgScroll = document.getElementById('modalImgScroll');
  const viewToggle = document.getElementById('modalViewToggle');
  const catEl = document.getElementById('modalCat');
  const titleEl = document.getElementById('modalTitle');
  const descEl = document.getElementById('modalDesc');
  const highlightsEl = document.getElementById('modalHighlights');
  const techEl = document.getElementById('modalTech');
  const liveLink = document.getElementById('modalLiveLink');
  const githubLink = document.getElementById('modalGithubLink');

  let currentIdx = 0;
  let currentView = 'cover';

  const setImageMode = (mode) => {
    const project = PROJECTS[currentIdx];
    if (!project) return;
    currentView = mode === 'full' && project.full ? 'full' : 'cover';
    imgEl.src = currentView === 'full' ? project.full : project.cover;
    if (imgScroll) {
      imgScroll.scrollTop = 0;
      imgScroll.classList.toggle('is-cover', currentView === 'cover');
      imgScroll.classList.toggle('is-full', currentView === 'full');
    }
    viewToggle.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-view') === currentView);
    });
  };

  const renderProject = (idx) => {
    currentIdx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[currentIdx];
    catEl.textContent = p.categoryLabel;
    titleEl.textContent = p.title;
    descEl.textContent = p.desc;
    highlightsEl.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    techEl.innerHTML = p.tech.map((t) => `<span class="chip">${t}</span>`).join('');
    imgEl.alt = `${p.title} website preview`;

    if (p.live) {
      liveLink.href = p.live;
      liveLink.style.display = 'inline-flex';
    } else {
      liveLink.style.display = 'none';
    }

    if (p.github) {
      githubLink.href = p.github;
      githubLink.style.display = 'inline-flex';
    } else {
      githubLink.style.display = 'none';
    }

    viewToggle.style.display = p.full ? 'inline-flex' : 'none';
    setImageMode('cover');
  };

  const openModal = (idx) => {
    renderProject(idx);
    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  // Prevent anchor clicks inside cards from opening the modal
  document.querySelectorAll('[data-stop-modal]').forEach((el) => {
    el.addEventListener('click', (e) => e.stopPropagation());
  });

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const idx = parseInt(trigger.getAttribute('data-open-project'), 10);
      if (!Number.isNaN(idx)) openModal(idx);
    });
  });

  viewToggle.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => setImageMode(btn.getAttribute('data-view')));
  });

  closeBtn?.addEventListener('click', closeModal);
  prevBtn?.addEventListener('click', () => renderProject(currentIdx - 1));
  nextBtn?.addEventListener('click', () => renderProject(currentIdx + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderProject(currentIdx - 1);
    if (e.key === 'ArrowRight') renderProject(currentIdx + 1);
  });
}

/* ================= SERVICES INTERACTIVE SHOWCASE ================= */
function initServicesShowcase() {
  const rows = Array.from(document.querySelectorAll('#serviceList .service-row'));
  const imgs = Array.from(document.querySelectorAll('#servicePreviewFrame .service-preview-img'));
  const label = document.getElementById('servicePreviewLabel');
  const title = document.getElementById('servicePreviewTitle');
  const link = document.getElementById('servicePreviewLink');

  if (!rows.length) return;

  const activate = (idx) => {
    rows.forEach((r, i) => {
      const on = i === idx;
      r.classList.toggle('is-active', on);
      const btn = r.querySelector('.service-row-head');
      if (btn) btn.setAttribute('aria-expanded', String(on));
    });
    imgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
    if (SERVICE_META[idx]) {
      if (label) label.textContent = SERVICE_META[idx].label;
      if (title) title.textContent = SERVICE_META[idx].title;
      if (link && SERVICE_META[idx].href) link.setAttribute('href', SERVICE_META[idx].href);
    }
  };

  rows.forEach((row, i) => {
    row.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) activate(i);
    });
    row.querySelector('.service-row-head')?.addEventListener('click', () => activate(i));
  });
}

/* ================= EXACT FULL-PAGE HOVER PAN ================= */
function initHoverPan() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.querySelectorAll('.work-card').forEach((card) => {
    const media = card.querySelector('.work-media.has-pan');
    const img = media?.querySelector('img.pan-img');
    if (!media || !img) return;

    card.addEventListener('mouseenter', () => {
      const dist = Math.max(0, img.offsetHeight - media.clientHeight);
      if (dist > 10) {
        const duration = Math.min(8, Math.max(2.6, dist / 280));
        img.style.transitionDuration = `${duration}s`;
        img.style.transform = `translateY(-${dist}px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      img.style.transitionDuration = '0.9s';
      img.style.transform = 'translateY(0)';
    });
  });
}

/* ================= PROCESS SCROLL-LINKED RAIL ================= */
function initProcessRail() {
  const section = document.getElementById('processTimeline');
  const fill = document.getElementById('processRailFill');
  const steps = section ? Array.from(section.querySelectorAll('.process-step')) : [];
  if (!section || !steps.length) return;

  const update = () => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const raw = (vh * 0.78 - rect.top) / (rect.height + vh * 0.25);
    const pct = Math.max(0, Math.min(1, raw));
    if (fill) fill.style.width = `${pct * 100}%`;
    steps.forEach((step, idx) => {
      step.classList.toggle('is-lit', pct >= idx * 0.26 + 0.08);
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ================= CLIENT VOICES CAROUSEL ================= */
function initVoicesCarousel() {
  const slides = Array.from(document.querySelectorAll('#voicesStage .voice-slide'));
  const tabs = Array.from(document.querySelectorAll('.voice-tab'));
  const bar = document.getElementById('voiceProgressBar');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const restartBar = () => {
    if (!bar) return;
    bar.classList.remove('is-running');
    void bar.offsetWidth;
    bar.classList.add('is-running');
  };

  const show = (idx) => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === current));
    restartBar();
  };

  const startAuto = () => {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 6000);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      show(i);
      startAuto();
    });
  });

  startAuto();
}

/* ================= FAQ ACCORDION ================= */
function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll('.faq-item'));
  items.forEach((item) => {
    const btn = item.querySelector('.faq-btn');
    btn?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ================= CONTACT FORM & WHATSAPP ================= */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const waBtn = document.getElementById('directWhatsAppBtn');
  const chips = Array.from(document.querySelectorAll('.biz-chip'));
  const successModal = document.getElementById('successModal');
  const successBody = document.getElementById('successBody');
  const successWA = document.getElementById('successWhatsApp');
  const successClose = document.getElementById('successClose');
  const successDismiss = document.getElementById('successDismiss');

  let selectedBiz = 'Business Website';

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      selectedBiz = chip.getAttribute('data-biz') || 'Business Website';
    });
  });

  const openSuccess = (data) => {
    if (!successModal) return;
    if (successBody) {
      successBody.textContent = `Thank you, ${data.name}! K. Vishnu received your ${data.website_type} inquiry and will reply within 24 hours.`;
    }
    successModal.classList.add('is-open');
    document.body.classList.add('is-locked');

    if (successWA) {
      successWA.onclick = () => {
        const text = `Hi Vishnu! New website inquiry via VYKRA Web Studio:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nBusiness: ${data.company || 'N/A'}\nFocus: ${data.website_type}\nGoals: ${data.message}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        closeSuccess();
      };
    }
  };

  const closeSuccess = () => {
    successModal?.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  successClose?.addEventListener('click', closeSuccess);
  successDismiss?.addEventListener('click', closeSuccess);
  successModal?.addEventListener('click', (e) => {
    if (e.target === successModal) closeSuccess();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span>';

    const payload = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      company: document.getElementById('company').value.trim(),
      website_type: selectedBiz,
      pages: 'Custom Scope',
      features: selectedBiz,
      price: 'Custom Proposal',
      timeline: 'To be discussed',
      message: document.getElementById('message').value.trim()
    };

    if (window.emailjs) {
      window.emailjs
        .send('service_n88arid', 'template_je9l4lj', payload)
        .then(() => {
          showToast('Inquiry sent! Vishnu will reply within 24 hours.');
          openSuccess(payload);
          form.reset();
        })
        .catch(() => {
          showToast('Could not auto-email — please tap WhatsApp to send instantly.');
          openSuccess(payload);
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
        });
    } else {
      openSuccess(payload);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });

  waBtn?.addEventListener('click', () => {
    const name = document.getElementById('name')?.value.trim() || 'there';
    const msg =
      document.getElementById('message')?.value.trim() ||
      `I’d love to discuss a ${selectedBiz} project.`;
    const text = `Hi Vishnu! My name is ${name}. Focus: ${selectedBiz}. ${msg}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}

/* ================= LIVE CHENNAI CLOCK ================= */
function initChennaiClock() {
  const el = document.getElementById('chennaiClock');
  if (!el) return;

  const tick = () => {
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
      el.textContent = formatted.toUpperCase();
    } catch {
      el.textContent = 'CHENNAI, IN';
    }
  };
  tick();
  setInterval(tick, 30000);
}

/* ================= TOAST ================= */
function showToast(message) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-show'));
  setTimeout(() => {
    el.classList.remove('is-show');
    setTimeout(() => el.remove(), 400);
  }, 4200);
}

/* ================= FOOTER YEAR ================= */
function updateFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = String(new Date().getFullYear());
}
