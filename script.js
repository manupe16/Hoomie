/* =========================================================
   HOOMIE — SCRIPT
   Nav, tabs, accordion, modals, explore cards, score animation
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow ---------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- How It Works tabs ---------- */
  const tabButtons = document.querySelectorAll('.tabs__btn');
  const tabPanels = document.querySelectorAll('.tabpanel');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      tabPanels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === target));
    });
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.accordion__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // close all others
      document.querySelectorAll('.accordion__trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        t.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Modals ---------- */
  const overlay = document.getElementById('modalOverlay');
  const modals = {
    auth: document.getElementById('authModal'),
    premium: document.getElementById('premiumModal'),
    space: document.getElementById('spaceModal'),
    whatsapp: document.getElementById('whatsappModal'),
  };

  function openModal(name) {
    overlay.classList.add('is-open');
    Object.values(modals).forEach(m => m.classList.remove('is-open'));
    modals[name].classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModals() {
    overlay.classList.remove('is-open');
    Object.values(modals).forEach(m => m.classList.remove('is-open'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal-open]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const name = trigger.dataset.modalOpen;
      openModal(name);
      if (name === 'auth' && trigger.dataset.authMode) {
        setAuthMode(trigger.dataset.authMode);
      }
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', closeModals);
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModals();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });

  /* ---------- Auth modal login/signup toggle ---------- */
  const authTitle = document.getElementById('authTitle');
  const authTabs = document.querySelectorAll('.modal__tab');
  const signupOnlyField = document.querySelector('.signup-only');

  function setAuthMode(mode) {
    authTabs.forEach(t => t.classList.toggle('is-active', t.dataset.authTab === mode));
    authTitle.textContent = mode === 'signup' ? 'Sign Up' : 'Log In';
    signupOnlyField.hidden = mode !== 'signup';
  }
  authTabs.forEach(tab => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab));
  });

  const authForm = document.getElementById('authForm');
  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = authForm.querySelector('.modal__submit');
    const original = submitBtn.textContent;
    submitBtn.textContent = 'Prototype only — form not connected';
    submitBtn.disabled = true;
    setTimeout(() => {
      submitBtn.textContent = original;
      submitBtn.disabled = false;
      closeModals();
    }, 1800);
  });

  const premiumConfirm = document.getElementById('premiumConfirm');
  premiumConfirm.addEventListener('click', () => {
    premiumConfirm.textContent = 'Prototype only — no payment processed';
    setTimeout(() => { premiumConfirm.textContent = 'Upgrade Now'; closeModals(); }, 1800);
  });

  /* ---------- Search form (front-end prototype) ---------- */
  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('exploreGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- Compatibility score ring animation ---------- */
  const ring = document.querySelector('.score-ring');
  if (ring) {
    const circle = ring.querySelector('.score-ring__fill');
    const valueEl = ring.querySelector('.score-ring__value');
    const target = parseInt(ring.dataset.score, 10);
    const circumference = 2 * Math.PI * 52;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const offset = circumference - (target / 100) * circumference;
          circle.style.strokeDashoffset = offset;

          let current = 0;
          const step = () => {
            current += 2;
            if (current >= target) current = target;
            valueEl.textContent = current;
            if (current < target) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });

    observer.observe(ring);
  }

  /* ---------- Explore / space cards ---------- */
  const spaces = [
    { title: 'Bright Room in El Poblado', loc: 'El Poblado, Medellín', price: '$1,100,000 COP/mo', score: 92, tags: ['Available now', 'Pet friendly'], color1: '#288068', color2: '#1c5c4c', icon: '🏢',
      desc: 'A sunlit private room in a shared 2-bedroom apartment, five minutes from Parque Lleras. Ideal for a young professional with a flexible schedule.' },
    { title: 'Cozy Shared Apartment', loc: 'Laureles, Medellín', price: '$850,000 COP/mo', score: 88, tags: ['From Sept 1', 'Non-smoking'], color1: '#E08050', color2: '#c9683a', icon: '🏡',
      desc: 'Quiet, tree-lined neighborhood popular with students. Shared kitchen and living room, walking distance to universities and cafés.' },
    { title: 'Modern Studio Share', loc: 'Envigado, Medellín', price: '$950,000 COP/mo', score: 81, tags: ['Available now', 'Students welcome'], color1: '#181808', color2: '#3a3a20', icon: '🛋️',
      desc: 'Newly renovated space with fast wifi and a dedicated work corner — great for remote workers and grad students alike.' },
    { title: 'Sunny Room near Universidad EAFIT', loc: 'La América, Medellín', price: '$780,000 COP/mo', score: 90, tags: ['From Oct 15', 'Quiet household'], color1: '#288068', color2: '#1c5c4c', icon: '📚',
      desc: 'Steps from campus, perfect for students who value a calm, focused living environment with a like-minded roommate.' },
    { title: 'Shared House with Garden', loc: 'Belén, Medellín', price: '$700,000 COP/mo', score: 84, tags: ['Available now', 'Pet friendly'], color1: '#E08050', color2: '#c9683a', icon: '🌿',
      desc: 'A relaxed household of two young professionals looking for a third roommate who enjoys a laid-back, social atmosphere.' },
    { title: 'Central Loft, Walk to Everything', loc: 'Centro, Medellín', price: '$980,000 COP/mo', score: 78, tags: ['From Nov 1', 'Night-shift friendly'], color1: '#181808', color2: '#3a3a20', icon: '🏙️',
      desc: 'Well-connected loft near the metro, suited to someone with a flexible or non-traditional schedule.' },
  ];

  const exploreGrid = document.getElementById('exploreGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  let visibleCount = 3;

  function renderSpaces() {
    exploreGrid.innerHTML = '';
    spaces.slice(0, visibleCount).forEach((s, i) => {
      const card = document.createElement('article');
      card.className = 'space-card';
      card.innerHTML = `
        <div class="space-card__img" style="background:linear-gradient(135deg, ${s.color1}, ${s.color2})">${s.icon}</div>
        <div class="space-card__body">
          <div class="space-card__top">
            <div>
              <div class="space-card__title">${s.title}</div>
              <div class="space-card__loc">${s.loc}</div>
            </div>
            <span class="space-card__score">${s.score}% match</span>
          </div>
          <div class="space-card__meta">${s.tags.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="space-card__price">${s.price}</div>
        </div>
      `;
      card.addEventListener('click', () => openSpaceDetail(s));
      exploreGrid.appendChild(card);
    });
    loadMoreBtn.style.display = visibleCount >= spaces.length ? 'none' : 'inline-flex';
  }

  function openSpaceDetail(space) {
    const content = document.getElementById('spaceModalContent');
    content.innerHTML = `
      <span class="eyebrow eyebrow--dark">${space.score}% Compatibility</span>
      <h3>${space.title}</h3>
      <p style="color:#7a7a68; margin-top:-6px;">${space.loc}</p>
      <p>${space.desc}</p>
      <p class="price-card__price" style="font-size:1.2rem;">${space.price}</p>
      <button class="btn btn--primary modal__submit" data-modal-close>Message This Lister</button>
      <p class="modal__note">This is a front-end prototype — messaging is not connected to a live backend.</p>
    `;
    content.querySelector('[data-modal-close]').addEventListener('click', closeModals);
    openModal('space');
  }

  loadMoreBtn.addEventListener('click', () => {
    visibleCount = Math.min(visibleCount + 3, spaces.length);
    renderSpaces();
  });

  renderSpaces();

});
