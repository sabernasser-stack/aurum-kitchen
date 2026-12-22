/* Aurum Kitchen — reservation form: validation, live summary, confirmation. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var form = $("#reserve-form");
  if (!form) return;

  var date = $("#date"), time = $("#time"), party = $("#party"), name = $("#name"), phone = $("#phone"), note = $("#note");
  var today = new Date();
  var min = new Date(today.getTime() + 86400000);
  date.min = min.toISOString().slice(0, 10);
  date.value = min.toISOString().slice(0, 10);

  function setErr(key, msg) {
    var field = form.elements[key];
    var slot = document.querySelector('[data-err="' + key + '"]');
    if (field) field.classList.toggle("bad", Boolean(msg));
    if (slot) slot.textContent = msg || "";
  }

  function prettyDate(value) {
    if (!value) return "Not chosen";
    var d = new Date(value + "T00:00:00");
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  }

  function summary() {
    $("#s-date").textContent = prettyDate(date.value);
    $("#s-time").textContent = time.value || "Not chosen";
    $("#s-party").textContent = party.value ? party.value + (party.value === "1" ? " guest" : " guests") : "Not chosen";
    $("#s-name").textContent = name.value.trim() || "Not given";
    $("#s-note").textContent = time.value && party.value
      ? "Table for " + party.value + " at " + time.value + ". We hold it for fifteen minutes."
      : "Pick a date, a time and a party size and this fills in as you go.";
  }

  [date, time, party, name].forEach(function (el) { el.addEventListener("input", summary); el.addEventListener("change", summary); });

  function validate() {
    var errors = {};
    if (!date.value) errors.date = "Choose a date.";
    if (!time.value) errors.time = "Choose a time.";
    if (!party.value) errors.party = "How many of you?";
    if (name.value.trim().length < 2) errors.name = "Tell us who the table is for.";
    var digits = phone.value.replace(/[^0-9+]/g, "");
    if (digits.length < 7) errors.phone = "A phone number we can reach you on.";
    Object.keys(errors).forEach(function (k) { setErr(k, errors[k]); });
    ["date", "time", "party", "name", "phone"].forEach(function (k) { if (!errors[k]) setErr(k, ""); });
    return { ok: Object.keys(errors).length === 0, errors: errors };
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = validate();
    if (!result.ok) {
      var first = Object.keys(result.errors)[0];
      if (form.elements[first]) form.elements[first].focus();
      return;
    }
    var ref = "AUR-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    $("#confirm-text").textContent = name.value.trim() + ", a table for " + party.value + " on " +
      prettyDate(date.value) + " at " + time.value + " is held under reference " + ref + ".";
    var box = $("#confirm");
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  summary();
})();
