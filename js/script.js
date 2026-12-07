/**
 * THE URBAN SPOON — Interactive Frontend Modules
 * Pure Vanilla JavaScript (ES6+), modular, accessible, zero dependencies.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initCurrentYear();
  initHeaderAndScrollControls(prefersReducedMotion);
  initMobileNavigation();
  initScrollSpy();
  initScrollReveal(prefersReducedMotion);
  initMenuFiltering();
  initDishQuickView();
  initOfferPrefill();
  initGalleryLightbox();
  initReservationForm();
  initNewsletterForm();
  initDemoSocialLinks();
});

/* ==========================================================================
   1. Dynamic Copyright Year
   ========================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   2. Sticky Header Transition & Back-to-Top Controls
   ========================================================================== */
function initHeaderAndScrollControls(prefersReducedMotion) {
  const header = document.getElementById('site-header');
  const floatingTop = document.getElementById('floating-top');
  const footerEl = document.getElementById('footer');
  const backToTopButtons = document.querySelectorAll('[data-back-to-top]');

  let ticking = false;
  let footerVisible = false;

  function syncFloatingVisibility(scrollY) {
    if (!floatingTop) return;
    const shouldShow = scrollY > 520 && !footerVisible;
    if (shouldShow) {
      floatingTop.hidden = false;
      requestAnimationFrame(() => floatingTop.classList.add('is-visible'));
    } else {
      floatingTop.classList.remove('is-visible');
      if (scrollY < 420 || footerVisible) {
        floatingTop.hidden = true;
      }
    }
  }

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 36);
    }

    syncFloatingVisibility(scrollY);
    ticking = false;
  }

  if (footerEl && 'IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        footerVisible = entries[0].isIntersecting;
        syncFloatingVisibility(window.scrollY || window.pageYOffset);
      },
      { threshold: 0.15 }
    );
    footerObserver.observe(footerEl);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Set initial state on page load
  updateOnScroll();

  backToTopButtons.forEach((button) => {
    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });
}

/* ==========================================================================
   3. Animated Mobile Navigation Drawer
   ========================================================================== */
function initMobileNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (!header || !toggleBtn || !mobileNav) return;

  const navLinks = mobileNav.querySelectorAll('a');

  function setMenuState(isOpen) {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    mobileNav.classList.toggle('is-open', isOpen);
    header.classList.toggle('is-menu-open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
  }

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!currentlyOpen);
  });

  // Close drawer when any navigation link is selected
  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  // Close drawer when clicking outside header
  document.addEventListener('click', (event) => {
    if (
      toggleBtn.getAttribute('aria-expanded') === 'true' &&
      !header.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  // Reset mobile menu when resizing to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
    }
  });
}

/* ==========================================================================
   4. Active Navigation Link Highlighting (Scroll-Spy)
   ========================================================================== */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav-section]'));
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  // Map every page band to its corresponding top-level nav item (or null for standalone sections)
  const sectionToNav = {
    home: 'home',
    about: 'about',
    'why-us': 'about',
    menu: 'menu',
    'chefs-special': 'menu',
    offers: 'menu',
    gallery: 'gallery',
    testimonials: null,
    reservation: null,
    contact: 'contact',
    newsletter: 'contact',
  };

  const sections = Object.keys(sectionToNav)
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveLink(navKey) {
    navLinks.forEach((link) => {
      const isMatch = Boolean(navKey) && link.dataset.navSection === navKey;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(sectionToNav[entry.target.id]);
        }
      });
    },
    {
      rootMargin: '-32% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   5. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal(prefersReducedMotion) {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.08,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. Menu Category Filtering & Footer Category Jump Links
   ========================================================================== */
function initMenuFiltering() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const menuCards = Array.from(document.querySelectorAll('.menu-card[data-category]'));
  const statusEl = document.getElementById('menu-status');
  const jumpLinks = document.querySelectorAll('[data-menu-jump]');

  if (!filterButtons.length || !menuCards.length) return;

  const categoryLabels = {
    all: 'All Dishes',
    starters: 'Starters',
    'main-course': 'Main Course',
    desserts: 'Desserts',
    drinks: 'Drinks',
  };

  function applyFilter(category) {
    let visibleCount = 0;

    filterButtons.forEach((btn) => {
      const isSelected = btn.dataset.filter === category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    menuCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;

      if (matches) {
        visibleCount += 1;
        card.classList.remove('is-hidden');
        card.classList.add('is-visible');
        // Restart smooth entrance transition
        card.classList.remove('is-filtering-in');
        void card.offsetWidth;
        card.classList.add('is-filtering-in');
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('is-filtering-in');
      }
    });

    if (statusEl) {
      const label = categoryLabels[category] || category;
      statusEl.textContent =
        category === 'all'
          ? `Showing all ${visibleCount} dishes`
          : `Showing ${visibleCount} ${visibleCount === 1 ? 'dish' : 'dishes'} in ${label}`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter);
    });
  });

  // Footer category shortcuts scroll to #menu and activate matching category
  jumpLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetCategory = link.dataset.menuJump;
      if (targetCategory) {
        applyFilter(targetCategory);
      }
    });
  });
}

