(function () {
  "use strict";

  var CONTACT_EMAIL = "admin@bigeo.in";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.textContent = open ? "Menu" : "Close";
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("is-open")) toggle.click();
    });
  }

  // The manifest writes itself in, once, when it is on screen
  var manifest = document.querySelector(".manifest");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (manifest && !reduce && "IntersectionObserver" in window) {
    manifest.classList.add("js-write");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          manifest.classList.add("is-writing");
          io.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(manifest);
  }

  // Order slip: compose an email with the slip filled in
  var slip = document.getElementById("order");
  var note = document.getElementById("slip-note");
  if (slip) {
    slip.addEventListener("submit", function (e) {
      e.preventDefault();
      var kgInput = slip.elements.kg;
      var kg = parseInt(kgInput.value, 10);
      if (!kg || kg < 10) {
        kgInput.setAttribute("aria-invalid", "true");
        note.textContent = "Write how many kg you need each day, 10 or more.";
        note.classList.add("is-error");
        kgInput.focus();
        return;
      }
      kgInput.removeAttribute("aria-invalid");
      note.classList.remove("is-error");

      var crop = slip.elements.crop.value;
      var buyer = slip.elements.buyer.value;
      var subject = "Trial order: " + kg + " kg/day " + crop.toLowerCase();
      var body = [
        "Hello BiGeo,",
        "",
        "We'd like to plan a trial order.",
        "",
        "Crop: " + crop,
        "kg per day: " + kg,
        "We are a: " + buyer,
        "Delivery area in Hyderabad: ",
        "Preferred start date: ",
        "",
        "Name and phone: "
      ].join("\n");
      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      note.textContent = "Your email app should open with the slip filled in. If it doesn't, write to " + CONTACT_EMAIL + ".";
    });
    slip.elements.kg.addEventListener("input", function () {
      this.removeAttribute("aria-invalid");
      note.classList.remove("is-error");
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
