/* Surf's Up: behaviour. No dependencies. Every effect is an enhancement: without this file the page is complete and readable. */
(function () {
  'use strict';
  var HOURS = {"Monday":["10:00","21:00"],"Tuesday":["10:00","21:00"],"Wednesday":["10:00","21:00"],"Thursday":["10:00","21:00"],"Friday":["10:00","22:00"],"Saturday":["10:00","22:00"],"Sunday":["10:00","20:00"]};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  var wide = matchMedia('(min-width:64em)');
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var save = navigator.connection && navigator.connection.saveData;

  // ---------- age gate ----------
  var gate = $('#gate');
  if (gate && !gate.hidden) {
    var rest = $$('.hdr, main, .ftr');
    rest.forEach(function (n) { n.inert = true; });
    var bs = $$('[data-gate]', gate);
    bs[0].focus({ preventScroll: true });
    gate.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gate]');
      if (!b) return;
      if (b.dataset.gate === 'yes') {
        try { localStorage.setItem('surfsup-21', 'yes'); } catch (err) { /* private mode: ask again next time */ }
        gate.hidden = true; root.classList.remove('gated');
        rest.forEach(function (n) { n.inert = false; });
      } else { $('.gate__n', gate).hidden = false; }
    });
  }

  // ---------- header, mega menus ----------
  var hdr = $('[data-hdr]'), items = $$('[data-mega]'), timer;
  function close(except) {
    items.forEach(function (li) { if (li !== except) { li.classList.remove('is-open'); $('.nav__t', li).setAttribute('aria-expanded', 'false'); } });
    if (!except) hdr.classList.remove('is-open');
  }
  function open(li) { close(li); li.classList.add('is-open'); hdr.classList.add('is-open'); $('.nav__t', li).setAttribute('aria-expanded', 'true'); }
  items.forEach(function (li) {
    var t = $('.nav__t', li);
    t.addEventListener('click', function () { clearTimeout(timer); li.classList.contains('is-open') && !li.dataset.hov ? close() : open(li); delete li.dataset.hov; });
    li.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(function () { li.dataset.hov = '1'; open(li); }, hdr.classList.contains('is-open') ? 60 : 130); });
    li.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(function () { delete li.dataset.hov; close(); }, 260); });
    li.addEventListener('focusout', function (e) { if (e.relatedTarget && !li.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var o = $('[data-mega].is-open'); if (o) { $('.nav__t', o).focus(); close(); }
    if (drawer && !drawer.hidden) shut();
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.hdr')) close(); });

  // ---------- phone drawer ----------
  var drawer = $('#drawer'), burger = $('.burger');
  function shut() { drawer.hidden = true; burger.setAttribute('aria-expanded', 'false'); root.style.overflow = ''; burger.focus({ preventScroll: true }); }
  if (drawer && burger) {
    burger.addEventListener('click', function () { drawer.hidden = false; burger.setAttribute('aria-expanded', 'true'); root.style.overflow = 'hidden'; drawer.scrollTop = 0; $('.drawer__x', drawer).focus({ preventScroll: true }); });
    $('.drawer__x', drawer).addEventListener('click', shut);
    drawer.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) root.style.overflow = ''; });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = $$('a, button, summary', drawer).filter(function (n) { return n.offsetParent !== null; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    wide.addEventListener('change', function () { if (wide.matches && !drawer.hidden) { drawer.hidden = true; root.style.overflow = ''; burger.setAttribute('aria-expanded', 'false'); } });
  }

  // ---------- opening hours, in store time ----------
  (function () {
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).reduce(function (o, p) { o[p.type] = p.value; return o; }, {});
    } catch (e) { return; }
    var names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    var HOL = { '12-24': ['10:00', '18:00'], '12-25': null, '12-31': ['10:00', '21:00'], '01-01': ['12:00', '20:00'] };
    var md = parts.month + '-' + parts.day;
    var h = md in HOL ? HOL[md] : HOURS[parts.weekday];
    var min = function (s) { return +s.slice(0, 2) * 60 + +s.slice(3); };
    var lab = function (s) { var H = +s.slice(0, 2); return (H % 12 || 12) + (s.slice(3) === '00' ? '' : ':' + s.slice(3)) + (H >= 12 ? ' PM' : ' AM'); };
    var now = +parts.hour * 60 + +parts.minute, t;
    if (!h) t = 'Closed for Christmas Day';
    else if (now < min(h[0])) t = 'Opens today at ' + lab(h[0]);
    else if (now < min(h[1])) t = 'Open today until ' + lab(h[1]);
    else t = md === '12-24' ? 'Closed until December 26' : md === '12-31' ? 'Opens tomorrow at 12 PM' : 'Opens tomorrow at ' + lab(HOURS[names[(names.indexOf(parts.weekday) + 1) % 7]][0]);
    $$('[data-today]').forEach(function (n) { n.textContent = t; });
    $$('tr[data-day="' + parts.weekday + '"]').forEach(function (n) { n.classList.add('is-today'); });
  })();

  // ---------- video: after load, only near the screen, never with reduced motion or data saving ----------
  function run(v) { var p = v.play(); if (p && p.catch) p.catch(function () { /* autoplay refused: the poster stays */ }); }
  function videos() {
    if (still.matches || save) return;
    var lazy = $$('video[data-src]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; run(v); } else if (v.src) v.pause();
        });
      }, { rootMargin: '300px 0px' });
      lazy.forEach(function (v) { io.observe(v); });
    }
    // The island clip has a see-through background. A browser that paints that background black keeps the still picture.
    var isl = $('video[data-alpha]');
    if (!isl) return;
    if (!isl.canPlayType('video/webm; codecs="vp9"')) return;
    isl.addEventListener('loadeddata', function () {
      try {
        var c = document.createElement('canvas'); c.width = c.height = 8;
        var x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(isl, 0, 0, 24, 24, 0, 0, 8, 8);
        if (x.getImageData(2, 2, 1, 1).data[3] > 20) { isl.removeAttribute('src'); isl.load(); return; }
      } catch (e) { isl.removeAttribute('src'); return; }
      run(isl);
      isl.addEventListener('playing', function () { isl.parentNode.classList.add('is-live'); }, { once: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? run(isl) : isl.pause(); }).observe(isl.parentNode);
    }, { once: true });
    isl.src = innerWidth * (window.devicePixelRatio || 1) > 1400 || innerWidth > 820 ? isl.dataset.alpha : isl.dataset.alphaS || isl.dataset.alpha;
    isl.preload = 'auto';
  }
  if (document.readyState === 'complete') setTimeout(videos, 60); else addEventListener('load', function () { setTimeout(videos, 60); });

  // ---------- scroll work: parallax, progress, pinned timeline, reveals ----------
  var hero = $('[data-hero]'), prog = $$('[data-prog]'), par = $$('[data-par]'), rv = $$('.rv'), tl = $('[data-tl]');
  var track = tl && $('[data-track]', tl), len = 0, vh = innerHeight, mx = 0, tx = 0, ticking = false, moved = false;
  function measure() {
    vh = innerHeight;
    if (!tl) return;
    var pin = wide.matches && !still.matches && vh >= 560;
    tl.classList.toggle('is-pinned', pin);
    if (pin) { track.style.transform = 'none'; len = Math.max(0, track.scrollWidth - root.clientWidth); tl.style.setProperty('--len', len + 'px'); } else { len = 0; tl.style.setProperty('--len', '0px'); track.style.transform = ''; }
  }
  function frame() {
    ticking = false;
    var y = scrollY, i, r, p;
    hdr.classList.toggle('is-stuck', y > 24);
    // reveals: the hidden start state is only given to something still below the screen while the visitor is scrolling
    for (i = rv.length - 1; i >= 0; i--) {
      r = rv[i].getBoundingClientRect();
      if (rv[i].classList.contains('is-wait')) { if (r.top < vh * 0.93) { rv[i].classList.remove('is-wait'); rv.splice(i, 1); } } else if (r.top < vh) { rv.splice(i, 1); } else if (moved && !still.matches && r.top < vh * 2.2) rv[i].classList.add('is-wait');
    }
    if (still.matches) return;
    if (hero && y < hero.offsetHeight + 200) hero.style.setProperty('--s', clamp(y / hero.offsetHeight, 0, 1).toFixed(4));
    for (i = 0; i < prog.length; i++) {
      r = prog[i].getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      prog[i].style.setProperty('--p', clamp((vh * 0.95 - r.top) / (Math.min(r.height, vh * 1.2) * 0.92), 0, 1).toFixed(4));
    }
    for (i = 0; i < par.length; i++) {
      r = par[i].parentNode.getBoundingClientRect();
      if (r.bottom < -400 || r.top > vh + 400) continue;
      par[i].style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * +par[i].dataset.par).toFixed(1) + 'px');
    }
    if (tl && len) {
      r = tl.getBoundingClientRect(); p = clamp(-r.top / len, 0, 1);
      track.style.transform = 'translate3d(' + (-p * len).toFixed(1) + 'px,0,0)'; tl.style.setProperty('--p', p.toFixed(4));
    }
  }
  function ask() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', function () { moved = true; ask(); }, { passive: true });
  addEventListener('resize', function () { measure(); ask(); });
  addEventListener('load', function () { measure(); ask(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); ask(); });
  measure(); ask();
  if (track) track.addEventListener('scroll', function () { if (!len) tl.style.setProperty('--p', clamp(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth), 0, 1).toFixed(3)); }, { passive: true });

  // pointer depth in the hero
  if (hero && fine.matches && !still.matches) {
    var go = false;
    var ease = function () { mx += (tx - mx) * 0.07; hero.style.setProperty('--mx', mx.toFixed(3)); if (Math.abs(tx - mx) > 0.004) requestAnimationFrame(ease); else go = false; };
    hero.addEventListener('pointermove', function (e) { tx = (e.clientX / innerWidth - 0.5) * 2; if (!go) { go = true; requestAnimationFrame(ease); } }, { passive: true });
  }
  // a light that follows the pointer over the sea glass
  if (fine.matches) $$('.glass').forEach(function (g) {
    g.addEventListener('pointermove', function (e) { var r = g.getBoundingClientRect(); g.style.setProperty('--gx', (e.clientX - r.left).toFixed(0) + 'px'); g.style.setProperty('--gy', (e.clientY - r.top).toFixed(0) + 'px'); }, { passive: true });
  });

  // ---------- live menu: the store's own embed, loaded when it is close ----------
  var em = $('[data-embed]');
  if (em) {
    var load = function () {
      if (em.dataset.on) return; em.dataset.on = '1';
      var s = document.createElement('script'); s.async = true; s.id = 'dutchie--embed__script'; s.src = em.dataset.embed;
      new MutationObserver(function (_, o) { if ($('iframe', em)) { em.classList.add('is-on'); o.disconnect(); } }).observe(em, { childList: true, subtree: true });
      em.appendChild(s);
    };
    if ('IntersectionObserver' in window && location.hash !== '#menu') new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); load(); } }, { rootMargin: '700px 0px' }).observe(em); else load();
  }

  // ---------- forms are not connected in this preview ----------
  $$('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); var m = $('.form__m', f); m.textContent = 'This is a design preview, so nothing was sent. Call 617-370-0022 or email info@surfsupcannabis.com.'; m.hidden = false; });
  });
})();
