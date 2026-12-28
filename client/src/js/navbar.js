export function initNavbar() {
  // ==========================
  // Mobile Menu
  // ==========================
  const menuBtn = document.getElementById("menu-btn");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  const offcanvas = document.getElementById("offcanvas");
  const overlay = document.getElementById("overlay");

  function openMenu() {
    offcanvas.inert = false;
    menuBtn.setAttribute("aria-expanded", "true");
    offcanvas.classList.remove("translate-x-full");
    offcanvas.classList.add("translate-x-0");

    overlay.classList.remove("opacity-0", "invisible");
    overlay.classList.add("opacity-100", "visible");

    menuIcon.classList.add("hidden");
    closeIcon.classList.remove("hidden");

    document.body.classList.add("overflow-hidden");
  }

  function closeMenu() {
    offcanvas.inert = true;
    menuBtn.setAttribute("aria-expanded", "false");
    offcanvas.classList.remove("translate-x-0");
    offcanvas.classList.add("translate-x-full");

    overlay.classList.remove("opacity-100", "visible");
    overlay.classList.add("opacity-0", "invisible");

    menuIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");

    document.body.classList.remove("overflow-hidden");
  }

  menuBtn?.addEventListener("click", () => {
    if (offcanvas.classList.contains("translate-x-full")) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !offcanvas.inert) {
      closeMenu();
      menuBtn.focus();
    }
  });
  matchMedia("(min-width: 1024px)").addEventListener("change", closeMenu);
  offcanvas.addEventListener("focusout", event => {
    if (event.relatedTarget && !offcanvas.contains(event.relatedTarget) && event.relatedTarget !== menuBtn) closeMenu();
  });
  overlay?.addEventListener("click", closeMenu);

  // Close menu when mobile link is clicked
  document.querySelectorAll("#offcanvas a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
  });

  // ==========================
  // Theme Toggle
  // ==========================
  const toggle = document.getElementById("theme-toggle");
  const moon = document.getElementById("moon-icon");
  const sun = document.getElementById("sun-icon");

  let isLight = false;
  try { isLight = localStorage.getItem("theme") === "light"; } catch { /* Use default theme. */ }

  toggle.setAttribute("aria-pressed", String(isLight));
  if (isLight) {
    document.documentElement.classList.add("light");
    moon?.classList.add("hidden");
    sun?.classList.remove("hidden");
  }

  toggle?.addEventListener("click", () => {
    document.documentElement.classList.toggle("light");

    const light = document.documentElement.classList.contains("light");

    toggle.setAttribute("aria-pressed", String(light));
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* Session only. */ }

    moon?.classList.toggle("hidden");
    sun?.classList.toggle("hidden");
  });

  // ==========================
  // Active Navigation
  // ==========================
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navlink");

  let activeId;
  function setActiveLink() {
    const scrollPosition = window.scrollY + window.innerHeight * 0.3;

    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.id === "personal-projects" ? "projects" : section.id;

      if (
        scrollPosition >= top &&
        scrollPosition < top + height
      ) {
        if (id === activeId) return;
        activeId = id;
        for (const link of navLinks) {
          const current = link.hash === "#" + id;
          link.classList.toggle("active", current);
          if (current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
        return;
      }
    }
  }

  // Scroll
  window.addEventListener("scroll", setActiveLink);

  // Initial load
  window.addEventListener("load", setActiveLink);

  // Update when clicking a nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setTimeout(setActiveLink, 100);
    });
  });

  // Initial call
  setActiveLink();
}