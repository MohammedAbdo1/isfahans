/**
 * Guest reviews — fade carousel with dots, arrows, swipe, autoplay
 */
(function () {
  const AUTO_MS = 6500;
  let index = 0;
  let timer = null;
  let slides = [];
  let dotsWrap = null;

  function t(key) {
    return window.IsfahanLang ? window.IsfahanLang.t(key) : key;
  }

  function syncAvatars() {
    slides.forEach(function (slide) {
      const nameEl = slide.querySelector(".review-name");
      const avatar = slide.querySelector(".review-avatar");
      if (!nameEl || !avatar) return;
      const name = (nameEl.textContent || "").trim();
      const ch = name.charAt(0);
      if (ch) avatar.textContent = ch;
    });
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    slides.forEach(function (_, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reviews-dot" + (i === index ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === index ? "true" : "false");
      btn.setAttribute("aria-label", String(i + 1));
      btn.addEventListener("click", function () {
        goTo(i);
        restartAuto();
      });
      dotsWrap.appendChild(btn);
    });
  }

  function goTo(next) {
    if (!slides.length) return;
    const len = slides.length;
    index = ((next % len) + len) % len;

    slides.forEach(function (slide, i) {
      const on = i === index;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
      if (on) slide.removeAttribute("hidden");
      else slide.setAttribute("hidden", "");
    });

    if (dotsWrap) {
      dotsWrap.querySelectorAll(".reviews-dot").forEach(function (dot, i) {
        const on = i === index;
        dot.classList.toggle("is-active", on);
        dot.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restartAuto() {
    stopAuto();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(next, AUTO_MS);
  }

  function bindSwipe(viewport) {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    viewport.addEventListener(
      "pointerdown",
      function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        tracking = true;
        startX = e.clientX;
        startY = e.clientY;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "pointerup",
      function (e) {
        if (!tracking) return;
        tracking = false;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
        const rtl = document.documentElement.getAttribute("dir") === "rtl";
        if (dx > 0) rtl ? next() : prev();
        else rtl ? prev() : next();
        restartAuto();
      },
      { passive: true }
    );

    viewport.addEventListener("pointercancel", function () {
      tracking = false;
    });
  }

  function syncAria() {
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");
    if (prevBtn) prevBtn.setAttribute("aria-label", t("reviews.prev"));
    if (nextBtn) nextBtn.setAttribute("aria-label", t("reviews.next"));
    if (dotsWrap) dotsWrap.setAttribute("aria-label", t("reviews.dots"));
  }

  function init() {
    const root = document.getElementById("reviews-carousel");
    if (!root) return;

    slides = Array.prototype.slice.call(root.querySelectorAll(".review-slide"));
    dotsWrap = document.getElementById("reviews-dots");
    const viewport = document.getElementById("reviews-viewport");
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");

    buildDots();
    goTo(0);
    syncAvatars();
    syncAria();

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        prev();
        restartAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        next();
        restartAuto();
      });
    }
    if (viewport) bindSwipe(viewport);

    root.addEventListener("mouseenter", stopAuto);
    root.addEventListener("mouseleave", restartAuto);
    root.addEventListener("focusin", stopAuto);
    root.addEventListener("focusout", function (e) {
      if (!root.contains(e.relatedTarget)) restartAuto();
    });

    document.addEventListener("isfahan:lang", function () {
      syncAvatars();
      syncAria();
    });

    const section = document.getElementById("reviews");
    if (section && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) restartAuto();
            else stopAuto();
          });
        },
        { threshold: 0.35 }
      );
      io.observe(section);
    } else {
      restartAuto();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
