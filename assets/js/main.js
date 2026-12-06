/* Renders the portfolio from window.PORTFOLIO (assets/js/data.js).
   You normally don't need to edit this file. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  if (!D) return;

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function has(x) { return x && (!Array.isArray(x) || x.length); }
  function chips(list, cls) {
    return has(list) ? '<ul class="' + (cls || "chips chips--sm") + '">' +
      list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "";
  }

  // ---------- shared bindings ----------
  var P = D.profile;
  var bind = { name: P.name, shortName: P.shortName, initials: P.initials, role: P.role, tagline: P.tagline, year: String(new Date().getFullYear()) };
  $all("[data-bind]").forEach(function (el) {
    var k = el.getAttribute("data-bind");
    if (bind[k] != null) el.textContent = bind[k];
  });

  // ---------- nav ----------
  var toggle = $(".nav__toggle"), links = $(".nav__links");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("menu-open", !open);
    });
    $all("a", links).forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }
  var nav = $(".nav");
  function onScroll() { if (nav) nav.classList.toggle("nav--scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---------- renderers (home) ----------
  var R = {
    highlights: function () {
      return P.highlights.map(function (h) {
        return '<li><span class="hl__value">' + esc(h.value) + '</span><span class="hl__label">' + esc(h.label) + "</span></li>";
      }).join("");
    },
    about: function () { return P.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""); },
    interests: function () { return P.interests.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""); },
    skills: function () {
      return D.skills.map(function (g, i) {
        return '<div class="skill"><p class="skill__num mono">' + pad(i + 1) + '</p><h3 class="skill__area">' + esc(g.area) +
          '</h3><ul class="skill__list">' + g.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
      }).join("");
    },
    projects: function () {
      return D.projects.map(function (p, i) {
        var url = "project.html?p=" + encodeURIComponent(p.id);
        var feature = p.size === "feature";
        var kpis = feature && has(p.kpis) ? '<dl class="card__kpis">' + p.kpis.slice(0, 3).map(function (k) {
          return "<div><dt>" + esc(k.value) + "</dt><dd>" + esc(k.label) + "</dd></div>";
        }).join("") + "</dl>" : "";
        return '<article class="card card--' + esc(p.size || "normal") + '">' +
          '<a class="card__media' + (p.coverFit === "contain" ? " fit-contain" : "") + '" href="' + url + '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(p.cover) + '" alt="" loading="lazy">' +
            '<span class="card__index mono">' + pad(i + 1) + "</span></a>" +
          '<div class="card__body">' +
            '<p class="card__kicker mono">' + esc(p.kicker) + "</p>" +
            '<h3 class="card__title"><a href="' + url + '">' + esc(p.title) + "</a></h3>" +
            '<p class="card__summary">' + esc(p.summary) + "</p>" + kpis +
            chips(p.tools.slice(0, feature ? 6 : 4)) +
            '<a class="card__link" href="' + url + '">View project <span aria-hidden="true">→</span></a>' +
          "</div></article>";
      }).join("");
    },
    softSkills: function () { return (D.softSkills || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""); },
    languages: function () {
      return (D.languages || []).map(function (l) { return '<li><span>' + esc(l.name) + '</span><span class="mono">' + esc(l.level) + "</span></li>"; }).join("");
    },
    otherWork: function () {
      return (D.otherWork || []).map(function (w) {
        return '<div class="other__item"><p class="mono">' + esc(w.meta) + "</p><h3>" + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></div>";
      }).join("");
    },
    education: function () { return timeline(D.education); },
    experience: function () { return timeline(D.experience); },
    contact: function () {
      var C = D.contact, out = [];
      if (C.email) out.push(item("Email", '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>"));
      if (C.linkedin) out.push(item("LinkedIn", '<a href="' + esc(C.linkedin) + '" target="_blank" rel="noopener">' + esc(C.linkedinLabel || C.linkedin) + " ↗</a>"));
      if (C.phone) out.push(item("Phone", '<a href="tel:' + esc(C.phone.replace(/[^+\d]/g, "")) + '">' + esc(C.phone) + "</a>"));
      if (P.location) out.push(item("Based in", esc(P.location)));
      if (C.cv) out.push(item("CV", '<a href="' + esc(C.cv) + '" download>Download PDF ↓</a>'));
      return out.join("");
      function item(k, v) { return '<li><span class="mono">' + k + "</span>" + v + "</li>"; }
    }
  };
  function timeline(list) {
    return (list || []).map(function (e) {
      return '<li class="tl"><p class="tl__period mono">' + esc(e.period || "") + "</p><div><h3>" + esc(e.title) +
        '</h3><p class="tl__place">' + esc(e.place) + "</p>" + (e.text ? '<p class="tl__text">' + esc(e.text) + "</p>" : "") + "</div></li>";
    }).join("");
  }

  $all("[data-list]").forEach(function (el) {
    var k = el.getAttribute("data-list");
    if (R[k]) el.innerHTML = R[k]();
  });

  var photoSlot = $('[data-slot="photo"]');
  if (photoSlot) {
    photoSlot.innerHTML = P.photo
      ? '<img src="' + esc(P.photo) + '" alt="Portrait of ' + esc(P.name) + '">'
      : '<div class="monogram" aria-hidden="true"><span>' + esc(P.initials) + "</span><small class=\"mono\">" + esc(P.role) + "</small></div>";
  }

  // ---------- project page ----------
  var caseEl = $("#case");
  if (caseEl) {
    var id = new URLSearchParams(location.search).get("p");
    var idx = 0;
    D.projects.forEach(function (p, i) { if (p.id === id) idx = i; });
    var p = D.projects[idx];
    document.title = p.title + " · " + P.name;
    var meta = $('meta[name="description"]'); if (meta) meta.setAttribute("content", p.summary);

    var specs = [
      ["Context", p.context], ["Team", p.team], ["Sectors", (p.sectors || []).join(" · ")], ["Tools", (p.tools || []).join(" · ")]
    ].filter(function (r) { return r[1]; }).map(function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>";
    }).join("");

    var blocks = [];
    if (p.objective) blocks.push(block("Objective", "<p>" + esc(p.objective) + "</p>"));
    if (p.role) blocks.push(block("My role", "<p>" + esc(p.role) + "</p>"));
    if (has(p.method)) blocks.push(block("Method & tools", '<ol class="steps">' + p.method.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ol>"));

    var kpis = has(p.kpis) ? '<section class="kpis"><div class="wrap"><p class="label label--dark">Key results</p><dl class="kpis__grid">' +
      p.kpis.map(function (k) { return "<div><dt>" + esc(k.value) + "</dt><dd>" + esc(k.label) + "</dd></div>"; }).join("") + "</dl></div></section>" : "";

    var results = has(p.results) ? block("Results", "<ul class=\"bullets\">" + p.results.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      (p.next ? '<p class="note">' + esc(p.next) + "</p>" : "")) : "";

    var chart = p.chart ? renderChart(p.chart) : "";

    var gallery = has(p.gallery) ? '<section class="gallery wrap"><p class="label">Figures</p><div class="gallery__grid">' +
      p.gallery.map(function (g, i) {
        return '<figure class="fig"><button class="fig__btn" data-src="' + esc(g.src) + '" data-cap="' + esc(g.caption) + '" aria-label="Enlarge figure ' + (i + 1) + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"></button>' +
          '<figcaption><span class="mono">Fig. ' + pad(i + 1) + "</span> " + esc(g.caption) + "</figcaption></figure>";
      }).join("") + "</div></section>" : "";

    var prev = D.projects[(idx - 1 + D.projects.length) % D.projects.length];
    var next = D.projects[(idx + 1) % D.projects.length];

    caseEl.innerHTML =
      '<header class="case__head wrap">' +
        '<a class="back mono" href="index.html#projects">← All projects</a>' +
        '<div class="case__headgrid"><div>' +
          '<p class="eyebrow"><span class="rule"></span>Project ' + pad(idx + 1) + " · " + esc(p.kicker) + "</p>" +
          '<h1 class="case__title">' + esc(p.title) + "</h1>" +
          '<p class="case__lead">' + esc(p.summary) + "</p></div>" +
          '<dl class="specs">' + specs + "</dl></div></header>" +
      '<figure class="case__cover wrap' + (p.coverFit === "contain" ? " fit-contain" : "") + '"><div class="block block--back" aria-hidden="true"></div>' +
        '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '"></figure>' +
      '<div class="case__body wrap">' + blocks.join("") + "</div>" +
      kpis +
      '<div class="case__body wrap">' + results + "</div>" +
      chart + gallery +
      '<nav class="pager wrap" aria-label="More projects">' +
        '<a href="project.html?p=' + encodeURIComponent(prev.id) + '"><span class="mono">← Previous</span>' + esc(prev.title) + "</a>" +
        '<a href="project.html?p=' + encodeURIComponent(next.id) + '"><span class="mono">Next →</span>' + esc(next.title) + "</a></nav>";

    // lightbox
    var lb = $(".lightbox");
    $all(".fig__btn").forEach(function (b) {
      b.addEventListener("click", function () {
        $("img", lb).src = b.getAttribute("data-src");
        $("img", lb).alt = b.getAttribute("data-cap");
        $("figcaption", lb).textContent = b.getAttribute("data-cap");
        lb.hidden = false; document.body.style.overflow = "hidden"; $(".lightbox__close", lb).focus();
      });
    });
    function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  function block(title, html) {
    return '<section class="cblock"><h2 class="cblock__title">' + esc(title) + '</h2><div class="cblock__content">' + html + "</div></section>";
  }

  function renderChart(c) {
    var rows = c.rows.map(function (r) {
      var max = Math.max(r.a, r.b) || 1;
      var unit = r.unit ? " " + esc(r.unit) : "";
      return '<div class="cmp__row"><p class="cmp__label">' + esc(r.label) + "</p>" +
        '<div class="cmp__bars">' +
          '<div class="cmp__bar cmp__bar--a" style="--w:' + (r.a / max * 100).toFixed(1) + '%"><span>' + r.a + unit + "</span></div>" +
          '<div class="cmp__bar cmp__bar--b" style="--w:' + (r.b / max * 100).toFixed(1) + '%"><span>' + r.b + unit + "</span></div>" +
        "</div></div>";
    }).join("");
    return '<section class="cmp wrap"><div class="cmp__head"><div><p class="label">Data</p><h2 class="cmp__title">' + esc(c.title) + "</h2></div>" +
      '<ul class="cmp__legend"><li class="a">' + esc(c.legend[0]) + '</li><li class="b">' + esc(c.legend[1]) + "</li></ul></div>" +
      rows + (c.note ? '<p class="cmp__note">' + esc(c.note) + "</p>" : "") + "</section>";
  }

  // ---------- reveal on scroll ----------
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $all(".card, .skill, .tl, .cblock, .fig, .cmp__row, .other__item").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
