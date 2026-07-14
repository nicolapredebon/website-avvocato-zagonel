/* ===================================================
   AVVOCATO ZAGONEL — Main JS
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ─────────────────────────────────────────────────
     NAVBAR: sticky background on scroll
     + scroll progress bar + hero parallax (rAF-batched)
  ───────────────────────────────────────────────── */
  const header = document.querySelector('.header');

  // Thin gold reading-progress bar (decorative)
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  // Hero parallax targets (transform-only, GPU-composited)
  const heroAurora = document.querySelector('.hero__aurora');
  const heroInner = document.querySelector('.hero__inner');
  const hero = document.querySelector('.hero');

  let ticking = false;

  const paint = () => {
    ticking = false;
    const y = window.scrollY;

    header.classList.toggle('scrolled', y > 80);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;

    // Parallax: only while hero is in view, never with reduced motion
    if (!prefersReducedMotion.matches && hero && y < hero.offsetHeight) {
      if (heroAurora) heroAurora.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      if (heroInner) heroInner.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
    }

    updateActiveLink();
  };

  const handleScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(paint);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ─────────────────────────────────────────────────
     MOBILE MENU
  ───────────────────────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    if (isOpen) {
      mobileMenu.style.display = 'flex';
      requestAnimationFrame(() => mobileMenu.classList.add('open'));
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.remove('open');
      setTimeout(() => { mobileMenu.style.display = ''; }, 260);
      document.body.style.overflow = '';
    }
  });

  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      setTimeout(() => { mobileMenu.style.display = ''; }, 260);
      document.body.style.overflow = '';
    });
  });

  /* ─────────────────────────────────────────────────
     SMOOTH SCROLL
  ───────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─────────────────────────────────────────────────
     ACTIVE NAV LINK on scroll
  ───────────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[data-section]');

  function updateActiveLink() {
    const scrollY = window.scrollY + header.offsetHeight + 80;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === section.id);
        });
      }
    });
  }

  /* ─────────────────────────────────────────────────
     FAQ ACCORDION
  ───────────────────────────────────────────────── */
  document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-item__answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-item__answer').style.maxHeight = null;
      });

      // Open clicked
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ─────────────────────────────────────────────────
     TABS (Assistenza section)
  ───────────────────────────────────────────────── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      const container = btn.closest('.assistenza__tabs-wrapper') || document.querySelector('.assistenza');

      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  /* ─────────────────────────────────────────────────
     SCROLL ANIMATIONS (IntersectionObserver)
  ───────────────────────────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Stagger within each section (not globally) for a coherent cascade
  const staggerGroups = new Map();
  fadeEls.forEach(el => {
    const group = el.closest('section') || document.body;
    const idx = staggerGroups.get(group) || 0;
    staggerGroups.set(group, idx + 1);
    el.style.transitionDelay = `${Math.min(idx, 5) * 0.09}s`;
    observer.observe(el);
  });

  /* ─────────────────────────────────────────────────
     CONTACT FORM feedback
  ───────────────────────────────────────────────── */
  const form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', async e => {
      const btn = form.querySelector('.form-submit');
      const originalText = btn.textContent;
      btn.textContent = 'Invio in corso…';
      btn.disabled = true;

      // Formspree handles the POST; we just reset UI after redirect/response
      // If using AJAX mode (fetch), intercept here:
      if (form.action.includes('YOUR_FORMSPREE_ID')) {
        e.preventDefault();
        setTimeout(() => {
          btn.textContent = '✓ Messaggio inviato!';
          btn.style.background = '#16A34A';
          form.reset();
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.disabled = false;
          }, 4000);
        }, 800);
      }
    });
  }

  /* Initial paint (runs after all declarations above) */
  paint();

});
