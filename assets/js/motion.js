/* Scroll-driven motion: Apple-style reveals, parallax and scroll-linked scaling.
   Everything is transform/opacity only, runs in one requestAnimationFrame loop,
   and is skipped entirely when the visitor prefers reduced motion. */
(function () {
  "use strict";
  if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement;
  root.classList.add("motion");

  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  var small = function () { return window.innerWidth < 760; };

  // ---- scroll progress bar ----
  var bar = document.createElement("div");
  bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  // ---- intro on load ----
  $all(".hero__text > *, .case__head .eyebrow, .case__title, .case__lead, .specs").forEach(function (el, i) {
    el.classList.add("intro"); el.style.setProperty("--i", i);
  });
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("ready"); }); });
  setTimeout(function () { root.classList.add("settled"); }, 1800);

  // ---- staggered reveals ----
  var revealSel = ".display, .lead, .sec-head, .about__text p, .highlights li, .langs li, .contact__body > p, .contact__list li, .case__body > *, .kpis__grid > div, .cmp__head";
  $all(revealSel).forEach(function (el) { if (!el.classList.contains("reveal")) el.classList.add("rv"); });
  // stagger siblings (existing .reveal items from main.js too)
  $all(".rv, .reveal").forEach(function (el) {
    var p = el.parentElement, sib = p ? $all(":scope > .rv, :scope > .reveal", p) : [el];
    var k = Math.min(sib.indexOf(el), 6);
    el.style.transitionDelay = (k * 80) + "ms";
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    $all(".rv, .sec-line").forEach(function (el) { io.observe(el); });
  } else {
    $all(".rv, .sec-line").forEach(function (el) { el.classList.add("in"); });
  }

  // ---- scroll-linked effects ----
  var heroText = document.querySelector(".hero__text"),
      heroImg = document.querySelector(".hero__img"),
      heroBlock = document.querySelector(".hero .block--back"),
      heroCap = document.querySelector(".hero__caption");
  var linked = [];
  function link(sel, fn) { $all(sel).forEach(function (el) { linked.push({ el: el, fn: fn }); }); }

  // Card images settle from a slight zoom as they travel into view.
  link(".card__media", function (el, p) {
    el.style.setProperty("--s", (1.08 - 0.08 * ease(clamp(p * 2.2))).toFixed(4));
  });
  // Case-study cover on project pages.
  link(".case__cover img", function (el, p) {
    var t = ease(clamp(p * 2));
    el.style.transform = "scale(" + (1.05 - 0.05 * t).toFixed(4) + ")";
  });
  // About photo drifts inside its frame.
  link(".about__frame img", function (el, p) {
    var m = small() ? 4 : 8;
    el.style.transform = "translate3d(0," + ((0.5 - p) * m * 2).toFixed(2) + "%,0) scale(1.14)";
  });
  // Gallery figures rise at slightly different speeds.
  link(".fig", function (el, p) {
    if (small()) { el.style.translate = ""; return; }
    var i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.translate = "0 " + ((0.5 - p) * (i % 2 ? 50 : 24)).toFixed(1) + "px";
  });
  // Contact headline scales up as the section arrives, like a product reveal.
  link(".contact__title", function (el, p) {
    var t = ease(clamp((p - 0.05) * 2.4));
    el.style.transform = "scale(" + (0.82 + 0.18 * t).toFixed(4) + ")";
    el.style.opacity = (0.15 + 0.85 * t).toFixed(3);
  });
  // Section titles: a soft horizontal drift.
  link(".display", function (el, p) {
    if (small()) { el.style.translate = ""; return; }
    el.style.translate = ((0.5 - p) * 40).toFixed(1) + "px 0";
  });

  var ticking = false;
  function frame() {
    ticking = false;
    var vh = window.innerHeight, y = window.scrollY || window.pageYOffset;
    var docH = document.documentElement.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (docH > 0 ? clamp(y / docH) : 0).toFixed(4) + ")";

    if (heroText && y < vh * 1.3) {
      var k = small() ? 0.5 : 1, f = clamp(y / (vh * 0.85));
      heroText.style.transform = "translate3d(0," + (y * 0.16 * k).toFixed(1) + "px,0)";
      heroText.style.opacity = (1 - f * 0.9).toFixed(3);
      if (heroImg) heroImg.style.transform = "translate3d(0," + (-y * 0.08 * k).toFixed(1) + "px,0) scale(" + (1 - f * 0.06).toFixed(4) + ")";
      if (heroBlock) heroBlock.style.transform = "translate3d(0," + (y * 0.16 * k).toFixed(1) + "px,0)";
      if (heroCap) heroCap.style.transform = "translate3d(" + (-y * 0.05 * k).toFixed(1) + "px," + (-y * 0.18 * k).toFixed(1) + "px,0)";
    }
    for (var i = 0; i < linked.length; i++) {
      var it = linked[i], r = it.el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      it.fn(it.el, clamp((vh - r.top) / (vh + r.height)), r, vh);
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  window.addEventListener("load", req);
  frame();
})();
