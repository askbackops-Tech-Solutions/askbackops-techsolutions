/* Back Ops & Tech Solutions - site behaviour (no libraries needed) */
(function () {
  "use strict";

  // ---- Contact details used by the enquiry form. Change here if they ever change. ----
  var WHATSAPP_NUMBER = "923083693049";          // digits only, with country code
  var EMAIL_ADDRESS = "askbackops@gmail.com";

  // ---- Mobile menu ----
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // ---- Header shadow once the page is scrolled ----
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Highlight the current section in the menu ----
  var links = Array.prototype.slice.call(document.querySelectorAll(".primary-nav ul a"));
  if ("IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var a = map[en.target.id];
          if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }


  // ---- Lightweight pointer-responsive 3D business ecosystem ----
  var ecosystem = document.querySelector("[data-tilt-scene]");
  if (ecosystem && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var pointerFrame = 0;
    ecosystem.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var rect = ecosystem.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(function () {
        ecosystem.style.setProperty("--pointer-x", (x * 8).toFixed(2) + "deg");
        ecosystem.style.setProperty("--pointer-y", (y * -7).toFixed(2) + "deg");
      });
    });
    ecosystem.addEventListener("pointerleave", function () {
      ecosystem.style.setProperty("--pointer-x", "0deg");
      ecosystem.style.setProperty("--pointer-y", "0deg");
    });
  }

  // ---- Current year in the footer ----
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---- Enquiry form: opens WhatsApp or the email app with the enquiry filled in ----
  var form = document.getElementById("enquiry-form");
  var status = document.getElementById("form-status");
  var defaultNote = status.textContent;

  function value(id) { return document.getElementById(id).value.trim(); }

  function validate() {
    var ok = true;
    ["f-name", "f-email", "f-service", "f-message"].forEach(function (id) {
      var el = document.getElementById(id);
      var good = el.value.trim() !== "" && (id !== "f-email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.classList.toggle("invalid", !good);
      el.setAttribute("aria-invalid", good ? "false" : "true");
      if (!good) ok = false;
    });
    return ok;
  }

  function buildText() {
    var lines = [
      "Hello Back Ops & Tech Solutions,",
      "",
      "Name: " + value("f-name"),
      "Email: " + value("f-email")
    ];
    if (value("f-business")) lines.push("Business: " + value("f-business"));
    lines.push("Service of interest: " + value("f-service"), "", value("f-message"));
    return lines.join("\n");
  }

  form.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-channel]");
    if (!btn) return;
    if (!validate()) {
      status.textContent = "Please complete the highlighted fields and enter a valid email address.";
      status.classList.add("error");
      var first = form.querySelector(".invalid");
      if (first) first.focus();
      return;
    }
    status.classList.remove("error");
    status.textContent = defaultNote;
    var text = buildText();
    if (btn.dataset.channel === "whatsapp") {
      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    } else {
      var subject = "Enquiry: " + value("f-service");
      window.location.href = "mailto:" + EMAIL_ADDRESS + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    }
  });

  form.addEventListener("input", function (e) {
    if (e.target.classList.contains("invalid")) {
      e.target.classList.remove("invalid");
      e.target.setAttribute("aria-invalid", "false");
    }
  });
})();
