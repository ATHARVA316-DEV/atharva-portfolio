/* ==========================================================================
   Project Detail Page Script (project.html?id=<slug>)
   Loads project data from window.PROJECTS and renders full engineering view.
   ========================================================================== */

(function () {
  "use strict";

  const projects = window.PROJECTS || [];
  const categoryLabels = window.CATEGORY_LABELS || {};
  const container = document.getElementById("project-container");

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile nav toggle */
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Toast helper & Resume PDF graceful check */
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

  document.querySelectorAll("[data-resume-link='true']").forEach((link) => {
    link.addEventListener("click", async (event) => {
      const href = link.getAttribute("href");
      if (!href || window.location.protocol === "file:") return;
      try {
        const res = await fetch(href, { method: "HEAD" });
        if (!res.ok) {
          event.preventDefault();
          showToast("Resume PDF placeholder: drop your file at " + href);
        }
      } catch (_err) {
        /* Fallback to normal navigation */
      }
    });
  });

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initLightbox(items) {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!modal || !imgEl || !capEl || !items.length) return { open: () => {} };

    let idx = 0;
    let lastFocus = null;

    if (prevBtn) prevBtn.hidden = items.length < 2;
    if (nextBtn) nextBtn.hidden = items.length < 2;

    function show(nextIdx) {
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
        '<h1>Project Not Found</h1>' +
        '<p>' + msg + '</p>' +
        '<a class="btn btn-primary" href="index.html#projects">&larr; Back to All Projects</a>' +
      '</div>';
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

  document.title = project.title + " — Atharva M";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.shortDescription);

  const actionButtons = [
    '<a class="btn btn-primary" href="' + esc(project.github) + '" target="_blank" rel="noopener">View on GitHub &nearr;</a>'
  ];
  if (project.demo) {
    actionButtons.push(
      '<a class="btn btn-outline" href="' + esc(project.demo) + '" target="_blank" rel="noopener">Open Live Demo &nearr;</a>'
    );
  }
  (project.secondaryLinks || []).forEach((s) => {
    actionButtons.push(
      '<a class="btn btn-outline" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + ' &nearr;</a>'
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

  const galleryList = project.gallery && project.gallery.length
    ? project.gallery
    : [{ src: project.cover, alt: project.coverAlt || project.title, caption: project.title }];

  const galleryHtml = galleryList
    .map(
      (img, i) =>
        '<figure class="detail-gallery-item">' +
          '<button class="detail-gallery-btn" type="button" data-detail-img="' + i + '" aria-label="Zoom image: ' + esc(img.caption || img.alt || project.title) + '">' +
            '<img src="' + esc(img.src) + '" alt="' + esc(img.alt || project.title) + '" loading="' + (i === 0 ? "eager" : "lazy") + '" />' +
            '<figcaption class="detail-gallery-cap mono">' + esc(img.caption || "") + '</figcaption>' +
          '</button>' +
        '</figure>'
    )
    .join("");

  const overviewHtml = (project.overview || [])
    .map((p) => "<p>" + esc(p) + "</p>")
    .join("");

  const featuresHtml = (project.features || [])
    .map((f) => "<li>" + esc(f) + "</li>")
    .join("");

  const tagsHtml = (project.tags || [])
    .map((t) => '<span class="tag">' + esc(t) + '</span>')
    .join("");

  container.innerHTML =
    '<nav class="breadcrumb mono" aria-label="Breadcrumb">' +
      '<a href="index.html">Home</a>' +
      '<span aria-hidden="true">/</span>' +
      '<a href="index.html#projects">Projects</a>' +
      '<span aria-hidden="true">/</span>' +
      '<span>' + esc(project.title) + '</span>' +
    '</nav>' +

    '<header class="detail-header">' +
      '<span class="detail-cat mono">' + esc(catLabel) + '</span>' +
      '<h1 class="detail-title">' + esc(project.title) + '</h1>' +
      '<p class="detail-summary">' + esc(project.shortDescription) + '</p>' +
      '<div class="detail-actions">' + actionButtons.join("") + '</div>' +
    '</header>' +

    '<section class="metrics-bar" aria-label="Key engineering metrics">' +
      metricsHtml +
    '</section>' +

    '<section class="detail-gallery" aria-label="Project gallery">' +
      '<div class="detail-gallery-grid" id="detail-gallery-grid">' +
        galleryHtml +
      '</div>' +
    '</section>' +

    '<div class="detail-body-grid">' +
      '<div class="detail-content">' +
        '<section class="detail-section">' +
          '<h2>Engineering Overview</h2>' +
          overviewHtml +
        '</section>' +
        '<section class="detail-section">' +
          '<h2>Architecture &amp; Key Highlights</h2>' +
          '<ul class="feature-list">' + featuresHtml + '</ul>' +
        '</section>' +
      '</div>' +

      '<aside class="detail-sidebar">' +
        '<div class="sidebar-card">' +
          '<h3>Project Metadata</h3>' +
          '<dl class="sidebar-meta-list">' +
            '<div class="sidebar-meta-row"><dt>Domain</dt><dd>' + esc(catLabel) + '</dd></div>' +
            '<div class="sidebar-meta-row"><dt>Role</dt><dd>' + esc(project.role || "Engineering Build") + '</dd></div>' +
            '<div class="sidebar-meta-row"><dt>Context</dt><dd>' + esc(project.timeline || "Open Source") + '</dd></div>' +
          '</dl>' +
        '</div>' +

        '<div class="sidebar-card">' +
          '<h3>Tools &amp; Stack</h3>' +
          '<div class="tag-list">' + tagsHtml + '</div>' +
        '</div>' +
      '</aside>' +
    '</div>' +

    '<nav class="project-pager" aria-label="Project navigation">' +
      '<a class="pager-link" href="project.html?id=' + encodeURIComponent(prevProject.id) + '">' +
        '<span class="pager-label mono">&larr; Previous Project</span>' +
        '<span class="pager-title">' + esc(prevProject.title) + '</span>' +
      '</a>' +
      '<a class="pager-link pager-next" href="project.html?id=' + encodeURIComponent(nextProject.id) + '">' +
        '<span class="pager-label mono">Next Project &rarr;</span>' +
        '<span class="pager-title">' + esc(nextProject.title) + '</span>' +
      '</a>' +
    '</nav>';

  const lightbox = initLightbox(galleryList);
  const galleryGrid = document.getElementById("detail-gallery-grid");
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".detail-gallery-btn");
      if (!btn) return;
      const i = parseInt(btn.getAttribute("data-detail-img"), 10);
      if (!Number.isNaN(i)) lightbox.open(i);
    });
  }
})();
