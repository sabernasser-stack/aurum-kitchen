/* Aurum Kitchen — menu data, filtering and search. */
(function () {
  "use strict";
  var MENU = [
    { course: "grill", name: "Dry-aged rib, bone in", desc: "Nine hundred grams for two, aged 45 days, salt, rosemary smoke, burnt onion.", price: 52, tags: ["for two", "flame"], flame: true },
    { course: "grill", name: "Turbot on the bone", desc: "Grilled over vine cuttings, beurre blanc with sea herbs, charred lemon.", price: 29, tags: ["fish", "flame"], flame: true },
    { course: "grill", name: "Lamb cutlets, anchovy butter", desc: "Four cutlets, mint, anchovy butter melted over the coals.", price: 26, tags: ["flame"], flame: true },
    { course: "grill", name: "Poussin, black pepper", desc: "Half a young chicken, pressed under a brick, pepper sauce.", price: 21, tags: ["flame"], flame: true },
    { course: "grill", name: "Grilled prawns, garlic", desc: "Six langoustine tails, garlic butter, parsley, lemon oil.", price: 24, tags: ["shellfish", "flame"], flame: true },
    { course: "grill", name: "Smoked short rib", desc: "Twelve hours at low heat, pickled walnut, horseradish cream.", price: 28, tags: ["flame"], flame: true },
    { course: "veg", name: "Coal-roasted celeriac", desc: "Whole celeriac buried in embers for three hours, black garlic, hazelnut, brown butter.", price: 14, tags: ["vegetarian", "vegan option"], flame: true },
    { course: "veg", name: "Charred hispi cabbage", desc: "Halved and grilled, miso butter, toasted seeds.", price: 11, tags: ["vegetarian"], flame: true },
    { course: "veg", name: "Roast beetroot, labneh", desc: "Beetroot baked in salt, labneh, dill oil, rye crumb.", price: 12, tags: ["vegetarian"], flame: false },
    { course: "veg", name: "Wild mushroom tart", desc: "Tart of the day, thyme, aged cheese, bitter leaves.", price: 13, tags: ["vegetarian"], flame: false },
    { course: "veg", name: "Grilled peaches, ricotta", desc: "Peaches over coals, whipped ricotta, basil, honey.", price: 10, tags: ["vegetarian"], flame: true },
    { course: "veg", name: "Fennel, blood orange, olives", desc: "Shaved fennel, blood orange, taggiasche olives, fennel pollen.", price: 9, tags: ["vegan"], flame: false },
    { course: "side", name: "Triple-cooked chips", desc: "Beef fat, rosemary salt.", price: 6, tags: [], flame: false },
    { course: "side", name: "Ember potatoes", desc: "Whole potatoes cooked in the ashes, smoked butter.", price: 7, tags: ["vegetarian"], flame: true },
    { course: "side", name: "Charred greens", desc: "Whatever is good that morning, lemon, olive oil.", price: 6, tags: ["vegan"], flame: true },
    { course: "side", name: "Sourdough, cultured butter", desc: "Baked at four, served warm.", price: 5, tags: ["vegetarian"], flame: false },
    { course: "side", name: "Bone marrow, parsley", desc: "Split marrow, grilled, parsley salad, toast.", price: 9, tags: [], flame: true },
    { course: "side", name: "Little gem, anchovy", desc: "Iceberg lettuce, anchovy dressing, black pepper.", price: 7, tags: ["fish"], flame: false },
    { course: "sweet", name: "Burnt honey ice cream", desc: "Honey cooked until bitter, sea salt, olive oil.", price: 8, tags: ["vegetarian"], flame: false },
    { course: "sweet", name: "Grilled pineapple, rum", desc: "Pineapple over coals, dark rum caramel, lime.", price: 9, tags: ["vegan"], flame: true },
    { course: "sweet", name: "Chocolate, smoked salt", desc: "Seventy per cent chocolate tart, smoked salt, crème fraîche.", price: 9, tags: ["vegetarian"], flame: false },
    { course: "sweet", name: "Rice pudding, bay", desc: "Baked slowly, bay leaf, burnt sugar crust.", price: 8, tags: ["vegetarian"], flame: false }
  ];

  var list = document.getElementById("menu-list");
  var empty = document.getElementById("empty");
  var line = document.getElementById("result-line");
  var search = document.getElementById("search");
  var state = { course: "all", term: "" };

  function render() {
    var term = state.term.trim().toLowerCase();
    var rows = MENU.filter(function (m) {
      var byCourse = state.course === "all" || m.course === state.course;
      var byTerm = !term || (m.name + " " + m.desc + " " + m.tags.join(" ")).toLowerCase().indexOf(term) !== -1;
      return byCourse && byTerm;
    });
    list.innerHTML = rows.map(function (m) {
      return '<li class="menu-item"><h3>' + m.name + (m.flame ? ' <span class="flame">flame</span>' : "") + "</h3>" +
        '<span class="price">' + m.price + " €</span>" +
        "<p>" + m.desc + "</p>" +
        (m.tags.length ? '<div class="tags">' + m.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>" : "") +
        "</li>";
    }).join("");
    empty.hidden = rows.length > 0;
    line.textContent = rows.length + (rows.length === 1 ? " dish" : " dishes") + (state.course === "all" ? "" : " in " + label(state.course)) + (term ? ' matching "' + state.term.trim() + '"' : "");
  }

  function label(course) {
    return { grill: "from the grill", veg: "vegetables", side: "sides", sweet: "sweet" }[course] || course;
  }

  document.querySelector(".filters").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    state.course = chip.dataset.course;
    Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) {
      c.classList.toggle("is-on", c === chip);
      c.setAttribute("aria-pressed", String(c === chip));
    });
    render();
  });

  search.addEventListener("input", function () { state.term = search.value; render(); });

  render();
})();
