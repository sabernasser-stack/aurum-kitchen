/* Aurum Kitchen — motion and shared behaviour: hero slideshow, sticky header,
   mobile drawer, scroll reveals, tap-to-open dish cards, gentle parallax. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  /* sticky header shadow */
  var header = $(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-stuck", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* mobile drawer */
  var toggle = $(".nav-toggle"), drawer = $("#drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      drawer.hidden = open;
    });
    $$("a", drawer).forEach(function (a) {
      a.addEventListener("click", function () { drawer.hidden = true; toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* hero slideshow */
  var slides = $$(".hero-slide"), dots = $$("#hero-dots button"), index = 0, timer = null;
  function go(n) {
    index = n;
    slides.forEach(function (s, k) { s.classList.toggle("is-on", k === n); });
    dots.forEach(function (d, k) { d.setAttribute("aria-current", k === n ? "true" : "false"); });
  }
  function play() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { go((index + 1) % slides.length); }, 6200);
  }
  if (slides.length > 1) {
    dots.forEach(function (d, k) {
      d.addEventListener("click", function () { go(k); if (!reduced) play(); });
    });
    if (!reduced) {
      play();
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { clearInterval(timer); } else if (!reduced) { play(); }
      });
    }
  }

  /* scroll reveals, with a safety net so nothing stays hidden */
  var targets = $$(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
    setTimeout(function () { targets.forEach(function (el) { el.classList.add("in"); }); }, 2000);
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  /* dish cards: tap to open on touch, hover already handled in CSS */
  var canHover = window.matchMedia("(hover: hover)").matches;
  var cards = $$("[data-dish]");
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      if (canHover) return;
      cards.forEach(function (c) { if (c !== card) c.classList.remove("is-open"); });
      card.classList.toggle("is-open");
    });
    card.setAttribute("tabindex", "0");
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("is-open"); }
    });
  });

  /* gentle parallax on photographic blocks */
  var parallax = $$(".story-media img, .cta-band img");
  if (parallax.length && !reduced) {
    var ticking = false;
    var move = function () {
      var vh = window.innerHeight;
      parallax.forEach(function (img) {
        var box = img.parentElement.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) return;
        var progress = (box.top + box.height / 2 - vh / 2) / vh;
        img.style.transform = "translate3d(0," + (progress * -22).toFixed(2) + "px,0) scale(1.06)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(move); }
    }, { passive: true });
    move();
  }
})();
