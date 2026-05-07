(function () {
  'use strict';

  // ---------- Lucide icons ----------
  function initIcons() { if (window.lucide) lucide.createIcons(); }
  initIcons();

  // ---------- Active nav state from pathname ----------
  function activeKeyForPath(pathname) {
    if (pathname === '/' || pathname === '/index.html' || pathname === '') return 'home';
    if (pathname.startsWith('/leistungen')) return 'leistungen';
    if (pathname.startsWith('/projekte')) return 'projekte';
    if (pathname.startsWith('/unternehmen')) return 'unternehmen';
    if (pathname.startsWith('/team')) return 'team';
    if (pathname.startsWith('/karriere')) return 'karriere';
    if (pathname.startsWith('/kontakt')) return 'kontakt';
    return null;
  }
  var key = activeKeyForPath(window.location.pathname);
  if (key) {
    document.querySelectorAll('.site-navlink, .drawer-link').forEach(function (el) {
      if (el.dataset.nav === key) el.classList.add('is-active');
    });
  }

  // ---------- Mobile drawer ----------
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('drawerScrim');
  var burger = document.getElementById('burgerBtn');
  var drawerClose = document.getElementById('drawerCloseBtn');
  function openDrawer() { if (drawer && scrim) { drawer.classList.add('is-open'); scrim.classList.add('is-open'); } }
  function closeDrawer() { if (drawer && scrim) { drawer.classList.remove('is-open'); scrim.classList.remove('is-open'); } }
  if (burger) burger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);

  // ---------- Header shrink on scroll ----------
  var header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-shrunk', window.scrollY > 80);
    }, { passive: true });
  }

  // ---------- Reveal on scroll ----------
  // Above-the-fold elements stay default-visible (no animation, no transition).
  // Below-the-fold elements get hidden + observed for fade-in on scroll.
  // This ordering avoids the "stuck transition" bug on first paint.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        requestAnimationFrame(function () { e.target.classList.add('is-visible'); });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top >= window.innerHeight - 40) {
      el.classList.add('is-pending');
      io.observe(el);
    }
  });

  // ---------- Project filter (only on /projekte/) ----------
  var filterChips = document.querySelectorAll('#projectFilter .filter-chip');
  if (filterChips.length) {
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterChips.forEach(function (c) { c.classList.remove('is-active'); });
        chip.classList.add('is-active');
        var filter = chip.dataset.filter;
        document.querySelectorAll('#projectGrid .project-card').forEach(function (card) {
          var disc = (card.dataset.discipline || '').split(',');
          card.style.display = (filter === 'all' || disc.indexOf(filter) !== -1) ? '' : 'none';
        });
      });
    });
  }

  // ---------- Form submit toast ----------
  window.onSubmit = function (e) {
    e.preventDefault();
    var t = document.getElementById('toast');
    if (!t) return;
    t.classList.add('is-visible');
    setTimeout(function () { t.classList.remove('is-visible'); }, 3200);
    e.target.reset();
  };

  // Re-create lucide icons after dynamic content
  setTimeout(initIcons, 100);
})();
