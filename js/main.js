/* ==========================================================================
   Main Portfolio Script (index.html) — v5
   Perceived performance loading states (#1, #3, #4, #5, #7, #8, #9),
   tactile micro-interactions (#1, #2, #3, #4, #7), and oscilloscope PROBE cursor.
   ========================================================================== */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const projects = window.PROJECTS || [];
  const categoryLabels = window.CATEGORY_LABELS || {};
  const galleryItems = window.LAB_GALLERY || [];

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

  /* LOADING STATE #5: Smooth page-transition fade + bfcache reset */
  function initPageTransitions() {
    requestAnimationFrame(() => document.body.classList.add("page-ready"));
    window.addEventListener("pageshow", () => {
      document.body.classList.remove("page-leaving");
      document.body.classList.add("page-ready");
    });

    if (prefersReduced) return;

    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.target === "_blank" ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        href.endsWith(".pdf")
      ) {
        return;
      }
      if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) return;

      /* Let native View Transitions API handle cross-doc fades where supported */
      if ("startViewTransition" in document && CSS.supports("view-transition-name: root")) {
        return;
      }

      event.preventDefault();
      document.body.classList.add("page-leaving");
      setTimeout(() => {
        window.location.href = href;
      }, 200);
    });
  }

  /* Toast helper */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  /* LOADING STATE #3: Blur-Up Images (LQIP crossfade with safety fallback) */
  function hydrateBlurImages(root) {
    const imgs = (root || document).querySelectorAll("img.img-blur-up:not(.is-loaded)");
    imgs.forEach((img) => {
      const done = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth > 0) {
        done();
        return;
      }
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      /* Safety fallback so an image can never stay invisible */
      setTimeout(done, 2200);
    });
  }

  /* LOADING STATE #1: Prefetch on Intent (Desktop + Mobile, saveData-aware) */
  const prefetchedIds = new Set();
  let prefetchedDetailDoc = false;
  function prefetchProject(projectId) {
    if (saveData || !projectId || prefetchedIds.has(projectId)) return;
    prefetchedIds.add(projectId);

    if (!prefetchedDetailDoc && window.location.protocol !== "file:") {
      prefetchedDetailDoc = true;
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = "project.html";
      document.head.appendChild(link);
    }

    const p = projects.find((item) => item.id === projectId);
    if (!p) return;
    const urls = new Set([p.cover, ...(p.gallery || []).slice(0, 2).map((g) => g.src)]);
    urls.forEach((url) => {
      if (!url) return;
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  /* LOADING STATE #7: Honest Byte-Level Resume PDF Download Progress */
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
        /* Fall back cleanly if server omits Content-Length */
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

      const blob = new Blob(chunks, { type: "application/pdf" });
      const blobUrl = URL.createObjectURL(blob);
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

  /* Scroll-reveal observer */
  let revealObserver = null;
  function observeReveals(root) {
    const targets = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    if (!targets.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
    }
    targets.forEach((el) => revealObserver.observe(el));
  }

  /* Hydrate config, TRANSITION #7 Copy Button Morph & LOADING STATE #7 Resume */
  function hydrateConfig() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (config[key]) el.textContent = config[key];
    });

    const emailLink = document.getElementById("contact-email-link");
    if (emailLink && config.email) {
      emailLink.href = "mailto:" + config.email;
      emailLink.textContent = config.email;
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && config.email) {
      copyBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(config.email);
          } else {
            const tmp = document.createElement("textarea");
            tmp.value = config.email;
            tmp.style.position = "fixed";
            tmp.style.opacity = "0";
            document.body.appendChild(tmp);
            tmp.select();
            document.execCommand("copy");
            tmp.remove();
          }
          copyBtn.textContent = "Copied ✓";
          copyBtn.classList.add("is-success");
          showToast("Copied " + config.email);
          setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("is-success");
          }, 1800);
        } catch (_err) {
          showToast("Email: " + config.email);
        }
      });
    }

    document.querySelectorAll("[data-resume-link='true']").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || window.location.protocol === "file:") return;
        event.preventDefault();
        downloadResumeWithProgress(href);
      });
    });
  }

  /* Navigation drawer, header scroll & scroll spy */
  function initNav() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");

    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    function setNavOpen(open) {
      if (!toggle || !nav) return;
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    }

    if (toggle && nav) {
      toggle.addEventListener("click", () => setNavOpen(!nav.classList.contains("open")));
      nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setNavOpen(false)));
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("open")) setNavOpen(false);
      });
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
            }
          });
        },
        { rootMargin: "-38% 0px -52% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* Attach cursor-aware 1.5x zoom helper (TRANSITION #4) */
  function attachZoomControl(stageEl, btnEl) {
    if (!stageEl || !btnEl) return { reset: () => {} };
    let zoomed = false;

    function setZoom(next) {
      zoomed = Boolean(next);
      stageEl.classList.toggle("is-zoomed", zoomed);
      btnEl.setAttribute("aria-pressed", String(zoomed));
      btnEl.textContent = zoomed ? "Reset Zoom" : "Zoom 1.5×";
      if (!zoomed) {
        stageEl.style.setProperty("--zx", "50%");
        stageEl.style.setProperty("--zy", "50%");
      }
    }

    btnEl.addEventListener("click", () => setZoom(!zoomed));
    stageEl.addEventListener("pointermove", (event) => {
      if (!zoomed || event.pointerType !== "mouse") return;
      const rect = stageEl.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      stageEl.style.setProperty("--zx", x.toFixed(1) + "%");
      stageEl.style.setProperty("--zy", y.toFixed(1) + "%");
    });

    stageEl.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      if (zoomed) setZoom(false);
    });

    return { reset: () => setZoom(false) };
  }

  /* TRANSITION #2, #3, #4: Native <dialog> Quick View Modal + Angle Switcher */
  let openQuickViewFn = () => {};
  function initQuickView() {
    const dialog = document.getElementById("quickview-dialog");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const closeBtn = document.getElementById("qv-close-btn");
    const zoomBtn = document.getElementById("qv-zoom-btn");
    const stage = document.getElementById("qv-stage");
    const imgEl = document.getElementById("qv-img");
    const capEl = document.getElementById("qv-caption");
    const anglesEl = document.getElementById("qv-angles");
    const kickerEl = document.getElementById("qv-kicker");
    const titleEl = document.getElementById("qv-title");
    const descEl = document.getElementById("qv-desc");
    const metricsEl = document.getElementById("qv-metrics");
    const csEl = document.getElementById("qv-cs-pair");
    const detailLink = document.getElementById("qv-detail-link");
    const ghLink = document.getElementById("qv-github-link");

    const zoom = attachZoomControl(stage, zoomBtn);
    let qvLoadToken = 0;

    function selectImage(gallery, index) {
      const item = gallery[index];
      if (!item) return;
      const token = ++qvLoadToken;
      zoom.reset();

      imgEl.style.opacity = "0";
      const loader = new Image();
      loader.decoding = "async";
      loader.onload = loader.onerror = () => {
        /* Ignore stale loads if user clicked another angle rapidly */
        if (token !== qvLoadToken) return;
        imgEl.src = item.src;
        imgEl.alt = item.alt || "";
        capEl.textContent = item.caption || item.alt || "";
        imgEl.classList.add("is-loaded");
        imgEl.style.opacity = "1";
      };
      loader.src = item.src;

      anglesEl.querySelectorAll(".qv-angle-btn").forEach((b, i) => {
        b.setAttribute("aria-pressed", String(i === index));
      });
    }

    openQuickViewFn = function (projectId) {
      const p = projects.find((item) => item.id === projectId);
      if (!p) return;

      const catLabel = categoryLabels[p.category] || p.category;
      const gallery = p.gallery && p.gallery.length
        ? p.gallery
        : [{ src: p.cover, alt: p.coverAlt || p.title, caption: p.title }];
      const cs = p.caseStudy || {};

      kickerEl.textContent = catLabel + (p.highlight ? " · " + p.highlight : "");
      titleEl.textContent = p.title;
      descEl.textContent = p.shortDescription;
      detailLink.href = "project.html?id=" + encodeURIComponent(p.id);
      ghLink.href = p.github;

      metricsEl.innerHTML = (p.metrics || [])
        .map((m) => '<div class="qv-metric"><span>' + esc(m.label) + '</span><strong>' + esc(m.value) + '</strong></div>')
        .join("");

      csEl.innerHTML =
        (cs.problem ? '<div><strong>Problem:</strong> ' + esc(cs.problem) + '</div>' : "") +
        (cs.solution ? '<div><strong>Solution:</strong> ' + esc(cs.solution) + '</div>' : "");

      if (gallery.length > 1) {
        anglesEl.innerHTML = gallery
          .map(
            (_g, i) =>
              '<button class="qv-angle-btn" type="button" data-qv-angle="' + i + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">View 0' + (i + 1) + '</button>'
          )
          .join("");
        anglesEl.hidden = false;
      } else {
        anglesEl.innerHTML = "";
        anglesEl.hidden = true;
      }

      selectImage(gallery, 0);
      anglesEl.onclick = (event) => {
        const btn = event.target.closest("[data-qv-angle]");
        if (!btn) return;
        selectImage(gallery, parseInt(btn.getAttribute("data-qv-angle"), 10));
      };

      dialog.showModal();
      prefetchProject(projectId);
    };

    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => zoom.reset());
  }

  /* Render Top 6 Featured Collage (TRANSITION #1 2nd image swap + #2 Quick View + #1 Prefetch) */
  function initFeatured() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;

    const featured = projects.filter((p) => p.featured).slice(0, 6);
    grid.innerHTML = featured
      .map((p, idx) => {
        const spanClass = p.span === "wide" ? "span-wide" : "span-narrow";
        const catLabel = categoryLabels[p.category] || p.category;
        const detailUrl = "project.html?id=" + encodeURIComponent(p.id);
        const visibleTags = (p.tags || []).slice(0, 3);
        const num = String(idx + 1).padStart(2, "0");
        const secondaryImg = p.gallery && p.gallery.length > 1 ? p.gallery[1] : null;
        const hasAltClass = secondaryImg ? " has-alt" : "";

        return (
          '<article class="featured-card ' + spanClass + hasAltClass + ' reveal" style="--reveal-delay:' + ((idx % 2) * 90) + 'ms" data-cursor="view" data-prefetch-id="' + esc(p.id) + '">' +
            '<a class="featured-card-link" href="' + esc(detailUrl) + '">' +
              '<div class="featured-thumb-wrap">' +
                '<img class="featured-thumb featured-thumb-primary img-blur-up" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" width="800" height="500" loading="' + (idx < 2 ? "eager" : "lazy") + '" decoding="async" />' +
                (secondaryImg
                  ? '<img class="featured-thumb featured-thumb-secondary" src="' + esc(secondaryImg.src) + '" alt="" aria-hidden="true" width="800" height="500" loading="lazy" decoding="async" />'
                  : '') +
                '<div class="featured-badges">' +
                  '<span class="pill-badge pill-cat">' + esc(catLabel) + '</span>' +
                  (p.highlight ? '<span class="pill-badge pill-metric">' + esc(p.highlight) + '</span>' : '') +
                '</div>' +
                (secondaryImg
                  ? '<div class="thumb-dots" role="group" aria-label="Switch preview image">' +
                      '<button class="thumb-dot" type="button" data-dot-mode="primary" aria-pressed="true" aria-label="Show primary image"></button>' +
                      '<button class="thumb-dot" type="button" data-dot-mode="alt" aria-pressed="false" aria-label="Show secondary image"></button>' +
                    '</div>'
                  : '') +
              '</div>' +
              '<div class="featured-body">' +
                '<div class="featured-title-row">' +
                  '<h3 class="featured-title">' + esc(p.title) + '</h3>' +
                  '<span class="featured-arrow" aria-hidden="true">&#8599;</span>' +
                '</div>' +
                '<p class="featured-desc">' + esc(p.shortDescription) + '</p>' +
                '<div class="featured-footer">' +
                  '<div class="tag-list">' +
                    visibleTags.map((t) => '<span class="tag">' + esc(t) + '</span>').join("") +
                  '</div>' +
                  '<div class="featured-footer-actions">' +
                    '<button class="qv-trigger-btn" type="button" data-quickview-id="' + esc(p.id) + '">Quick View</button>' +
                    '<span class="index-num">/' + num + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</a>' +
          '</article>'
        );
      })
      .join("");

    hydrateBlurImages(grid);
    observeReveals(grid);

    /* Tap-safe dot switcher (mobile) & Quick View button inside card */
    grid.addEventListener("click", (event) => {
      const dot = event.target.closest(".thumb-dot");
      if (dot) {
        event.preventDefault();
        event.stopPropagation();
        const card = dot.closest(".featured-card");
        const mode = dot.getAttribute("data-dot-mode");
        card.classList.toggle("show-alt", mode === "alt");
        card.querySelectorAll(".thumb-dot").forEach((d) => {
          d.setAttribute("aria-pressed", String(d === dot));
        });
        return;
      }

      const qvBtn = event.target.closest("[data-quickview-id]");
      if (qvBtn) {
        event.preventDefault();
        event.stopPropagation();
        openQuickViewFn(qvBtn.getAttribute("data-quickview-id"));
      }
    });

    /* Prefetch on intent (desktop pointerenter + mobile touchstart) */
    grid.querySelectorAll("[data-prefetch-id]").forEach((card) => {
      const id = card.getAttribute("data-prefetch-id");
      card.addEventListener("pointerenter", () => prefetchProject(id), { once: true });
      card.addEventListener("touchstart", () => prefetchProject(id), { once: true, passive: true });
    });

    if (isFinePointer && !prefersReduced) {
      grid.querySelectorAll(".featured-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
          card.style.setProperty("--my", (event.clientY - rect.top) + "px");
        });
      });
    }
  }

  /* Render Filterable Archive (All 15 Projects) */
  function initArchive() {
    const listEl = document.getElementById("archive-list");
    const filterBar = document.getElementById("project-filters");
    if (!listEl) return;

    const counts = { all: projects.length, vlsi: 0, hardware: 0, ai: 0 };
    projects.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    Object.keys(counts).forEach((key) => {
      const el = document.getElementById("count-" + key);
      if (el) el.textContent = String(counts[key]);
    });

    function render(filter) {
      const items = filter === "all" ? projects : projects.filter((p) => p.category === filter);
      listEl.innerHTML = items
        .map((p, i) => {
          const catLabel = categoryLabels[p.category] || p.category;
          const detailUrl = "project.html?id=" + encodeURIComponent(p.id);
          const externalHref = p.demo || p.github;
          const externalText = p.demo ? "Demo ↗" : "GitHub ↗";
          const tags = (p.tags || []).slice(0, 3);
          const idxStr = String(i + 1).padStart(2, "0");

          return (
            '<article class="archive-row reveal" style="--reveal-delay:' + Math.min(i * 35, 240) + 'ms" data-category="' + esc(p.category) + '" data-prefetch-id="' + esc(p.id) + '">' +
              '<span class="archive-index">' + idxStr + '</span>' +
              '<a class="archive-thumb-wrap" href="' + esc(detailUrl) + '" aria-label="Open ' + esc(p.title) + '">' +
                '<img class="archive-thumb img-blur-up" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" width="168" height="105" loading="lazy" decoding="async" />' +
              '</a>' +
              '<a class="archive-main-link" href="' + esc(detailUrl) + '">' +
                '<h4 class="archive-title">' + esc(p.title) + '</h4>' +
                '<p class="archive-desc">' + esc(p.shortDescription) + '</p>' +
              '</a>' +
              '<span class="archive-cat">' + esc(catLabel) + '</span>' +
              '<div class="archive-tags">' +
                tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join("") +
              '</div>' +
              '<div class="archive-actions">' +
                '<button class="qv-trigger-btn" type="button" data-quickview-id="' + esc(p.id) + '">Quick</button>' +
                '<a class="archive-ext" href="' + esc(externalHref) + '" target="_blank" rel="noopener">' + esc(externalText) + '</a>' +
                '<a class="archive-cta" href="' + esc(detailUrl) + '">Case Study &#8599;</a>' +
              '</div>' +
            '</article>'
          );
        })
        .join("");

      hydrateBlurImages(listEl);
      observeReveals(listEl);

      listEl.querySelectorAll("[data-prefetch-id]").forEach((row) => {
        const id = row.getAttribute("data-prefetch-id");
        row.addEventListener("pointerenter", () => prefetchProject(id), { once: true });
        row.addEventListener("touchstart", () => prefetchProject(id), { once: true, passive: true });
      });
    }

    render("all");

    listEl.addEventListener("click", (event) => {
      const qvBtn = event.target.closest("[data-quickview-id]");
      if (!qvBtn) return;
      event.preventDefault();
      openQuickViewFn(qvBtn.getAttribute("data-quickview-id"));
    });

    if (filterBar) {
      filterBar.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        const filter = btn.getAttribute("data-filter") || "all";
        filterBar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        render(filter);
      });
    }
  }

  /* Lightbox with keyboard + touch swipe + TRANSITION #4 1.5x zoom */
  function createLightbox(items) {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const zoomBtn = document.getElementById("lightbox-zoom-btn");
    const zoomStage = document.getElementById("lightbox-zoom-stage");
    if (!modal || !imgEl || !capEl || !items.length) return { open: () => {} };

    const zoom = attachZoomControl(zoomStage, zoomBtn);
    let currentIndex = 0;
    let lastFocus = null;
    let touchStartX = 0;

    function show(index) {
      zoom.reset();
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt || item.title || "";
      capEl.textContent = item.title ? item.title + " — " + item.caption : item.caption || "";
    }

    function open(index) {
      lastFocus = document.activeElement;
      show(index);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      zoom.reset();
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => show(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => show(currentIndex + 1));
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
        if (zoomStage && zoomStage.classList.contains("is-zoomed")) return;
        if (!event.changedTouches || !event.changedTouches[0]) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          show(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );
    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(currentIndex - 1);
      if (event.key === "ArrowRight") show(currentIndex + 1);
    });

    return { open };
  }

  /* Lab Gallery + LOADING STATE #8 Preload Next Batch */
  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    const section = document.getElementById("gallery");
    if (!grid || !galleryItems.length) return;

    const lightbox = createLightbox(galleryItems);

    grid.innerHTML = galleryItems
      .map((item, idx) => {
        const badgeHtml = item.badge
          ? '<span class="gallery-flag">' + esc(item.badge) + '</span>'
          : "";
        return (
          '<figure class="gallery-item reveal" style="--reveal-delay:' + ((idx % 3) * 65) + 'ms" data-cursor="view">' +
            '<button class="gallery-btn" type="button" data-gallery-index="' + idx + '" aria-label="View full image: ' + esc(item.title) + '">' +
              '<div class="gallery-img-wrap">' +
                '<img class="gallery-img img-blur-up" src="' + esc(item.src) + '" alt="' + esc(item.title + " — " + item.caption) + '" width="640" height="480" loading="lazy" decoding="async" />' +
                badgeHtml +
              '</div>' +
              '<figcaption class="gallery-meta">' +
                '<h3 class="gallery-title">' + esc(item.title) + '</h3>' +
                '<p class="gallery-caption">' + esc(item.caption) + '</p>' +
              '</figcaption>' +
            '</button>' +
          '</figure>'
        );
      })
      .join("");

    hydrateBlurImages(grid);
    observeReveals(grid);

    if (!saveData && section && "IntersectionObserver" in window) {
      const preloadObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            galleryItems.forEach((item) => {
              const img = new Image();
              img.decoding = "async";
              img.src = item.src;
            });
            preloadObs.disconnect();
          }
        },
        { rootMargin: "600px 0px" }
      );
      preloadObs.observe(section);
    }

    grid.addEventListener("click", (event) => {
      const btn = event.target.closest(".gallery-btn");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-gallery-index"), 10);
      if (!Number.isNaN(idx)) lightbox.open(idx);
    });
  }

  /* Contact Form: FIX #14 Errors + TRANSITION #7 Button Morph + LOADING STATE #9 Auto-Retry */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const submitBtn = document.getElementById("cf-submit-btn");
    const labelA = submitBtn ? submitBtn.querySelector(".btn-morph-label") : null;
    const labelB = submitBtn ? submitBtn.querySelector(".btn-morph-label-alt") : null;
    const iconSend = submitBtn ? submitBtn.querySelector(".btn-icon-send") : null;
    const spinner = submitBtn ? submitBtn.querySelector(".btn-spinner") : null;
    const iconCheck = submitBtn ? submitBtn.querySelector(".btn-icon-check") : null;

    const retryBanner = document.getElementById("retry-banner");
    const retryText = document.getElementById("retry-text");
    const retryNowBtn = document.getElementById("retry-now-btn");
    const retryMailtoBtn = document.getElementById("retry-mailto-btn");
    const formSuccess = document.getElementById("form-success");

    const fields = {
      name: { input: form.elements.name, err: document.getElementById("err-name") },
      email: { input: form.elements.email, err: document.getElementById("err-email") },
      message: { input: form.elements.message, err: document.getElementById("err-message") }
    };

    let retryTimer = null;
    let lastPayload = null;
    let retryAttempt = 0;

    function setBtnState(state, text) {
      if (!submitBtn) return;
      submitBtn.classList.toggle("is-loading", state === "loading");
      submitBtn.classList.toggle("is-success", state === "success");
      if (labelA) labelA.textContent = text;
      if (labelB) labelB.textContent = text;
      if (iconSend) iconSend.hidden = state !== "idle";
      if (spinner) spinner.hidden = state !== "loading";
      if (iconCheck) iconCheck.hidden = state !== "success";
    }

    function clearRetry() {
      clearInterval(retryTimer);
      retryTimer = null;
      if (retryBanner) retryBanner.hidden = true;
    }

    function openMailto(payload) {
      const subject = encodeURIComponent("[" + payload.topic + "] from " + payload.name);
      const body = encodeURIComponent(
        "Name: " + payload.name + "\nEmail: " + payload.email + "\nTopic: " + payload.topic + "\n\n" + payload.message
      );
      window.location.href = "mailto:" + (config.email || "matharva357@gmail.com") + "?subject=" + subject + "&body=" + body;
    }

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f || !f.input || !f.err) return;
      f.err.textContent = msg;
      if (msg) f.input.setAttribute("aria-invalid", "true");
      else f.input.removeAttribute("aria-invalid");
    }

    Object.keys(fields).forEach((key) => {
      if (fields[key] && fields[key].input) {
        fields[key].input.addEventListener("input", () => {
          setFieldError(key, "");
          if (formSuccess) formSuccess.hidden = true;
        });
      }
    });

    async function sendToFormspree(payload) {
      clearRetry();
      setBtnState("loading", "Sending…");
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 8000);
      try {
        const res = await fetch(config.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: ctrl.signal
        });
        clearTimeout(timeout);
        if (!res.ok) throw new Error("HTTP " + res.status);
        retryAttempt = 0;
        form.reset();
        setBtnState("success", "Sent ✓");
        /* FIX #15: Persistent inline confirmation message */
        if (formSuccess) {
          formSuccess.textContent = "Success! Your message was sent — I'll get back to you soon.";
          formSuccess.hidden = false;
        }
        showToast("Message sent! Thanks for reaching out.");
        setTimeout(() => setBtnState("idle", "Send Message"), 2000);
      } catch (_err) {
        clearTimeout(timeout);
        setBtnState("idle", "Send Message");
        if (retryAttempt >= 3) {
          if (retryBanner) retryBanner.hidden = false;
          if (retryText) retryText.textContent = "Could not reach server. Please retry or open your email app.";
          return;
        }
        const delaySec = 3 * Math.pow(2, retryAttempt);
        retryAttempt += 1;
        let remaining = delaySec;
        if (retryBanner) retryBanner.hidden = false;
        if (retryText) retryText.textContent = "Connection lost. Retrying in " + remaining + "…";
        retryTimer = setInterval(() => {
          remaining -= 1;
          if (remaining <= 0) {
            clearInterval(retryTimer);
            sendToFormspree(payload);
          } else if (retryText) {
            retryText.textContent = "Connection lost. Retrying in " + remaining + "…";
          }
        }, 1000);
      }
    }

    if (retryNowBtn) {
      retryNowBtn.addEventListener("click", () => {
        if (lastPayload && config.formspreeEndpoint) sendToFormspree(lastPayload);
      });
    }
    if (retryMailtoBtn) {
      retryMailtoBtn.addEventListener("click", () => {
        clearRetry();
        if (lastPayload) openMailto(lastPayload);
      });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = (form.elements.name.value || "").trim();
      const email = (form.elements.email.value || "").trim();
      const topic = form.elements.topic.value || "Portfolio Inquiry";
      const message = (form.elements.message.value || "").trim();

      let firstInvalid = null;
      if (!name) {
        setFieldError("name", "Name is required.");
        firstInvalid = firstInvalid || fields.name.input;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!email) {
        setFieldError("email", "Email address is required.");
        firstInvalid = firstInvalid || fields.email.input;
      } else if (!emailOk) {
        setFieldError("email", "Please enter a valid email address (e.g. you@domain.com).");
        firstInvalid = firstInvalid || fields.email.input;
      }
      if (!message) {
        setFieldError("message", "Message is required.");
        firstInvalid = firstInvalid || fields.message.input;
      } else if (message.length < 10) {
        setFieldError("message", "Please write at least 10 characters so I know how to help.");
        firstInvalid = firstInvalid || fields.message.input;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        showToast("Please fix the highlighted form fields.");
        return;
      }

      lastPayload = { name, email, topic, message };
      retryAttempt = 0;

      if (config.formspreeEndpoint) {
        await sendToFormspree(lastPayload);
        return;
      }

      setBtnState("loading", "Drafting…");
      setTimeout(() => {
        openMailto(lastPayload);
        setBtnState("success", "Draft Ready ✓");
        /* FIX #15: Persistent inline confirmation message */
        if (formSuccess) {
          formSuccess.textContent = "Success! Your email draft opened in your mail app — send it whenever you're ready.";
          formSuccess.hidden = false;
        }
        showToast("Opening your email client with the draft ready...");
        form.reset();
        setTimeout(() => setBtnState("idle", "Send Message"), 1800);
      }, 220);
    });
  }

  /* Custom Desktop Electronics Oscilloscope PROBE Cursor + Magnetic Buttons */
  function initDesktopMicroInteractions() {
    if (!isFinePointer || prefersReduced) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (dot && ring) {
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
        const viewEl = event.target.closest("[data-cursor='view']");
        const hoverEl = event.target.closest("a, button, input, select, textarea");
        if (viewEl) {
          document.body.classList.add("cursor-view");
          document.body.classList.remove("cursor-hover");
          if (!isProbeMode) {
            ring.innerHTML = TEST_POINT_HTML;
            isProbeMode = true;
          }
        } else if (hoverEl) {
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

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        el.style.transform =
          "translate(" + Math.max(-6, Math.min(6, x)).toFixed(1) + "px, " + Math.max(-6, Math.min(6, y)).toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* Scroll Progress, Kinetic Hero Text & Hero Portrait Parallax */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    let ticking = false;
    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      ticking = false;
    }
    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  function initKineticHeroText() {
    const el = document.getElementById("kinetic-word");
    if (!el || prefersReduced) return;
    const phrases = [
      "45nm silicon",
      "custom KiCad PCBs",
      "embedded firmware",
      "Edge AI & robotics"
    ];
    let index = 0;

    setInterval(() => {
      el.classList.add("is-exiting");
      setTimeout(() => {
        index = (index + 1) % phrases.length;
        el.textContent = phrases[index];
        el.classList.remove("is-exiting");
        el.classList.add("is-entering");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => el.classList.remove("is-entering"));
        });
      }, 280);
    }, 2800);
  }

  function initHeroParallax() {
    const frame = document.querySelector("[data-parallax='hero']");
    if (!frame || !isFinePointer || prefersReduced) return;
    let ticking = false;
    function update() {
      if (window.innerWidth <= 840) {
        frame.style.transform = "";
        ticking = false;
        return;
      }
      const offset = Math.min(24, Math.max(0, window.scrollY * 0.06));
      frame.style.transform = "translateY(" + offset.toFixed(1) + "px)";
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  initPageTransitions();
  initScrollProgress();
  hydrateConfig();
  initNav();
  initQuickView();
  initKineticHeroText();
  initHeroParallax();
  initFeatured();
  initArchive();
  initGallery();
  initContactForm();
  hydrateBlurImages(document);
  observeReveals(document);
  initDesktopMicroInteractions();
})();
