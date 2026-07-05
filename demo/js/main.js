// Botmaker — webchat (proyecto LZY11SZ0LG), snippet oficial tomado de la web actual
(function () {
  const js = document.createElement('script');
  js.type = 'text/javascript';
  js.async = true;
  js.src = 'https://go.botmaker.com/rest/webchat/p/LZY11SZ0LG/init.js';

  const timeout = setTimeout(() => {
    console.warn('[Botmaker] El widget no cargó a tiempo (10s).');
  }, 10000);

  js.onload = () => clearTimeout(timeout);
  js.onerror = () => {
    clearTimeout(timeout);
    console.error('[Botmaker] Error al cargar el script del webchat.');
  };

  document.body.appendChild(js);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav') && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.textContent = '☰';
      }
    });
  }

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Filters for usados
  const filterForm = document.getElementById('usados-filters');
  if (filterForm) {
    const cards = document.querySelectorAll('.used-card');
    const countEl = document.getElementById('results-count');
    filterForm.addEventListener('change', () => {
      const brand = document.getElementById('filter-brand')?.value || '';
      const yearMin = document.getElementById('filter-year')?.value || '';
      const priceMax = document.getElementById('filter-price')?.value || '';
      let visible = 0;
      cards.forEach(card => {
        const cb = card.dataset.brand || '';
        const cy = parseInt(card.dataset.year) || 0;
        const cp = parseInt(card.dataset.price) || 0;
        let show = true;
        if (brand && cb.toLowerCase() !== brand.toLowerCase()) show = false;
        if (yearMin && cy < parseInt(yearMin)) show = false;
        if (priceMax && cp > parseInt(priceMax)) show = false;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.innerHTML = `<strong>${visible}</strong> usados encontrados`;
    });
  }

  // Form submission demo
  document.querySelectorAll('form[data-demo]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const origin = form.dataset.origin || 'General';
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Enviado correctamente';
        btn.style.background = '#10B981';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
          form.reset();
        }, 2500);
      }, 800);
    });
  });

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Smooth page load
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity .3s ease';
    document.body.style.opacity = '1';
  });
});
