/* ==========================================================================
   MONOLITH — Ultra-Realistic Automotive Gallery Engine
   Physics-driven lighting, specular sweeps, volumetric atmosphere canvas,
   Web Audio powertrain synthesizer, launch telemetry dyno, and configurator.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Vehicle Catalog ---------- */
  const VEHICLES = [
    {
      id: 'v1x',
      code: 'CHASSIS NO. V1X-04',
      name: 'MONOLITH V1-X',
      year: 2026,
      category: 'hypercar',
      categoryLabel: 'Hypercar',
      tagline: 'Mid-engine hybrid carbon monocoque',
      engine: '4.0L Twin-Turbo V8 Hybrid',
      soundType: 'v8',
      price: 2450000,
      hp: 1050,
      zeroToHundred: 2.3,
      topSpeed: 362,
      weight: 1280,
      aeroKg: 680,
      redline: 8800,
      idleRpm: 920,
      maxBoost: 2.1,
      isElectric: false,
      gears: [0, 3.12, 2.18, 1.62, 1.28, 1.04, 0.84, 0.68],
      image: 'assets/hero-hypercar.jpg',
      availability: 'READY FOR VIEWING',
      defaultPaint: 'obsidian',
      headlights: [
        { left: '20.5%', top: '57.5%', w: '5.5%', h: '5%' },
        { left: '41.5%', top: '57%', w: '9.5%', h: '6%' },
      ],
    },
    {
      id: 'gt12',
      code: 'CHASSIS NO. GT12-19',
      name: 'AURELIA GT12',
      year: 2026,
      category: 'gt',
      categoryLabel: 'Grand Tourer',
      tagline: 'Front-mid naturally aspirated V12 coupe',
      engine: '6.5L Naturally Aspirated V12',
      soundType: 'v12',
      price: 485000,
      hp: 830,
      zeroToHundred: 2.8,
      topSpeed: 340,
      weight: 1525,
      aeroKg: 340,
      redline: 9200,
      idleRpm: 880,
      maxBoost: 0.0,
      isElectric: false,
      gears: [0, 3.08, 2.12, 1.56, 1.22, 0.98, 0.80, 0.64],
      image: 'assets/gt-coupe.jpg',
      availability: '1 ALLOCATION LEFT',
      defaultPaint: 'silver',
      headlights: [
        { left: '16.5%', top: '56%', w: '4.5%', h: '4.5%' },
        { left: '23%', top: '51%', w: '8%', h: '5.5%' },
      ],
    },
    {
      id: 'e9',
      code: 'CHASSIS NO. E9-07',
      name: 'SOLARIS E9',
      year: 2026,
      category: 'electric',
      categoryLabel: 'Electric',
      tagline: 'Tri-motor torque-vectoring fastback',
      engine: 'Tri-Motor 900V Silicon-Carbide',
      soundType: 'ev',
      price: 218000,
      hp: 960,
      zeroToHundred: 2.1,
      topSpeed: 318,
      weight: 1940,
      aeroKg: 290,
      redline: 10000,
      idleRpm: 0,
      maxBoost: 1.0,
      isElectric: true,
      gears: [0, 1.0],
      image: 'assets/ev-sedan.jpg',
      availability: 'IN GALLERY NOW',
      defaultPaint: 'slate',
      headlights: [
        { left: '17%', top: '51%', w: '13%', h: '4.5%' },
        { left: '34.5%', top: '51%', w: '15%', h: '4.5%' },
      ],
    },
    {
      id: 'rs4',
      code: 'CHASSIS NO. RS4-11',
      name: 'STRADA RS-4',
      year: 2025,
      category: 'track',
      categoryLabel: 'Track',
      tagline: 'Clubsport aero coupe with center-locks',
      engine: '3.0L Forged Twin-Turbo Inline-6',
      soundType: 'track',
      price: 315000,
      hp: 620,
      zeroToHundred: 3.0,
      topSpeed: 312,
      weight: 1360,
      aeroKg: 590,
      redline: 7800,
      idleRpm: 980,
      maxBoost: 1.85,
      isElectric: false,
      gears: [0, 3.24, 2.24, 1.66, 1.30, 1.06, 0.86, 0.70],
      image: 'assets/track-rs.jpg',
      availability: 'TRACK-PREP READY',
      defaultPaint: 'green',
      headlights: [
        { left: '61.5%', top: '50.5%', w: '9.5%', h: '6%' },
        { left: '78.5%', top: '50%', w: '7%', h: '5.5%' },
      ],
    },
    {
      id: 'x8',
      code: 'CHASSIS NO. X8-22',
      name: 'VERDANT X8',
      year: 2026,
      category: 'suv',
      categoryLabel: 'SUV',
      tagline: 'Sculpted V8 performance grand utility',
      engine: '4.0L Twin-Turbo V8 Mild-Hybrid',
      soundType: 'v8',
      price: 295000,
      hp: 710,
      zeroToHundred: 3.3,
      topSpeed: 306,
      weight: 2150,
      aeroKg: 210,
      redline: 7000,
      idleRpm: 750,
      maxBoost: 1.6,
      isElectric: false,
      gears: [0, 3.36, 2.28, 1.68, 1.29, 1.02, 0.82, 0.66],
      image: 'assets/luxury-suv.jpg',
      availability: 'READY FOR VIEWING',
      defaultPaint: 'bronze',
      headlights: [
        { left: '21.5%', top: '48.5%', w: '6.5%', h: '4.5%' },
        { left: '36.5%', top: '48.5%', w: '11%', h: '5%' },
      ],
    },
  ];

  const PAINTS = [
    { id: 'obsidian', name: 'Obsidian Carbon', swatch: '#222529', tint: 'transparent', opacity: 0, filter: 'none' },
    { id: 'silver', name: 'Liquid Titanium', swatch: '#9ca2ab', tint: '#b8c0cc', opacity: 0.22, filter: 'brightness(1.06) contrast(1.04) saturate(0.85)' },
    { id: 'green', name: 'British Racing Green', swatch: '#184230', tint: '#0a4a2d', opacity: 0.48, filter: 'contrast(1.08) saturate(1.18) brightness(0.92)' },
    { id: 'bronze', name: 'Anodized Bronze', swatch: '#6d5039', tint: '#7d4b22', opacity: 0.44, filter: 'contrast(1.06) saturate(1.12) brightness(0.95)' },
    { id: 'slate', name: 'Midnight Cobalt', swatch: '#1d314a', tint: '#123d73', opacity: 0.46, filter: 'contrast(1.08) saturate(1.14) brightness(0.94)' },
    { id: 'crimson', name: 'Carmine Lacquer', swatch: '#6e1917', tint: '#8f1714', opacity: 0.5, filter: 'contrast(1.08) saturate(1.2) brightness(0.93)' },
  ];

  const CALIPERS = [
    { id: 'brass', name: 'Anodized Brass', color: '#c8a472' },
    { id: 'crimson', name: 'Ceramic Red', color: '#d93829' },
    { id: 'titanium', name: 'Raw Titanium', color: '#a5aab3' },
    { id: 'obsidian', name: 'Stealth Black', color: '#2a2d32' },
  ];

  const MATERIALS = [
    {
      index: 'MATERIAL 01 / 04',
      title: 'Grade-5 Knurled Titanium',
      desc: 'Each rotary selector and toggle switch is CNC-machined from solid billet titanium in Zurich, micro-blasted for satin diffusion, and mechanically damped to deliver a calibrated 4.2 N click weight.',
      origin: 'Schaffhausen, CH',
      process: '5-Axis CNC + Anodized',
      tolerance: '±0.008 mm',
    },
    {
      index: 'MATERIAL 02 / 04',
      title: 'Autoclave Matte Twill Carbon',
      desc: 'Structural cockpit fascia and center spine are laid in continuous 2x2 diagonal twill pre-preg weave, cured at 6.5 bar and hand-finished with zero-gloss UV ceramic lacquer for tactile depth.',
      origin: 'Modena, IT',
      process: 'Autoclave Pre-Preg Cure',
      tolerance: '±0.12 mm',
    },
    {
      index: 'MATERIAL 03 / 04',
      title: 'Aniline Cognac Saddle Hide',
      desc: 'Full-grain Alpine hides are vegetable-tanned over six weeks without synthetic surface coating, allowing the warm cognac patina to deepen naturally across decades of driving.',
      origin: 'Bavaria, DE',
      process: 'Vegetable Drum Tanning',
      tolerance: '1.4 mm grain',
    },
    {
      index: 'MATERIAL 04 / 04',
      title: 'Recessed Optical Amber Blade',
      desc: 'A single continuous PMMA fiber-optic diffuser sits recessed beneath the carbon spine, casting warm 2400K indirect light synchronized to chassis drive mode without windshield glare.',
      origin: 'Stuttgart, DE',
      process: 'Laser-Etched Lightguide',
      tolerance: '2400K CRI 94',
    },
  ];

  /* ---------- Utilities ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const fmtCurrency = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------- State ---------- */
  const state = {
    filter: 'all',
    studioCarId: 'v1x',
    studioPaintId: 'obsidian',
    studioCaliperId: 'brass',
    studioLighting: 'concrete',
    studioBeams: true,
    studioTilt: true,
    heroLights: true,
    heroSweep: true,
    audioEnabled: false,
    garage: loadGarage(),
    activeHotspot: 0,
  };

  function loadGarage() {
    try {
      const raw = localStorage.getItem('monolith_garage_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveGarageStorage() {
    try {
      localStorage.setItem('monolith_garage_v1', JSON.stringify(state.garage));
    } catch {
      // ignore storage errors
    }
  }

  /* ---------- 1. Preloader & Entrance ---------- */
  function initPreloader() {
    const preloader = $('#preloader');
    const bar = $('#preloader-bar');
    const pct = $('#preloader-pct');
    const status = $('#preloader-status');

    if (prefersReducedMotion) {
      preloader.classList.add('is-done');
      document.body.classList.add('is-ready');
      startOdometers();
      return;
    }

    const stages = [
      'CALIBRATING STUDIO OPTICS',
      'LOADING CARBON MONOCOQUE',
      'ALIGNING SOFTBOX ARRAY',
      'SHOWROOM READY',
    ];
    let progress = 0;
    const start = performance.now();
    const duration = 950;

    function tick(now) {
      const t = clamp((now - start) / duration, 0, 1);
      // Ease out cubic
      progress = Math.round((1 - Math.pow(1 - t, 3)) * 100);
      bar.style.width = `${progress}%`;
      pct.textContent = `${String(progress).padStart(2, '0')}%`;
      status.textContent = stages[Math.min(stages.length - 1, Math.floor(t * stages.length))];

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
          startOdometers();
        }, 160);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 2. Rolling Odometer Counters ---------- */
  function startOdometers() {
    $$('.odometer').forEach((el) => {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const dur = prefersReducedMotion ? 1 : 1400;
      const start = performance.now();

      function frame(now) {
        const t = clamp((now - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        const val = target * eased;
        el.textContent =
          decimals > 0
            ? val.toFixed(decimals)
            : Math.round(val).toLocaleString('en-US');
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ---------- 3. Precision Cursor & Magnetic Buttons ---------- */
  function initCursorAndMagnets() {
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!hasFinePointer || prefersReducedMotion) return;

    const ring = $('#cursor-ring');
    const dot = $('#cursor-dot');
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    });

    function animateCursor() {
      rx = lerp(rx, mx, 0.16);
      ry = lerp(ry, my, 0.16);
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    document.addEventListener('pointerover', (e) => {
      const interactive = e.target.closest('a, button, select, input, .hotspot');
      const stage = e.target.closest('#studio-stage');
      ring.classList.toggle('is-hover', Boolean(interactive));
      ring.classList.toggle('is-stage', Boolean(stage && !interactive));
    });

    // Magnetic buttons
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ---------- 4. Header, Scroll Progress, Parallax & Reveal ---------- */
  function initScrollEffects() {
    const header = $('#site-header');
    const progressEl = $('#scroll-progress');
    const heroLayer = $('#hero-parallax-layer');
    const heroSection = $('#hero');
    const atelierImg = $('#atelier-img');
    const atelierSection = $('#atelier');

    let scrollY = 0;
    let ticking = false;

    function updateScroll() {
      scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.width = `${(scrollY / maxScroll) * 100}%`;
      header.classList.toggle('scrolled', scrollY > 40);

      if (!prefersReducedMotion) {
        const heroH = heroSection.offsetHeight;
        if (scrollY < heroH * 1.2) {
          const p = clamp(scrollY / heroH, 0, 1);
          heroState.scrollZoom = 1 + p * 0.11;
          heroState.scrollShift = p * 56;
        }

        if (atelierSection && atelierImg) {
          const r = atelierSection.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1);
            atelierImg.style.transform = `scale(1.08) translate3d(0, ${((p - 0.5) * -28).toFixed(1)}px, 0)`;
          }
        }
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();

    // Intersection observer for section reveal
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$('.section-header, .studio-workbench, .telemetry-cockpit, .atelier-layout, .concierge-grid').forEach((el) => {
      el.classList.add('reveal-on-scroll');
      io.observe(el);
    });

    // Mobile menu
    const menuBtn = $('#mobile-menu-btn');
    const mobileNav = $('#mobile-nav');
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('is-open', !open);
      mobileNav.setAttribute('aria-hidden', String(open));
      document.body.classList.toggle('no-scroll', !open);
    });
    $$('.mobile-nav-link').forEach((a) => {
      a.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
      });
    });

    void heroLayer;
  }

  /* ---------- 5. Hero 3D Parallax, Specular Sweep & Atmospheric Canvas ---------- */
  const heroState = {
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    sweepTx: 50,
    sweepTy: 42,
    sweepCx: 50,
    sweepCy: 42,
    scrollZoom: 1,
    scrollShift: 0,
  };

  function initHeroPhysics() {
    const heroSection = $('#hero');
    const layer = $('#hero-parallax-layer');
    const sweep = $('#hero-specular-sweep');
    const lightsBtn = $('#hero-lights-btn');
    const sweepBtn = $('#hero-sweep-btn');
    const canvas = $('#hero-atmosphere-canvas');
    const ctx = canvas.getContext('2d');

    lightsBtn.addEventListener('click', () => {
      state.heroLights = !state.heroLights;
      lightsBtn.setAttribute('aria-pressed', String(state.heroLights));
      lightsBtn.querySelector('span:last-child').textContent = state.heroLights ? 'Beams On' : 'Beams Off';
      heroSection.classList.toggle('lights-off', !state.heroLights);
    });

    sweepBtn.addEventListener('click', () => {
      state.heroSweep = !state.heroSweep;
      sweepBtn.setAttribute('aria-pressed', String(state.heroSweep));
      heroSection.classList.toggle('sweep-off', !state.heroSweep);
    });

    heroSection.addEventListener('pointermove', (e) => {
      const r = heroSection.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      heroState.tx = (nx - 0.5) * -22;
      heroState.ty = (ny - 0.5) * -12;
      heroState.sweepTx = nx * 100;
      heroState.sweepTy = ny * 100;
    });

    heroSection.addEventListener('pointerleave', () => {
      heroState.tx = 0;
      heroState.ty = 0;
      heroState.sweepTx = 50;
      heroState.sweepTy = 42;
    });

    // Resize atmosphere canvas
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = [];

    function resize() {
      w = heroSection.clientWidth;
      h = heroSection.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 42; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00008 - Math.random() * 0.00016,
        r: 0.7 + Math.random() * 1.6,
        alpha: 0.08 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
      });
    }

    function loop(now) {
      // Smooth spring lerp
      if (!prefersReducedMotion) {
        const autoDrift = Math.sin(now * 0.00045) * 0.5 + 0.5;
        heroState.cx = lerp(heroState.cx, heroState.tx, 0.06);
        heroState.cy = lerp(heroState.cy, heroState.ty, 0.06);
        const rx = (-heroState.cy * 0.14).toFixed(2);
        const ry = (heroState.cx * 0.14).toFixed(2);

        layer.style.transform =
          `translate3d(${heroState.cx.toFixed(2)}px, ${(heroState.cy + heroState.scrollShift).toFixed(2)}px, 0) ` +
          `scale(${heroState.scrollZoom.toFixed(4)}) rotateX(${rx}deg) rotateY(${ry}deg)`;

        // Gentle autonomous softbox breathing combined with cursor
        const targetSx = heroState.tx === 0 ? lerp(28, 72, autoDrift) : heroState.sweepTx;
        heroState.sweepCx = lerp(heroState.sweepCx, targetSx, 0.045);
        heroState.sweepCy = lerp(heroState.sweepCy, heroState.sweepTy, 0.045);
        sweep.style.setProperty('--sweep-x', `${heroState.sweepCx.toFixed(1)}%`);
        sweep.style.setProperty('--sweep-y', `${heroState.sweepCy.toFixed(1)}%`);
      }

      // Draw volumetric light haze & illuminated dust motes
      ctx.clearRect(0, 0, w, h);
      if (state.heroSweep && !prefersReducedMotion) {
        const beamX = (heroState.sweepCx / 100) * w;
        const grad = ctx.createLinearGradient(beamX - 180, 0, beamX + 220, h * 0.85);
        grad.addColorStop(0, 'rgba(255, 248, 232, 0.055)');
        grad.addColorStop(0.5, 'rgba(200, 164, 114, 0.02)');
        grad.addColorStop(1, 'rgba(255, 248, 232, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(beamX - 240, 0);
        ctx.lineTo(beamX + 240, 0);
        ctx.lineTo(beamX + 420, h * 0.9);
        ctx.lineTo(beamX - 420, h * 0.9);
        ctx.closePath();
        ctx.fill();
      }

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }
        const px = p.x * w;
        const py = p.y * h;
        const distToBeam = Math.abs(p.x - heroState.sweepCx / 100);
        const litBoost = state.heroLights ? clamp(1 - distToBeam * 3.2, 0.25, 1) : 0.22;
        const flicker = 0.72 + Math.sin(now * 0.002 + p.phase) * 0.28;
        ctx.fillStyle = `rgba(245, 238, 224, ${(p.alpha * litBoost * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ---------- 6. Collection Grid & Filter ---------- */
  function renderCollection() {
    const grid = $('#vehicle-grid');
    const filtered = state.filter === 'all' ? VEHICLES : VEHICLES.filter((v) => v.category === state.filter);

    grid.innerHTML = filtered
      .map((v) => {
        const saved = state.garage.some((g) => g.id === v.id);
        return `
        <article class="vehicle-card" data-id="${v.id}" id="card-${v.id}">
          <div class="card-media">
            <img src="${v.image}" alt="${v.name} — ${v.tagline}" class="card-img" loading="lazy" />
            <div class="card-sheen" aria-hidden="true"></div>
            <div class="card-top-meta">
              <span class="card-cat mono">${v.categoryLabel}</span>
              <button
                class="card-save-btn ${saved ? 'is-saved' : ''}"
                data-save-id="${v.id}"
                id="save-card-${v.id}"
                type="button"
                aria-label="${saved ? 'Remove from garage' : 'Save to garage'}"
                aria-pressed="${saved}"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="card-body">
            <div class="card-head">
              <div>
                <h3 class="card-name">${v.name}</h3>
                <p class="card-subtitle">${v.tagline}</p>
              </div>
              <span class="card-price mono">${fmtCurrency(v.price)}</span>
            </div>
            <div class="card-specs">
              <div class="card-spec-item">
                <span class="card-spec-k mono">Output</span>
                <span class="card-spec-v mono">${v.hp.toLocaleString()} PS</span>
              </div>
              <div class="card-spec-item">
                <span class="card-spec-k mono">0–100 km/h</span>
                <span class="card-spec-v mono">${v.zeroToHundred.toFixed(1)} s</span>
              </div>
              <div class="card-spec-item">
                <span class="card-spec-k mono">Top Speed</span>
                <span class="card-spec-v mono">${v.topSpeed} km/h</span>
              </div>
            </div>
            <div class="card-actions">
              <button class="card-link-btn" data-configure-id="${v.id}" id="cfg-card-${v.id}" type="button">
                <span>Enter Studio</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M13 5l7 7-7 7"></path>
                </svg>
              </button>
              <button class="card-secondary-btn" data-drive-id="${v.id}" id="drv-card-${v.id}" type="button">Launch Dyno</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    // Wire subtle card tilt on desktop
    if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
      $$('.vehicle-card', grid).forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 3.2).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }

    // Wire buttons
    $$('[data-save-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => toggleGarageVehicle(btn.dataset.saveId));
    });
    $$('[data-configure-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        selectStudioVehicle(btn.dataset.configureId);
        $('#studio').scrollIntoView({ behavior: 'smooth' });
      });
    });
    $$('[data-drive-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = $('#telemetry-vehicle-select');
        sel.value = btn.dataset.driveId;
        sel.dispatchEvent(new Event('change'));
        $('#telemetry').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initFilters() {
    const buttons = $$('.filter-btn');
    const indicator = $('#filter-indicator');

    function moveIndicator(activeBtn) {
      if (!activeBtn || !indicator) return;
      indicator.style.width = `${activeBtn.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.filter = btn.dataset.filter;
        moveIndicator(btn);
        renderCollection();
      });
    });

    window.addEventListener('resize', () => moveIndicator($('.filter-btn.active')));
    renderCollection();
    requestAnimationFrame(() => moveIndicator($('.filter-btn.active')));
  }

  /* ---------- 7. Interactive Studio Configurator ---------- */
  function initStudio() {
    const tabsWrap = $('#studio-model-tabs');
    const paintWrap = $('#paint-swatches');
    const caliperWrap = $('#caliper-swatches');
    const stage = $('#studio-stage');
    const tiltInner = $('#studio-tilt-inner');
    const sheen = $('#studio-specular-sheen');
    const beamsBtn = $('#studio-beams-toggle');
    const tiltBtn = $('#studio-tilt-toggle');
    const resetBtn = $('#studio-reset-btn');
    const saveBtn = $('#studio-save-btn');
    const driveBtn = $('#studio-drive-btn');

    tabsWrap.innerHTML = VEHICLES.map(
      (v) => `<button class="studio-tab ${v.id === state.studioCarId ? 'active' : ''}" role="tab" data-studio-car="${v.id}" id="studio-tab-${v.id}" type="button">${v.name}</button>`
    ).join('');

    paintWrap.innerHTML = PAINTS.map(
      (p) => `<button class="swatch-btn ${p.id === state.studioPaintId ? 'active' : ''}" style="background:${p.swatch}" data-paint="${p.id}" id="paint-${p.id}" title="${p.name}" aria-label="${p.name}" role="radio" aria-checked="${p.id === state.studioPaintId}" type="button"></button>`
    ).join('');

    caliperWrap.innerHTML = CALIPERS.map(
      (c) => `<button class="swatch-btn ${c.id === state.studioCaliperId ? 'active' : ''}" style="background:${c.color}" data-caliper="${c.id}" id="caliper-${c.id}" title="${c.name}" aria-label="${c.name}" role="radio" aria-checked="${c.id === state.studioCaliperId}" type="button"></button>`
    ).join('');

    $$('[data-studio-car]', tabsWrap).forEach((btn) => {
      btn.addEventListener('click', () => selectStudioVehicle(btn.dataset.studioCar));
    });

    $$('[data-paint]', paintWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioPaintId = btn.dataset.paint;
        applyStudioPaint();
      });
    });

    $$('[data-caliper]', caliperWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioCaliperId = btn.dataset.caliper;
        const cal = CALIPERS.find((c) => c.id === state.studioCaliperId);
        $('#studio-caliper-label').textContent = cal.name;
        $$('[data-caliper]', caliperWrap).forEach((b) => {
          const act = b.dataset.caliper === state.studioCaliperId;
          b.classList.toggle('active', act);
          b.setAttribute('aria-checked', String(act));
        });
      });
    });

    $$('.lighting-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioLighting = btn.dataset.lighting;
        stage.dataset.lighting = state.studioLighting;
        $$('.lighting-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    beamsBtn.addEventListener('click', () => {
      state.studioBeams = !state.studioBeams;
      beamsBtn.setAttribute('aria-pressed', String(state.studioBeams));
      stage.classList.toggle('beams-off', !state.studioBeams);
    });

    tiltBtn.addEventListener('click', () => {
      state.studioTilt = !state.studioTilt;
      tiltBtn.setAttribute('aria-pressed', String(state.studioTilt));
      if (!state.studioTilt) tiltInner.style.transform = '';
    });

    resetBtn.addEventListener('click', () => {
      const car = VEHICLES.find((v) => v.id === state.studioCarId);
      state.studioPaintId = car.defaultPaint;
      state.studioLighting = 'concrete';
      state.studioBeams = true;
      stage.dataset.lighting = 'concrete';
      stage.classList.remove('beams-off');
      beamsBtn.setAttribute('aria-pressed', 'true');
      $$('.lighting-btn').forEach((b) => b.classList.toggle('active', b.dataset.lighting === 'concrete'));
      applyStudioPaint();
      tiltInner.style.transform = '';
      showToast('Studio view reset');
    });

    saveBtn.addEventListener('click', () => {
      const car = VEHICLES.find((v) => v.id === state.studioCarId);
      const paint = PAINTS.find((p) => p.id === state.studioPaintId);
      const cal = CALIPERS.find((c) => c.id === state.studioCaliperId);
      const existing = state.garage.find((g) => g.id === car.id);
      if (existing) {
        existing.paint = paint.name;
        existing.caliper = cal.name;
        existing.lighting = state.studioLighting;
        showToast(`Updated ${car.name} spec in garage`);
      } else {
        state.garage.push({
          id: car.id,
          name: car.name,
          price: car.price,
          image: car.image,
          paint: paint.name,
          caliper: cal.name,
          lighting: state.studioLighting,
        });
        showToast(`Saved ${car.name} to garage`);
      }
      saveGarageStorage();
      updateGarageUI();
      renderCollection();
    });

    driveBtn.addEventListener('click', () => {
      const sel = $('#telemetry-vehicle-select');
      sel.value = state.studioCarId;
      sel.dispatchEvent(new Event('change'));
      $('#telemetry').scrollIntoView({ behavior: 'smooth' });
    });

    // Real-time interactive softbox sheen & 3D tilt
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      sheen.style.setProperty('--st-x', `${(nx * 100).toFixed(1)}%`);
      sheen.style.setProperty('--st-y', `${(ny * 100).toFixed(1)}%`);
      if (state.studioTilt && !prefersReducedMotion) {
        const rx = (0.5 - ny) * 4.5;
        const ry = (nx - 0.5) * 5.2;
        tiltInner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
      }
    });

    stage.addEventListener('pointerleave', () => {
      sheen.style.setProperty('--st-x', '52%');
      sheen.style.setProperty('--st-y', '44%');
      tiltInner.style.transform = '';
    });

    selectStudioVehicle('v1x');
  }

  function applyStudioPaint() {
    const paint = PAINTS.find((p) => p.id === state.studioPaintId) || PAINTS[0];
    const tint = $('#studio-paint-tint');
    const img = $('#studio-car-img');
    tint.style.backgroundColor = paint.tint;
    tint.style.opacity = String(paint.opacity);
    img.style.filter = paint.filter || 'none';
    $('#studio-paint-label').textContent = paint.name;

    $$('[data-paint]').forEach((b) => {
      const act = b.dataset.paint === state.studioPaintId;
      b.classList.toggle('active', act);
      b.setAttribute('aria-checked', String(act));
    });
  }

  function selectStudioVehicle(carId) {
    const car = VEHICLES.find((v) => v.id === carId) || VEHICLES[0];
    state.studioCarId = car.id;
    state.studioPaintId = car.defaultPaint;

    const img = $('#studio-car-img');
    img.classList.add('is-swapping');
    setTimeout(() => {
      img.src = car.image;
      img.alt = `${car.name} configured in Monolith Studio`;
      img.classList.remove('is-swapping');
    }, 140);

    $$('.studio-tab').forEach((t) => t.classList.toggle('active', t.dataset.studioCar === car.id));
    $('#studio-active-code').textContent = car.code;
    $('#studio-active-name').textContent = car.name;
    $('#studio-price').textContent = fmtCurrency(car.price);
    $('#studio-availability').textContent = car.availability;

    // Position headlights realistically per photo
    const hlNodes = $$('.st-hl');
    car.headlights.forEach((pos, idx) => {
      const node = hlNodes[idx];
      if (!node) return;
      node.style.left = pos.left;
      node.style.top = pos.top;
      node.style.width = pos.w;
      node.style.height = pos.h;
      node.style.background =
        'radial-gradient(ellipse at center, rgba(255,252,238,0.88) 0%, rgba(255,235,195,0.34) 45%, transparent 75%)';
    });

    // Update animated performance bars
    $('#meter-hp-val').textContent = `${car.hp.toLocaleString()} PS`;
    $('#meter-hp-bar').style.width = `${clamp((car.hp / 1100) * 100, 12, 100)}%`;

    $('#meter-accel-val').textContent = `${car.zeroToHundred.toFixed(1)} s`;
    $('#meter-accel-bar').style.width = `${clamp(((4.2 - car.zeroToHundred) / 2.3) * 100, 18, 100)}%`;

    $('#meter-speed-val').textContent = `${car.topSpeed} km/h`;
    $('#meter-speed-bar').style.width = `${clamp((car.topSpeed / 380) * 100, 20, 100)}%`;

    $('#meter-aero-val').textContent = `${car.aeroKg} kg`;
    $('#meter-aero-bar').style.width = `${clamp((car.aeroKg / 720) * 100, 15, 100)}%`;

    applyStudioPaint();
  }

  /* ---------- 8. Web Audio Engine Synthesizer ---------- */
  const EngineAudio = {
    ctx: null,
    osc1: null,
    osc2: null,
    sub: null,
    filter: null,
    master: null,
    enabled: false,

    ensureInit() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 420;
      this.filter.Q.value = 2.4;

      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.sub = this.ctx.createOscillator();

      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.sub.type = 'sine';

      const g1 = this.ctx.createGain(); g1.gain.value = 0.34;
      const g2 = this.ctx.createGain(); g2.gain.value = 0.28;
      const g3 = this.ctx.createGain(); g3.gain.value = 0.42;

      this.osc1.connect(g1).connect(this.filter);
      this.osc2.connect(g2).connect(this.filter);
      this.sub.connect(g3).connect(this.filter);
      this.filter.connect(this.master).connect(this.ctx.destination);

      this.osc1.start();
      this.osc2.start();
      this.sub.start();
    },

    setEnabled(flag) {
      this.enabled = flag;
      if (flag) {
        this.ensureInit();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      } else if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      }
    },

    update(rpm, maxRpm, throttle, soundType) {
      if (!this.enabled || !this.ctx || !this.master) return;
      const now = this.ctx.currentTime;
      const norm = clamp(rpm / Math.max(1, maxRpm), 0, 1.05);

      if (soundType === 'ev') {
        this.osc1.type = 'sine';
        this.osc2.type = 'triangle';
        const base = 140 + norm * 1240;
        this.osc1.frequency.setTargetAtTime(base, now, 0.04);
        this.osc2.frequency.setTargetAtTime(base * 1.505, now, 0.04);
        this.sub.frequency.setTargetAtTime(55 + norm * 190, now, 0.05);
        this.filter.frequency.setTargetAtTime(500 + norm * 2400, now, 0.05);
        this.master.gain.setTargetAtTime(0.015 + throttle * 0.075 * (0.25 + norm * 0.75), now, 0.06);
      } else {
        this.osc1.type = 'sawtooth';
        this.osc2.type = 'square';
        const mult = soundType === 'v12' ? 1.48 : soundType === 'track' ? 1.24 : 0.92;
        const base = (38 + norm * 195) * mult;
        this.osc1.frequency.setTargetAtTime(base, now, 0.03);
        this.osc2.frequency.setTargetAtTime(base * (soundType === 'v12' ? 1.5 : 1.008), now, 0.03);
        this.sub.frequency.setTargetAtTime(base * 0.5, now, 0.03);
        this.filter.frequency.setTargetAtTime(220 + norm * 1350 + throttle * 520, now, 0.04);
        this.master.gain.setTargetAtTime(0.025 + throttle * 0.085 + norm * 0.04, now, 0.05);
      }
    },

    shiftPop() {
      if (!this.enabled || !this.ctx || !this.master) return;
      const now = this.ctx.currentTime;
      const bufSize = Math.floor(this.ctx.sampleRate * 0.08);
      const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 340;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      noise.connect(bp).connect(gain).connect(this.ctx.destination);
      noise.start(now);
    },
  };

  function syncAudioButtons(enabled) {
    state.audioEnabled = enabled;
    EngineAudio.setEnabled(enabled);

    const headerBtn = $('#audio-toggle-btn');
    const headerLbl = $('#audio-toggle-label');
    headerBtn.setAttribute('aria-pressed', String(enabled));
    headerLbl.textContent = enabled ? 'LIVE' : 'MUTE';

    const telBtn = $('#telemetry-audio-btn');
    telBtn.setAttribute('aria-pressed', String(enabled));
    telBtn.textContent = enabled ? 'Sound On' : 'Sound Off';
  }

  /* ---------- 9. Launch Telemetry & Dyno Simulator ---------- */
  function initTelemetry() {
    const select = $('#telemetry-vehicle-select');
    const ticksGroup = $('#tach-ticks');
    const shiftGroup = $('#tach-shift-lights');
    const arc = $('#tach-progress-arc');
    const needle = $('#tach-needle');
    const speedSvg = $('#tach-speed-svg');
    const gearSvg = $('#tach-gear-svg');
    const rpmSvg = $('#tach-rpm-svg');
    const gDot = $('#gforce-dot');
    const gVal = $('#gforce-val');
    const boostFill = $('#boost-fill');
    const boostVal = $('#boost-val');
    const boostLabel = $('#boost-label');
    const tempVal = $('#temp-val');
    const split100El = $('#split-100');
    const split200El = $('#split-200');
    const peakEl = $('#peak-speed');
    const engineNameEl = $('#telemetry-engine-name');
    const cockpit = $('#telemetry-cockpit');
    const throttleBtn = $('#throttle-btn');
    const autoBtn = $('#auto-run-btn');
    const resetBtn = $('#telemetry-reset-btn');
    const streakCanvas = $('#speed-streaks-canvas');
    const sCtx = streakCanvas.getContext('2d');

    select.innerHTML = VEHICLES.map((v) => `<option value="${v.id}">${v.name} — ${v.hp} PS</option>`).join('');

    let car = VEHICLES[0];
    let speed = 0; // km/h
    let rpm = car.idleRpm;
    let gear = 0; // 0 = N
    let throttle = false;
    let autoTarget = false;
    let shiftCooldown = 0;
    let runTime = 0;
    let runStarted = false;
    let split100 = null;
    let split200 = null;
    let peakSpeed = 0;
    let gLong = 0;
    let temp = 88;
    const ARC_TOTAL = 603; // 240 deg of r=144 circumference

    // Build shift light LEDs
    const shiftDots = [];
    for (let i = 0; i < 9; i++) {
      const x = 116 + i * 16;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(x));
      circle.setAttribute('cy', '106');
      circle.setAttribute('r', '3.5');
      circle.setAttribute('fill', 'rgba(255,255,255,0.12)');
      shiftGroup.appendChild(circle);
      shiftDots.push(circle);
    }

    function drawTicks() {
      ticksGroup.innerHTML = '';
      const maxK = Math.ceil(car.redline / 1000);
      const totalSub = maxK * 2;
      for (let i = 0; i <= totalSub; i++) {
        const frac = i / totalSub;
        const deg = -135 + frac * 240;
        const rad = ((deg - 90) * Math.PI) / 180;
        const isMajor = i % 2 === 0;
        const r1 = 132;
        const r2 = isMajor ? 116 : 124;
        const x1 = 180 + Math.cos(rad) * r1;
        const y1 = 180 + Math.sin(rad) * r1;
        const x2 = 180 + Math.cos(rad) * r2;
        const y2 = 180 + Math.sin(rad) * r2;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1.toFixed(1));
        line.setAttribute('y1', y1.toFixed(1));
        line.setAttribute('x2', x2.toFixed(1));
        line.setAttribute('y2', y2.toFixed(1));
        line.setAttribute('stroke', frac >= 0.85 ? '#d93829' : isMajor ? 'rgba(243,241,236,0.75)' : 'rgba(255,255,255,0.25)');
        line.setAttribute('stroke-width', isMajor ? '2' : '1');
        ticksGroup.appendChild(line);

        if (isMajor) {
          const lr = 100;
          const lx = 180 + Math.cos(rad) * lr;
          const ly = 180 + Math.sin(rad) * lr + 4;
          const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          txt.setAttribute('x', lx.toFixed(1));
          txt.setAttribute('y', ly.toFixed(1));
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('font-family', 'JetBrains Mono, monospace');
          txt.setAttribute('font-size', '11');
          txt.setAttribute('fill', frac >= 0.85 ? '#d93829' : 'rgba(243,241,236,0.65)');
          txt.textContent = String(i / 2);
          ticksGroup.appendChild(txt);
        }
      }
    }

    function resetTelemetry() {
      speed = 0;
      rpm = car.idleRpm;
      gear = 0;
      throttle = false;
      autoTarget = false;
      shiftCooldown = 0;
      runTime = 0;
      runStarted = false;
      split100 = null;
      split200 = null;
      peakSpeed = 0;
      gLong = 0;
      temp = car.isElectric ? 34 : 88;
      throttleBtn.classList.remove('is-active');
      split100El.textContent = '—';
      split200El.textContent = '—';
      peakEl.textContent = '0 km/h';
      engineNameEl.textContent = car.engine;
      boostLabel.textContent = car.isElectric ? 'E-TORQUE LOAD' : car.maxBoost === 0 ? 'INTAKE VACUUM' : 'TURBO BOOST';
      drawTicks();
    }

    select.addEventListener('change', () => {
      car = VEHICLES.find((v) => v.id === select.value) || VEHICLES[0];
      resetTelemetry();
    });

    const startHold = (e) => {
      e.preventDefault();
      autoTarget = false;
      throttle = true;
      throttleBtn.classList.add('is-active');
      if (!runStarted) {
        runStarted = true;
        runTime = 0;
        if (gear === 0) gear = 1;
      }
    };
    const endHold = () => {
      throttle = false;
      throttleBtn.classList.remove('is-active');
    };

    throttleBtn.addEventListener('pointerdown', startHold);
    window.addEventListener('pointerup', endHold);
    window.addEventListener('pointercancel', endHold);

    // Spacebar hold when user isn't typing in an input
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.repeat && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        const rect = $('#telemetry').getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          startHold(e);
        }
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') endHold();
    });

    autoBtn.addEventListener('click', () => {
      resetTelemetry();
      runStarted = true;
      gear = 1;
      autoTarget = true;
      throttle = true;
      throttleBtn.classList.add('is-active');
      showToast(`Launching ${car.name} — Auto 0–200`);
    });

    resetBtn.addEventListener('click', resetTelemetry);
    $('#telemetry-audio-btn').addEventListener('click', () => syncAudioButtons(!state.audioEnabled));

    // Speed streaks background canvas
    let sw = 0;
    let sh = 0;
    const streaks = [];
    for (let i = 0; i < 65; i++) {
      streaks.push({
        angle: Math.random() * Math.PI * 2,
        dist: Math.random() * 0.6,
        speed: 0.4 + Math.random() * 1.1,
        len: 14 + Math.random() * 44,
      });
    }
    function resizeStreaks() {
      const sec = $('#telemetry');
      sw = sec.clientWidth;
      sh = sec.clientHeight;
      streakCanvas.width = Math.max(1, sw);
      streakCanvas.height = Math.max(1, sh);
    }
    resizeStreaks();
    window.addEventListener('resize', resizeStreaks);

    resetTelemetry();

    let last = performance.now();
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const isThrottling = throttle || autoTarget;
      const baseAccel = 100 / car.zeroToHundred; // km/h per second target at 0-100

      if (shiftCooldown > 0) {
        shiftCooldown -= dt;
        gLong = lerp(gLong, -0.18, dt * 16);
      } else if (isThrottling) {
        runTime += dt;
        // Realistic aerodynamic drag taper above 100 km/h
        const dragFactor = clamp(1 - Math.pow(speed / (car.topSpeed * 1.04), 1.65), 0.08, 1);
        const accelKmh = baseAccel * dragFactor * (car.isElectric ? 1.05 : 1.02);
        speed = Math.min(car.topSpeed, speed + accelKmh * dt);
        gLong = lerp(gLong, (accelKmh / 3.6) / 9.81, dt * 9);

        if (car.isElectric) {
          gear = 1;
          rpm = (speed / car.topSpeed) * car.redline;
        } else {
          if (gear === 0) gear = 1;
          const gearTop = car.topSpeed / car.gears[gear] * 0.72;
          const targetRpm = Math.max(car.idleRpm + 800, (speed / Math.max(25, gearTop)) * car.redline);
          rpm = lerp(rpm, Math.min(car.redline + 120, targetRpm), dt * 14);
          if (rpm >= car.redline * 0.96 && gear < car.gears.length - 1) {
            gear += 1;
            shiftCooldown = 0.11;
            rpm *= 0.67;
            EngineAudio.shiftPop();
          }
        }

        if (split100 === null && speed >= 100) {
          split100 = runTime;
          split100El.textContent = `${split100.toFixed(2)} s`;
        }
        if (split200 === null && speed >= 200) {
          split200 = runTime;
          split200El.textContent = `${split200.toFixed(2)} s`;
          if (autoTarget) {
            autoTarget = false;
            throttle = false;
            throttleBtn.classList.remove('is-active');
          }
        }
        temp = lerp(temp, car.isElectric ? 62 : 109, dt * 0.35);
      } else {
        // Coast / engine braking
        const decel = speed > 0 ? 18 + speed * 0.22 : 0;
        speed = Math.max(0, speed - decel * dt);
        gLong = lerp(gLong, speed > 2 ? -0.22 : 0, dt * 6);
        if (car.isElectric) {
          rpm = (speed / car.topSpeed) * car.redline;
          gear = speed > 1 ? 1 : 0;
        } else {
          if (speed < 4) {
            gear = 0;
            rpm = lerp(rpm, car.idleRpm, dt * 8);
          } else {
            // Downshift smoothly
            const targetGear = clamp(Math.ceil((speed / car.topSpeed) * (car.gears.length - 1)), 1, car.gears.length - 1);
            gear = targetGear;
            const gearTop = car.topSpeed / car.gears[gear] * 0.72;
            rpm = lerp(rpm, Math.max(car.idleRpm, (speed / Math.max(25, gearTop)) * car.redline), dt * 8);
          }
        }
        temp = lerp(temp, car.isElectric ? 34 : 88, dt * 0.25);
      }

      if (speed > peakSpeed) {
        peakSpeed = speed;
        peakEl.textContent = `${Math.round(peakSpeed)} km/h`;
      }

      // Render gauges
      const rpmFrac = clamp(rpm / car.redline, 0, 1);
      const jitter = isThrottling && rpmFrac > 0.9 ? (Math.random() - 0.5) * 3 : 0;
      const deg = -135 + rpmFrac * 240 + jitter;
      needle.setAttribute('transform', `rotate(${deg.toFixed(1)} 180 180)`);
      arc.setAttribute('stroke-dasharray', `${(rpmFrac * ARC_TOTAL).toFixed(1)} 908`);
      speedSvg.textContent = String(Math.round(speed));
      gearSvg.textContent = car.isElectric ? (speed > 0.5 ? 'D' : 'P') : gear === 0 ? 'N' : String(gear);
      rpmSvg.textContent = `${Math.round(rpm).toLocaleString()} RPM`;

      // Shift lights
      shiftDots.forEach((dot, i) => {
        const thresh = 0.52 + i * 0.052;
        if (rpmFrac >= thresh) {
          dot.setAttribute('fill', i >= 7 ? '#d93829' : i >= 4 ? '#c8a472' : '#5ea87c');
        } else {
          dot.setAttribute('fill', 'rgba(255,255,255,0.12)');
        }
      });

      // G-Force ball
      const gx = (Math.random() - 0.5) * (isThrottling ? 3.5 : 0.4);
      const gy = clamp(gLong * 34, -44, 44);
      gDot.style.transform = `translate(calc(-50% + ${gx.toFixed(1)}px), calc(-50% + ${gy.toFixed(1)}px))`;
      gVal.textContent = Math.abs(gLong).toFixed(2);

      // Boost / load
      const load = isThrottling ? clamp(rpmFrac * 1.15, 0.25, 1) : 0;
      boostFill.style.width = `${(load * 100).toFixed(1)}%`;
      if (car.isElectric) {
        boostVal.textContent = `${Math.round(load * 100)}%`;
      } else if (car.maxBoost === 0) {
        boostVal.textContent = `${(load * 100).toFixed(0)}% TPS`;
      } else {
        boostVal.textContent = `${(load * car.maxBoost).toFixed(1)} bar`;
      }
      tempVal.textContent = `${Math.round(temp)}°C`;

      // Subtle redline micro-shake
      if (!prefersReducedMotion && isThrottling && rpmFrac > 0.85 && !car.isElectric) {
        const sx = (Math.random() - 0.5) * 2.2;
        const sy = (Math.random() - 0.5) * 2.2;
        cockpit.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      } else {
        cockpit.style.transform = '';
      }

      // Draw kinetic radial speed streaks
      sCtx.clearRect(0, 0, sw, sh);
      if (speed > 12 && !prefersReducedMotion) {
        const intensity = clamp(speed / 300, 0, 1);
        const cx = sw * 0.5;
        const cy = sh * 0.5;
        sCtx.strokeStyle = `rgba(200, 164, 114, ${(intensity * 0.34).toFixed(3)})`;
        sCtx.lineWidth = 1.2;
        for (const s of streaks) {
          s.dist += dt * s.speed * (0.28 + intensity * 1.45);
          if (s.dist > 0.78) s.dist = 0.08 + Math.random() * 0.1;
          const r1 = s.dist * Math.max(sw, sh) * 0.7;
          const r2 = r1 + s.len * (0.6 + intensity * 2.2);
          sCtx.beginPath();
          sCtx.moveTo(cx + Math.cos(s.angle) * r1, cy + Math.sin(s.angle) * r1);
          sCtx.lineTo(cx + Math.cos(s.angle) * r2, cy + Math.sin(s.angle) * r2);
          sCtx.stroke();
        }
      }

      EngineAudio.update(rpm, car.redline, isThrottling ? 1 : 0, car.soundType);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 10. Craftsmanship Material Hotspots ---------- */
  function initAtelier() {
    const hotspots = $$('.hotspot');
    function showMaterial(idx) {
      const i = (idx + MATERIALS.length) % MATERIALS.length;
      state.activeHotspot = i;
      const m = MATERIALS[i];
      hotspots.forEach((h, hi) => h.classList.toggle('active', hi === i));
      $('#atelier-index').textContent = m.index;
      $('#atelier-title').textContent = m.title;
      $('#atelier-desc').textContent = m.desc;
      $('#atelier-origin').textContent = m.origin;
      $('#atelier-process').textContent = m.process;
      $('#atelier-tolerance').textContent = m.tolerance;
    }
    hotspots.forEach((h) => h.addEventListener('click', () => showMaterial(parseInt(h.dataset.hotspot, 10))));
    $('#atelier-prev').addEventListener('click', () => showMaterial(state.activeHotspot - 1));
    $('#atelier-next').addEventListener('click', () => showMaterial(state.activeHotspot + 1));
  }

  /* ---------- 11. Financing Estimator & Concierge Booking ---------- */
  function initConcierge() {
    const finSel = $('#fin-vehicle');
    const bkSel = $('#bk-vehicle');
    const downRange = $('#fin-down');
    const termRange = $('#fin-term');

    const opts = VEHICLES.map((v) => `<option value="${v.id}">${v.name} — ${fmtCurrency(v.price)}</option>`).join('');
    finSel.innerHTML = opts;
    bkSel.innerHTML = opts;

    // Default preferred date to +3 days
    const d = new Date();
    d.setDate(d.getDate() + 3);
    $('#bk-date').value = d.toISOString().split('T')[0];

    function calcFinance() {
      const car = VEHICLES.find((v) => v.id === finSel.value) || VEHICLES[0];
      const downPct = parseInt(downRange.value, 10);
      const term = parseInt(termRange.value, 10);
      const apr = 0.059;
      const downAmt = car.price * (downPct / 100);
      const principal = car.price - downAmt;
      const r = apr / 12;
      const monthly = (principal * (r * Math.pow(1 + r, term))) / (Math.pow(1 + r, term) - 1);

      $('#fin-down-val').textContent = `${fmtCurrency(downAmt)} (${downPct}%)`;
      $('#fin-term-val').textContent = `${term} months`;
      $('#fin-monthly').textContent = fmtCurrency(monthly);
      $('#fin-principal').textContent = fmtCurrency(principal);
      $('#fin-vehicle-price').textContent = fmtCurrency(car.price);
    }

    finSel.addEventListener('change', calcFinance);
    downRange.addEventListener('input', calcFinance);
    termRange.addEventListener('input', calcFinance);
    calcFinance();

    const form = $('#booking-form');
    const errEl = $('#booking-error');
    const successBox = $('#booking-success');
    const successMsg = $('#booking-success-msg');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errEl.textContent = '';
      const name = $('#bk-name').value.trim();
      const email = $('#bk-email').value.trim();
      const date = $('#bk-date').value;
      const city = $('#bk-city').value;
      const car = VEHICLES.find((v) => v.id === bkSel.value);

      if (name.length < 2) {
        errEl.textContent = 'Please enter your full name.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        return;
      }
      if (!date) {
        errEl.textContent = 'Please select a preferred gallery date.';
        return;
      }

      successMsg.textContent = `Thank you, ${name}. Our concierge has reserved a private ${car.name} inspection at the ${city} gallery for ${date}. Confirmation sent to ${email}.`;
      successBox.hidden = false;
      $('#booking-submit-btn').hidden = true;
      showToast('Private viewing confirmed');
    });

    $('#booking-another-btn').addEventListener('click', () => {
      successBox.hidden = true;
      $('#booking-submit-btn').hidden = false;
      form.reset();
      $('#bk-date').value = d.toISOString().split('T')[0];
    });
  }

  /* ---------- 12. Garage Drawer ---------- */
  function toggleGarageVehicle(carId) {
    const idx = state.garage.findIndex((g) => g.id === carId);
    const car = VEHICLES.find((v) => v.id === carId);
    if (!car) return;
    if (idx >= 0) {
      state.garage.splice(idx, 1);
      showToast(`Removed ${car.name} from garage`);
    } else {
      const defPaint = PAINTS.find((p) => p.id === car.defaultPaint) || PAINTS[0];
      state.garage.push({
        id: car.id,
        name: car.name,
        price: car.price,
        image: car.image,
        paint: defPaint.name,
        caliper: 'Anodized Brass',
        lighting: 'concrete',
      });
      showToast(`Saved ${car.name} to garage`);
    }
    saveGarageStorage();
    updateGarageUI();
    renderCollection();
  }

  function updateGarageUI() {
    const badge = $('#garage-count');
    badge.textContent = String(state.garage.length);
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');

    const list = $('#garage-list');
    if (state.garage.length === 0) {
      list.innerHTML = `<div class="garage-empty">Your private garage is empty.<br />Bookmark any vehicle or save a studio specification to compare allocations.</div>`;
    } else {
      list.innerHTML = state.garage
        .map(
          (item) => `
          <div class="garage-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="garage-item-info">
              <div class="garage-item-name">${item.name}</div>
              <div class="garage-item-meta">${item.paint} &middot; ${item.caliper}</div>
              <div class="garage-item-bottom">
                <span class="garage-item-price mono">${fmtCurrency(item.price)}</span>
                <button class="garage-remove-btn" data-remove-id="${item.id}" type="button">Remove</button>
              </div>
            </div>
          </div>`
        )
        .join('');

      $$('[data-remove-id]', list).forEach((btn) => {
        btn.addEventListener('click', () => toggleGarageVehicle(btn.dataset.removeId));
      });
    }

    const total = state.garage.reduce((acc, g) => acc + g.price, 0);
    $('#garage-total').textContent = fmtCurrency(total);
  }

  function initGarageDrawer() {
    const drawer = $('#garage-drawer');
    const backdrop = $('#drawer-backdrop');

    const open = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.hidden = false;
      document.body.classList.add('no-scroll');
    };
    const close = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.hidden = true;
      document.body.classList.remove('no-scroll');
    };

    $('#garage-open-btn').addEventListener('click', open);
    $('#garage-close-btn').addEventListener('click', close);
    backdrop.addEventListener('click', close);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });

    $('#garage-book-all-btn').addEventListener('click', () => {
      if (state.garage.length > 0) {
        $('#bk-vehicle').value = state.garage[0].id;
        $('#bk-notes').value = `Viewing request for: ${state.garage.map((g) => `${g.name} (${g.paint})`).join(', ')}.`;
      }
      close();
      $('#concierge').scrollIntoView({ behavior: 'smooth' });
    });

    updateGarageUI();
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    $('#audio-toggle-btn').addEventListener('click', () => syncAudioButtons(!state.audioEnabled));
    initPreloader();
    initCursorAndMagnets();
    initScrollEffects();
    initHeroPhysics();
    initFilters();
    initStudio();
    initTelemetry();
    initAtelier();
    initConcierge();
    initGarageDrawer();
  });
})();