/* ==========================================================================
   6b. Accessible Dish Quick-View Modal
   ========================================================================== */
function initDishQuickView() {
  const modal = document.getElementById('dish-modal');
  const cards = Array.from(document.querySelectorAll('.menu-card[data-dish-name]'));
  if (!modal || !cards.length) return;

  const imgEl = document.getElementById('dish-modal-image');
  const categoryEl = document.getElementById('dish-modal-category');
  const badgeEl = document.getElementById('dish-modal-badge');
  const titleEl = document.getElementById('dish-modal-title');
  const priceEl = document.getElementById('dish-modal-price');
  const descEl = document.getElementById('dish-modal-desc');
  const dietaryEl = document.getElementById('dish-modal-dietary');
  const notesEl = document.getElementById('dish-modal-notes');
  const closeBtn = document.getElementById('dish-modal-close');
  const reserveBtn = document.getElementById('dish-modal-reserve');
  const closeTargets = modal.querySelectorAll('[data-dish-close]');

  let lastTrigger = null;

  function openDishModal(card, triggerEl) {
    lastTrigger = triggerEl || card.querySelector('[data-quick-view]');

    const img = card.querySelector('.menu-card__media img');
    const desc = card.querySelector('.menu-card__desc');
    const badge = card.dataset.dishBadge || '';

    imgEl.src = img ? img.src : '';
    imgEl.alt = img ? img.alt : card.dataset.dishName || '';
    categoryEl.textContent = card.dataset.dishCategory || '';
    titleEl.textContent = card.dataset.dishName || '';
    priceEl.textContent = card.dataset.dishPrice || '';
    descEl.textContent = desc ? desc.textContent.trim() : '';
    dietaryEl.textContent = card.dataset.dishDietary || 'Vegetarian';
    notesEl.textContent = card.dataset.dishNotes || 'Prepared fresh to order.';

    if (badge) {
      badgeEl.textContent = badge;
      badgeEl.hidden = false;
    } else {
      badgeEl.textContent = '';
      badgeEl.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  }

  function closeDishModal(restoreFocus = true) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    imgEl.removeAttribute('src');
    if (restoreFocus && lastTrigger) {
      lastTrigger.focus();
    }
  }

  cards.forEach((card) => {
    const quickViewBtn = card.querySelector('[data-quick-view]');
    card.addEventListener('click', (event) => {
      if (event.target.closest('button') && event.target.closest('button') !== quickViewBtn) return;
      openDishModal(card, quickViewBtn);
    });
  });

  closeBtn.addEventListener('click', () => closeDishModal(true));
  closeTargets.forEach((el) => {
    el.addEventListener('click', () => closeDishModal(true));
  });

  if (reserveBtn) {
    reserveBtn.addEventListener('click', () => {
      closeDishModal(false);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!modal.hidden && event.key === 'Escape') {
      closeDishModal(true);
    }
  });
}

/* ==========================================================================
   7. Special Offer CTA Prefill Convenience
   ========================================================================== */
function initOfferPrefill() {
  const offerButtons = document.querySelectorAll('[data-offer-interest]');
  const requestsField = document.getElementById('res-requests');

  if (!offerButtons.length || !requestsField) return;

  offerButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const offerName = button.dataset.offerInterest;
      if (offerName) {
        requestsField.value = `Interested in: ${offerName} (Sample Offer)`;
      }
    });
  });
}

/* ==========================================================================
   8. Accessible Gallery Lightbox
   ========================================================================== */
function initGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  const triggers = Array.from(document.querySelectorAll('.gallery__trigger'));

  if (!lightbox || !triggers.length) return;

  const imageEl = document.getElementById('lightbox-image');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const backdrop = lightbox.querySelector('[data-lightbox-close]');

  let currentIndex = 0;
  let lastFocusedTrigger = null;

  function renderSlide(index) {
    const total = triggers.length;
    currentIndex = (index + total) % total;
    const item = triggers[currentIndex];

    imageEl.src = item.dataset.lightboxSrc || '';
    imageEl.alt = item.dataset.lightboxAlt || '';
    captionEl.textContent = item.dataset.lightboxCaption || '';
    counterEl.textContent = `${currentIndex + 1} / ${total}`;
  }

  function openLightbox(index, triggerEl) {
    lastFocusedTrigger = triggerEl;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    imageEl.removeAttribute('src');
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index, trigger));
  });

  closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) {
    backdrop.addEventListener('click', closeLightbox);
  }

  prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderSlide(currentIndex + 1);
    }
  });
}

