/* ============================================================
   Nitheshprawin P — portfolio
   Scroll reveals, count-ups, spine progress, nav state.
   Loaded with defer; requires the inline `js` class set in <head>.
   ============================================================ */

(function () {
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Tween every number in a metric's leading text node (handles ranges like "38% → 57%") */
  function countUp(el) {
    var node = el.firstChild;
    if (!node || node.nodeType !== 3 || !/\d/.test(node.nodeValue) || el.getAttribute('data-counted')) return;
    el.setAttribute('data-counted', '1');
    var raw = node.nodeValue;
    var start = performance.now();
    var dur = 900;
    function frame(t) {
      var p = Math.min(1, (t - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      node.nodeValue = raw.replace(/\d+(?:[.,]\d+)?/g, function (m) {
        var v = parseFloat(m.replace(/,/g, '')) * e;
        var dec = m.indexOf('.') !== -1 ? 1 : 0;
        var s = v.toFixed(dec);
        return m.indexOf(',') !== -1 ? Number(s).toLocaleString('en-IN') : s;
      });
      if (p < 1) requestAnimationFrame(frame);
      else node.nodeValue = raw;
    }
    requestAnimationFrame(frame);
  }

  function onReveal(el) {
    el.setAttribute('data-in', '');
    if (reduceMotion) return;
    var metrics = el.querySelectorAll('.timeline-metric-item');
    for (var i = 0; i < metrics.length; i++) {
      (function (m, idx) {
        setTimeout(function () { countUp(m); }, 420 + idx * 100);
      })(metrics[i], i);
    }
  }

  var els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.setAttribute('data-in', ''); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        onReveal(en.target);
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });

  /* Spine rail follows scroll progress through the timeline */
  var timeline = document.querySelector('#experience .timeline');

  function updateSpine() {
    if (!timeline || reduceMotion) return;
    var r = timeline.getBoundingClientRect();
    var line = window.innerHeight * 0.8;
    var p = (line - r.top) / Math.max(r.height, 1);
    timeline.style.setProperty('--spine', Math.max(0, Math.min(1, p)).toFixed(3));
  }

  /* Nav depth + spine, rAF-throttled */
  var nav = document.querySelector('.site-nav');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (nav) {
        if (y > 6) nav.setAttribute('data-scrolled', '');
        else nav.removeAttribute('data-scrolled');
      }
      updateSpine();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
