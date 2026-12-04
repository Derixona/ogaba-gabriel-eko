/* =========================================================
   OGABA GABRIEL — navigation, theme and lightweight reveals
========================================================= */

document.documentElement.classList.add("js");

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const navigationLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigationLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navigation.contains(event.target) || menuButton.contains(event.target);
    if (!clickedInsideMenu) closeMenu();
  });
}

// Light/dark theme: follow the operating system until the visitor chooses a theme.
const themeButton = document.querySelector(".theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function activeTheme() {
  return document.documentElement.dataset.theme || (systemTheme.matches ? "dark" : "light");
}

function updateThemeButton() {
  if (!themeButton) return;
  const nextTheme = activeTheme() === "dark" ? "light" : "dark";
  themeButton.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeButton.setAttribute("title", `Switch to ${nextTheme} theme`);
}

if (themeButton) {
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const nextTheme = activeTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("og-theme", nextTheme);
    } catch (_) {
      // A saved preference is optional; the selected theme still applies now.
    }
    updateThemeButton();
  });

  systemTheme.addEventListener?.("change", () => {
    if (!localStorage.getItem("og-theme")) updateThemeButton();
  });
}

// Reveal different sections with small, varied movements as they enter view.
const revealItems = document.querySelectorAll("[data-reveal]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Keep the footer year current without needing a manual edit each January.
const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();
