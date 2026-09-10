// ===========================================================
// Webs By Kamil — script.js (Redesign v2)
// ===========================================================
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  var navLinkItems = document.querySelectorAll(".nav-links a");

  function toggleMenu() {
    var isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", toggleMenu);
    navLinkItems.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navLinks.classList.contains("open")) toggleMenu();
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("open")) toggleMenu();
    });
  }

  var navbar = document.getElementById("navbar");
  function handleNavScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();

  var sections = document.querySelectorAll("section[id]");
  function setActiveLink() {
    var scrollPos = window.scrollY + 160;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");
      var link = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (!link) return;
      if (scrollPos >= top && scrollPos < top + height) {
        navLinkItems.forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  var backTop = document.getElementById("backTop");
  if (backTop) {
    window.addEventListener("scroll", function () {
      backTop.classList.toggle("visible", window.scrollY > 700);
    }, { passive: true });
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var offset = 84;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
