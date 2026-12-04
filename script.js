/* =====================================================================
   Suresh Karunanithi & Co. - shared JavaScript (loaded on every page)
   The site still works without this file; it only adds:
   1. Mobile menu open/close
   2. Back-to-top button
   3. Gentle fade-in of sections while scrolling
   4. Current year in the footer
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupBackToTop();
  setupRevealOnScroll();
  setFooterYear();
});

/* 1. Mobile menu ------------------------------------------------------ */
function setupMobileMenu() {
  var button = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (!button || !nav) return;

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".nav-toggle-text").textContent = open ? "Close" : "Menu";
  }

  button.addEventListener("click", function () {
    setMenu(button.getAttribute("aria-expanded") !== "true");
  });

  // Close with the Escape key and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      button.focus();
    }
  });

  // Close the menu if the window is resized to desktop width
  window.addEventListener("resize", function () {
    if (window.innerWidth > 960) setMenu(false);
  });
}

/* 2. Back-to-top button ---------------------------------------------- */
function setupBackToTop() {
  var button = document.getElementById("back-to-top");
  if (!button) return;

  button.hidden = false;

  window.addEventListener("scroll", function () {
    button.classList.toggle("is-visible", window.scrollY > 500);
  }, { passive: true });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0 });          // CSS "scroll-behavior" makes this smooth
    document.getElementById("top").focus({ preventScroll: true });
  });
}

/* 3. Section reveal ---------------------------------------------------- */
function setupRevealOnScroll() {
  var items = document.querySelectorAll(".reveal");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Show everything immediately if animation is not wanted or not supported
  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (item) { observer.observe(item); });
}

/* 4. Footer year ------------------------------------------------------- */
function setFooterYear() {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
