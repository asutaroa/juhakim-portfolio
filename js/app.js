/* ==========================================================================
   Juha Kim — Portfolio
   Lightweight hash router + views. Content lives in /data; this file only
   decides how it is laid out. No dependencies, no build step.

   Routes
     #/home  #/work  #/work/<project-id>  #/experience
     #/recognition  #/about  #/contact
   ========================================================================== */
(function () {
  "use strict";

  var P = window.PORTFOLIO || {};
  var site = P.site, projects = P.projects || [], experience = P.experience || [],
      recognition = P.recognition || { awards: [], scholarships: [] }, ui = P.ui;

  var LANG_KEY = "jk-portfolio-lang";
  var PAGES = ["home", "work", "experience", "recognition", "about", "contact"];
  var NAV = ["work", "experience", "recognition", "about", "contact"];
  var FILTERS = ["all", "business", "digital", "research", "creative"];
  var LEGACY = { about: "about", skills: "about", education: "about", projects: "work", experience: "experience", contact: "contact" };

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var state = { lang: readLang(), filter: "all", resume: null, routeKey: null, renderToken: 0 };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- i18n ---------------------------------------------------- */
  function readLang() {
    try { var s = localStorage.getItem(LANG_KEY); if (s === "en" || s === "ko") return s; } catch (e) {}
    return "en";
  }
  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || Array.isArray(v)) return v;
    return v[state.lang] != null ? v[state.lang] : (v.en != null ? v.en : "");
  }
  function u(key) {
    var dict = ui[state.lang] || ui.en;
    return dict[key] != null ? dict[key] : (ui.en[key] != null ? ui.en[key] : key);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function asList(v) { var x = t(v); return Array.isArray(x) ? x : (x ? [x] : []); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---------- helpers ------------------------------------------------- */
  var ARROW = '<span class="arrow" aria-hidden="true">→</span>';
  var ARROW_OUT = '<span class="arrow arrow--out" aria-hidden="true">↗</span>';
  var ARROW_BACK = '<span class="arrow arrow--back" aria-hidden="true">←</span>';

  function isExternal(url) { return /^https?:\/\//.test(url); }
  function isPdf(url) { return /\.pdf($|\?)/i.test(url); }

  function linkAttrs(url) {
    if (isExternal(url) || isPdf(url)) return ' target="_blank" rel="noopener noreferrer"';
    return "";
  }
  function newTabHint(url) {
    if (!(isExternal(url) || isPdf(url))) return "";
    return ' <span class="visually-hidden">' + esc((isPdf(url) ? u("a11y.pdf") + " " : "") + u("a11y.opensNewTab")) + "</span>";
  }

  function projectById(id) {
    for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return projects[i];
    return null;
  }
  /* Korean award titles carry the official English name on a second line. */
  function awardAlt(a) {
    return state.lang === "ko" && a.officialName ? a.officialName : "";
  }
  function awardById(id) {
    for (var i = 0; i < recognition.awards.length; i++) if (recognition.awards[i].id === id) return recognition.awards[i];
    return null;
  }

  function image(src, alt, opts) {
    opts = opts || {};
    return '<img src="' + esc(src) + '" alt="' + esc(t(alt)) + '"' +
      (opts.position ? ' style="object-position:' + esc(opts.position) + '"' : "") +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }

  /* A project's cover: the image if there is one, always backed by a
     typographic composition that shows if the image is missing. */
  function cover(p, opts) {
    opts = opts || {};
    var tone = p.tone || "stone";
    var c = p.cover || {};
    var hasImg = !!c.src;
    var detail = opts.ratio === "detail";
    // Cards: a project may fill the card (cardFit) even if its document is otherwise
    // shown whole. Project page: the frame takes the image's own proportions.
    var fit = detail ? "contain" : (c.cardFit || c.fit || "cover");
    var position = detail ? null : (c.cardPosition || c.position);
    var style = detail && hasImg && c.ratio ? ' style="aspect-ratio:' + esc(c.ratio) + '"' : "";
    return '<div class="media media--' + (opts.ratio || "card") + (hasImg && fit === "contain" ? " media--contain" : "") +
      (detail && hasImg && c.ratio ? " media--natural" : "") + ' tone-' + esc(tone) + (hasImg ? "" : " is-typographic") + '" data-media' + style + ">" +
      '<div class="type-cover" aria-hidden="' + (hasImg ? "true" : "false") + '">' +
        '<span class="type-cover__meta">' + esc(t(p.status)) + '</span>' +
        '<span class="type-cover__title">' + esc(p.title) + '</span>' +
        '<span class="type-cover__meta type-cover__meta--end">' + esc(t(p.year)) + '</span>' +
      '</div>' +
      (hasImg ? image(c.src, c.alt, { eager: opts.eager, position: position }) : "") +
    '</div>';
  }

  /* A set of images (project gallery, experience or award photographs).
     Each opens in the full-screen viewer; photographs fill a 3:2 frame,
     documents (fit: "contain") are shown whole on a mat. */
  function figures(list, cls) {
    if (!list || !list.length) return "";
    return '<div class="figures ' + (cls || "") + (list.length === 1 ? " figures--single" : "") + '" data-gallery>' +
      list.map(function (g, i) {
        var contain = g.fit === "contain";
        return '<figure class="figure' + (g.size ? " figure--" + esc(g.size) : "") + '" data-media>' +
          '<button type="button" class="figure__open" data-index="' + i + '" data-src="' + esc(g.src) + '" data-caption="' + esc(t(g.caption)) + '" data-alt="' + esc(t(g.alt)) + '">' +
            '<span class="media media--photo' + (contain ? " media--contain" : "") + '"' + (g.ratio ? ' style="aspect-ratio:' + esc(g.ratio) + '"' : "") + ">" + image(g.src, g.alt, { position: g.position }) + "</span>" +
            '<span class="visually-hidden">' + esc(u("gallery.open")) + "</span>" +
          "</button>" +
          (g.caption ? '<figcaption class="caption">' + esc(t(g.caption)) + "</figcaption>" : "") +
        "</figure>";
      }).join("") + "</div>";
  }

  /* ---------- resume -------------------------------------------------- */
  /* The resume links only appear once pdf/juha-kim-resume.pdf exists,
     so visitors never meet a broken link or a dead download button. */
  function resumeHref() { return site.resume.file; }
  function resumeActions(cls) {
    if (state.resume !== true) return "";
    cls = cls || "btn";
    return '<a class="' + cls + '" href="' + esc(resumeHref()) + '" target="_blank" rel="noopener">' + esc(u("cta.resume")) + ARROW_OUT +
      '<span class="visually-hidden"> ' + esc(u("a11y.pdf") + " " + u("a11y.opensNewTab")) + '</span></a>' +
      '<a class="' + cls + ' btn--quiet" href="' + esc(resumeHref()) + '" download="' + esc(site.resume.downloadName) + '">' + esc(u("cta.download")) + '<span class="arrow" aria-hidden="true">↓</span></a>';
  }
  function checkResume() {
    if (!window.fetch || location.protocol === "file:") { setResume(false); return; }
    fetch(resumeHref(), { method: "HEAD", cache: "no-store" })
      .then(function (r) { setResume(r.ok); })
      .catch(function () { setResume(false); });
  }
  function setResume(ok) {
    if (state.resume === ok) return;
    state.resume = ok;
    renderChrome();
    render({ silent: true });
  }

  /* ---------- page header (shared) ------------------------------------ */
  function pageHead(eyebrow, title, intro, extra) {
    return '<header class="page-head container">' +
      '<p class="eyebrow" data-reveal>' + esc(eyebrow) + "</p>" +
      '<h1 class="page-title display" data-reveal>' + esc(title) + "</h1>" +
      (intro ? '<p class="page-intro" data-reveal>' + esc(intro) + "</p>" : "") +
      (extra || "") +
    "</header>";
  }

  /* ---------- views --------------------------------------------------- */
  var views = {};

  views.home = function () {
    var h = site.hero;
    var lines = t(h.title);
    var title = lines.map(function (l, i) {
      return '<span class="line">' + (i === lines.length - 1 ? "<em>" + esc(l) + "</em>" : esc(l)) + "</span>";
    }).join("");

    var highlights = site.highlights.map(function (x) {
      return '<li class="profile__item" data-reveal><a class="profile__link" href="' + esc(x.link) + '">' +
        '<span class="profile__label">' + esc(u(x.label)) + "</span>" +
        '<span class="profile__title display">' + esc(t(x.title)) + "</span>" +
        asList(x.lines).map(function (l) { return '<span class="profile__line">' + esc(l) + "</span>"; }).join("") +
        ARROW + "</a></li>";
    }).join("");
    var st = h.status;

    var featured = site.featuredProjects.map(projectById).filter(Boolean).map(function (p, i) {
      return '<article class="feature feature--' + (i + 1) + '" data-reveal>' +
        '<a class="feature__link" href="#/work/' + esc(p.id) + '">' +
          cover(p, { ratio: "card" }) +
          '<div class="feature__text">' +
            '<p class="meta-row"><span class="num">' + pad(i + 1) + '</span><span>' + esc(t(p.category)) + "</span>" + (p.year ? "<span>" + esc(t(p.year)) + "</span>" : "") + "</p>" +
            '<h3 class="feature__title display">' + esc(p.title) + "</h3>" +
            '<p class="feature__summary">' + esc(t(p.summary)) + "</p>" +
            '<span class="text-link">' + esc(u("cta.viewProject")) + ARROW + "</span>" +
          "</div>" +
        "</a></article>";
    }).join("");

    var index = ["experience", "recognition", "about"].map(function (k, i) {
      return '<li><a class="index-row" href="#/' + k + '">' +
        '<span class="num">' + pad(i + 1) + "</span>" +
        '<span class="index-row__title display">' + esc(u("nav." + k)) + "</span>" +
        '<span class="index-row__desc">' + esc(u("home.index." + k)) + "</span>" + ARROW +
      "</a></li>";
    }).join("");

    return '<div class="page page--home">' +
      '<section class="hero container">' +
        '<div class="hero__text">' +
          '<p class="eyebrow" data-reveal>' + esc(t(h.eyebrow)) + "</p>" +
          '<h1 class="hero__title display" data-reveal>' + title + "</h1>" +
          '<p class="hero__intro" data-reveal>' + esc(t(h.intro)) + "</p>" +
          '<p class="hero__status" data-reveal>' +
            '<span class="hero__status-label">' + esc(t(st.label)) + "</span>" +
            '<span class="hero__status-school">' + esc(t(st.school)) + "</span>" +
            '<span class="hero__status-program">' + esc(t(st.program)) + "</span>" +
          "</p>" +
          '<div class="actions" data-reveal>' +
            '<a class="btn btn--solid" href="#/work">' + esc(u("cta.explore")) + ARROW + "</a>" +
            resumeActions("btn") +
          "</div>" +
        "</div>" +
        '<figure class="hero__portrait" data-reveal>' +
          '<div class="portrait-frame">' + image(site.portrait.src, site.portrait.alt, { eager: true }) + "</div>" +
          '<figcaption class="caption">' + esc(t(h.caption)) + "</figcaption>" +
        "</figure>" +
      "</section>" +

      '<section class="profile container" aria-labelledby="hl-title">' +
        '<h2 class="profile__heading display" id="hl-title" data-reveal>' + esc(u("home.highlights")) + "</h2>" +
        '<ul class="profile__list">' + highlights + "</ul>" +
      "</section>" +

      '<section class="featured container" aria-labelledby="fw-title">' +
        '<div class="section-head">' +
          '<h2 class="section-title display" id="fw-title">' + esc(u("home.featured")) + "</h2>" +
          '<a class="text-link" href="#/work">' + esc(u("cta.viewAll")) + ARROW + "</a>" +
        "</div>" +
        '<div class="features">' + featured + "</div>" +
      "</section>" +

      '<section class="home-index container" aria-labelledby="ix-title">' +
        '<h2 class="eyebrow" id="ix-title">' + esc(u("home.index")) + "</h2>" +
        '<ul class="index-list">' + index + "</ul>" +
      "</section>" +
    "</div>";
  };

  function workItem(p, n) {
    return '<article class="work-item" data-reveal>' +
      '<a class="work-item__link" href="#/work/' + esc(p.id) + '">' +
        cover(p, { ratio: "card" }) +
        '<p class="meta-row"><span class="num">' + pad(n) + "</span><span>" + esc(t(p.category)) + "</span>" + (p.year ? "<span>" + esc(t(p.year)) + "</span>" : "") + "</p>" +
        '<h3 class="work-item__title display">' + esc(p.title) + "</h3>" +
        '<p class="work-item__summary">' + esc(t(p.summary)) + "</p>" +
        '<span class="text-link">' + esc(u("cta.viewProject")) + ARROW + "</span>" +
      "</a></article>";
  }

  function workResults() {
    var list = projects.filter(function (p) { return state.filter === "all" || p.filters.indexOf(state.filter) > -1; });
    if (!list.length) return '<p class="empty">' + esc(u("work.empty")) + "</p>";
    var html = "";
    var rest = list;
    if (state.filter === "all") {
      var f = list[0];
      rest = list.slice(1);
      html += '<article class="work-feature" data-reveal>' +
        '<a class="work-feature__link" href="#/work/' + esc(f.id) + '">' +
          cover(f, { ratio: "wide" }) +
          '<div class="work-feature__text">' +
            '<p class="eyebrow">' + esc(u("work.featured")) + "</p>" +
            '<p class="meta-row"><span class="num">01</span><span>' + esc(t(f.category)) + "</span>" + (f.year ? "<span>" + esc(t(f.year)) + "</span>" : "") + "</p>" +
            '<h2 class="work-feature__title display">' + esc(f.title) + "</h2>" +
            '<p class="work-feature__summary">' + esc(t(f.summary)) + "</p>" +
            '<p class="status">' + esc(t(f.status)) + "</p>" +
            '<span class="text-link">' + esc(u("cta.viewProject")) + ARROW + "</span>" +
          "</div>" +
        "</a></article>";
    }
    var offset = state.filter === "all" ? 2 : 1;
    html += '<div class="work-grid">' + rest.map(function (p, i) { return workItem(p, i + offset); }).join("") + "</div>";
    return html;
  }

  function workCount() {
    var n = projects.filter(function (p) { return state.filter === "all" || p.filters.indexOf(state.filter) > -1; }).length;
    return state.lang === "ko" ? n + u("work.count.many") : pad(n) + " " + (n === 1 ? u("work.count.one") : u("work.count.many"));
  }

  views.work = function () {
    var filters = FILTERS.map(function (f) {
      return '<button type="button" class="filter" data-filter="' + f + '" aria-pressed="' + (state.filter === f) + '">' + esc(u("filter." + f)) + "</button>";
    }).join("");
    return '<div class="page page--work">' +
      pageHead(u("work.eyebrow"), u("work.title"), u("work.intro")) +
      '<div class="container">' +
        '<div class="filter-bar" data-reveal>' +
          '<div class="filters" role="group" aria-label="' + esc(u("filter.label")) + '">' + filters + "</div>" +
          '<p class="filter-count" aria-live="polite" id="workCount">' + esc(workCount()) + "</p>" +
        "</div>" +
        '<div class="work-results" id="workResults">' + workResults() + "</div>" +
      "</div>" +
    "</div>";
  };

  function section(key, s, n) {
    var paras = s.text ? asList(s.text).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") : "";
    var list = s.list ? '<ul class="bullets">' + asList(s.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
    var timeline = s.timeline ? '<ol class="timeline">' + s.timeline.map(function (m) {
      return '<li class="timeline__item"><span class="timeline__date">' + esc(t(m.date)) + '</span><span class="timeline__label">' + esc(t(m.label)) + "</span></li>";
    }).join("") + "</ol>" : "";
    var figure = s.figure ? figures([s.figure], "section-figure") : "";
    var body = s.textAfter ? list + '<div class="note-after">' + paras + "</div>" : paras + list;
    return '<section class="detail-section" data-reveal>' +
      '<h2 class="detail-section__label"><span class="num">' + pad(n) + "</span>" + esc(u("project." + key)) + "</h2>" +
      '<div class="detail-section__body prose">' + body + timeline + figure + "</div>" +
    "</section>";
  }

  views.project = function (r) {
    var p = projectById(r.id);
    if (!p) return views.notfound({ message: u("project.notFound"), back: true });
    var idx = projects.indexOf(p);
    var next = projects[(idx + 1) % projects.length];
    var award = p.award ? awardById(p.award) : null;
    var n = 0;

    var facts = [
      ["project.facts.type", t(p.status)],
      ["project.facts.category", t(p.category)],
      ["project.facts.year", t(p.year)],
      ["project.facts.role", t(p.role)],
      ["project.facts.team", t(p.team)]
    ].filter(function (f) { return f[1]; }).map(function (f) {
      return "<div><dt>" + esc(u(f[0])) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("");
    if (award) {
      facts += "<div><dt>" + esc(u("project.award")) + "</dt><dd>" + esc(t(award.title)) + (awardAlt(award) ? " (" + esc(awardAlt(award)) + ")" : "") + "<br><span class=\"muted\">" + esc(t(award.event)) + "</span></dd></div>";
    }

    var sections = (p.sections || []).map(function (s) { n++; return section(s.key, s, n); }).join("");

    var gallery = "";
    if (p.gallery && p.gallery.length) {
      n++;
      gallery = '<section class="detail-section detail-section--wide" data-reveal>' +
        '<h2 class="detail-section__label"><span class="num">' + pad(n) + "</span>" + esc(u("project.gallery")) + "</h2>" +
        figures(p.gallery, "gallery") + "</section>";
    }

    var links = "";
    if (p.links && p.links.length) {
      n++;
      links = '<section class="detail-section" data-reveal>' +
        '<h2 class="detail-section__label"><span class="num">' + pad(n) + "</span>" + esc(u("project.links")) + "</h2>" +
        '<div class="detail-section__body"><ul class="link-list">' + p.links.map(function (l) {
          return '<li><a href="' + esc(l.url) + '"' + linkAttrs(l.url) + ">" +
            '<span>' + esc(t(l.label)) + "</span>" +
            '<span class="link-list__type">' + (isPdf(l.url) ? "PDF" : esc(hostOf(l.url))) + "</span>" +
            ((isExternal(l.url) || isPdf(l.url)) ? ARROW_OUT : ARROW) + newTabHint(l.url) + "</a></li>";
        }).join("") + "</ul></div></section>";
    }

    return '<article class="page page--project">' +
      '<header class="detail-head container">' +
        '<a class="back-link" href="#/work">' + ARROW_BACK + esc(u("cta.backToWork")) + "</a>" +
        '<p class="meta-row" data-reveal><span>' + esc(t(p.category)) + "</span>" + (p.year ? "<span>" + esc(t(p.year)) + "</span>" : "") + "</p>" +
        '<h1 class="detail-title display" data-reveal>' + esc(p.title) + "</h1>" +
        '<div class="detail-intro" data-reveal>' +
          '<p class="detail-summary">' + esc(t(p.summary)) + "</p>" +
          '<dl class="facts">' + facts + "</dl>" +
        "</div>" +
        (p.note ? '<p class="note" data-reveal>' + esc(t(p.note)) + "</p>" : "") +
      "</header>" +
      '<div class="container detail-hero" data-reveal>' + cover(p, { ratio: "detail", eager: true }) + "</div>" +
      '<div class="container detail-body">' + sections + gallery + links + "</div>" +
      (award ? '<div class="container"><a class="award-strip" href="#/recognition" data-reveal>' +
        '<span class="eyebrow">' + esc(u("project.award")) + "</span>" +
        '<span class="award-strip__title display">' + esc(t(award.title)) + "</span>" +
        '<span class="award-strip__event">' + esc(t(award.event)) + " · " + esc(t(award.date)) + "</span>" + ARROW + "</a></div>" : "") +
      '<nav class="next-project container" aria-label="' + esc(u("cta.next")) + '">' +
        '<a class="back-link" href="#/work">' + ARROW_BACK + esc(u("cta.backToWork")) + "</a>" +
        '<a class="next-project__link" href="#/work/' + esc(next.id) + '">' +
          '<span class="eyebrow">' + esc(u("cta.next")) + "</span>" +
          '<span class="next-project__title display">' + esc(next.title) + ARROW + "</span>" +
        "</a>" +
      "</nav>" +
    "</article>";
  };

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  views.experience = function () {
    var items = experience.map(function (x) {
      var proj = x.project ? projectById(x.project) : null;
      /* Organizational chart: one head, a single connector, parallel teams. */
      var teams = x.teams ? '<figure class="org" aria-label="' + esc(u("exp.teams") + " — " + t(x.org)) + '">' +
        '<figcaption class="org__caption">' + esc(u("exp.teams")) + "</figcaption>" +
        '<div class="org__chart" style="--n:' + asList(x.teams).length + '">' +
          '<p class="org__head">' + esc(t(x.role)) + "</p>" +
          '<ul class="org__teams">' + asList(x.teams).map(function (tm) {
            return '<li class="org__team"><span>' + esc(tm) + "</span></li>";
          }).join("") + "</ul>" +
        "</div></figure>" : "";
      var imgs = figures(x.images, "exp-images");
      return '<article class="exp" id="' + esc(x.id) + '" data-reveal>' +
        '<div class="exp__aside">' +
          '<p class="exp__period">' + esc(t(x.period)) + "</p>" +
          '<p class="exp__type">' + esc(u("exp.type." + x.type)) + "</p>" +
        "</div>" +
        '<div class="exp__main">' +
          '<h2 class="exp__role display">' + esc(t(x.role)) + "</h2>" +
          '<p class="exp__org">' + esc(t(x.org)) + '<span class="muted"> — ' + esc(t(x.place)) + "</span></p>" +
          '<p class="exp__summary">' + esc(t(x.summary)) + "</p>" +
          '<ul class="bullets">' + asList(x.points).map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul>" +
          teams +
          (x.ongoing ? '<p class="ongoing"><span class="ongoing__tag">' + esc(u("exp.ongoing")) + "</span>" + esc(t(x.ongoing)) + "</p>" : "") +
          imgs +
          '<div class="exp__links">' +
            (x.links || []).map(function (l) {
              return '<a class="text-link" href="' + esc(l.url) + '"' + linkAttrs(l.url) + ">" + esc(t(l.label)) + ARROW_OUT + newTabHint(l.url) + "</a>";
            }).join("") +
            (proj ? '<a class="text-link" href="#/work/' + esc(proj.id) + '">' + esc(u("cta.relatedProject")) + ": " + esc(proj.title) + ARROW + "</a>" : "") +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");
    return '<div class="page page--experience">' +
      pageHead(u("exp.eyebrow"), u("exp.title"), u("exp.intro")) +
      '<div class="container exp-list">' + items + "</div>" +
    "</div>";
  };

  views.recognition = function () {
    var awards = recognition.awards.map(function (a) {
      var proj = a.project ? projectById(a.project) : null;
      var imgs = figures(a.images, "award__images");
      return '<li class="award" id="' + esc(a.id) + '" data-reveal>' +
        '<p class="award__year display">' + esc(a.year) + "</p>" +
        '<div class="award__head">' +
          '<h3 class="award__title display">' + esc(t(a.title)) +
            (awardAlt(a) ? '<span class="award__alt" lang="en">' + esc(awardAlt(a)) + "</span>" : "") + "</h3>" +
          '<p class="award__event">' + esc(t(a.event)) + "</p>" +
          '<p class="award__date">' + esc(t(a.date)) + "</p>" +
          (a.kind ? '<p class="award__kind">' + esc(t(a.kind)) + "</p>" : "") +
        "</div>" +
        '<div class="award__body">' +
          "<p>" + esc(t(a.description)) + "</p>" +
          (proj ? '<a class="text-link" href="#/work/' + esc(proj.id) + '">' + esc(u("cta.relatedProject")) + ": " + esc(proj.title) + ARROW + "</a>" : "") +
        "</div>" + imgs +
      "</li>";
    }).join("");

    var schol = recognition.scholarships.map(function (s) {
      var bits = [t(s.institution), t(s.period)].filter(Boolean).join(" · ");
      return '<li class="plain-row" data-reveal><span class="plain-row__title display">' + esc(t(s.title)) + "</span>" +
        '<span class="plain-row__desc">' + esc(bits || t(s.description) || "") + "</span></li>";
    }).join("");

    return '<div class="page page--recognition">' +
      pageHead(u("rec.eyebrow"), u("rec.title"), u("rec.intro")) +
      '<section class="container block" aria-labelledby="aw-title">' +
        '<h2 class="block__label eyebrow" id="aw-title">' + esc(u("rec.awards")) + "</h2>" +
        '<ol class="awards">' + awards + "</ol>" +
      "</section>" +
      '<section class="container block" aria-labelledby="sc-title">' +
        '<h2 class="block__label eyebrow" id="sc-title">' + esc(u("rec.scholarships")) + "</h2>" +
        '<ul class="plain-rows">' + schol + "</ul>" +
      "</section>" +
      '<section class="container block" aria-labelledby="ac-title">' +
        '<h2 class="block__label eyebrow" id="ac-title">' + esc(u("rec.academic")) + "</h2>" +
        '<ul class="plain-rows"><li class="plain-row" data-reveal><span class="plain-row__title display">3.97 / 4.00</span>' +
        '<span class="plain-row__desc">' + esc(u("rec.gpa")) + "</span></li></ul>" +
      "</section>" +
    "</div>";
  };

  views.about = function () {
    var a = site.about;
    var edu = site.education.map(function (e) {
      return '<div class="edu" data-reveal>' +
        '<p class="edu__period">' + esc(t(e.period)) + "</p>" +
        '<h3 class="edu__school display">' + esc(t(e.school)) + "</h3>" +
        '<p class="edu__degree">' + esc(t(e.degree)) + "</p>" +
        '<p class="edu__detail">' + esc(t(e.detail)) + "</p>" +
      "</div>";
    }).join("");
    var skills = site.skills.map(function (s) {
      return '<div class="skill-group" data-reveal><h3 class="skill-group__title">' + esc(t(s.group)) + "</h3><ul>" +
        asList(s.items).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    var langs = site.languages.map(function (l) {
      return '<li class="plain-row"><span class="plain-row__title display">' + esc(t(l.name)) + '</span><span class="plain-row__desc">' + esc(t(l.level)) + "</span></li>";
    }).join("");

    return '<div class="page page--about">' +
      '<section class="about-intro container">' +
        '<figure class="about-intro__image" data-reveal><div class="about-frame" data-media>' + image(site.aboutImage.src, site.aboutImage.alt, { eager: true }) + "</div></figure>" +
        '<div class="about-intro__text">' +
          '<p class="eyebrow" data-reveal>' + esc(u("about.eyebrow")) + "</p>" +
          '<h1 class="page-title display" data-reveal>' + esc(u("about.title")) + "</h1>" +
          '<p class="lede display" data-reveal>' + esc(t(a.lede)) + "</p>" +
          '<div class="prose" data-reveal>' + a.body.map(function (b) { return "<p>" + esc(t(b)) + "</p>"; }).join("") + "</div>" +
          '<div class="actions" data-reveal>' + resumeActions("btn") + "</div>" +
        "</div>" +
      "</section>" +
      '<section class="container block" aria-labelledby="ed-title"><h2 class="block__label eyebrow" id="ed-title">' + esc(u("about.education")) + "</h2>" + edu + "</section>" +
      '<section class="container block" aria-labelledby="sk-title"><h2 class="block__label eyebrow" id="sk-title">' + esc(u("about.skills")) + '</h2><div class="skills">' + skills + "</div></section>" +
      '<section class="container block" aria-labelledby="tl-title"><h2 class="block__label eyebrow" id="tl-title">' + esc(u("about.tools")) + '</h2><ul class="tools" data-reveal>' +
        site.tools.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>" +
      '<section class="container block" aria-labelledby="lg-title"><h2 class="block__label eyebrow" id="lg-title">' + esc(u("about.languages")) + '</h2><ul class="plain-rows" data-reveal>' + langs + "</ul></section>" +
    "</div>";
  };

  views.contact = function () {
    var c = site.contact;
    return '<div class="page page--contact">' +
      '<section class="contact container">' +
        '<p class="eyebrow" data-reveal>' + esc(u("contact.eyebrow")) + "</p>" +
        '<h1 class="contact__title display" data-reveal>' + esc(u("contact.title")) + "</h1>" +
        '<p class="contact__intro" data-reveal>' + esc(u("contact.intro")) + "</p>" +
        '<dl class="contact__list" data-reveal>' +
          '<div class="contact__row"><dt>' + esc(u("contact.email")) + '</dt><dd><a class="contact__big display" href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></dd></div>" +
          '<div class="contact__row"><dt>' + esc(u("contact.linkedin")) + '</dt><dd><a class="contact__big display" href="' + esc(c.linkedin) + '" target="_blank" rel="noopener noreferrer">' +
            esc(u("contact.linkedinCta")) + ARROW_OUT + '<span class="visually-hidden"> ' + esc(u("a11y.opensNewTab")) + "</span></a></dd></div>" +
          (state.resume === true ? '<div class="contact__row"><dt>' + esc(u("contact.resume")) + '</dt><dd class="actions">' + resumeActions("btn") + "</dd></div>" : "") +
        "</dl>" +
      "</section>" +
    "</div>";
  };

  views.notfound = function (opts) {
    opts = opts || {};
    return '<div class="page page--notfound">' +
      pageHead("404", u("notFound.title"), opts.message || u("notFound.body"),
        '<p class="actions"><a class="btn" href="' + (opts.back ? "#/work" : "#/home") + '">' +
        (opts.back ? ARROW_BACK + esc(u("cta.backToWork")) : esc(u("notFound.home")) + ARROW) + "</a></p>") +
    "</div>";
  };

  /* ---------- chrome: nav + footer ------------------------------------ */
  function cvNavItem() {
    if (state.resume !== true) return "";
    return "<li>" + '<a class="nav-link" href="' + esc(resumeHref()) + '" target="_blank" rel="noopener">' + esc(u("nav.cv")) +
      '<span class="nav-link__ext" aria-hidden="true">↗</span><span class="visually-hidden"> ' + esc(u("a11y.pdf") + " " + u("a11y.opensNewTab")) + "</span></a></li>";
  }

  function renderChrome() {
    $("#navList").innerHTML = NAV.map(function (k) {
      return '<li><a class="nav-link" href="#/' + k + '" data-route="' + k + '">' + esc(u("nav." + k)) + "</a></li>";
    }).join("") + cvNavItem();

    var year = new Date().getFullYear();
    $("#siteFooter").innerHTML = '<div class="footer-inner container">' +
      '<a class="wordmark wordmark--footer" href="#/home">JUHA KIM</a>' +
      '<ul class="footer-links">' +
        '<li><a href="mailto:' + esc(site.contact.email) + '">' + esc(site.contact.email) + "</a></li>" +
        '<li><a href="' + esc(site.contact.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn' + ARROW_OUT + '<span class="visually-hidden"> ' + esc(u("a11y.opensNewTab")) + "</span></a></li>" +
      "</ul>" +
      '<p class="footer-copy">© ' + year + " Juha Kim. " + esc(u("footer.rights")) + "</p>" +
      '<button type="button" class="footer-top" id="toTop">' + esc(u("cta.backTop")) + '<span class="arrow" aria-hidden="true">↑</span></button>' +
    "</div>";

    // static elements with data-i18n
    $$("[data-i18n]").forEach(function (el) { el.textContent = u(el.getAttribute("data-i18n")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", u(el.getAttribute("data-i18n-aria"))); });
    $$(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang)); });
    $("#menuToggle .menu-toggle-label").textContent = document.body.classList.contains("menu-open") ? u("nav.close") : u("nav.menu");
    updateActiveNav();
  }

  function updateActiveNav() {
    var r = parseRoute() || { page: "home" };
    var active = r.page === "project" ? "work" : r.page;
    $$("[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* ---------- router -------------------------------------------------- */
  function parseRoute() {
    var hash = location.hash;
    if (!hash || hash === "#" || hash === "#/") return { page: "home" };
    if (hash.indexOf("#/") !== 0) {
      var legacy = LEGACY[hash.slice(1)];
      return legacy ? { page: legacy, legacy: true } : null; // plain anchors are ignored
    }
    var parts = hash.slice(2).split(/[?#]/)[0].split("/").filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { page: "home" };
    if (parts[0] === "work" && parts[1]) return { page: "project", id: parts[1] };
    if (PAGES.indexOf(parts[0]) > -1) return { page: parts[0] };
    return { page: "notfound" };
  }

  function pageTitle(r) {
    var me = state.lang === "ko" ? "김주하" : site.name;
    if (r.page === "home") return u("meta.title");
    if (r.page === "project") { var p = projectById(r.id); return (p ? p.title : u("notFound.title")) + " — " + me; }
    if (r.page === "notfound") return u("notFound.title") + " — " + me;
    return u("nav." + r.page) + " — " + me;
  }

  function setMeta(r) {
    document.documentElement.lang = state.lang === "ko" ? "ko" : "en";
    document.title = pageTitle(r);
    var desc = u("meta.description");
    if (r.page === "project") { var p = projectById(r.id); if (p) desc = t(p.summary); }
    var m = $('meta[name="description"]'); if (m) m.setAttribute("content", desc);
    var og = $('meta[property="og:title"]'); if (og) og.setAttribute("content", document.title);
    var ogd = $('meta[property="og:description"]'); if (ogd) ogd.setAttribute("content", desc);
    document.body.setAttribute("data-page", r.page);
  }

  function render(opts) {
    opts = opts || {};
    var r = parseRoute();
    if (!r) return;
    if (r.legacy) { history.replaceState(null, "", "#/" + r.page); }

    var key = r.page + "/" + (r.id || "");
    var isNewPage = key !== state.routeKey;
    var first = state.routeKey === null;
    var html = (views[r.page] || views.notfound)(r);
    var main = $("#main");
    var token = ++state.renderToken;

    function swap() {
      if (token !== state.renderToken) return;
      main.innerHTML = html;
      setMeta(r);
      updateActiveNav();
      bindPage(r);
      revealAll(!isNewPage || opts.silent);
      if (isNewPage) {
        window.scrollTo(0, 0);
        if (!first) main.focus({ preventScroll: true });
      }
      main.classList.remove("is-leaving");
    }

    state.routeKey = key;
    closeMenu(false);
    if (isNewPage && !first && !motionQuery.matches) {
      main.classList.add("is-leaving");
      setTimeout(swap, 200);
    } else {
      swap();
    }
  }

  /* ---------- page behaviour ------------------------------------------ */
  function bindPage(r) {
    if (r.page === "work") {
      $$(".filter").forEach(function (b) {
        b.addEventListener("click", function () { setFilter(b.getAttribute("data-filter")); });
      });
    }
  }

  function setFilter(f) {
    if (f === state.filter) return;
    state.filter = f;
    $$(".filter").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === f)); });
    var box = $("#workResults");
    var apply = function () {
      box.innerHTML = workResults();
      $("#workCount").textContent = workCount();
      revealAll(true);
      box.classList.remove("is-filtering");
    };
    if (motionQuery.matches) { apply(); return; }
    box.classList.add("is-filtering");
    setTimeout(apply, 180);
  }

  /* entrance animation: elements with [data-reveal] fade in once */
  var observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); observer.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }) : null;

  function revealAll(immediate) {
    var els = $$("#main [data-reveal]");
    if (immediate || !observer || motionQuery.matches) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    els.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i, 5) * 60 + "ms";
      observer.observe(el);
    });
  }

  /* missing images: fall back to the typographic cover, or remove quietly */
  document.addEventListener("error", function (e) {
    var el = e.target;
    if (!el || el.tagName !== "IMG") return;
    var media = el.closest("[data-media]");
    el.remove();
    if (!media) return;
    if (media.querySelector(".type-cover")) {
      media.classList.add("is-typographic");
      media.querySelector(".type-cover").setAttribute("aria-hidden", "false");
    } else {
      var fig = media.closest("figure") || media;
      fig.hidden = true;
      // if a whole gallery is missing, drop its section too
      var group = fig.closest("[data-gallery]");
      if (group && !$$("figure:not([hidden])", group).length) {
        group.hidden = true;
        var sec = group.closest(".detail-section");
        if (sec) sec.hidden = true;
      }
    }
  }, true);

  /* ---------- image viewer -------------------------------------------- */
  var viewer = { el: null, items: [], i: 0, opener: null };
  function buildViewer() {
    var d = document.createElement("dialog");
    d.className = "viewer";
    d.innerHTML = '<div class="viewer__inner">' +
      '<figure class="viewer__figure"><img class="viewer__img" alt=""><figcaption class="viewer__caption caption"></figcaption></figure>' +
      '<div class="viewer__bar">' +
        '<span class="viewer__count num"></span>' +
        '<span class="viewer__nav">' +
          '<button type="button" class="viewer__btn" data-viewer="prev"><span aria-hidden="true">←</span><span class="visually-hidden" data-label="gallery.prev"></span></button>' +
          '<button type="button" class="viewer__btn" data-viewer="next"><span aria-hidden="true">→</span><span class="visually-hidden" data-label="gallery.next"></span></button>' +
        "</span>" +
        '<button type="button" class="viewer__btn viewer__close" data-viewer="close"><span data-label="gallery.close"></span><span aria-hidden="true">×</span></button>' +
      "</div></div>";
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-viewer]");
      if (b) { var a = b.getAttribute("data-viewer"); if (a === "close") d.close(); else showItem(viewer.i + (a === "next" ? 1 : -1)); return; }
      if (e.target === d || e.target.classList.contains("viewer__inner")) d.close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") showItem(viewer.i + 1);
      if (e.key === "ArrowLeft") showItem(viewer.i - 1);
    });
    d.addEventListener("close", function () { document.body.classList.remove("viewer-open"); if (viewer.opener) viewer.opener.focus(); });
    viewer.el = d;
  }
  function showItem(i) {
    var n = viewer.items.length;
    viewer.i = (i + n) % n;
    var b = viewer.items[viewer.i], d = viewer.el;
    var img = $(".viewer__img", d);
    img.src = b.getAttribute("data-src");
    img.alt = b.getAttribute("data-alt") || "";
    $(".viewer__caption", d).textContent = b.getAttribute("data-caption") || "";
    $(".viewer__count", d).textContent = n > 1 ? pad(viewer.i + 1) + " / " + pad(n) : "";
    $(".viewer__nav", d).hidden = n < 2;
  }
  function openViewer(btn) {
    if (!viewer.el) buildViewer();
    var d = viewer.el;
    d.setAttribute("aria-label", u("gallery.dialog"));
    $$("[data-label]", d).forEach(function (el) { el.textContent = u(el.getAttribute("data-label")); });
    var group = btn.closest("[data-gallery]");
    viewer.items = $$(".figure__open", group).filter(function (b) { return !b.closest("figure").hidden; });
    viewer.opener = btn;
    showItem(viewer.items.indexOf(btn));
    document.body.classList.add("viewer-open");
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    $(".viewer__close", d).focus();
  }

  /* ---------- mobile menu --------------------------------------------- */
  var menuToggle = $("#menuToggle");
  function openMenu() {
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    $("#menuToggle .menu-toggle-label").textContent = u("nav.close");
    ["#main", "#siteFooter"].forEach(function (s) { $(s).setAttribute("inert", ""); });
    setTimeout(function () { var first = $("#primaryNav a"); if (first) first.focus(); }, 60);
  }
  function closeMenu(returnFocus) {
    if (!document.body.classList.contains("menu-open")) return;
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    $("#menuToggle .menu-toggle-label").textContent = u("nav.menu");
    ["#main", "#siteFooter"].forEach(function (s) { $(s).removeAttribute("inert"); });
    if (returnFocus) menuToggle.focus();
  }
  menuToggle.addEventListener("click", function () {
    if (document.body.classList.contains("menu-open")) closeMenu(true); else openMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu(true);
    if (e.key === "Tab" && document.body.classList.contains("menu-open")) {
      var f = $$("#primaryNav a, #primaryNav button").concat([menuToggle]);
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.matchMedia("(min-width: 960px)").addEventListener("change", function (m) { if (m.matches) closeMenu(false); });

  /* ---------- global events ------------------------------------------- */
  document.addEventListener("click", function (e) {
    var langBtn = e.target.closest(".lang-switch button");
    if (langBtn) {
      var lang = langBtn.getAttribute("data-lang");
      if (lang !== state.lang) {
        state.lang = lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch (err) {}
        renderChrome();
        render({ silent: true });
      }
      return;
    }
    var fig = e.target.closest(".figure__open");
    if (fig) { openViewer(fig); return; }
    if (e.target.closest("#toTop")) {
      window.scrollTo({ top: 0, behavior: motionQuery.matches ? "auto" : "smooth" });
      $(".wordmark").focus({ preventScroll: true });
      return;
    }
    var skip = e.target.closest(".skip-link");
    if (skip) { e.preventDefault(); $("#main").focus(); return; }
    // clicking the link of the page you're on: just go to top
    var a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute("href") === location.hash) {
      closeMenu(false);
      window.scrollTo({ top: 0, behavior: motionQuery.matches ? "auto" : "smooth" });
    }
  });

  var header = $("#siteHeader");
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { header.classList.toggle("is-scrolled", window.scrollY > 8); ticking = false; });
  }, { passive: true });

  window.addEventListener("hashchange", function () { render(); });

  /* ---------- boot ---------------------------------------------------- */
  document.documentElement.classList.add("js");
  if (!motionQuery.matches) document.documentElement.classList.add("motion");
  renderChrome();
  render();
  checkResume();
})();
