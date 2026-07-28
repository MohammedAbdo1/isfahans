/**
 * Isfahan shop UX — search overlay, configure modal, cart dropdown, toast
 */
window.IsfahanShop = (function () {
  const CART_KEY = "isfahan_cart_v1";

  const PRODUCTS = {
    rose: {
      id: "rose",
      i18n: "p.rose",
      imageKey: "products.pistachioLemon",
      basePrice: 14.5,
      configure: true,
      tags: ["cake", "كيك", "rose", "saffron", "زعفران", "ورد"],
      sizes: [
        { id: "s6", ar: '٦ أشخاص', en: "6 servings", price: 0 },
        { id: "s10", ar: '١٠ أشخاص', en: "10 servings", price: 4 },
        { id: "s16", ar: '١٦ شخصاً', en: "16 servings", price: 9 },
      ],
      addons: [
        {
          id: "plaque",
          ar: "لوحة اسم أكريليك",
          en: "Acrylic name plaque",
          price: 1.5,
          required: true,
        },
        {
          id: "candles",
          ar: "شموع فاخرة",
          en: "Luxury candles",
          price: 0.8,
          required: false,
        },
        {
          id: "box",
          ar: "علبة هدايا مطبوعة",
          en: "Printed gift box",
          price: 2.5,
          required: false,
        },
        {
          id: "flowers",
          ar: "ورد طازج للتزيين",
          en: "Fresh floral garnish",
          price: 3.5,
          required: false,
        },
      ],
      message: true,
    },
    cream: {
      id: "cream",
      i18n: "p.cream",
      imageKey: "products.seasonalTart",
      basePrice: 9,
      configure: false,
      tags: ["cream", "puff", "كريم", "كرات"],
    },
    baklava: {
      id: "baklava",
      i18n: "p.baklava",
      imageKey: "products.roseMacaron",
      basePrice: 12.5,
      configure: false,
      tags: ["baklava", "بقلاوة", "pistachio", "فستق"],
    },
    peach: {
      id: "peach",
      i18n: "p.peach",
      imageKey: "products.hazelnutChocolate",
      basePrice: 16,
      configure: true,
      tags: ["peach", "خوخ", "cake", "كيك"],
      sizes: [
        { id: "s8", ar: '٨ أشخاص', en: "8 servings", price: 0 },
        { id: "s12", ar: '١٢ شخصاً', en: "12 servings", price: 5 },
        { id: "s20", ar: '٢٠ شخصاً', en: "20 servings", price: 11 },
      ],
      addons: [
        {
          id: "stand",
          ar: "قاعدة عرض ذهبية",
          en: "Gold display stand",
          price: 2,
          required: true,
        },
        {
          id: "topper",
          ar: "توبّر مخصص",
          en: "Custom topper",
          price: 1.8,
          required: false,
        },
        {
          id: "sparkler",
          ar: "شموع متلألئة",
          en: "Sparkler candles",
          price: 1.2,
          required: false,
        },
      ],
      message: true,
    },
  };

  const POPULAR = [
    { ar: "كيك زعفران", en: "Saffron cake" },
    { ar: "بقلاوة", en: "Baklava" },
    { ar: "كرات كريمة", en: "Cream puffs" },
    { ar: "زهور", en: "Flowers" },
    { ar: "هدايا", en: "Gifts" },
  ];

  const ROTATE_PHRASES = [
    { ar: "كيك الورد والزعفران", en: "rose & saffron cake" },
    { ar: "بقلاوة ملكية", en: "royal baklava" },
    { ar: "كرات الكريمة", en: "cream puffs" },
    { ar: "باقات ورد", en: "rose bouquets" },
    { ar: "صناديق هدايا", en: "gift boxes" },
    { ar: "كيكة الخوخ", en: "sparkling peach cake" },
  ];

  let cart = [];
  let modalState = null;
  let typewriterTimer = null;
  let typewriterRunning = false;

  function t(key) {
    return window.IsfahanLang ? window.IsfahanLang.t(key) : key;
  }

  function lang() {
    return window.IsfahanLang ? window.IsfahanLang.get() : "ar";
  }

  function money(n) {
    const v = Number(n) || 0;
    return v.toFixed(3) + " " + t("cart.currency");
  }

  function imgUrl(key) {
    if (!window.ISFAHAN_IMAGES) return "";
    return key.split(".").reduce(function (acc, k) {
      return acc == null ? acc : acc[k];
    }, window.ISFAHAN_IMAGES);
  }

  function productName(p) {
    return t(p.i18n + ".name");
  }

  function loadCart() {
    try {
      cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(cart)) cart = [];
    } catch (e) {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
    renderCart();
  }

  function cartCount() {
    return cart.reduce(function (s, i) {
      return s + (i.qty || 1);
    }, 0);
  }

  function cartSubtotal() {
    return cart.reduce(function (s, i) {
      return s + i.unitPrice * (i.qty || 1);
    }, 0);
  }

  function stopTypewriter() {
    typewriterRunning = false;
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
  }

  function startTypewriter() {
    const typed = document.getElementById("nav-search-typed");
    const prefix = document.getElementById("nav-search-prefix");
    if (!typed || !prefix) return;

    stopTypewriter();

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function phrases() {
      const L = lang();
      return ROTATE_PHRASES.map(function (p) {
        return L === "en" ? p.en : p.ar;
      });
    }

    function setPrefix() {
      prefix.textContent = t("search.prefix");
    }

    setPrefix();

    if (reduceMotion) {
      let i = 0;
      typed.textContent = phrases()[0];
      typewriterRunning = true;
      (function cycle() {
        if (!typewriterRunning) return;
        typed.textContent = phrases()[i % phrases().length];
        i += 1;
        typewriterTimer = setTimeout(cycle, 2800);
      })();
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    typewriterRunning = true;

    function tick() {
      if (!typewriterRunning) return;
      const list = phrases();
      const current = list[phraseIndex % list.length];

      if (!deleting) {
        charIndex += 1;
        typed.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          typewriterTimer = setTimeout(tick, 1600);
          return;
        }
        typewriterTimer = setTimeout(tick, 70 + Math.random() * 40);
      } else {
        charIndex -= 1;
        typed.textContent = current.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % list.length;
          typewriterTimer = setTimeout(tick, 320);
          return;
        }
        typewriterTimer = setTimeout(tick, 38);
      }
    }

    typed.textContent = "";
    typewriterTimer = setTimeout(tick, 400);
  }

  function showToast(message) {
    const el = document.getElementById("shop-toast");
    if (!el) return;
    el.querySelector(".shop-toast-text").textContent = message;
    el.hidden = false;
    requestAnimationFrame(function () {
      el.classList.add("is-open");
    });
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove("is-open");
      setTimeout(function () {
        el.hidden = true;
      }, 280);
    }, 2600);
  }

  function renderCart() {
    const countEls = document.querySelectorAll(".bag-count");
    const n = cartCount();
    countEls.forEach(function (el) {
      el.textContent = String(n);
      el.classList.toggle("is-empty", n === 0);
    });

    const panel = document.getElementById("cart-dropdown");
    if (!panel) return;
    const list = panel.querySelector(".cart-dd-list");
    const empty = panel.querySelector(".cart-dd-empty");
    const foot = panel.querySelector(".cart-dd-foot");
    const subEl = panel.querySelector("[data-cart-subtotal]");

    if (!cart.length) {
      if (empty) empty.hidden = false;
      if (list) {
        list.hidden = true;
        list.innerHTML = "";
      }
      if (foot) foot.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    if (list) list.hidden = false;
    if (foot) foot.hidden = false;
    if (subEl) subEl.textContent = money(cartSubtotal());

    list.innerHTML = cart
      .map(function (item, idx) {
        return (
          '<li class="cart-dd-item" data-idx="' +
          idx +
          '">' +
          '<img class="cart-dd-thumb" src="' +
          item.image +
          '" alt=""/>' +
          '<div class="cart-dd-meta">' +
          '<p class="cart-dd-name">' +
          item.name +
          "</p>" +
          (item.detail
            ? '<p class="cart-dd-detail">' + item.detail + "</p>"
            : "") +
          '<p class="cart-dd-price">' +
          money(item.unitPrice) +
          " × " +
          item.qty +
          "</p>" +
          "</div>" +
          '<button type="button" class="cart-dd-remove" data-remove="' +
          idx +
          '" aria-label="' +
          t("cart.remove") +
          '"><span class="material-symbols-outlined">close</span></button>' +
          "</li>"
        );
      })
      .join("");
  }

  function addToCart(entry) {
    const existing = cart.find(function (c) {
      return c.lineKey === entry.lineKey;
    });
    if (existing) existing.qty += entry.qty || 1;
    else cart.push(entry);
    saveCart();
    showToast(t("cart.added") + " — " + entry.name);
    pulseBag();
  }

  function pulseBag() {
    ["cart-toggle", "mobile-cart-toggle"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.classList.remove("is-pulse");
      void btn.offsetWidth;
      btn.classList.add("is-pulse");
    });
  }

  function syncMobileTabs(active) {
    document.querySelectorAll(".mobile-tab").forEach(function (tab) {
      const on = tab.getAttribute("data-tab") === active;
      tab.classList.toggle("is-active", on);
    });
  }

  function quickAdd(productId) {
    const p = PRODUCTS[productId];
    if (!p) return;
    if (p.configure) {
      openModal(productId);
      return;
    }
    addToCart({
      lineKey: p.id,
      productId: p.id,
      name: productName(p),
      image: imgUrl(p.imageKey),
      unitPrice: p.basePrice,
      qty: 1,
      detail: "",
    });
  }

  function openModal(productId) {
    const p = PRODUCTS[productId];
    if (!p || !p.configure) return;
    const modal = document.getElementById("product-modal");
    if (!modal) return;

    const L = lang();
    modalState = {
      id: p.id,
      sizeId: p.sizes[0].id,
      addons: {},
      qty: 1,
      message: "",
    };
    p.addons.forEach(function (a) {
      if (a.required) modalState.addons[a.id] = true;
    });

    modal.querySelector("[data-pm-img]").src = imgUrl(p.imageKey);
    modal.querySelector("[data-pm-name]").textContent = productName(p);
    modal.querySelector("[data-pm-desc]").textContent = t(p.i18n + ".desc");

    const sizes = modal.querySelector("[data-pm-sizes]");
    sizes.innerHTML = p.sizes
      .map(function (s, i) {
        return (
          '<button type="button" class="pm-chip' +
          (i === 0 ? " is-active" : "") +
          '" data-size="' +
          s.id +
          '">' +
          (L === "en" ? s.en : s.ar) +
          (s.price
            ? '<span class="pm-chip-price">+' + money(s.price) + "</span>"
            : "") +
          "</button>"
        );
      })
      .join("");

    const addons = modal.querySelector("[data-pm-addons]");
    addons.innerHTML = p.addons
      .map(function (a) {
        const label = L === "en" ? a.en : a.ar;
        const checked = a.required ? " checked disabled" : "";
        const req = a.required
          ? '<span class="pm-req">' + t("modal.required") + "</span>"
          : '<span class="pm-opt">' + t("modal.optional") + "</span>";
        return (
          '<label class="pm-addon' +
          (a.required ? " is-required" : "") +
          '">' +
          '<input type="checkbox" data-addon="' +
          a.id +
          '"' +
          checked +
          "/>" +
          '<span class="pm-addon-text"><span class="pm-addon-name">' +
          label +
          "</span>" +
          req +
          "</span>" +
          '<span class="pm-addon-price">+' +
          money(a.price) +
          "</span>" +
          "</label>"
        );
      })
      .join("");

    const msgWrap = modal.querySelector("[data-pm-message-wrap]");
    if (msgWrap) msgWrap.hidden = !p.message;
    const msgInput = modal.querySelector("[data-pm-message]");
    if (msgInput) msgInput.value = "";

    modal.querySelector("[data-pm-qty]").textContent = "1";
    updateModalTotal();

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.classList.add("is-open");
  }

  function closeModal() {
    const modal = document.getElementById("product-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    setTimeout(function () {
      modal.hidden = true;
      if (!document.getElementById("search-overlay")?.classList.contains("is-open")) {
        document.body.style.overflow = "";
      }
    }, 280);
    modalState = null;
  }

  function calcModalTotal() {
    if (!modalState) return 0;
    const p = PRODUCTS[modalState.id];
    let total = p.basePrice;
    const size = p.sizes.find(function (s) {
      return s.id === modalState.sizeId;
    });
    if (size) total += size.price;
    p.addons.forEach(function (a) {
      if (modalState.addons[a.id]) total += a.price;
    });
    return total * modalState.qty;
  }

  function updateModalTotal() {
    const el = document.querySelector("[data-pm-total]");
    if (el) el.textContent = money(calcModalTotal());
  }

  function confirmModal() {
    if (!modalState) return;
    const p = PRODUCTS[modalState.id];
    const L = lang();
    const size = p.sizes.find(function (s) {
      return s.id === modalState.sizeId;
    });
    const addonLabels = p.addons
      .filter(function (a) {
        return modalState.addons[a.id];
      })
      .map(function (a) {
        return L === "en" ? a.en : a.ar;
      });
    let detail = size ? (L === "en" ? size.en : size.ar) : "";
    if (addonLabels.length) detail += (detail ? " · " : "") + addonLabels.join(", ");
    if (modalState.message) detail += (detail ? " · " : "") + '"' + modalState.message + '"';

    const unit =
      calcModalTotal() / modalState.qty;

    addToCart({
      lineKey:
        p.id +
        "|" +
        modalState.sizeId +
        "|" +
        Object.keys(modalState.addons)
          .filter(function (k) {
            return modalState.addons[k];
          })
          .sort()
          .join(",") +
        "|" +
        (modalState.message || ""),
      productId: p.id,
      name: productName(p),
      image: imgUrl(p.imageKey),
      unitPrice: unit,
      qty: modalState.qty,
      detail: detail,
    });
    closeModal();
  }

  /* ——— Search ——— */
  function openSearch() {
    const ov = document.getElementById("search-overlay");
    if (!ov) return;
    closeCart();
    closeNavMenus();
    ov.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ov.classList.add("is-open");
      });
    });
    const input = document.getElementById("search-input");
    if (input) {
      input.value = "";
      setTimeout(function () {
        input.focus();
      }, 280);
    }
    renderSearch("");
  }

  function closeSearch() {
    const ov = document.getElementById("search-overlay");
    if (!ov) return;
    ov.classList.remove("is-open");
    const input = document.getElementById("search-input");
    if (input) input.blur();
    setTimeout(function () {
      ov.hidden = true;
      if (
        !document.getElementById("product-modal")?.classList.contains("is-open") &&
        !document.getElementById("design-wizard")?.classList.contains("is-open")
      ) {
        document.body.style.overflow = "";
      }
    }, 420);
  }

  function renderSearch(q) {
    const L = lang();
    const popular = document.getElementById("search-popular");
    const results = document.getElementById("search-results");
    const hint = document.getElementById("search-hint");
    const query = (q || "").trim().toLowerCase();

    if (popular) {
      popular.innerHTML = POPULAR.map(function (p) {
        const label = L === "en" ? p.en : p.ar;
        return (
          '<button type="button" class="search-chip" data-q="' +
          label +
          '">' +
          label +
          "</button>"
        );
      }).join("");
    }

    if (!query) {
      if (hint) {
        hint.hidden = false;
        hint.textContent = t("search.hint");
      }
      if (results) {
        results.hidden = true;
        results.innerHTML = "";
      }
      return;
    }

    if (hint) hint.hidden = true;
    const hits = Object.values(PRODUCTS).filter(function (p) {
      const name = productName(p).toLowerCase();
      const desc = t(p.i18n + ".desc").toLowerCase();
      return (
        name.indexOf(query) !== -1 ||
        desc.indexOf(query) !== -1 ||
        p.tags.some(function (tag) {
          return tag.toLowerCase().indexOf(query) !== -1;
        })
      );
    });

    if (results) {
      results.hidden = false;
      if (!hits.length) {
        results.innerHTML =
          '<p class="search-empty">' + t("search.empty") + "</p>";
        return;
      }
      results.innerHTML =
        '<p class="search-results-label">' +
        t("search.results") +
        "</p>" +
        hits
          .map(function (p) {
            return (
              '<button type="button" class="search-result" data-product="' +
              p.id +
              '">' +
              '<img src="' +
              imgUrl(p.imageKey) +
              '" alt=""/>' +
              "<span><strong>" +
              productName(p) +
              "</strong><em>" +
              money(p.basePrice) +
              "</em></span>" +
              "</button>"
            );
          })
          .join("");
    }
  }

  function setNavDd(id, open) {
    const root = document.getElementById(id);
    if (!root) return;
    const panel = root.querySelector(".nav-dd-panel");
    const trigger = root.querySelector("[aria-expanded]");
    const mobileAccount = document.getElementById("mobile-account-toggle");
    if (open) {
      if (panel) panel.hidden = false;
      root.classList.add("is-open");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      if (id === "account-dd") {
        if (mobileAccount) mobileAccount.setAttribute("aria-expanded", "true");
        syncMobileTabs("account");
      }
    } else {
      root.classList.remove("is-open");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (id === "account-dd" && mobileAccount) {
        mobileAccount.setAttribute("aria-expanded", "false");
      }
      if (panel) {
        setTimeout(function () {
          if (!root.classList.contains("is-open")) panel.hidden = true;
        }, 220);
      }
    }
  }

  function toggleCart(force) {
    const dd = document.getElementById("cart-dropdown");
    const btns = [
      document.getElementById("cart-toggle"),
      document.getElementById("mobile-cart-toggle"),
    ].filter(Boolean);
    if (!dd) return;
    const willOpen =
      typeof force === "boolean" ? force : !dd.classList.contains("is-open");
    if (willOpen) {
      closeNavMenus();
      renderCart();
      dd.hidden = false;
      dd.classList.add("is-open");
      btns.forEach(function (btn) {
        btn.setAttribute("aria-expanded", "true");
      });
      syncMobileTabs("cart");
    } else {
      closeCart();
    }
  }

  function closeCart() {
    const dd = document.getElementById("cart-dropdown");
    const btns = [
      document.getElementById("cart-toggle"),
      document.getElementById("mobile-cart-toggle"),
    ].filter(Boolean);
    if (!dd) return;
    dd.classList.remove("is-open");
    btns.forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    setTimeout(function () {
      dd.hidden = true;
    }, 220);
  }

  function closeNavMenus() {
    setNavDd("shop-dd", false);
    setNavDd("account-dd", false);
  }

  function bind() {
    loadCart();
    renderCart();
    startTypewriter();

    document.getElementById("search-toggle")?.addEventListener("click", openSearch);
    document.getElementById("nav-search-field")?.addEventListener("click", function () {
      closeNavMenus();
      closeCart();
      openSearch();
    });
    document.getElementById("search-close")?.addEventListener("click", closeSearch);
    document.getElementById("search-backdrop")?.addEventListener("click", closeSearch);

    const input = document.getElementById("search-input");
    input?.addEventListener("input", function () {
      renderSearch(input.value);
    });

    document.getElementById("search-overlay")?.addEventListener("click", function (e) {
      const chip = e.target.closest("[data-q]");
      if (chip) {
        input.value = chip.getAttribute("data-q");
        renderSearch(input.value);
        input.focus();
        return;
      }
      const hit = e.target.closest("[data-product]");
      if (hit) {
        closeSearch();
        quickAdd(hit.getAttribute("data-product"));
      }
    });

    document.getElementById("shop-toggle")?.addEventListener("click", function (e) {
      e.stopPropagation();
      const root = document.getElementById("shop-dd");
      const willOpen = !root.classList.contains("is-open");
      closeNavMenus();
      closeCart();
      setNavDd("shop-dd", willOpen);
    });
    document.getElementById("shop-panel")?.addEventListener("click", function (e) {
      e.stopPropagation();
      if (e.target.closest("a")) closeNavMenus();
    });

    document.getElementById("account-toggle")?.addEventListener("click", function (e) {
      e.stopPropagation();
      const root = document.getElementById("account-dd");
      const willOpen = !root.classList.contains("is-open");
      closeNavMenus();
      closeCart();
      setNavDd("account-dd", willOpen);
    });
    document.getElementById("account-panel")?.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    document.getElementById("cart-toggle")?.addEventListener("click", function (e) {
      e.stopPropagation();
      closeNavMenus();
      toggleCart();
    });
    document.getElementById("mobile-cart-toggle")?.addEventListener("click", function (e) {
      e.stopPropagation();
      closeNavMenus();
      toggleCart();
    });
    document.getElementById("mobile-account-toggle")?.addEventListener("click", function (e) {
      e.stopPropagation();
      const root = document.getElementById("account-dd");
      const willOpen = !root?.classList.contains("is-open");
      closeNavMenus();
      closeCart();
      setNavDd("account-dd", willOpen);
    });
    document.querySelectorAll('.mobile-tab[data-tab="home"], .mobile-tab[data-tab="shop"]').forEach(function (tab) {
      tab.addEventListener("click", function () {
        closeCart();
        closeNavMenus();
        syncMobileTabs(tab.getAttribute("data-tab"));
      });
    });
    if (window.matchMedia("(max-width: 1023px)").matches) {
      document.body.classList.add("has-mobile-tabbar");
    }
    window.matchMedia("(max-width: 1023px)").addEventListener("change", function (mq) {
      document.body.classList.toggle("has-mobile-tabbar", mq.matches);
    });
    document.getElementById("cart-dropdown")?.addEventListener("click", function (e) {
      e.stopPropagation();
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        cart.splice(Number(rm.getAttribute("data-remove")), 1);
        saveCart();
      }
    });
    document.addEventListener("click", function () {
      closeCart();
      closeNavMenus();
    });

    document.querySelectorAll("[data-add-product]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        quickAdd(btn.getAttribute("data-add-product"));
      });
    });

    const modal = document.getElementById("product-modal");
    modal?.querySelector("[data-pm-close]")?.addEventListener("click", closeModal);
    modal?.querySelector(".pm-backdrop")?.addEventListener("click", closeModal);
    modal?.querySelector("[data-pm-add]")?.addEventListener("click", confirmModal);

    modal?.querySelector("[data-pm-sizes]")?.addEventListener("click", function (e) {
      const chip = e.target.closest("[data-size]");
      if (!chip || !modalState) return;
      modalState.sizeId = chip.getAttribute("data-size");
      modal.querySelectorAll("[data-size]").forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
      });
      updateModalTotal();
    });

    modal?.querySelector("[data-pm-addons]")?.addEventListener("change", function (e) {
      const input = e.target.closest("[data-addon]");
      if (!input || !modalState || input.disabled) return;
      modalState.addons[input.getAttribute("data-addon")] = input.checked;
      updateModalTotal();
    });

    modal?.querySelector("[data-pm-message]")?.addEventListener("input", function (e) {
      if (modalState) modalState.message = e.target.value.trim();
    });

    modal?.querySelector("[data-pm-qty-minus]")?.addEventListener("click", function () {
      if (!modalState || modalState.qty <= 1) return;
      modalState.qty -= 1;
      modal.querySelector("[data-pm-qty]").textContent = String(modalState.qty);
      updateModalTotal();
    });
    modal?.querySelector("[data-pm-qty-plus]")?.addEventListener("click", function () {
      if (!modalState) return;
      modalState.qty += 1;
      modal.querySelector("[data-pm-qty]").textContent = String(modalState.qty);
      updateModalTotal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
        closeSearch();
        closeCart();
        closeNavMenus();
      }
    });

    document.addEventListener("isfahan:lang", function () {
      renderCart();
      startTypewriter();
      const modal = document.getElementById("product-modal");
      if (modalState && modal && modal.classList.contains("is-open")) {
        openModal(modalState.id);
      }
      const ov = document.getElementById("search-overlay");
      if (ov && ov.classList.contains("is-open")) {
        renderSearch(document.getElementById("search-input")?.value || "");
      }
    });
  }

  return {
    init: bind,
    openSearch: openSearch,
    quickAdd: quickAdd,
    showToast: showToast,
    PRODUCTS: PRODUCTS,
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  window.IsfahanShop.init();
});
