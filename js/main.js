/* ==========================================================================
   Main Portfolio Script (index.html)
   Minimal vanilla JS: nav toggle, project filtering, gallery & lightbox.
   ========================================================================== */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const projects = window.PROJECTS || [];
  const categoryLabels = window.CATEGORY_LABELS || {};
  const galleryItems = window.LAB_GALLERY || [];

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
    }, 3200);
  }

  /* Populate basic config fields */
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
          copyBtn.textContent = "Copied";
          showToast("Copied " + config.email);
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1800);
        } catch (_err) {
          showToast("Email: " + config.email);
        }
      });
    }

    /* Graceful check for optional Resume PDF placeholder */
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
          /* Let the browser attempt normal navigation if HEAD fails */
        }
      });
    });
  }

  /* Mobile navigation toggle + active link tracking */
  function initNav() {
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

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* Scroll spy for active nav item */
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === "#" + id);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* Safe HTML escape */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Render project cards and filter buttons */
  function initProjects() {
    const grid = document.getElementById("projects-grid");
    const filterBar = document.getElementById("project-filters");
    if (!grid) return;

    const counts = { all: projects.length, vlsi: 0, hardware: 0, ai: 0 };
    projects.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    Object.keys(counts).forEach((key) => {
      const el = document.getElementById("count-" + key);
      if (el) el.textContent = String(counts[key]);
    });

    function render(filter) {
      const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
      grid.innerHTML = list
        .map((p) => {
          const catLabel = categoryLabels[p.category] || p.category;
          const visibleTags = (p.tags || []).slice(0, 4);
          const detailUrl = "project.html?id=" + encodeURIComponent(p.id);
          const externalHref = p.demo || p.github;
          const externalText = p.demo ? "Live Demo ↗" : "GitHub ↗";

          return (
            '<article class="project-card" data-category="' + esc(p.category) + '">' +
              '<a class="project-card-link" href="' + esc(detailUrl) + '">' +
                '<div class="project-thumb-wrap">' +
                  '<img class="project-thumb" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" />' +
                  '<span class="project-cat-badge">' + esc(catLabel) + '</span>' +
                '</div>' +
                '<div class="project-card-body">' +
                  '<h3 class="project-card-title">' + esc(p.title) + '</h3>' +
                  '<p class="project-card-desc">' + esc(p.shortDescription) + '</p>' +
                  '<div class="project-card-tags">' +
                    visibleTags.map((t) => '<span class="tag">' + esc(t) + '</span>').join("") +
                  '</div>' +
                '</div>' +
              '</a>' +
              '<div class="project-card-footer">' +
                '<a class="project-footer-link" href="' + esc(externalHref) + '" target="_blank" rel="noopener">' + esc(externalText) + '</a>' +
                '<a class="project-footer-cta" href="' + esc(detailUrl) + '">Details &rarr;</a>' +
              '</div>' +
            '</article>'
          );
        })
        .join("");
    }

    render("all");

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

  /* Lightbox viewer */
  function createLightbox(items) {
    const modal = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!modal || !imgEl || !capEl || !items.length) return { open: () => {} };

    let currentIndex = 0;
    let lastFocus = null;

    function show(index) {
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

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") show(currentIndex - 1);
      if (event.key === "ArrowRight") show(currentIndex + 1);
    });

    return { open };
  }

  /* Render hardware & lab photo gallery */
  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !galleryItems.length) return;

    const lightbox = createLightbox(galleryItems);

    grid.innerHTML = galleryItems
      .map((item, idx) => {
        const badgeHtml = item.badge
          ? '<span class="gallery-flag">' + esc(item.badge) + '</span>'
          : "";
        return (
          '<figure class="gallery-item">' +
            '<button class="gallery-btn" type="button" data-gallery-index="' + idx + '" aria-label="View full image: ' + esc(item.title) + '">' +
              '<div class="gallery-img-wrap">' +
                '<img class="gallery-img" src="' + esc(item.src) + '" alt="' + esc(item.title + " — " + item.caption) + '" loading="lazy" />' +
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

    grid.addEventListener("click", (event) => {
      const btn = event.target.closest(".gallery-btn");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-gallery-index"), 10);
      if (!Number.isNaN(idx)) lightbox.open(idx);
    });
  }

  hydrateConfig();
  initNav();
  initProjects();
  initGallery();
})();
