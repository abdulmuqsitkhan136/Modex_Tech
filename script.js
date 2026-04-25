function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToId(id) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// Nav scroll
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav
function toggleNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}
document.getElementById('closeNav').onclick = toggleNav;

// Reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      const delay = e.target.classList.contains('reveal-delay-1') ? 100 :
                    e.target.classList.contains('reveal-delay-2') ? 200 :
                    e.target.classList.contains('reveal-delay-3') ? 300 : 0;
      setTimeout(() => e.target.classList.add('visible'), delay);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Portfolio filter
function filterPort(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.port-item').forEach(item => {
    if (cat === 'all' || item.dataset.cat === cat) {
      item.style.display = 'block';
      item.style.opacity = '0';
      item.style.transform = 'translateY(16px)';
      setTimeout(() => {
        item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, 30);
    } else {
      item.style.display = 'none';
    }
  });
}

// Counter animation for stats
function animateCounters() {
  document.querySelectorAll('.stat-n').forEach(el => {
    const text = el.textContent;
    const num = parseInt(text.replace(/\D/g,''));
    const suffix = text.replace(/[0-9]/g,'');
    let cur = 0;
    const step = num / 50;
    const t = setInterval(() => {
      cur = Math.min(cur + step, num);
      el.innerHTML = Math.floor(cur) + '<span>' + suffix + '</span>';
      if (cur >= num) clearInterval(t);
    }, 25);
  });
}
const statsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); statsObs.disconnect(); }
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObs.observe(statsEl);



 (function() {
      const animatedItems = document.querySelectorAll('.fade-up');
      
      function applyReveal() {
        const viewportHeight = window.innerHeight;
        const offset = 120;
        animatedItems.forEach(item => {
          const rect = item.getBoundingClientRect();
          const isVisible = rect.top < viewportHeight - offset && rect.bottom > 0;
          if (isVisible) {
            item.classList.add('active');
          }
        });
      }
      
      window.addEventListener('load', () => {
        applyReveal();
        setTimeout(applyReveal, 200);
      });
      window.addEventListener('scroll', applyReveal);
      window.addEventListener('resize', applyReveal);
      applyReveal();
    })();



    function filterPort(btn, category) {
  // Update active button style
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide portfolio items
  const items = document.querySelectorAll('#portGrid .port-item');
  items.forEach(item => {
    if (category === 'all' || item.getAttribute('data-cat') === category) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}



























    