/* ==========================================================================
   9. Reservation Form Validation & Demo Submission Handler
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('res-name'),
    email: document.getElementById('res-email'),
    phone: document.getElementById('res-phone'),
    guests: document.getElementById('res-guests'),
    date: document.getElementById('res-date'),
    time: document.getElementById('res-time'),
    requests: document.getElementById('res-requests'),
  };

  const submitBtn = document.getElementById('res-submit-btn');
  const submitBtnText = submitBtn.querySelector('.btn__text');
  const feedbackEl = document.getElementById('reservation-feedback');

  const summaryGuestEl = document.getElementById('summary-guest');
  const summaryPartyEl = document.getElementById('summary-party');
  const summaryDateEl = document.getElementById('summary-date');
  const summaryTimeEl = document.getElementById('summary-time');

  let isSubmitting = false;

  // Set minimum selectable date to today (local date)
  const todayStr = getLocalTodayISO();
  if (fields.date) {
    fields.date.min = todayStr;
    if (!fields.date.value) {
      fields.date.value = todayStr;
    }
  }

  function updateBookingSummary() {
    if (summaryGuestEl && fields.name) {
      const nameVal = fields.name.value.trim();
      summaryGuestEl.textContent = nameVal || 'Not entered yet';
    }
    if (summaryPartyEl && fields.guests) {
      const g = fields.guests.value;
      summaryPartyEl.textContent = g ? (g === '1' ? '1 Guest' : `${g} Guests`) : 'Select party';
    }
    if (summaryDateEl && fields.date) {
      summaryDateEl.textContent = fields.date.value ? formatReadableDate(fields.date.value) : 'Select date';
    }
    if (summaryTimeEl && fields.time) {
      summaryTimeEl.textContent = fields.time.value || 'Select a time';
    }
  }

  updateBookingSummary();

  function setFieldError(inputEl, message) {
    const errorEl = document.getElementById(`${inputEl.id}-error`);
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      inputEl.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateField(key) {
    const input = fields[key];
    if (!input) return true;
    const value = input.value.trim();

    switch (key) {
      case 'name':
        if (!value) {
          setFieldError(input, 'Please enter your full name.');
          return false;
        }
        if (value.length < 2) {
          setFieldError(input, 'Name should be at least 2 characters.');
          return false;
        }
        setFieldError(input, '');
        return true;

      case 'email':
        if (!value) {
          setFieldError(input, 'Please enter your email address.');
          return false;
        }
        if (!isValidEmail(value)) {
          setFieldError(input, 'Please enter a valid email address (e.g., name@example.com).');
          return false;
        }
        setFieldError(input, '');
        return true;

      case 'phone':
        if (!value) {
          setFieldError(input, 'Please enter your phone number.');
          return false;
        }
        if (!isValidIndianPhone(value)) {
          setFieldError(input, 'Enter a valid 10-digit Indian mobile number (e.g., +91 98765 43210).');
          return false;
        }
        setFieldError(input, '');
        return true;

      case 'guests':
        if (!value) {
          setFieldError(input, 'Please select the number of guests.');
          return false;
        }
        setFieldError(input, '');
        return true;

      case 'date':
        if (!value) {
          setFieldError(input, 'Please select your preferred dining date.');
          return false;
        }
        if (value < getLocalTodayISO()) {
          setFieldError(input, 'Please choose today or a future date.');
          return false;
        }
        setFieldError(input, '');
        return true;

      case 'time':
        if (!value) {
          setFieldError(input, 'Please choose a preferred seating time.');
          return false;
        }
        setFieldError(input, '');
        return true;

      default:
        return true;
    }
  }

  // Real-time summary updates & error clearing after user edits
  ['name', 'email', 'phone', 'guests', 'date', 'time'].forEach((key) => {
    const input = fields[key];
    if (!input) return;
    const eventName = input.tagName === 'SELECT' || input.type === 'date' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      updateBookingSummary();
      if (input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    feedbackEl.hidden = true;
    feedbackEl.className = 'form-feedback';

    const requiredKeys = ['name', 'email', 'phone', 'guests', 'date', 'time'];
    let firstInvalidField = null;

    requiredKeys.forEach((key) => {
      const valid = validateField(key);
      if (!valid && !firstInvalidField) {
        firstInvalidField = fields[key];
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    const payload = {
      fullName: fields.name.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      guests: fields.guests.value,
      date: fields.date.value,
      time: fields.time.value,
      specialRequests: fields.requests.value.trim(),
    };

    // Lock submit button to prevent duplicate submissions
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    submitBtnText.textContent = 'Validating Demo Request...';

    try {
      const response = await submitReservationRequest(payload);
      const formattedDate = formatReadableDate(payload.date);

      feedbackEl.classList.add('form-feedback--success');
      feedbackEl.innerHTML = '';

      const title = document.createElement('strong');
      title.textContent = `Demo Reservation Previewed for ${payload.fullName}`;

      const summary = document.createElement('p');
      summary.textContent =
        `Frontend demo only: your entries were validated locally and were not transmitted to a live restaurant or booking system.`;

      const receipt = document.createElement('div');
      receipt.className = 'form-feedback__receipt';
      const receiptItems = [
        ['Demo Ref', response.demoReference],
        ['Party Size', payload.guests === '1' ? '1 Guest' : `${payload.guests} Guests`],
        ['Date', formattedDate],
        ['Seating Time', payload.time],
      ];
      receiptItems.forEach(([label, val]) => {
        const cell = document.createElement('div');
        const lbl = document.createElement('span');
        lbl.textContent = `${label}: `;
        const strongVal = document.createTextNode(val);
        cell.appendChild(lbl);
        cell.appendChild(strongVal);
        receipt.appendChild(cell);
      });

      feedbackEl.appendChild(title);
      feedbackEl.appendChild(summary);
      feedbackEl.appendChild(receipt);
      feedbackEl.hidden = false;

      form.reset();
      fields.date.value = getLocalTodayISO();
      fields.guests.value = '2';
      updateBookingSummary();
    } catch (_error) {
      feedbackEl.classList.add('form-feedback--error');
      feedbackEl.textContent = 'Something went wrong while running the demo submission. Please try again.';
      feedbackEl.hidden = false;
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      submitBtnText.textContent = 'Submit Reservation Request';
    }
  });
}

/**
 * Backend Integration Point — Reservation Submission
 *
 * Currently simulates a short network delay and returns a local demo reference.
 * To connect a real reservation service later, replace the Promise below with:
 *
 *   const res = await fetch('/api/reservations', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   if (!res.ok) throw new Error('Reservation request failed');
 *   return res.json();
 */
