/* Aurum Kitchen — menu data, filtering, search and the hover preview. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var MENU = [
    { course: "grill", name: "Mixed grill for two", desc: "Dry-aged rib, lamb cutlets, ember potatoes, burnt onion. Carved at the table.", price: 52, tags: ["for two", "flame"], img: "dish-grill", alt: "A platter of grilled meat and potatoes on a wooden board" },
    { course: "grill", name: "Ribeye, bone marrow butter", desc: "Four hundred grams over vine cuttings, marrow butter melting into the crust.", price: 34, tags: ["flame"], img: "dish-steak", alt: "A sliced ribeye steak with fries and cherry tomatoes" },
    { course: "grill", name: "Sirloin, green asparagus", desc: "Sliced thick, pan juices, asparagus grilled until it blisters.", price: 32, tags: ["flame"], img: "roast-tray", alt: "Sirloin with green asparagus on a dark plate" },
    { course: "grill", name: "Lamb cutlets, anchovy butter", desc: "Four cutlets, mint, anchovy butter melted over the coals.", price: 26, tags: ["flame"] },
    { course: "grill", name: "Poussin, black pepper", desc: "Half a young chicken, pressed under a brick, pepper sauce.", price: 21, tags: ["flame"] },
    { course: "grill", name: "Grilled prawns, garlic", desc: "Six langoustine tails, garlic butter, parsley, lemon oil.", price: 24, tags: ["shellfish", "flame"] },
    { course: "grill", name: "Smoked short rib", desc: "Twelve hours at low heat, pickled walnut, horseradish cream.", price: 28, tags: ["flame"] },
    { course: "veg", name: "Coal-roasted celeriac", desc: "Whole celeriac buried in embers for three hours, black garlic, hazelnut, brown butter.", price: 14, tags: ["vegetarian", "flame"] },
    { course: "veg", name: "Tomatoes, cold olive oil", desc: "Three kinds of tomato from the morning market, leaf, sea salt.", price: 11, tags: ["vegan"], img: "dish-tomato", alt: "Sliced tomatoes with green leaves on a white plate" },
    { course: "veg", name: "Charred hispi cabbage", desc: "Halved and grilled, miso butter, toasted seeds.", price: 11, tags: ["vegetarian", "flame"] },
    { course: "veg", name: "Roast beetroot, labneh", desc: "Beetroot baked in salt, labneh, dill oil, rye crumb.", price: 12, tags: ["vegetarian"] },
    { course: "veg", name: "Wild mushroom tart", desc: "Tart of the day, thyme, aged cheese, bitter leaves.", price: 13, tags: ["vegetarian"] },
    { course: "veg", name: "Grilled peaches, ricotta", desc: "Peaches over coals, whipped ricotta, basil, honey.", price: 10, tags: ["vegetarian", "flame"] },
    { course: "veg", name: "Fennel, blood orange, olives", desc: "Shaved fennel, blood orange, taggiasche olives, fennel pollen.", price: 9, tags: ["vegan"] },
    { course: "side", name: "Ember potatoes", desc: "Whole potatoes cooked in the ashes, smoked butter.", price: 7, tags: ["vegetarian", "flame"] },
    { course: "side", name: "Triple-cooked chips", desc: "Beef fat, rosemary salt.", price: 6, tags: [] },
    { course: "side", name: "Charred greens", desc: "Whatever is good that morning, lemon, olive oil.", price: 6, tags: ["vegan", "flame"] },
    { course: "side", name: "Sourdough, cultured butter", desc: "Baked at four, served warm.", price: 5, tags: ["vegetarian"] },
    { course: "side", name: "Bone marrow, parsley", desc: "Split marrow, grilled, parsley salad, toast.", price: 9, tags: ["flame"] },
    { course: "sweet", name: "Chocolate, smoked salt", desc: "Seventy per cent chocolate tart, smoked salt, crème fraîche.", price: 9, tags: ["vegetarian"], img: "dish-dessert", alt: "A plated chocolate dessert finished at the pass" },
    { course: "sweet", name: "Burnt honey cake", desc: "Honey cooked until bitter, caramel poured at the table.", price: 8, tags: ["vegetarian"], img: "dish-cake", alt: "A dark caramel cake with sauce being poured over it" },
    { course: "sweet", name: "Grilled pineapple, rum", desc: "Pineapple over coals, dark rum caramel, lime.", price: 9, tags: ["vegan", "flame"] }
  ];

  var list = $("#menu-list"), empty = $("#empty"), line = $("#result-line"), search = $("#search");
  var pImg = $("#preview-img"), pName = $("#preview-name"), pCap = $("#preview-cap");
  var state = { course: "all", term: "" };
  var labels = { grill: "from the grill", veg: "vegetables", side: "sides", sweet: "sweet" };

  function render() {
    var term = state.term.trim().toLowerCase();
    var rows = MENU.filter(function (m) {
      var byCourse = state.course === "all" || m.course === state.course;
      var hay = (m.name + " " + m.desc + " " + m.tags.join(" ")).toLowerCase();
      return byCourse && (!term || hay.indexOf(term) !== -1);
    });

    list.innerHTML = rows.map(function (m) {
      var thumb = m.img
        ? '<img class="menu-thumb" src="img/' + m.img + '-400.webp" alt="' + m.alt + '" width="84" height="84" loading="lazy" decoding="async" data-img="' + m.img + '" data-alt="' + m.alt + '" data-name="' + m.name + '" data-desc="' + m.desc.replace(/"/g, "&quot;") + '" />'
        : "";
      return '<article class="menu-item" data-name="' + m.name + '">' +
        "<h3>" + m.name + (m.tags.indexOf("flame") !== -1 ? ' <span class="tag flame">flame</span>' : "") + "</h3>" +
        '<span class="price">' + m.price + " €</span>" +
        "<p>" + m.desc + "</p>" +
        (m.tags.length ? '<div class="tags">' + m.tags.filter(function (t) { return t !== "flame"; }).map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" : "") +
        thumb + "</article>";
    }).join("");

    empty.hidden = rows.length > 0;
    line.textContent = rows.length + (rows.length === 1 ? " dish" : " dishes") +
      (state.course === "all" ? "" : " in " + (labels[state.course] || state.course)) +
      (term ? ' matching "' + state.term.trim() + '"' : "");
  }

  function preview(img) {
    if (!img || !pImg) return;
    pImg.classList.add("is-swapping");
    setTimeout(function () {
      pImg.src = "img/" + img.dataset.img + "-700.webp";
      pImg.srcset = "img/" + img.dataset.img + "-400.webp 400w, img/" + img.dataset.img + "-700.webp 700w";
      pImg.alt = img.dataset.alt;
      pName.textContent = img.dataset.name;
      pCap.textContent = img.dataset.desc;
      pImg.classList.remove("is-swapping");
    }, 160);
  }

  document.querySelector(".filters").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    state.course = chip.dataset.course;
    Array.prototype.forEach.call(document.querySelectorAll(".filters .chip"), function (c) {
      c.classList.toggle("is-on", c === chip);
      c.setAttribute("aria-pressed", String(c === chip));
    });
    render();
  });

  search.addEventListener("input", function () { state.term = search.value; render(); });

  list.addEventListener("mouseover", function (e) {
    var img = e.target.closest("[data-img]");
    if (img) preview(img);
  });
  list.addEventListener("focusin", function (e) {
    var img = e.target.closest("[data-img]");
    if (img) preview(img);
  });
  list.addEventListener("click", function (e) {
    var img = e.target.closest("[data-img]");
    if (img) preview(img);
  });

  render();
})();
