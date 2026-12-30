/* ==========================================================================
   Main Portfolio Script (index.html) — v2 Editorial Dark + Emerald
   Vanilla JS: featured collage, filterable archive, contact form, scroll
   reveals, desktop custom cursor, magnetic buttons, spotlight & touch swipe.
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

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Smooth page-transition fade + bfcache reset */
  function initPageTransitions() {
    requestAnimationFrame(() => {
      document.body.classList.add("page-ready");
    });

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
        event.altKey
      ) {
        return;
      }
      if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) {
        return;
      }
      if (href.endsWith(".pdf")) return;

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

  /* Scroll-reveal observer (safe for dynamically injected elements) */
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

  /* Hydrate config, copy email & Resume check */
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

    document.querySelectorAll("[data-resume-link='true']").forEach((link) => {
      link.addEventListener("click", async (event) => {
        const href = link.getAttribute("href");
        if (!href || window.location.protocol === "file:") return;
        try {
          const res = await fetch(href, { method: "HEAD" });
          if (!res.ok) {
            event.preventDefault();
            showToast("Resume PDF placeholder: add your file at " + href);
          }
        } catch (_err) {
          /* Allow browser default navigation */
        }
      });
    });
  }

  /* Navigation drawer, header scroll state & scroll spy */
  function initNav() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 18);
      };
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
      toggle.addEventListener("click", () => {
        setNavOpen(!nav.classList.contains("open"));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          setNavOpen(false);
        }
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
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === "#" + id);
              });
            }
          });
        },
        { rootMargin: "-38% 0px -52% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* Render Top 6 Featured Asymmetric Editorial Collage */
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

        return (
          '<article class="featured-card ' + spanClass + ' reveal" style="--reveal-delay:' + ((idx % 2) * 90) + 'ms" data-cursor="view">' +
            '<a class="featured-card-link" href="' + esc(detailUrl) + '">' +
              '<div class="featured-thumb-wrap">' +
                '<img class="featured-thumb" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="' + (idx < 2 ? "eager" : "lazy") + '" />' +
                '<div class="featured-badges">' +
                  '<span class="pill-badge pill-cat">' + esc(catLabel) + '</span>' +
                  (p.highlight ? '<span class="pill-badge pill-metric">' + esc(p.highlight) + '</span>' : '') +
                '</div>' +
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
                  '<span class="index-num">/' + num + '</span>' +
                '</div>' +
              '</div>' +
            '</a>' +
          '</article>'
        );
      })
      .join("");

    observeReveals(grid);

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

  /* Render Filterable Editorial Archive (All 15 Projects) */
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
            '<article class="archive-row reveal" style="--reveal-delay:' + Math.min(i * 35, 240) + 'ms" data-category="' + esc(p.category) + '">' +
              '<span class="archive-index">' + idxStr + '</span>' +
              '<a class="archive-thumb-wrap" href="' + esc(detailUrl) + '" aria-label="Open ' + esc(p.title) + '">' +
                '<img class="archive-thumb" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy" />' +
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
                '<a class="archive-ext" href="' + esc(externalHref) + '" target="_blank" rel="noopener">' + esc(externalText) + '</a>' +
                '<a class="archive-cta" href="' + esc(detailUrl) + '">Case Study &#8599;</a>' +
              '</div>' +
            '</article>'
          );
        })
        .join("");

      observeReveals(listEl);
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

  /* Lightbox with keyboard + mobile touch swipe */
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
    let touchStartX = 0;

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

  /* Lab Gallery */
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
          '<figure class="gallery-item reveal" style="--reveal-delay:' + ((idx % 3) * 65) + 'ms" data-cursor="view">' +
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

    observeReveals(grid);

    grid.addEventListener("click", (event) => {
      const btn = event.target.closest(".gallery-btn");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-gallery-index"), 10);
      if (!Number.isNaN(idx)) lightbox.open(idx);
    });
  }

  /* FIX #14: Clear written inline validation error messages for every field */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = {
      name: { input: form.elements.name, err: document.getElementById("err-name") },
      email: { input: form.elements.email, err: document.getElementById("err-email") },
      message: { input: form.elements.message, err: document.getElementById("err-message") }
    };

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f || !f.input || !f.err) return;
      f.err.textContent = msg;
      if (msg) f.input.setAttribute("aria-invalid", "true");
      else f.input.removeAttribute("aria-invalid");
    }

    Object.keys(fields).forEach((key) => {
      const f = fields[key];
      if (f && f.input) {
        f.input.addEventListener("input", () => setFieldError(key, ""));
      }
    });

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
      } else {
        setFieldError("name", "");
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!email) {
        setFieldError("email", "Email address is required.");
        firstInvalid = firstInvalid || fields.email.input;
      } else if (!emailOk) {
        setFieldError("email", "Please enter a valid email address (e.g. you@domain.com).");
        firstInvalid = firstInvalid || fields.email.input;
      } else {
        setFieldError("email", "");
      }

      if (!message) {
        setFieldError("message", "Message is required.");
        firstInvalid = firstInvalid || fields.message.input;
      } else if (message.length < 10) {
        setFieldError("message", "Please write at least 10 characters so I know how to help.");
        firstInvalid = firstInvalid || fields.message.input;
      } else {
        setFieldError("message", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        showToast("Please fix the highlighted form fields.");
        return;
      }

      if (config.formspreeEndpoint) {
        try {
          const res = await fetch(config.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, topic, message })
          });
          if (res.ok) {
            form.reset();
            showToast("Message sent! Thanks for reaching out.");
            return;
          }
        } catch (_err) {
          /* Fall through to mailto */
        }
      }

      const subject = encodeURIComponent("[" + topic + "] from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message
      );
      window.location.href = "mailto:" + (config.email || "matharva357@gmail.com") + "?subject=" + subject + "&body=" + body;
      showToast("Opening your email client with the draft ready...");
      form.reset();
    });
  }

  /* Custom Desktop Cursor + Subtle Magnetic Buttons */
  function initDesktopMicroInteractions() {
    if (!isFinePointer || prefersReduced) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (dot && ring) {
      document.body.classList.add("has-custom-cursor");
      let mx = -100, my = -100;
      let rx = -100, ry = -100;

      document.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        mx = event.clientX;
        my = event.clientY;
        /* FIX #3: GPU translate3d instead of left/top layout thrash */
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
          ring.textContent = "VIEW";
        } else if (hoverEl) {
          document.body.classList.add("cursor-hover");
          document.body.classList.remove("cursor-view");
          ring.textContent = "";
        } else {
          document.body.classList.remove("cursor-hover", "cursor-view");
          ring.textContent = "";
        }
      });

      function tick() {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        /* FIX #3: GPU translate3d for smooth 60fps ring tracking */
        ring.style.transform = "translate3d(" + rx.toFixed(1) + "px, " + ry.toFixed(1) + "px, 0) translate(-50%, -50%)";
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    /* Gentle magnetic button pull (max 6px) */
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        el.style.transform = "translate(" + Math.max(-6, Math.min(6, x)).toFixed(1) + "px, " + Math.max(-6, Math.min(6, y)).toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* UPDATED SECTION: 21st.dev Scroll Progress + Kawaii Kinetic Text + Motionsites Parallax */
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
          requestAnimationFrame(() => {
            el.classList.remove("is-entering");
          });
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
  initKineticHeroText();
  initHeroParallax();
  initFeatured();
  initArchive();
  initGallery();
  initContactForm();
  observeReveals(document);
  initDesktopMicroInteractions();
})();
