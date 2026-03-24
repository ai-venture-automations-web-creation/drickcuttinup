/* ============================================================
   DRICKCUTTINUP — script.js
   Vanilla JS — No frameworks
============================================================ */

(function () {
  'use strict';

  /* ── DOM references ── */
  const navbar       = document.getElementById('navbar');
  const hamburger    = document.getElementById('hamburger');
  const navLinks     = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const backToTop    = document.getElementById('backToTop');
  const footerYear   = document.getElementById('footerYear');

  /* ============================================================
     FOOTER YEAR
  ============================================================ */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ============================================================
     NAVBAR — scroll effect
  ============================================================ */
  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on init

  /* ============================================================
     MOBILE HAMBURGER MENU
  ============================================================ */
  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    mobileOverlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    mobileOverlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileOverlay.addEventListener('click', closeMenu);

  // Close menu when any nav link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hamburger.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  /* ============================================================
     SCROLL ANIMATIONS — Intersection Observer
  ============================================================ */
  const revealElements = document.querySelectorAll(
    '.reveal, .animate-fade-in, .animate-slide-up'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // fire once
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1,
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything if IntersectionObserver not supported
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ============================================================
     STAGGERED REVEAL — service cards and review cards
  ============================================================ */
  function applyStagger(selector, baseDelay) {
    const items = document.querySelectorAll(selector);
    items.forEach(function (item, index) {
      item.style.transitionDelay = (baseDelay + index * 0.08) + 's';
    });
  }

  applyStagger('.service-card', 0.05);
  applyStagger('.review-card', 0.08);
  applyStagger('.gallery-item', 0.06);
  applyStagger('.pillar', 0.05);

  /* ============================================================
     BACK TO TOP BUTTON
  ============================================================ */
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     SMOOTH SCROLL — anchor links
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        10
      ) || 72;

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ============================================================
     ACTIVE NAV LINK — highlight on scroll
  ============================================================ */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const navHeight = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
      10
    ) || 72;

    let current = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - navHeight - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinkEls.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ============================================================
     SERVICE CARDS — hover tilt effect
  ============================================================ */
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = 'translateY(-4px) perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease, border-color 0.3s ease, box-shadow 0.3s ease';
    });

    card.addEventListener('mouseenter', function () {
      card.style.transition = 'transform 0.1s ease, border-color 0.3s ease, box-shadow 0.3s ease';
    });
  });

  /* ============================================================
     GALLERY — simple lightbox
  ============================================================ */
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image lightbox');
  lightbox.style.cssText = [
    'display:none',
    'position:fixed',
    'inset:0',
    'z-index:2000',
    'background:rgba(0,0,0,0.93)',
    'align-items:center',
    'justify-content:center',
    'cursor:zoom-out',
    'backdrop-filter:blur(8px)',
    '-webkit-backdrop-filter:blur(8px)',
    'padding:20px',
  ].join(';');

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = [
    'max-width:90vw',
    'max-height:88vh',
    'object-fit:contain',
    'border-radius:8px',
    'box-shadow:0 8px 64px rgba(0,0,0,0.8)',
    'transform:scale(0.92)',
    'transition:transform 0.3s ease',
    'pointer-events:none',
  ].join(';');
  lightboxImg.alt = 'Gallery image enlarged';

  const lightboxClose = document.createElement('button');
  lightboxClose.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  lightboxClose.setAttribute('aria-label', 'Close lightbox');
  lightboxClose.style.cssText = [
    'position:fixed',
    'top:24px',
    'right:24px',
    'width:48px',
    'height:48px',
    'background:rgba(255,69,0,0.9)',
    'color:#fff',
    'border:none',
    'border-radius:8px',
    'cursor:pointer',
    'font-size:1.2rem',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'transition:background 0.2s',
    'z-index:2001',
  ].join(';');

  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(lightboxClose);
  document.body.appendChild(lightbox);

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Gallery image';
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(function () {
      lightboxImg.style.transform = 'scale(1)';
    });

    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxImg.style.transform = 'scale(0.92)';
    setTimeout(function () {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }, 280);
  }

  galleryItems.forEach(function (item) {
    item.style.cursor = 'zoom-in';

    item.addEventListener('click', function () {
      const img = item.querySelector('img');
      const label = item.querySelector('.gallery-overlay span');
      if (img) {
        openLightbox(img.src, label ? label.textContent : img.alt);
      }
    });

    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });

    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', function () {
      const label = item.querySelector('.gallery-overlay span');
      return label ? 'View ' + label.textContent + ' image' : 'View gallery image';
    }());
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxClose.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });

  /* ============================================================
     TICKER — pause on hover
  ============================================================ */
  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    tickerTrack.addEventListener('mouseenter', function () {
      tickerTrack.style.animationPlayState = 'paused';
    });
    tickerTrack.addEventListener('mouseleave', function () {
      tickerTrack.style.animationPlayState = 'running';
    });
  }

  /* ============================================================
     LAZY LOAD IMAGES — native + polyfill
  ============================================================ */
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading is supported, nothing extra needed
  } else {
    // Simple IntersectionObserver-based lazy load fallback
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            lazyObserver.unobserve(img);
          }
        });
      });

      lazyImgs.forEach(function (img) {
        lazyObserver.observe(img);
      });
    }
  }

  /* ============================================================
     HERO — parallax subtle effect on scroll
  ============================================================ */
  const heroBgImg = document.querySelector('.hero-bg-img');

  if (heroBgImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight * 1.2) {
        heroBgImg.style.transform = 'translateY(' + (scrolled * 0.25) + 'px)';
      }
    }, { passive: true });
  }

  /* ============================================================
     ACTIVE NAV LINK — CSS style
  ============================================================ */
  const styleEl = document.createElement('style');
  styleEl.textContent = '.nav-link.active { color: var(--secondary) !important; }';
  document.head.appendChild(styleEl);

  /* ============================================================
     INIT LOG
  ============================================================ */
  console.log('%cDrickcuttinup', 'font-size:2rem;font-weight:900;color:#FF4500;');
  console.log('%cGlen Ridge, NJ — Precision. Style. Drip.', 'color:#9A9A9A;');

})();
