(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = mobileNav ? mobileNav.querySelectorAll('a') : [];
  const mobileBreakpoint = window.matchMedia('(max-width: 768px)');
  let lockedScrollY = 0;

  if (!header || !hamburger || !mobileNav) return;

  // Sticky header on scroll
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function lockBodyScroll() {
    lockedScrollY = window.scrollY;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.classList.add('nav-open');
  }

  function unlockBodyScroll() {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    document.body.style.top = '';
    window.scrollTo(0, lockedScrollY);
  }

  // Mobile hamburger toggle
  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : !hamburger.classList.contains('active');
    hamburger.classList.toggle('active', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    header.classList.toggle('nav-active', isOpen);
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    hamburger.setAttribute('aria-expanded', String(isOpen));

    if (isOpen && mobileBreakpoint.matches) {
      lockBodyScroll();
    } else {
      unlockBodyScroll();
    }
  }

  hamburger.addEventListener('click', () => toggleMenu());

  // Close menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (
      mobileNav.classList.contains('open') &&
      !mobileNav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      toggleMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggleMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (!mobileBreakpoint.matches && mobileNav.classList.contains('open')) {
      toggleMenu(false);
    }
  });
})();
