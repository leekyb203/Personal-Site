/* ==========================================================================
   Navigation — mobile menu toggle
   ========================================================================== */
function initNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!navToggle || !mobileMenu) return;

  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   Header — subtle shrink/border once the page has scrolled
   ========================================================================== */
function initHeaderScroll() {
  const siteHeader = document.getElementById("site-header");
  if (!siteHeader) return;

  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* ==========================================================================
   Hero interaction — cursor-responsive signal field
   Desktop + fine pointer only. Disabled for touch and reduced motion.
   Uses one rAF-throttled write to a CSS custom property per frame.
   ========================================================================== */
function initHeroSignal() {
  const field = document.getElementById("signal-field");
  if (!field) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (prefersReducedMotion || !supportsFinePointer) return;

  let pendingX = 0;
  let pendingY = 0;
  let ticking = false;

  const applyPosition = () => {
    field.style.setProperty("--mx", pendingX.toFixed(3));
    field.style.setProperty("--my", pendingY.toFixed(3));
    ticking = false;
  };

  field.addEventListener("mousemove", (event) => {
    const rect = field.getBoundingClientRect();
    pendingX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pendingY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyPosition);
    }
  });

  field.addEventListener("mouseleave", () => {
    pendingX = 0;
    pendingY = 0;
    requestAnimationFrame(applyPosition);
  });
}

/* ==========================================================================
   Scroll reveal — reveal meaningful groups once, via IntersectionObserver
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    // Content is already visible by default (see .reveal in CSS) — nothing to do.
    return;
  }

  // Only now do we "arm" the hidden state, since we've confirmed JS is
  // actually running and can guarantee it will be revealed again.
  revealEls.forEach((el) => el.classList.add("reveal-armed"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Services focus — dim other rows while one is hovered/focused
   ========================================================================== */
function initServicesFocus() {
  const rows = document.getElementById("editorial-rows");
  if (!rows) return;

  const items = Array.from(rows.querySelectorAll(".editorial-row"));

  const setActive = (target) => {
    rows.dataset.focused = "true";
    items.forEach((item) => item.classList.toggle("is-active", item === target));
  };

  const clearActive = () => {
    delete rows.dataset.focused;
    items.forEach((item) => item.classList.remove("is-active"));
  };

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => setActive(item));
    item.addEventListener("focusin", () => setActive(item));
  });

  rows.addEventListener("mouseleave", clearActive);
  rows.addEventListener("focusout", (event) => {
    if (!rows.contains(event.relatedTarget)) clearActive();
  });
}

/* ==========================================================================
   Copy email — quick clipboard copy with inline confirmation
   ========================================================================== */
function initCopyEmail() {
  const copyButton = document.getElementById("copy-email");
  const copyText = document.getElementById("copy-email-text");
  const emailLink = document.getElementById("contact-email");
  if (!copyButton || !copyText || !emailLink) return;

  const email = "leekb203@gmail.com";
  let resetTimeout;

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch (err) {
      // Clipboard API unavailable — the mailto link still works as a fallback.
      return;
    }

    copyButton.classList.add("is-copied");
    copyText.textContent = "Copied";

    clearTimeout(resetTimeout);
    resetTimeout = setTimeout(() => {
      copyButton.classList.remove("is-copied");
      copyText.textContent = "Copy";
    }, 1600);
  });
}

/* ==========================================================================
   Footer easter egg — triple-click "BUILD → TEST → IMPROVE" for Build Mode
   ========================================================================== */
function initBuildModeEasterEgg() {
  const footerLoop = document.getElementById("footer-loop");
  const toast = document.getElementById("system-toast");
  if (!footerLoop || !toast) return;

  let clickCount = 0;
  let clickResetTimer;
  let buildModeTimer;

  const showToast = (message, duration) => {
    toast.textContent = message;
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), duration);
  };

  footerLoop.addEventListener("click", () => {
    clickCount += 1;
    clearTimeout(clickResetTimer);
    clickResetTimer = setTimeout(() => (clickCount = 0), 900);

    if (clickCount >= 3) {
      clickCount = 0;
      document.body.classList.add("is-build-mode");
      showToast("BUILD MODE / ACTIVE", 2600);

      clearTimeout(buildModeTimer);
      buildModeTimer = setTimeout(() => {
        document.body.classList.remove("is-build-mode");
      }, 7000);
    }
  });
}

/* ==========================================================================
   Footer — current year
   ========================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeaderScroll();
  initHeroSignal();
  initScrollReveal();
  initServicesFocus();
  initCopyEmail();
  initBuildModeEasterEgg();
  initCurrentYear();
});