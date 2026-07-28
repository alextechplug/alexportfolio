// nav.js — scroll & mobile menu behaviour. Do not edit.

(function () {
  const nav = document.getElementById('site-nav');
  const hamburger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');

  // Sticky shadow
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  hamburger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAs = links.querySelectorAll('a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAs.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));

  // POV toggle (full ↔ brief)
  const toggleTrack = document.getElementById('pov-toggle-track');
  const povCard = document.getElementById('pov-card');
  const toggleLabel = document.getElementById('pov-toggle-label');

  if (toggleTrack && povCard) {
    toggleTrack.addEventListener('click', () => {
      const brief = povCard.classList.toggle('brief');
      toggleTrack.classList.toggle('on', brief);
      if (toggleLabel) toggleLabel.textContent = brief ? 'Brief' : 'Full';
    });
  }

  // Scroll-reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // About-me panel toggle (Alex the SE ↔ Beyond the solutions)
  document.querySelectorAll('.about-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.about-toggle');
      const targetId = btn.dataset.panel;

      group.querySelectorAll('.about-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.about-panel').forEach(p => {
        p.classList.remove('visible');
        if (p.id === targetId) p.classList.add('visible');
      });

      document.querySelectorAll('#' + targetId + ' .reveal:not(.visible)').forEach(el => {
        revealObserver.observe(el);
      });
    });
  });
})();
