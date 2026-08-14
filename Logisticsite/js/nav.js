/**
 * Mobile navigation toggle
 */
(function () {
  "use strict";

  const toggle = document.getElementById("hero-menu-toggle");
  const mobileNav = document.getElementById("hero-mobile-nav");
  const closeBtn = document.getElementById("hero-mobile-nav-close");

  if (!toggle || !mobileNav) return;

  function closeMenu() {
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openMenu() {
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    mobileNav.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  toggle.addEventListener("click", () => {
    if (toggle.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeMenu();
  });
})();
