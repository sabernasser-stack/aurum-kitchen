/* Aurum Kitchen — shared behaviour: mobile drawer, year, reveal, signature dishes. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();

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

  var SIG = [
    { name: "Coal-roasted celeriac", desc: "Whole celeriac buried in embers for three hours, black garlic, hazelnut, brown butter.", price: "14", tag: "vegetarian", art: "veg", time: "20 min" },
    { name: "Dry-aged rib, bone in", desc: "Nine hundred grams for two, aged 45 days, salt, rosemary smoke, burnt onion.", price: "52", tag: "for two", art: "", time: "30 min" },
    { name: "Turbot on the bone", desc: "Grilled over vine cuttings, beurre blanc with sea herbs, charred lemon.", price: "29", tag: "fish", art: "fish", time: "25 min" }
  ];
  var grid = $("#signature-grid");
  if (grid) {
    grid.innerHTML = SIG.map(function (d) {
      return '<article class="dish" style="animation-delay:' + (SIG.indexOf(d) * 90) + 'ms"><div class="dish-art ' + d.art + '" aria-hidden="true"></div>' +
        '<div class="dish-body"><h3>' + d.name + "</h3><p>" + d.desc + "</p>" +
        '<div class="dish-foot"><span>' + d.price + " €</span><span>" + d.tag + " · " + d.time + "</span></div></div></article>";
    }).join("");
  }

  var targets = $$(".section-head, .story-copy, .story-art, .hours-list, .menu-item, .summary-card");
  targets.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }
})();