function submitReservationRequest(payload) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const code = `US-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
      resolve({
        status: 'demo_validated',
        demoReference: code,
        received: payload,
      });
    }, 650);
  });
}

/* ==========================================================================
   10. Newsletter Demo Form
   ========================================================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedbackEl = document.getElementById('newsletter-feedback');

  if (!form || !emailInput || !feedbackEl) return;

  emailInput.addEventListener('input', () => {
    if (feedbackEl.classList.contains('is-error')) {
      feedbackEl.textContent = '';
      feedbackEl.className = 'newsletter-form__feedback';
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    feedbackEl.className = 'newsletter-form__feedback';

    if (!email || !isValidEmail(email)) {
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent = 'Please enter a valid email address to test the newsletter demo.';
      emailInput.focus();
      return;
    }

    feedbackEl.classList.add('is-success');
    feedbackEl.textContent = `Demo confirmed for ${email}. No real mailing list subscription was created.`;
    form.reset();
  });
}

/* ==========================================================================
   11. Demo Social Link Feedback (No Dead External Links)
   ========================================================================== */
function initDemoSocialLinks() {
  const demoSocials = document.querySelectorAll('[data-demo-social]');
  if (!demoSocials.length) return;

  demoSocials.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const network = link.dataset.demoSocial;
      showToast(`${network} profile link is a placeholder for this portfolio demo.`);
    });
  });
}

let toastTimer = null;

function showToast(message) {
  let toast = document.getElementById('site-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.style.cssText = [
      'position: fixed',
      'left: 50%',
      'bottom: 1.5rem',
      'transform: translateX(-50%) translateY(12px)',
      'z-index: 140',
      'background: #22211F',
      'color: #F8F5EF',
      'border: 1px solid rgba(248, 245, 239, 0.2)',
      'padding: 0.78rem 1.25rem',
      'border-radius: 6px',
      'font-size: 0.88rem',
      'box-shadow: 0 14px 36px rgba(34, 33, 31, 0.24)',
      'opacity: 0',
      'transition: opacity 0.25s ease, transform 0.25s ease',
      'max-width: calc(100vw - 2rem)',
      'text-align: center',
    ].join(';');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(12px)';
  }, 3200);
}

/* ==========================================================================
   Validation & Date Utility Helpers
   ========================================================================== */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidIndianPhone(rawPhone) {
  const cleaned = rawPhone.replace(/[\s\-()]/g, '');
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
