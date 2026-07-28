/**
 * Design-your-cake section — interactive steps + 4-step wizard
 */
(function () {
  const CAPTION_KEYS = [
    "design.step1.cap",
    "design.step2.cap",
    "design.step3.cap",
    "design.step4.cap",
  ];
  const SUB_KEYS = [
    "design.wiz.sub1",
    "design.wiz.sub2",
    "design.wiz.sub3",
    "design.wiz.sub4",
  ];

  function t(key) {
    return window.IsfahanLang ? window.IsfahanLang.t(key) : key;
  }

  function resolveImg(path) {
    if (!window.ISFAHAN_IMAGES || !path) return "";
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, window.ISFAHAN_IMAGES);
  }

  function selectStep(index) {
    const steps = document.querySelectorAll("[data-design-step]");
    const img = document.getElementById("design-visual-img");
    const caption = document.getElementById("design-visual-caption");
    const step = steps[index];
    if (!step || !img) return;

    steps.forEach(function (el, i) {
      const on = i === index;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
    });

    const key = step.getAttribute("data-img-key");
    const src = resolveImg(key);
    if (src && img.getAttribute("src") !== src) {
      img.classList.add("is-fading");
      window.setTimeout(function () {
        img.setAttribute("src", src);
        img.setAttribute("data-img", key);
        img.classList.remove("is-fading");
      }, 200);
    }

    if (caption) caption.textContent = t(CAPTION_KEYS[index]);
  }

  /* ——— Wizard ——— */
  let wizStep = 0;
  const TOTAL = 4;

  function openWizard() {
    const wiz = document.getElementById("design-wizard");
    if (!wiz) return;
    wizStep = 0;
    renderWizard();
    wiz.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      wiz.classList.add("is-open");
    });
  }

  function closeWizard() {
    const wiz = document.getElementById("design-wizard");
    if (!wiz) return;
    wiz.classList.remove("is-open");
    setTimeout(function () {
      wiz.hidden = true;
      if (!document.getElementById("product-modal")?.classList.contains("is-open") &&
          !document.getElementById("search-overlay")?.classList.contains("is-open")) {
        document.body.style.overflow = "";
      }
    }, 280);
  }

  function renderWizard() {
    const kicker = document.getElementById("dw-kicker");
    const sub = document.getElementById("dw-sub");
    const bar = document.getElementById("dw-progress-bar");
    const prev = document.getElementById("dw-prev");
    const next = document.getElementById("dw-next");
    const submit = document.getElementById("dw-submit");

    if (kicker) {
      kicker.textContent =
        String(wizStep + 1).padStart(2, "0") + " / " + String(TOTAL).padStart(2, "0");
    }
    if (sub) sub.textContent = t(SUB_KEYS[wizStep]);
    if (bar) bar.style.width = ((wizStep + 1) / TOTAL) * 100 + "%";

    document.querySelectorAll("[data-dw-pane]").forEach(function (pane) {
      const i = Number(pane.getAttribute("data-dw-pane"));
      const on = i === wizStep;
      pane.hidden = !on;
      pane.classList.toggle("is-active", on);
    });

    if (prev) prev.hidden = wizStep === 0;
    if (next) next.hidden = wizStep >= TOTAL - 1;
    if (submit) submit.hidden = wizStep < TOTAL - 1;
  }

  function toast(msg) {
    if (window.IsfahanShop && typeof window.IsfahanShop.showToast === "function") {
      window.IsfahanShop.showToast(msg);
      return;
    }
    const el = document.getElementById("shop-toast");
    if (!el) return;
    el.querySelector(".shop-toast-text").textContent = msg;
    el.hidden = false;
    el.classList.add("is-open");
    setTimeout(function () {
      el.classList.remove("is-open");
      setTimeout(function () {
        el.hidden = true;
      }, 280);
    }, 2800);
  }

  function bind() {
    document.querySelectorAll("[data-design-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectStep(Number(btn.getAttribute("data-design-step")));
      });
      btn.addEventListener("mouseenter", function () {
        if (window.matchMedia("(hover: hover)").matches) {
          selectStep(Number(btn.getAttribute("data-design-step")));
        }
      });
    });

    document.getElementById("design-open-wizard")?.addEventListener("click", openWizard);

    document.querySelectorAll("[data-dw-close]").forEach(function (el) {
      el.addEventListener("click", closeWizard);
    });

    document.getElementById("dw-prev")?.addEventListener("click", function () {
      if (wizStep > 0) {
        wizStep -= 1;
        renderWizard();
      }
    });

    document.getElementById("dw-next")?.addEventListener("click", function () {
      if (wizStep < TOTAL - 1) {
        wizStep += 1;
        renderWizard();
      }
    });

    document.getElementById("dw-submit")?.addEventListener("click", function () {
      closeWizard();
      toast(t("design.wiz.done"));
    });

    document.querySelectorAll("[data-dw-group]").forEach(function (group) {
      group.addEventListener("click", function (e) {
        const opt = e.target.closest(".dw-option");
        if (!opt) return;
        group.querySelectorAll(".dw-option").forEach(function (o) {
          o.classList.toggle("is-active", o === opt);
        });
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeWizard();
    });

    document.addEventListener("isfahan:lang", function () {
      const active = document.querySelector(".design-step.is-active");
      const idx = active ? Number(active.getAttribute("data-design-step")) : 1;
      selectStep(idx);
      if (document.getElementById("design-wizard")?.classList.contains("is-open")) {
        renderWizard();
      }
    });

    /* Default visual: flavor step */
    selectStep(1);
  }

  document.addEventListener("DOMContentLoaded", bind);
})();
