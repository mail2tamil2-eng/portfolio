document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
if (document.body.classList.contains('portfolio')) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    if (!reducedMotion.matches) {
      document.querySelectorAll('.section-heading, .project-visual, .about-grid, .certificate, .service-card, .contact .wrap').forEach(el => {
        el.classList.add('reveal', 'is-pending');
        revealObserver.observe(el);
      });
    }
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        document.querySelectorAll('.is-pending').forEach(el => el.classList.remove('is-pending'));
        revealObserver.disconnect();
      }
    });
    const navLinks = [...document.querySelectorAll('.nav nav a[href^="#"]')];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('main>section').forEach(section => sectionObserver.observe(section));
  }
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (reducedMotion.matches) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
      });
    });
  }
}
const viewer = document.querySelector('#image-viewer');
if (viewer) {
  const image = viewer.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => {
      const source = button.querySelector('img');
      image.src = source.src;
      image.alt = source.alt;
      viewer.showModal();
      viewer.scrollTop = 0;
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) { const r = viewer.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close(); } });
}
