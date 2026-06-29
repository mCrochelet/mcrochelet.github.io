/* crochelet.io — light progressive enhancement only.
   Content is fully present and visible without this file. */
(function () {
  "use strict";

  /* Footer year (static "2026" in the HTML is the no-JS fallback) */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Hero entrance — enhances already-visible content; never gates it.
     Skipped entirely under reduced-motion or without Web Animations. */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "animate" in Element.prototype) {
    var hero = document.querySelector(".hero");
    if (hero) {
      var items = hero.querySelectorAll(
        ".hero__name, .hero__word, .hero__lede, .hero__links"
      );
      Array.prototype.forEach.call(items, function (el, i) {
        el.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          {
            duration: 620,
            delay: 80 + i * 90,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards"
          }
        );
      });
    }
  }

  /* Click-to-copy for the email address */
  var status = document.getElementById("copy-status");
  var buttons = document.querySelectorAll(".copy");
  Array.prototype.forEach.call(buttons, function (btn) {
    var label = btn.querySelector(".copy__text");
    var original = label ? label.textContent : "Copy";
    var timer;

    function flashCopied() {
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      if (status) status.textContent = "Email address copied to clipboard.";
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        btn.classList.remove("is-copied");
        if (label) label.textContent = original;
      }, 1600);
    }

    function failed() {
      if (status) {
        status.textContent =
          "Could not copy automatically. The address is martin.crochelet@gmail.com";
      }
    }

    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy") || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(flashCopied, failed);
        return;
      }
      try {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        flashCopied();
      } catch (e) {
        failed();
      }
    });
  });
})();
