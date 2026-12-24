/* The Gambling Man – progressive enhancements (the site works without JS). */
(function () {
  "use strict";

  var doc = document;
  doc.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header shadow once scrolled ---------- */
  var header = doc.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Hero slideshow ---------- */
  var slides = doc.querySelectorAll(".hero__slide");
  var dotsWrap = doc.querySelector(".hero__dots");
  if (slides.length > 1) {
    var current = 0;
    var timer = null;
    var dots = [];

    var show = function (index) {
      slides[current].classList.remove("is-active");
      if (dots[current]) dots[current].removeAttribute("aria-current");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      if (dots[current]) dots[current].setAttribute("aria-current", "true");
    };
    var stop = function () {
      if (timer) { window.clearInterval(timer); timer = null; }
    };
    var start = function () {
      if (reduceMotion || timer) return;
      timer = window.setInterval(function () { show(current + 1); }, 6000);
    };

    if (dotsWrap) {
      for (var i = 0; i < slides.length; i++) {
        (function (n) {
          var b = doc.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Show photo " + (n + 1) + " of " + slides.length);
          b.addEventListener("click", function () { stop(); show(n); start(); });
          dotsWrap.appendChild(b);
          dots.push(b);
        })(i);
      }
    }
    show(0);
    start();
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) stop(); else start();
    });
  }

  /* ---------- Highlight today's opening hours (UK time) ---------- */
  var rows = doc.querySelectorAll("[data-day]");
  if (rows.length) {
    var today;
    try {
      today = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Europe/London" }).format(new Date());
    } catch (e) {
      today = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date().getDay()];
    }
    rows.forEach(function (row) {
      if (row.getAttribute("data-day") === today) row.classList.add("is-today");
    });
  }

  /* ---------- Contact form (static site: opens the visitor's email app) ---------- */
  var form = doc.getElementById("contact-form");
  if (form) {
    var status = doc.getElementById("form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var subject = (data.get("subject") || "").toString().trim() || "Website enquiry";
      var body =
        (data.get("message") || "").toString().trim() +
        "\n\n— " + (data.get("name") || "").toString().trim() +
        " (" + (data.get("email") || "").toString().trim() + ")";
      var to = form.getAttribute("data-mailto");
      window.location.href =
        "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (status) {
        status.textContent = "Thanks! Your email app should now open with your message ready to send.";
      }
    });
  }
})();
