/* Aurum Kitchen — reservation form: dates, slots, validation, live summary. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("booking-form");
  if (!form) return;

  var date = $("date"), time = $("time"), party = $("party"), name = $("name"), phone = $("phone"), notes = $("notes");
  var confirmBox = $("confirm"), confirmText = $("confirm-text");

  function iso(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  /* fourteen days ahead, starting today */
  var today = new Date();
  var last = new Date(today.getTime() + 13 * 86400000);
  date.min = iso(today);
  date.max = iso(last);
  date.value = iso(today);

  /* half-hour slots, 18:00 to 22:30 */
  for (var h = 18; h <= 22; h++) {
    for (var m = 0; m < 60; m += 30) {
      if (h === 22 && m === 30) continue;
      var opt = document.createElement("option");
      opt.value = opt.textContent = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
      time.appendChild(opt);
    }
  }

  function prettyDate(value) {
    if (!value) return "Not chosen";
    var parts = value.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  }

  function paint() {
    $("s-date").textContent = prettyDate(date.value);
    $("s-time").textContent = time.value || "Not chosen";
    $("s-party").textContent = party.value ? (party.value + (party.value === "1" ? " guest" : " guests")) : "Not chosen";
    $("s-name").textContent = name.value.trim() || "Not given";
  }

  function setErr(field, slot, text) {
    slot.textContent = text || "";
    field.style.borderColor = text ? "rgba(189,63,42,.75)" : "";
  }

  [date, time, party, name, phone, notes].forEach(function (el) {
    el.addEventListener("input", paint);
    el.addEventListener("change", paint);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var bad = false;

    if (!date.value) { setErr(date, $("e-date"), "Pick a date."); bad = true; } else setErr(date, $("e-date"), "");
    if (!time.value) { setErr(time, $("e-time"), "Pick a time."); bad = true; } else setErr(time, $("e-time"), "");
    if (!party.value) { setErr(party, $("e-party"), "How many of you?"); bad = true; }
    else if (Number(party.value) > 8) { setErr(party, $("e-party"), "Nine or more, please call us."); bad = true; }
    else setErr(party, $("e-party"), "");
    if (name.value.trim().length < 2) { setErr(name, $("e-name"), "A name for the booking."); bad = true; } else setErr(name, $("e-name"), "");
    if (!/^[+0-9()\s-]{7,}$/.test(phone.value.trim())) { setErr(phone, $("e-phone"), "A number we can reach you on."); bad = true; } else setErr(phone, $("e-phone"), "");

    if (bad) { confirmBox.hidden = true; return; }

    confirmText.textContent = prettyDate(date.value) + " at " + time.value + " for " + party.value +
      (party.value === "1" ? " guest" : " guests") + ", under " + name.value.trim() +
      ". A real booking would be confirmed by phone; this demo sends nothing and holds nothing.";
    confirmBox.hidden = false;
    confirmBox.scrollIntoView({ block: "nearest", behavior: "smooth" });
    paint();
  });

  paint();
})();
