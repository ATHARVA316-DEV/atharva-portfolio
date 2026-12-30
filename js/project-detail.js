/* ==========================================================================
   Project Case-Study Detail Script (project.html?id=<slug>) — v5
   Blur-up images, View Transitions, Prev/Next preload, 1.5x schematic zoom,
   honest Resume PDF download progress, and oscilloscope PROBE cursor.
   ========================================================================== */

(function () {
  "use strict";

  const projects = window.PROJECTS || [];
  const categoryLabels = window.CATEGORY_LABELS || {};
  const container = document.getElementById("project-container");

  const isFinePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(
    navigator.connection &&
      (navigator.connection.saveData || navigator.connection.effectiveType === "2g")
  );

  const TEST_POINT_HTML =
    '<svg class="cursor-tp-svg" width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">' +
      '<circle cx="19" cy="19" r="15.5" stroke="#34d399" stroke-width="1" stroke-dasharray="3 2.5" opacity="0.72"/>' +
      '<circle cx="19" cy="19" r="8.5" fill="rgba(16,185,129,0.16)" stroke="#34d399" stroke-width="2.1"/>' +
      '<circle cx="19" cy="19" r="3.2" fill="#060807" stroke="#34d399" stroke-width="1"/>' +
      '<path d="M19 1.5V6M19 32V36.5M1.5 19H6M32 19H36.5" stroke="#34d399" stroke-width="1.2" stroke-linecap="round"/>' +
      '<text x="31" y="7" fill="#34d399" font-family="IBM Plex Mono, monospace" font-size="6.5" font-weight="600" letter-spacing="0.06em">TP</text>' +
    '</svg>';

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* LOADING STATE #5: No white flash */
  requestAnimationFrame(() => document.body.classList.add("page-ready"));
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    document.body.classList.add("page-ready");
  });

  if (!prefersReduced) {
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        link.target === "_blank" ||
        href.endsWith(".pdf") ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) return;
      if ("startViewTransition" in document && CSS.supports("view-transition-name: root")) return;

      event.preventDefault();
      document.body.classList.add("page-leaving");
      setTimeout(() => {
        window.location.href = href;
      }, 200);
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Reading Scroll Progress */
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    let pTick = false;
    const updateProgress = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? Math.min(1, Math.max(0, top / height)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      pTick = false;
    };
    updateProgress();
    window.addEventListener(
      "scroll",
      () => {
        if (!pTick) {
          requestAnimationFrame(updateProgress);
          pTick = true;
        }
      },
      { passive: true }
    );
  }

  /* Header scroll & mobile drawer */
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) setOpen(false);
    });
  }

  /* Toast */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* LOADING STATE #7: Honest byte-level Resume PDF download progress */
  async function downloadResumeWithProgress(url) {
    const hud = document.getElementById("download-hud");
    const labelEl = document.getElementById("download-hud-label");
    const pctEl = document.getElementById("download-hud-pct");
    const barEl = document.getElementById("download-bar-fill");
    const progEl = document.getElementById("download-progressbar");

    if (!hud || !window.ReadableStream || window.location.protocol === "file:") {
      window.open(url, "_blank", "noopener");
      return;
    }

    try {
      const res = await fetch(url);
      if (!res.ok) {
        showToast("Resume PDF placeholder: add your file at " + url);
        return;
      }
      const total = parseInt(res.headers.get("Content-Length") || "0", 10);
      if (!total || !res.body) {
        window.open(url, "_blank", "noopener");
        return;
      }

      hud.hidden = false;
      labelEl.textContent = "Downloading Resume…";
      pctEl.textContent = "0%";
      barEl.style.width = "0%";
      progEl.setAttribute("aria-valuenow", "0");

      const reader = res.body.getReader();
      const chunks = [];
      let loaded = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        const pct = Math.min(100, Math.round((loaded / total) * 100));
        pctEl.textContent = pct + "%";
        barEl.style.width = pct + "%";
        progEl.setAttribute("aria-valuenow", String(pct));
      }

      const blobUrl = URL.createObjectURL(new Blob(chunks, { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "Atharva_M_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      labelEl.textContent = "Resume Saved ✓";
      setTimeout(() => {
        hud.hidden = true;
        URL.revokeObjectURL(blobUrl);
      }, 1800);
    } catch (_err) {
      hud.hidden = true;
      window.open(url, "_blank", "noopener");
    }
  }

  document.querySelectorAll("[data-resume-link='true']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || window.location.protocol === "file:") return;
      event.preventDefault();
      downloadResumeWithProgress(href);
    });
  });

  /* LOADING STATE #3: Blur-Up image loader */
  function hydrateBlurImages(root) {
    (root || document).querySelectorAll("img.img-blur-up:not(.is-loaded)").forEach((img) => {
      const done = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth > 0) {
        done();
        return;
      }
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      setTimeout(done, 2200);
    });
  }

  function observeReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => obs.observe(el));
  }

  /* Custom Desktop Electronics Oscilloscope PROBE Cursor */
  function initDesktopCursor() {
    if (!isFinePointer || prefersReduced) return;
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100;
    let isProbeMode = false;

    document.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      mx = event.clientX;
      my = event.clientY;
      dot.style.transform = "translate3d(" + mx + "px, " + my + "px, 0) translate(-50%, -50%)";
      document.body.classList.add("cursor-active");
    });

    document.addEventListener("pointerleave", () => {
      document.body.classList.remove("cursor-active");
    });

    document.addEventListener("pointerover", (event) => {
      if (event.target.closest("[data-cursor='view']")) {
        document.body.classList.add("cursor-view");
        document.body.classList.remove("cursor-hover");
        if (!isProbeMode) {
          ring.innerHTML = TEST_POINT_HTML;
          isProbeMode = true;
        }
      } else if (event.target.closest("a, button")) {
        document.body.classList.add("cursor-hover");
        document.body.classList.remove("cursor-view");
        if (isProbeMode) {
          ring.textContent = "";
          isProbeMode = false;
        }
      } else {
        document.body.classList.remove("cursor-hover", "cursor-view");
        if (isProbeMode) {
          ring.textContent = "";
          isProbeMode = false;
        }
      }
    });

    function tick() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px, " + ry.toFixed(1) + "px, 0) translate(-50%, -50%)";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Lightbox with touch swipe + TRANSITION #4 1.5x Zoom */
  function initLightbox(items) {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const zoomBtn = document.getElementById("lightbox-zoom-btn");
    const zoomStage = document.getElementById("lightbox-zoom-stage");
    if (!modal || !imgEl || !capEl || !items.length) return { open: () => {} };

    let idx = 0;
    let lastFocus = null;
    let touchStartX = 0;
    let zoomed = false;

    function setZoom(next) {
      zoomed = Boolean(next);
      if (zoomStage) {
        zoomStage.classList.toggle("is-zoomed", zoomed);
        if (!zoomed) {
          zoomStage.style.setProperty("--zx", "50%");
          zoomStage.style.setProperty("--zy", "50%");
        }
      }
      if (zoomBtn) {
        zoomBtn.setAttribute("aria-pressed", String(zoomed));
        zoomBtn.textContent = zoomed ? "Reset Zoom" : "Zoom 1.5×";
      }
    }

    if (zoomBtn) zoomBtn.addEventListener("click", () => setZoom(!zoomed));
    if (zoomStage) {
      zoomStage.addEventListener("pointermove", (event) => {
        if (!zoomed || event.pointerType !== "mouse") return;
        const rect = zoomStage.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
        zoomStage.style.setProperty("--zx", x.toFixed(1) + "%");
        zoomStage.style.setProperty("--zy", y.toFixed(1) + "%");
      });
    }

    if (prevBtn) prevBtn.hidden = items.length < 2;
    if (nextBtn) nextBtn.hidden = items.length < 2;

    function show(nextIdx) {
      setZoom(false);
      idx = (nextIdx + items.length) % items.length;
      const item = items[idx];
      imgEl.src = item.src;
      imgEl.alt = item.alt || "";
      capEl.textContent = item.caption || item.alt || "";
    }

    function open(startIdx) {
      lastFocus = document.activeElement;
      show(startIdx);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      setZoom(false);
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => show(idx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => show(idx + 1));
    modal.addEventListener("click", (event) => {
      if (event.target === modal) close();
    });
    modal.addEventListener(
      "touchstart",
      (event) => {
        if (event.changedTouches && event.changedTouches[0]) {
          touchStartX = event.changedTouches[0].clientX;
        }
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      (event) => {
        if (zoomed || !event.changedTouches || !event.changedTouches[0] || items.length < 2) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 48) show(deltaX < 0 ? idx + 1 : idx - 1);
      },
      { passive: true }
    );
    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft" && items.length > 1) show(idx - 1);
      if (event.key === "ArrowRight" && items.length > 1) show(idx + 1);
    });

    return { open };
  }

  function renderNotFound(requestedId) {
    if (!container) return;
    document.title = "Project Not Found — Atharva M";
    const msg = requestedId
      ? 'No project matched "' + esc(requestedId) + '". It may have been renamed or moved.'
      : "No project ID was provided in the URL.";

    container.innerHTML =
      '<div class="not-found-box">' +
        '<h1>Case Study Not Found</h1>' +
        '<p>' + msg + '</p>' +
        '<a class="btn btn-primary" href="index.html#work">&larr; Back to All Work</a>' +
      '</div>';
    initDesktopCursor();
  }

  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const currentIndex = projects.findIndex((p) => p.id === projectId);

  if (currentIndex === -1) {
    renderNotFound(projectId);
    return;
  }

  const project = projects[currentIndex];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const catLabel = categoryLabels[project.category] || project.category;
  const cs = project.caseStudy || {};

  document.title = project.title + " — Case Study · Atharva M";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.shortDescription);

  const actionButtons = [
    '<a class="btn btn-primary" href="' + esc(project.github) + '" target="_blank" rel="noopener">View on GitHub &#8599;</a>'
  ];
  if (project.demo) {
    actionButtons.push(
      '<a class="btn btn-outline" href="' + esc(project.demo) + '" target="_blank" rel="noopener">Open Live Demo &#8599;</a>'
    );
  }
  (project.secondaryLinks || []).forEach((s) => {
    actionButtons.push(
      '<a class="btn btn-outline" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + ' &#8599;</a>'
    );
  });

  const metricsHtml = (project.metrics || [])
    .map(
      (m) =>
        '<div class="metric-box">' +
          '<span class="metric-label mono">' + esc(m.label) + '</span>' +
          '<span class="metric-value mono">' + esc(m.value) + '</span>' +
        '</div>'
    )
    .join("");

  const galleryList =
    project.gallery && project.gallery.length
      ? project.gallery
      : [{ src: project.cover, alt: project.coverAlt || project.title, caption: project.title }];

  const galleryHtml = galleryList
    .map(
      (img, i) =>
        '<figure class="detail-gallery-item reveal" data-cursor="view">' +
          '<button class="detail-gallery-btn" type="button" data-detail-img="' + i + '" aria-label="Zoom image: ' + esc(img.caption || img.alt || project.title) + '">' +
            '<img class="img-blur-up" src="' + esc(img.src) + '" alt="' + esc(img.alt || project.title) + '" width="800" height="500" loading="lazy" decoding="async" />' +
            '<figcaption class="detail-gallery-cap mono">' + esc(img.caption || "") + '</figcaption>' +
          '</button>' +
        '</figure>'
    )
    .join("");

  const processHtml = (cs.process || [])
    .map((step, i) => '<li><span class="case-list-num">' + String(i + 1).padStart(2, "0") + '</span><span>' + esc(step) + '</span></li>')
    .join("");

  const resultsHtml = (cs.results || [])
    .map((res, i) => '<li><span class="case-list-num">R' + (i + 1) + '</span><span>' + esc(res) + '</span></li>')
    .join("");

  const tagsHtml = (project.tags || []).map((t) => '<span class="tag">' + esc(t) + '</span>').join("");

  container.innerHTML =
    '<nav class="breadcrumb mono reveal" aria-label="Breadcrumb">' +
      '<a href="index.html">Home</a>' +
      '<span aria-hidden="true">/</span>' +
      '<a href="index.html#work">Work</a>' +
      '<span aria-hidden="true">/</span>' +
      '<span>' + esc(project.title) + '</span>' +
    '</nav>' +

    '<header class="detail-header reveal">' +
      '<span class="detail-cat mono">' + esc(catLabel) + (project.highlight ? ' &middot; ' + esc(project.highlight) : '') + '</span>' +
      '<h1 class="detail-title">' + esc(project.title) + '</h1>' +
      '<p class="detail-summary">' + esc(project.shortDescription) + '</p>' +
      '<div class="detail-actions">' + actionButtons.join("") + '</div>' +
    '</header>' +

    '<div class="detail-hero-media reveal" data-cursor="view">' +
      '<button type="button" data-detail-img="0" aria-label="Zoom cover image">' +
        '<img class="img-blur-up" src="' + esc(galleryList[0].src) + '" alt="' + esc(galleryList[0].alt || project.title) + '" width="1200" height="675" loading="eager" fetchpriority="high" decoding="async" />' +
      '</button>' +
    '</div>' +

    '<section class="metrics-bar reveal" aria-label="Key engineering metrics">' +
      metricsHtml +
    '</section>' +

    '<div class="detail-body-grid">' +
      '<div class="detail-content">' +
        (cs.problem
          ? '<section class="case-block reveal"><span class="case-step-kicker mono">01 // PROBLEM</span><h2>The Challenge</h2><p>' + esc(cs.problem) + '</p></section>'
          : "") +
        (cs.solution
          ? '<section class="case-block reveal"><span class="case-step-kicker mono">02 // SOLUTION</span><h2>Architecture &amp; Approach</h2><p>' + esc(cs.solution) + '</p></section>'
          : "") +
        (processHtml
          ? '<section class="case-block reveal"><span class="case-step-kicker mono">03 // PROCESS</span><h2>How It Was Built &amp; Verified</h2><ul class="case-list">' + processHtml + '</ul></section>'
          : "") +
        (resultsHtml
          ? '<section class="case-block reveal"><span class="case-step-kicker mono">04 // RESULTS</span><h2>Verified Outcomes</h2><ul class="case-list">' + resultsHtml + '</ul></section>'
          : "") +
      '</div>' +

      '<aside class="detail-sidebar reveal">' +
        '<div class="sidebar-card">' +
          '<h3>Project Metadata</h3>' +
          '<dl class="sidebar-meta-list">' +
            '<div class="sidebar-meta-row"><dt>Domain</dt><dd>' + esc(catLabel) + '</dd></div>' +
            '<div class="sidebar-meta-row"><dt>Role</dt><dd>' + esc(project.role || "Engineering Build") + '</dd></div>' +
            '<div class="sidebar-meta-row"><dt>Context</dt><dd>' + esc(project.timeline || "Open Source") + '</dd></div>' +
          '</dl>' +
        '</div>' +
        '<div class="sidebar-card"><h3>Tools &amp; Stack</h3><div class="tag-list">' + tagsHtml + '</div></div>' +
        '<div class="sidebar-card"><h3>Quick Links</h3><div class="detail-actions"><a class="btn btn-sm btn-outline" href="index.html#contact">Discuss This Build</a></div></div>' +
      '</aside>' +
    '</div>' +

    (galleryList.length > 0
      ? '<section class="detail-gallery" aria-label="Project gallery">' +
          '<div class="detail-gallery-head reveal"><span class="section-kicker mono">Visual Evidence</span><h2 class="subsection-title">Captures, Waveforms &amp; Hardware</h2></div>' +
          '<div class="detail-gallery-grid" id="detail-gallery-grid">' + galleryHtml + '</div>' +
        '</section>'
      : "") +

    '<nav class="project-pager reveal" aria-label="Project navigation">' +
      '<a class="pager-link" href="project.html?id=' + encodeURIComponent(prevProject.id) + '">' +
        '<span class="pager-label mono">&larr; Previous Case Study</span>' +
        '<span class="pager-title">' + esc(prevProject.title) + '</span>' +
      '</a>' +
      '<a class="pager-link pager-next" href="project.html?id=' + encodeURIComponent(nextProject.id) + '">' +
        '<span class="pager-label mono">Next Case Study &rarr;</span>' +
        '<span class="pager-title">' + esc(nextProject.title) + '</span>' +
      '</a>' +
    '</nav>';

  const lightbox = initLightbox(galleryList);
  container.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-detail-img]");
    if (!btn) return;
    const i = parseInt(btn.getAttribute("data-detail-img"), 10);
    if (!Number.isNaN(i)) lightbox.open(i);
  });

  /* LOADING STATE #8: Preload Previous / Next Case Study covers */
  if (!saveData) {
    [prevProject.cover, nextProject.cover].forEach((url) => {
      if (!url) return;
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  hydrateBlurImages(container);
  observeReveals();
  initDesktopCursor();
})();
