/* =============================================================
   TEMPLATE ENGINE
   Injects the shared header / footer / overlays into every page,
   renders content from data.js, and runs all motion.
   ============================================================= */
(function () {
  "use strict";

  var S = window.SITE || {};
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function param(name) { return new URLSearchParams(location.search).get(name); }
  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  function currentPage() {
    var p = location.pathname.split("/").pop();
    if (!p) return "index.html";
    /* tolerate Vercel "cleanUrls" (/about) as well as /about.html */
    return p.indexOf(".") > -1 ? p : p + ".html";
  }

  /* ---------- icons ---------- */
  var I = {
    arrow:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUR:  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    check:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 21V9h4a2 2 0 0 1 2 2v10M9 7h2M9 11h2M9 15h2"/></svg>',
    chart:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-5 3 3 5-7"/></svg>',
    bolt:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
    grid:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    flow:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h4a2 2 0 0 1 2 2v8M6 9v4a2 2 0 0 0 2 2h4"/></svg>',
    chain:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    target:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/></svg>',
    layers:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    handover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M12 15V3m0 0L8 7m4-4 4 4"/></svg>',
    play:     '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.53.85l10.6-6.8a1 1 0 0 0 0-1.7L9.53 4.35A1 1 0 0 0 8 5.2Z"/></svg>',
    doc:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5M9 13h6M9 17h4"/></svg>',
    star:     '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.2 6.6.9-4.8 4.7 1.2 6.7L12 17.3 6.1 20.5l1.2-6.7L2.5 9.1l6.6-.9L12 2Z"/></svg>',
    mail:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 7 9 6 9-6"/></svg>',
    phone:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.3 8.4h3.3V21H3.3V8.4Zm5.6 0h3.16v1.72h.05c.44-.8 1.52-1.65 3.12-1.65 3.34 0 3.96 2.12 3.96 5.03V21h-3.3v-6c0-1.43-.03-3.28-2-3.28-2 0-2.3 1.56-2.3 3.17V21H8.9V8.4Z"/></svg>',
    youtube:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.8-.48-5.6a2.9 2.9 0 0 0-2.05-2.06C18.66 3.85 12 3.85 12 3.85s-6.66 0-8.47.49A2.9 2.9 0 0 0 1.48 6.4C1 8.2 1 12 1 12s0 3.8.48 5.6a2.9 2.9 0 0 0 2.05 2.06c1.81.49 8.47.49 8.47.49s6.66 0 8.47-.49a2.9 2.9 0 0 0 2.05-2.06C23 15.8 23 12 23 12ZM9.8 15.4V8.6l5.9 3.4-5.9 3.4Z"/></svg>',
    x:        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z"/></svg>',
    copy:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    link:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>'
  };
  /* icon sizing wrapper */
  function icon(name, size) {
    var svg = I[name] || I.grid;
    if (size) svg = svg.replace("<svg", '<svg width="' + size + '" height="' + size + '"');
    return svg;
  }

  /* =============================================================
     CHROME — header, drawer, footer, overlays
     ============================================================= */
  function buildChrome() {
    var page = currentPage();

    /* loader */
    if (!REDUCED) {
      document.body.appendChild(el(
        '<div class="loader" id="loader"><div class="loader__inner">' +
        '<div class="loader__name"><span>' + esc(S.name || "") + '</span></div>' +
        '<div class="loader__bar"><i></i></div>' +
        '</div></div>'
      ));
    }

    /* transition curtain */
    document.body.appendChild(el(
      '<div class="transition is-in" id="transition"><div class="transition__mark">' + esc(S.shortName || "") + '</div></div>'
    ));

    /* scroll progress + cursor */
    document.body.appendChild(el('<div class="progress" id="progress"></div>'));
    if (!REDUCED) document.body.appendChild(el('<div class="cursor" id="cursor"></div>'));

    /* header */
    var navLinks = (S.nav || []).map(function (n) {
      var link = '<a href="' + n.href + '"' + (n.href === page ? ' class="is-active"' : "") + '>' + esc(n.label) + "</a>";
      if (!n.mega) return link;
      var byS = {}; (S.cases || []).forEach(function (c) { byS[c.slug] = c; });
      var cols = (S.projectGroups || []).map(function (g) {
        return '<div class="mega__col"><a class="mega__head" href="projects.html#' + esc(g.id) + '">' +
          esc(g.title.split(":")[0].split(" (")[0]) + " <b>" + g.slugs.length + "</b></a><ul>" +
          g.slugs.filter(function (x) { return byS[x]; }).map(function (x) {
            return '<li><a href="case.html?id=' + encodeURIComponent(x) + '">' + esc(byS[x].title.split(":")[0]) + "</a></li>";
          }).join("") + "</ul></div>";
      }).join("");
      return '<div class="nav__mega">' +
        '<a href="' + n.href + '"' + (n.href === page ? ' class="is-active"' : "") + ' aria-haspopup="true">' + esc(n.label) +
        ' <svg class="nav__caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></a>' +
        '<div class="mega"><div class="mega__inner">' +
          '<div class="mega__top"><span>All ' + (S.cases || []).length + ' projects, by group</span><a href="projects.html">Open the full list ' + I.arrow + "</a></div>" +
          '<div class="mega__grid">' + cols + "</div>" +
        "</div></div></div>";
    }).join("");

    var header = el(
      '<header class="header" id="header"><div class="header__inner">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand__mark">' + esc(S.initials || "PC") + "</span>" +
          '<span class="brand__name">' + esc(S.name || "") +
            "<small>Developer &amp; Automation</small>" +
          "</span>" +
        "</a>" +
        '<nav class="nav">' + navLinks + "</nav>" +
        '<div class="header__cta">' +
          '<a class="btn btn--sm" href="contact.html"><span>Book a consultation</span>' + I.arrow + "</a>" +
          '<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>' +
        "</div>" +
      "</div></header>"
    );
    document.body.insertBefore(header, document.body.firstChild);

    /* drawer */
    var drawerLinks = (S.nav || []).map(function (n, i) {
      return '<a href="' + n.href + '" style="transition-delay:' + (90 + i * 55) + 'ms">' + esc(n.label) + "</a>";
    }).join("");
    document.body.insertBefore(el(
      '<div class="drawer" id="drawer">' +
        '<nav class="drawer__nav">' + drawerLinks + "</nav>" +
        '<div class="drawer__foot">' +
          '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" +
          '<a href="' + esc(S.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' +
          '<a href="' + esc(S.youtube) + '" target="_blank" rel="noopener">YouTube</a>' +
        "</div>" +
      "</div>"
    ), header.nextSibling);

    /* footer */
    var navList = (S.nav || []).map(function (n) {
      return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>";
    }).join("");

    document.body.appendChild(el(
      '<footer class="footer"><div class="wrap">' +
        '<div class="footer__grid">' +
          "<div>" +
            '<div class="eyebrow">Contact</div>' +
            '<p class="footer__lead">I\'ll be glad to collaborate with you</p>' +
            '<a class="footer__mail" href="mailto:' + esc(S.email) + '">' + icon("mail", 16) + esc(S.email) + "</a>" +
            '<div style="margin-top:26px"><a class="btn btn--sm" href="contact.html"><span>Book a consultation</span>' + I.arrow + "</a></div>" +
          "</div>" +
          "<div><h4>Navigation</h4><ul class=\"footer__list\">" + navList + "</ul></div>" +
          "<div><h4>Other pages</h4><ul class=\"footer__list\">" +
            '<li><a href="projects.html">All projects</a></li>' +
            '<li><a href="cases.html">Case studies</a></li>' +
            '<li><a href="answers.html">AI &amp; automation</a></li>' +
            '<li><a href="news.html">Knowledge Center</a></li>' +
            '<li><a href="' + esc(S.resume) + '" target="_blank" rel="noopener">Résumé (PDF)</a></li>' +
          "</ul></div>" +
          "<div><h4>Social</h4><ul class=\"footer__list\">" +
            '<li><a href="' + esc(S.linkedin) + '" target="_blank" rel="noopener">LinkedIn ' + I.arrowUR + "</a></li>" +
            '<li><a href="' + esc(S.youtube) + '" target="_blank" rel="noopener">YouTube ' + I.arrowUR + "</a></li>" +
            '<li><a href="mailto:' + esc(S.email) + '">Email ' + I.arrowUR + "</a></li>" +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__bar">' +
          "<span>© " + new Date().getFullYear() + " " + esc(S.name) + "</span>" +
          "<span>" + esc(S.location) + "</span>" +
        "</div>" +
      "</div></footer>"
    ));
  }

  /* =============================================================
     RENDERERS
     ============================================================= */

  function renderMarquee(host, items) {
    if (!host || !items) return;
    var row = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    host.innerHTML = '<div class="marquee__track">' + row + row + "</div>";
  }

  function renderStats(host) {
    if (!host) return;
    host.className = "stats";
    host.innerHTML = (S.stats || []).map(function (s) {
      return '<div class="stat"><div class="stat__num" data-count="' + s.value + '" data-suffix="' + esc(s.suffix || "") + '">0</div>' +
             '<div class="stat__label">' + esc(s.label) + "</div></div>";
    }).join("");
  }

  function renderBenefits(host) {
    if (!host) return;
    host.innerHTML = (S.benefits || []).map(function (b, i) {
      return '<article class="card" data-reveal style="--d:' + i * 80 + 'ms">' +
        '<div class="card__icon">' + icon(b.icon) + "</div>" +
        "<h3>" + esc(b.title) + "</h3><p>" + esc(b.text) + "</p></article>";
    }).join("");
  }

  function renderServices(host, limit) {
    if (!host) return;
    var list = (S.services || []).slice(0, limit || 99);
    host.innerHTML = list.map(function (sv, i) {
      return '<article class="card svc" data-reveal style="--d:' + i * 70 + 'ms">' +
        '<span class="svc__num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div class="card__icon">' + icon(sv.icon) + "</div>" +
        '<div class="svc__top"><h3>' + esc(sv.title) + "</h3></div>" +
        "<p>" + esc(sv.summary) + "</p>" +
        '<ul class="svc__points">' + sv.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        "</article>";
    }).join("");
  }

  function renderProcess(host) {
    if (!host) return;
    host.innerHTML = (S.process || []).map(function (p, i) {
      return '<article class="step" data-reveal style="--d:' + i * 80 + 'ms">' +
        '<div class="step__n">' + esc(p.n) + "</div><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p>" +
        '<div class="step__line"></div></article>';
    }).join("");
  }

  var CASE_GLOW = {
    "Underwriting":         "rgba(252,91,52,.32)",
    "Operations":           "rgba(0,153,255,.28)",
    "AI & Automation":      "rgba(252,91,52,.34)",
    "Business Intelligence":"rgba(0,153,255,.3)",
    "Supply Chain":         "rgba(140,120,255,.28)",
    "Systems":              "rgba(0,200,150,.24)",
    "Analytics":            "rgba(255,180,60,.26)",
    "Integrations":         "rgba(0,153,255,.34)",
    "Web Development":      "rgba(0,200,150,.28)",
    "Apps & Games":         "rgba(140,120,255,.32)",
    "Video & Content":      "rgba(255,80,120,.28)",
    "Data Science":         "rgba(255,180,60,.3)"
  };
  var CASE_ICON = {
    "Underwriting": "building", "Operations": "flow", "AI & Automation": "bolt",
    "Business Intelligence": "grid", "Supply Chain": "chain", "Systems": "layers", "Analytics": "chart",
    "Integrations": "link", "Web Development": "layers", "Apps & Games": "target",
    "Video & Content": "play", "Data Science": "chart"
  };

  function isLive(l) { return /^live|^site|^app|^demo/i.test(l.label || ""); }

  var WALK = window.SITE_WALK || {};
  function walkImgs(slug) {
    var w = WALK[slug]; if (!w) return [];
    return w.steps.reduce(function (a, st) { return a.concat(st.imgs || []); }, []);
  }
  function coverImg(slug) { return walkImgs(slug)[0] || ""; }

  function caseCard(c, i) {
    return '<a class="case" href="case.html?id=' + encodeURIComponent(c.slug) + '" data-reveal style="--d:' + (i % 3) * 90 + 'ms" data-cat="' + esc(c.category) + '">' +
      '<div class="case__visual' + (coverImg(c.slug) ? " case__visual--img" : "") + '" style="--case-glow:' + (CASE_GLOW[c.category] || "rgba(252,91,52,.3)") + '">' +
        (coverImg(c.slug) ? '<img class="case__cover" src="' + esc(coverImg(c.slug)) + '" alt="" loading="lazy">' : "") +
        '<span class="case__tag">' + esc(c.category) + "</span>" +
        '<span class="case__year">' + esc(c.year) + "</span>" +
        ((c.links || []).some(isLive) ? '<span class="case__live"><i></i>Live</span>' : "") +
        '<span class="case__glyph">' + icon(CASE_ICON[c.category] || "grid") + "</span>" +
      "</div>" +
      '<div class="case__body">' +
        "<h3>" + esc(c.title) + "</h3><p>" + esc(c.tagline) + "</p>" +
        '<div class="case__foot">' +
          '<div class="case__tools">' + (c.tools || []).slice(0, 3).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
          '<span class="case__arrow">' + I.arrow + "</span>" +
        "</div>" +
      "</div></a>";
  }

  function renderCases(host, opts) {
    if (!host) return;
    opts = opts || {};
    var list = (S.cases || []).slice();
    if (opts.featured) list = list.filter(function (c) { return c.featured; });
    if (opts.limit) list = list.slice(0, opts.limit);
    host.innerHTML = list.map(caseCard).join("");
  }

  function postCard(p, i) {
    var isVideo = p.type === "video";
    var thumb = isVideo && p.youtubeId && p.youtubeId.indexOf("PASTE") !== 0
      ? '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(p.youtubeId) + '/hqdefault.jpg" alt="" loading="lazy">'
      : "";
    if (!thumb) {
      var cov = (p.related || []).map(coverImg).filter(Boolean)[0];
      if (cov) thumb = '<img src="' + esc(cov) + '" alt="" loading="lazy">';
    }
    var tags = (isVideo ? "video" : "article") + " " + (p.length === "short" ? "short" : "long");
    return '<a class="post" href="post.html?id=' + encodeURIComponent(p.slug) + '" data-reveal style="--d:' + (i % 3) * 90 + 'ms" data-tags="' + tags + '">' +
      '<div class="post__thumb">' + thumb +
        '<span class="post__kind post__kind--' + (isVideo ? "video" : "article") + '">' +
          (isVideo ? I.play : I.doc) + (isVideo ? "Video" : "Article") + "</span>" +
        '<span class="post__len">' + (p.length === "short" ? "Short" : "Long") + "</span>" +
        (isVideo ? '<span class="post__play">' + icon("play", 20) + "</span>"
                 : (thumb ? "" : '<span class="post__glyph">' + icon("doc") + "</span>")) +
      "</div>" +
      '<div class="post__body">' +
        '<div class="post__meta"><span>' + esc(p.category || "") + "</span><i></i><span>" + fmtDate(p.date) + "</span><i></i><span>" + esc(p.readTime || "") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.excerpt || "") + "</p>" +
        '<span class="post__more">' + (isVideo ? "Watch" : "Read") + " " + I.arrow + "</span>" +
      "</div></a>";
  }

  function sortedPosts() {
    return (S.posts || []).slice().sort(function (a, b) {
      return (b.date || "").localeCompare(a.date || "");
    });
  }

  function renderPosts(host, opts) {
    if (!host) return;
    opts = opts || {};
    var list = sortedPosts();
    if (opts.limit) list = list.slice(0, opts.limit);
    if (!list.length) {
      host.innerHTML = '<div class="empty" style="grid-column:1/-1"><h3>Nothing published here yet</h3>' +
        "<p>Add your first article or YouTube video in <code>assets/js/data.js</code> — see README.md.</p></div>";
      return;
    }
    host.innerHTML = list.map(postCard).join("");
  }

  function renderReviews(host) {
    if (!host) return;
    var list = S.reviews || [];
    host.innerHTML = list.map(function (r, i) {
      return '<article class="card review' + (r.placeholder ? " is-placeholder" : "") + '" data-reveal style="--d:' + i * 80 + 'ms">' +
        '<div class="review__stars">' + Array(5).join("x").split("x").map(function () { return icon("star"); }).join("") + "</div>" +
        "<p>" + esc(r.text) + "</p>" +
        '<div class="review__by"><strong>' + esc(r.author) + "</strong><span>" + esc(r.title) + "</span></div>" +
        "</article>";
    }).join("");
  }

  function renderFAQ(host) {
    if (!host) return;
    host.className = "acc";
    host.innerHTML = (S.faq || []).map(function (f, i) {
      return '<div class="acc__item" data-reveal style="--d:' + i * 55 + 'ms">' +
        '<button class="acc__q" aria-expanded="false"><span>' + esc(f.q) + '</span><span class="acc__icon"></span></button>' +
        '<div class="acc__a"><p>' + esc(f.a) + "</p></div></div>";
    }).join("");
  }

  function renderTimeline(host) {
    if (!host) return;
    host.className = "tl";
    host.innerHTML = (S.experience || []).map(function (e, i) {
      var groups = (e.groups || []).map(function (g) {
        return '<div class="tl__group">' +
          (g.label ? '<div class="tl__glabel">' + esc(g.label) + "</div>" : "") +
          '<ul class="tl__points">' + g.points.map(function (p) {
            return "<li>" + I.check + "<span>" + esc(p) + "</span></li>";
          }).join("") + "</ul></div>";
      }).join("");
      return '<article class="tl__item' + (e.current ? " is-current" : "") + '" data-reveal style="--d:' + i * 70 + 'ms">' +
        '<div class="tl__head"><h3 class="tl__role">' + esc(e.role) + '</h3><span class="tl__period">' + esc(e.period) + "</span></div>" +
        '<div class="tl__co">' + esc(e.company) + ' <span>— ' + esc(e.place) + "</span></div>" +
        '<p class="tl__summary">' + esc(e.summary) + "</p>" + groups +
        "</article>";
    }).join("");
  }

  function renderSkills(host) {
    if (!host) return;
    host.className = "skillset";
    host.innerHTML = (S.skillGroups || []).map(function (g, i) {
      return '<div class="skillset__group card" data-reveal style="--d:' + i * 70 + 'ms">' +
        "<h4>" + esc(g.label) + '</h4><div class="taglist">' +
        g.items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") +
        "</div></div>";
    }).join("");
  }

  function renderProjects(host) {
    if (!host) return;
    var bySlug = {};
    (S.cases || []).forEach(function (c) { bySlug[c.slug] = c; });
    var groups = S.projectGroups || [];
    var total = 0, live = 0;
    groups.forEach(function (g) {
      g.slugs.forEach(function (s) {
        var c = bySlug[s]; if (!c) return;
        total++; if ((c.links || []).some(isLive)) live++;
      });
    });
    var countEl = qs("#projects-count");
    if (countEl) countEl.textContent = total + " projects · " + live + " live · " + groups.length + " groups";

    var jump = qs("#projects-jump");
    if (jump) jump.innerHTML = groups.map(function (g) {
      return '<a class="filter" href="#' + esc(g.id) + '">' + esc(g.title.split(":")[0].split(" (")[0]) + " <b>" + g.slugs.length + "</b></a>";
    }).join("");

    var n = 0;
    host.innerHTML = groups.map(function (g) {
      var rows = g.slugs.map(function (s) {
        var c = bySlug[s]; if (!c) return "";
        n++;
        var shots = walkImgs(c.slug), cov = shots[0];
        var links = (c.links || []).map(function (l) {
          return '<a class="plink' + (isLive(l) ? " plink--live" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " " + I.arrowUR + "</a>";
        }).join("");
        return '<article class="prow" data-reveal>' +
          (cov ? '<a class="prow__thumb" href="case.html?id=' + encodeURIComponent(c.slug) + '#walkthrough"><img src="' + esc(cov) + '" alt="" loading="lazy"><span>' + shots.length + " screenshot" + (shots.length > 1 ? "s" : "") + "</span></a>"
               : '<div class="prow__n">' + String(n).padStart(2, "0") + "</div>") +
          '<div class="prow__main">' +
            '<div class="prow__meta"><span class="chip">' + esc(c.category) + "</span><span>" + esc(c.year) + "</span><span>" + esc(c.client) + "</span></div>" +
            '<h3><a href="case.html?id=' + encodeURIComponent(c.slug) + '">' + esc(c.title) + "</a></h3>" +
            "<p>" + esc(c.tagline) + "</p>" +
            '<div class="prow__tools">' + (c.tools || []).slice(0, 6).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
          "</div>" +
          '<div class="prow__links">' + links +
            '<a class="plink plink--case" href="case.html?id=' + encodeURIComponent(c.slug) + '">Case study ' + I.arrow + "</a>" +
          "</div>" +
        "</article>";
      }).join("");
      return '<section class="pgroup" id="' + esc(g.id) + '">' +
        '<div class="pgroup__head"><h2>' + esc(g.title) + '</h2><span class="pgroup__count">' + g.slugs.length + " projects</span></div>" +
        '<p class="pgroup__intro">' + esc(g.intro) + "</p>" + rows + "</section>";
    }).join("");
  }

  function renderAnswers(host) {
    if (!host) return;
    var bySlug = {};
    (S.cases || []).forEach(function (c) { bySlug[c.slug] = c; });
    var groups = S.automations || [];
    var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0);
    var cnt = qs("#auto-count");
    if (cnt) cnt.textContent = total + " things I've automated, in " + groups.length + " areas";
    host.innerHTML = groups.map(function (g) {
      return '<section class="agroup" data-reveal>' +
        '<div class="agroup__head"><h2>' + esc(g.title) + '</h2><span>' + g.items.length + "</span></div>" +
        '<p class="agroup__intro">' + esc(g.intro) + "</p>" +
        '<div class="agrid">' + g.items.map(function (it) {
          var c = bySlug[it.slug];
          return '<article class="acard">' +
            "<h3>" + esc(it.title) + "</h3>" +
            '<div class="acard__row acard__row--before"><b>Before</b><span>' + esc(it.before) + "</span></div>" +
            '<div class="acard__row acard__row--after"><b>Now</b><span>' + esc(it.after) + "</span></div>" +
            (c ? '<a class="acard__link" href="case.html?id=' + encodeURIComponent(it.slug) + '">' + esc(c.title.split(":")[0]) + " " + I.arrow + "</a>" : "") +
          "</article>";
        }).join("") + "</div></section>";
    }).join("");
  }

  /* =============================================================
     DETAIL PAGES
     ============================================================= */

  function renderCaseDetail() {
    var host = qs("#case-detail");
    if (!host) return;
    var list = S.cases || [];
    var idx = list.findIndex(function (c) { return c.slug === param("id"); });
    if (idx < 0) {
      host.innerHTML = '<div class="empty"><h3>Case not found</h3><p>It may have been renamed. <a class="tlink" href="cases.html">Back to all cases</a></p></div>';
      return;
    }
    var c = list[idx];
    document.title = c.title + " — " + S.name;

    qs("#case-crumb-title").textContent = c.title;
    qs("#case-cat").textContent = c.category;
    qs("#case-title").textContent = c.title;
    qs("#case-tagline").textContent = c.tagline;

    var metrics = '<div class="metrics">' + (c.metrics || []).map(function (m) {
      return '<div class="metric"><b>' + esc(m.value) + "</b><span>" + esc(m.label) + "</span></div>";
    }).join("") + "</div>";

    var links = c.links || [];
    var linkBtns = links.map(function (l, i) {
      return '<a class="btn btn--sm' + (i ? " btn--ghost" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener"><span>' +
        esc(l.label) + "</span>" + I.arrow + "</a>";
    }).join("");
    var li = function (x) { return "<li><span>" + esc(x) + "</span></li>"; };

    var w = WALK[c.slug];
    var walk = "";
    if (w) {
      var nImg = walkImgs(c.slug).length;
      walk = '<section class="walk" id="walkthrough">' +
        '<div class="walk__head"><h2>How it works, step by step</h2>' +
        '<span class="walk__count">' + w.steps.length + " steps" + (nImg ? " · " + nImg + " screenshots" : "") + "</span></div>" +
        '<p class="walk__intro">' + esc(w.intro) + "</p>" +
        '<ol class="walk__steps">' + w.steps.map(function (st, i) {
          var imgs = st.imgs || [];
          return '<li class="wstep' + (imgs.length ? "" : " wstep--text") + '">' +
            '<div class="wstep__txt"><span class="wstep__n">' + String(i + 1).padStart(2, "0") + "</span>" +
              "<h3>" + esc(st.title) + "</h3>" + (st.text ? "<p>" + esc(st.text) + "</p>" : "") +
              (imgs.length > 1 ? '<small class="wstep__more">' + imgs.length + " screenshots, scrolling down the page</small>" : "") + "</div>" +
            (imgs.length ? '<div class="wstep__shots' + (imgs.length > 1 ? " wstep__shots--multi" : "") + '">' + imgs.map(function (src, k) {
              return '<button type="button" class="wshot" data-full="' + esc(src) + '" data-cap="' + esc(st.title) + '" aria-label="Open screenshot ' + (k + 1) + ' of ' + esc(st.title) + '">' +
                '<img src="' + esc(src) + '" alt="' + esc(st.title) + (imgs.length > 1 ? " (" + (k + 1) + ")" : "") + '" loading="lazy"></button>';
            }).join("") + "</div>" : "") +
          "</li>";
        }).join("") + "</ol>" +
        (c.slug === "ui-blockchain-student-portal" || nImg ? '<p class="walk__note">Email addresses and phone numbers are blurred in every screenshot.</p>' : "") +
      "</section>";
    }

    host.innerHTML =
      metrics +
      (links.length ? '<div class="case-links">' + linkBtns + "</div>" : "") +
      walk +
      '<div class="prose">' +
        "<h2>The challenge</h2><p>" + esc(c.challenge) + "</p>" +
        "<h2>What I did</h2><ul>" + (c.approach || []).map(li).join("") + "</ul>" +
        (c.testing && c.testing.length ? "<h2>How I tested it &amp; fixed what broke</h2><ul>" + c.testing.map(li).join("") + "</ul>" : "") +
        "<h2>Outcome</h2><ul>" + (c.outcome || []).map(li).join("") + "</ul>" +
        (c.note ? '<p class="case-note">' + esc(c.note) + "</p>" : "") +
      "</div>";

    qs("#case-aside").innerHTML =
      (links.length ? '<div class="aside__box"><h4>Links</h4><div class="case-links case-links--stack">' + linkBtns + "</div></div>" : "") +
      '<div class="aside__box"><h4>Project details</h4><dl>' +
        '<div class="meta-row"><dt>Client</dt><dd>' + esc(c.client) + "</dd></div>" +
        '<div class="meta-row"><dt>Role</dt><dd>' + esc(c.role) + "</dd></div>" +
        '<div class="meta-row"><dt>Year</dt><dd>' + esc(c.year) + "</dd></div>" +
        '<div class="meta-row"><dt>Category</dt><dd>' + esc(c.category) + "</dd></div>" +
      "</dl></div>" +
      '<div class="aside__box"><h4>Stack</h4><div class="taglist">' +
        (c.tools || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") +
      "</div></div>" +
      '<div class="aside__box"><h4>Similar work?</h4>' +
        '<p style="color:var(--muted);font-size:14.5px;line-height:1.6;margin-bottom:18px">If this looks like a problem you have, the fastest route is a short call.</p>' +
        '<a class="btn btn--sm" href="contact.html" style="width:100%"><span>Book a consultation</span>' + I.arrow + "</a></div>";

    initLightbox(host);
    if (location.hash === "#walkthrough") { var wt = qs("#walkthrough"); if (wt) setTimeout(function () { wt.scrollIntoView(); }, 60); }

    var prev = list[idx - 1], next = list[idx + 1];
    qs("#case-pager").innerHTML =
      (prev ? '<a href="case.html?id=' + encodeURIComponent(prev.slug) + '"><small>← Previous</small><strong>' + esc(prev.title) + "</strong></a>" : "<span></span>") +
      (next ? '<a href="case.html?id=' + encodeURIComponent(next.slug) + '"><small>Next →</small><strong>' + esc(next.title) + "</strong></a>" : "<span></span>");
  }

  function initLightbox(scope) {
    var shots = [].slice.call(scope.querySelectorAll(".wshot"));
    if (!shots.length) return;
    var box = document.createElement("div");
    box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button type="button" class="lightbox__x" aria-label="Close">&times;</button>' +
      '<button type="button" class="lightbox__nav lightbox__prev" aria-label="Previous">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("figcaption"), cur = 0;
    function show(i) {
      cur = (i + shots.length) % shots.length;
      img.src = shots[cur].getAttribute("data-full");
      cap.textContent = shots[cur].getAttribute("data-cap") + "  ·  " + (cur + 1) + " / " + shots.length;
    }
    function close() { box.classList.remove("is-open"); document.body.style.overflow = ""; }
    shots.forEach(function (b, i) { b.addEventListener("click", function () { show(i); box.classList.add("is-open"); document.body.style.overflow = "hidden"; }); });
    box.querySelector(".lightbox__x").addEventListener("click", close);
    box.querySelector(".lightbox__prev").addEventListener("click", function (e) { e.stopPropagation(); show(cur - 1); });
    box.querySelector(".lightbox__next").addEventListener("click", function (e) { e.stopPropagation(); show(cur + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(cur + 1);
      if (e.key === "ArrowLeft") show(cur - 1);
    });
  }

  function renderPostDetail() {
    var host = qs("#post-detail");
    if (!host) return;
    var list = sortedPosts();
    var idx = list.findIndex(function (p) { return p.slug === param("id"); });
    if (idx < 0) {
      host.innerHTML = '<div class="empty"><h3>Post not found</h3><p>It may have been renamed. <a class="tlink" href="news.html">Back to the Knowledge Center</a></p></div>';
      return;
    }
    var p = list[idx];
    document.title = p.title + " — " + S.name;

    qs("#post-crumb-title").textContent = p.title;
    qs("#post-cat").textContent = p.category || "";
    qs("#post-title").textContent = p.title;
    qs("#post-meta").innerHTML =
      "<span>" + fmtDate(p.date) + "</span><i></i><span>" + esc(p.readTime || "") + "</span><i></i><span>" +
      (p.type === "video" ? "Video" : "Article") + " · " + (p.length === "short" ? "Short" : "Long") + "</span>";

    var html = "";
    if (p.type === "video" && p.youtubeId && p.youtubeId.indexOf("PASTE") !== 0) {
      html += '<div class="embed' + (p.length === "short" ? " embed--short" : "") + '">' +
        '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.youtubeId) + '" title="' + esc(p.title) +
        '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
    } else if (p.type === "video") {
      html += '<div class="empty" style="margin-bottom:40px"><h3>Video ID not set</h3>' +
        "<p>Open <code>assets/js/data.js</code>, find this post and replace <code>youtubeId</code> with the ID from your YouTube URL.</p></div>";
    }

    html += '<div class="prose">';
    if (p.excerpt) html += "<p><strong>" + esc(p.excerpt) + "</strong></p>";
    (p.body || []).forEach(function (b) {
      if (b.t === "h2") html += "<h2>" + esc(b.v) + "</h2>";
      else if (b.t === "h3") html += "<h3>" + esc(b.v) + "</h3>";
      else if (b.t === "p") html += "<p>" + esc(b.v) + "</p>";
      else if (b.t === "quote") html += "<blockquote>" + esc(b.v) + "</blockquote>";
      else if (b.t === "list") html += "<ul>" + b.v.map(function (li) { return "<li><span>" + esc(li) + "</span></li>"; }).join("") + "</ul>";
    });
    if (p.type === "video" && !(p.body || []).length) {
      html += "<p>Watch the full video above. Prefer to talk it through on your own deal? " +
        '<a href="contact.html">Book a consultation</a>.</p>';
    }
    html += "</div>";
    host.innerHTML = html;

    var url = location.href;
    var rel = (p.related || []).map(function (s) { return (S.cases || []).find(function (c) { return c.slug === s; }); }).filter(Boolean);
    var relBox = rel.length ? '<div class="aside__box"><h4>See the project</h4><ul class="aside__rel">' +
      rel.map(function (c) { return '<li><a href="case.html?id=' + encodeURIComponent(c.slug) + '">' + esc(c.title) + " " + I.arrow + "</a></li>"; }).join("") +
      "</ul></div>" : "";
    qs("#post-aside").innerHTML = relBox +
      '<div class="aside__box"><h4>Share</h4><div class="share">' +
        '<a class="share__btn" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url) + '" aria-label="Share on LinkedIn">' + I.linkedin + "</a>" +
        '<a class="share__btn" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + "&text=" + encodeURIComponent(p.title) + '" aria-label="Share on X">' + I.x + "</a>" +
        '<button class="share__btn" id="copy-link" aria-label="Copy link">' + I.copy + "</button>" +
      "</div></div>" +
      '<div class="aside__box"><h4>More from me</h4>' +
        '<p style="color:var(--muted);font-size:14.5px;line-height:1.6;margin-bottom:18px">New breakdowns on underwriting, dashboards and AI operations — on the blog and on YouTube.</p>' +
        '<a class="btn btn--sm btn--ghost" href="' + esc(S.youtube) + '" target="_blank" rel="noopener" style="width:100%"><span>YouTube channel</span>' + I.arrowUR + "</a></div>";

    var copyBtn = qs("#copy-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        navigator.clipboard && navigator.clipboard.writeText(url).then(function () {
          copyBtn.innerHTML = I.check;
          setTimeout(function () { copyBtn.innerHTML = I.copy; }, 1600);
        });
      });
    }

    var prev = list[idx - 1], next = list[idx + 1];
    qs("#post-pager").innerHTML =
      (prev ? '<a href="post.html?id=' + encodeURIComponent(prev.slug) + '"><small>← Newer</small><strong>' + esc(prev.title) + "</strong></a>" : "<span></span>") +
      (next ? '<a href="post.html?id=' + encodeURIComponent(next.slug) + '"><small>Older →</small><strong>' + esc(next.title) + "</strong></a>" : "<span></span>");
  }

  /* =============================================================
     MOTION
     ============================================================= */

  function initReveal() {
    var items = qsa("[data-reveal]");
    if (REDUCED || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    items.forEach(function (n) { io.observe(n); });
  }

  function initCounters() {
    var nums = qsa("[data-count]");
    if (!nums.length) return;
    if (REDUCED) {
      nums.forEach(function (n) { n.textContent = n.dataset.count + (n.dataset.suffix || ""); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target, target = parseFloat(n.dataset.count), suffix = n.dataset.suffix || "", t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var k = Math.min((ts - t0) / 1500, 1);
          var eased = 1 - Math.pow(1 - k, 3);
          n.textContent = Math.round(target * eased) + suffix;
          if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(n);
      });
    }, { threshold: .5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  function initRotator() {
    var host = qs("#rotator");
    if (!host || !(S.rotator || []).length) return;
    host.innerHTML = '<span class="rot__list">' + S.rotator.map(function (w, i) {
      return "<i" + (i === 0 ? ' class="is-on"' : "") + ">" + esc(w) + "</i>";
    }).join("") + "</span>";
    if (REDUCED) return;
    var items = qsa("i", host), i = 0;
    setInterval(function () {
      items[i].classList.remove("is-on");
      items[i].classList.add("is-off");
      var prev = i;
      i = (i + 1) % items.length;
      items[i].classList.remove("is-off");
      items[i].classList.add("is-on");
      setTimeout(function () { items[prev].classList.remove("is-off"); }, 520);
    }, 2400);
  }

  function initAccordion() {
    qsa(".acc__q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".acc__item");
        var panel = qs(".acc__a", item);
        var open = item.classList.contains("is-open");

        qsa(".acc__item.is-open").forEach(function (other) {
          if (other === item) return;
          other.classList.remove("is-open");
          qs(".acc__a", other).style.height = "0px";
          qs(".acc__q", other).setAttribute("aria-expanded", "false");
        });

        if (open) {
          panel.style.height = "0px";
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        } else {
          panel.style.height = panel.scrollHeight + "px";
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function initFilters() {
    qsa("[data-filter-group]").forEach(function (group) {
      var targetSel = group.dataset.filterTarget;
      var attr = group.dataset.filterAttr || "cat";
      var mode = group.dataset.filterMode || "exact";
      var items = qsa(targetSel + " > *");
      qsa(".filter", group).forEach(function (btn) {
        btn.addEventListener("click", function () {
          qsa(".filter", group).forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
          var val = btn.dataset.value;
          var shown = 0;
          items.forEach(function (item) {
            var raw = item.dataset[attr] || "";
            var match = val === "all" || (mode === "includes"
              ? raw.split(/\s+/).indexOf(val) > -1
              : raw === val);
            if (match) shown++;
            item.style.display = match ? "" : "none";
            if (match) {
              item.classList.remove("is-in");
              requestAnimationFrame(function () { item.classList.add("is-in"); });
            }
          });
          var empty = qs(targetSel + " ~ .js-empty") || qs(".js-empty");
          if (empty) empty.style.display = shown ? "none" : "";
        });
      });
    });
  }

  function initHeader() {
    var header = qs("#header");
    var progress = qs("#progress");
    function onScroll() {
      var y = window.scrollY;
      if (header) header.classList.toggle("is-stuck", y > 30);
      if (progress) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var burger = qs("#burger");
    if (burger) {
      burger.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        if (burger) burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initCursor() {
    var cur = qs("#cursor");
    if (!cur || REDUCED) return;
    var x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      cur.classList.add("is-on");
    });
    (function loop() {
      cx += (x - cx) * .18;
      cy += (y - cy) * .18;
      cur.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("a, button, .card, .case, .post, input, textarea, select");
      cur.classList.toggle("is-hover", !!t);
    });
    document.addEventListener("mouseleave", function () { cur.classList.remove("is-on"); });
  }

  function initCardGlow() {
    if (REDUCED) return;
    document.addEventListener("mousemove", function (e) {
      var card = e.target.closest(".card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  function initMagnetic() {
    if (REDUCED || window.matchMedia("(pointer: coarse)").matches) return;
    qsa(".btn").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        b.style.transform = "translate(" + mx * .18 + "px," + my * .3 + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  function initHeadlineRise() {
    qsa("[data-rise]").forEach(function (node) {
      var words = node.textContent.trim().split(/\s+/);
      node.innerHTML = words.map(function (w, i) {
        return '<span class="rise" style="--d:' + (i * 55) + 'ms"><i>' + esc(w) + "</i></span>";
      }).join(" ");
      if (REDUCED) { node.classList.add("is-in"); return; }
      requestAnimationFrame(function () {
        setTimeout(function () { node.classList.add("is-in"); }, 120);
      });
    });
  }

  function initTransitions() {
    var curtain = qs("#transition");
    if (!curtain) return;

    requestAnimationFrame(function () {
      curtain.classList.remove("is-in");
    });

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.origin && a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.search === location.search) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (REDUCED) return;

      e.preventDefault();
      document.body.classList.remove("nav-open");
      curtain.classList.remove("is-in");
      curtain.classList.add("is-out");
      setTimeout(function () { location.href = a.href; }, 520);
    });

    window.addEventListener("pageshow", function (ev) {
      if (ev.persisted) {
        curtain.classList.remove("is-out");
        curtain.classList.add("is-in");
        requestAnimationFrame(function () { curtain.classList.remove("is-in"); });
      }
    });
  }

  function initLoader() {
    var loader = qs("#loader");
    if (!loader) return;
    window.addEventListener("load", function () {
      setTimeout(function () { loader.classList.add("is-done"); }, 550);
    });
    setTimeout(function () { loader.classList.add("is-done"); }, 2600);
  }

  function initContactForm() {
    var form = qs("#contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body =
        "Name: " + (d.get("name") || "") + "\n" +
        "Company: " + (d.get("company") || "") + "\n" +
        "Phone: " + (d.get("phone") || "") + "\n" +
        "Interested in: " + (d.get("service") || "") + "\n\n" +
        (d.get("message") || "");
      var subject = "Enquiry from " + (d.get("name") || "the website");
      window.location.href = "mailto:" + S.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      var status = qs("#form-status");
      if (status) {
        status.textContent = "Opening your email app with the message ready to send…";
        status.style.display = "block";
      }
    });
  }

  /* =============================================================
     BOOT
     ============================================================= */
  function boot() {
    buildChrome();

    renderMarquee(qs("#marquee-tools"), S.tools);
    renderMarquee(qs("#marquee-industries"), S.industries);
    renderStats(qs("#stats"));
    renderBenefits(qs("#benefits"));
    renderServices(qs("#services-home"), 6);
    renderServices(qs("#services-all"));
    renderProcess(qs("#process"));
    renderCases(qs("#cases-home"), { featured: true, limit: 6 });
    renderCases(qs("#cases-all"), {});
    renderPosts(qs("#posts-home"), { limit: 3 });
    renderPosts(qs("#posts-all"), {});
    renderReviews(qs("#reviews"));
    renderFAQ(qs("#faq"));
    renderTimeline(qs("#timeline"));
    renderSkills(qs("#skills"));

    renderAnswers(qs("#answers"));
    renderProjects(qs("#projects"));
    renderCaseDetail();
    renderPostDetail();

    /* text bindings from data */
    qsa("[data-bind]").forEach(function (n) {
      var key = n.dataset.bind;
      var val = key.split(".").reduce(function (o, k) { return o && o[k]; }, S);
      if (val != null) n.textContent = val;
    });
    qsa("[data-bind-href]").forEach(function (n) {
      var key = n.dataset.bindHref;
      var val = key.split(".").reduce(function (o, k) { return o && o[k]; }, S);
      if (val != null) n.setAttribute("href", val);
    });

    initHeader();
    initTransitions();
    initLoader();
    initHeadlineRise();
    initReveal();
    initCounters();
    initRotator();
    initAccordion();
    initFilters();
    initCursor();
    initCardGlow();
    initMagnetic();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
