(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const THEME_KEY = "ciwhiz_theme";
  const LANG_KEY = "ciwhiz_lang";

  const ICONS = {
    mobile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>`,
    web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    craft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`
  };

  let currentLang = getInitialLang();
  let currentFilter = "all";
  let toastTimer = null;

  function getInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  }

  function getInitialLang() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ko" || saved === "en") return saved;
    const browserLang = (navigator.language || "ko").toLowerCase();
    return browserLang.startsWith("ko") ? "ko" : "en";
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function renderFocusCards(lang) {
    const container = document.getElementById("focus-grid");
    if (!container) return;

    const items = DATA.i18n[lang].focus.items;
    container.innerHTML = items
      .map(
        (item) => `
        <article class="card">
          <div class="card-icon">${ICONS[item.icon] || ICONS.craft}</div>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <p class="card-text">${escapeHtml(item.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderProjects(lang, filter) {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const filtered =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((project) => project.category === filter);

    if (!filtered.length) {
      container.innerHTML = `<p class="card-text">${escapeHtml(DATA.i18n[lang].projects.empty)}</p>`;
      return;
    }

    container.innerHTML = filtered
      .map((project) => {
        const tagsHtml = project.tags
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join("");

        const linksHtml = project.links
          .map((link) => {
            const label = link.label[lang] || link.label.en;
            const externalAttrs = link.external ? ' target="_blank" rel="noopener noreferrer"' : "";
            const icon = link.external ? ICONS.arrowUpRight : ICONS.arrowRight;
            return `<a class="text-link" href="${escapeAttr(link.url)}"${externalAttrs}>${escapeHtml(label)}${icon}</a>`;
          })
          .join("");

        return `
          <article class="project-card">
            <div>
              <div class="project-top">
                <span class="project-badge">${escapeHtml(project.badge[lang] || project.badge.en)}</span>
                <span class="project-status">${escapeHtml(project.status[lang] || project.status.en)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(project.title[lang] || project.title.en)}</h3>
              <p class="project-desc">${escapeHtml(project.desc[lang] || project.desc.en)}</p>
            </div>
            <div class="project-meta">
              <div class="tag-list">${tagsHtml}</div>
              <div class="project-links">${linksHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = DATA.i18n[lang] || DATA.i18n.ko;
    const is404 = document.body.dataset.page === "404";

    document.documentElement.setAttribute("lang", lang);
    document.title = is404 ? dict.notFound.pageTitle : dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.pageDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = getNestedValue(dict, key);
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = lang === "ko" ? "EN" : "한국어";
    }

    renderFocusCards(lang);
    renderProjects(lang, currentFilter);
  }

  function toggleLanguage() {
    const next = currentLang === "ko" ? "en" : "ko";
    localStorage.setItem(LANG_KEY, next);
    applyLanguage(next);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text, toastKey) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement("textarea");
        input.value = text;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      const message = getNestedValue(DATA.i18n[currentLang], toastKey);
      if (message) showToast(message);
    } catch (_) {
      // Clipboard API blocked; fallback silently
    }
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects(currentLang, currentFilter);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    function closeMenu() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function init() {
    applyTheme(getInitialTheme());
    applyLanguage(currentLang);
    initFilters();
    initMobileMenu();
    initReveal();

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.addEventListener("click", toggleLanguage);

    const copyUrlBtn = document.getElementById("copy-url-btn");
    if (copyUrlBtn) {
      copyUrlBtn.addEventListener("click", () => copyText(DATA.profile.website, "toast.urlCopied"));
    }

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => copyText(DATA.profile.email, "toast.emailCopied"));
    }

    // Sync with OS theme if the user hasn't manually overridden it
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? "dark" : "light");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
