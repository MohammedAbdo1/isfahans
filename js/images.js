/**
 * Curated image registry — luxury pitch only.
 * Category keys match official Isfahan store departments.
 */
window.ISFAHAN_IMAGES = {
  logo: "images/logo.png",
  logoFooter: "images/logo.png",

  hero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCcRv-zIihHL4iLAt28KWh9JfQTmT0hZsJO5oMje0N8iKsGjII5zRR78enboqfmOpBuE1PoUNtXjD8esIF11xiwylX1t-5jyg7tv3D2zGTxUAAdHGDzDoPJQKn8OKcfuU5FyaOU_wwbC_B2Yy-CTTW-5zPUpeNCvjKWzTy6aSJMmGHXp6v-czzII-YWmGuCk4_lXMuXYEp3gi5mnpfR8sHj8kf2lHN7V9DD3PSHXqE7-Z6_an2gWWXtWQ",

  categories: {
    vintageCakes: "images/sparkling-peach-600x600.png.webp",
    sweets: "images/baklawa-mix-image-600x600.png.webp",
    ribbonCakes: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    partyAddons: "images/sweet-celebration-pack-600x600.png.webp",
    lotusCake: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    guavaIcecream: "images/cream-puff-01-600x600.webp",
    iceCream: "images/cream-puff-01-600x600.webp",
    footballCakes: "images/golden-treat-combo-600x600.webp",
    flowers: "images/elite-red-roses-gift-bouquet-2-600x600.png.webp",
    egglessCakes: "images/sparkling-peach-600x600.png.webp",
    delight: "images/special-mxied-box-600x600.webp",
    cupCake: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    creamPuff: "images/cream-puff-01-600x600.webp",
    comboOffers: "images/golden-treat-combo-600x600.webp",
    chocolateCakes: "images/baklawa-mix-image-600x600.png.webp",
    cakeFlowerGifts: "images/pink-blossom-mothers-day-bouquet-600x600.png.webp",
    butterflyCakes: "images/sparkling-peach-600x600.png.webp",
  },

  products: {
    pistachioLemon: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    seasonalTart: "images/cream-puff-01-600x600.webp",
    roseMacaron: "images/baklawa-mix-image-600x600.png.webp",
    hazelnutChocolate: "images/sparkling-peach-600x600.png.webp",
    saffronRose: "images/sweet-celebration-pack-600x600.png.webp",
  },

  categoryTiles: {
    signatureCakes: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    sweetBoxes: "images/baklawa-mix-image-600x600.png.webp",
    flowers: "images/elite-red-roses-gift-bouquet-2-600x600.png.webp",
    creamPuffs: "images/cream-puff-01-600x600.webp",
  },

  gifts: {
    mixedHappiness: "images/sweet-celebration-pack-600x600.png.webp",
    royalBox: "images/golden-treat-combo-600x600.webp",
    hospitality: "images/special-mxied-box-600x600.webp",
  },

  collections: {
    saffronRose: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    truffleTreasures: "images/baklawa-mix-image-600x600.png.webp",
  },

  design: {
    size: "images/sparkling-peach-600x600.png.webp",
    flavor: "images/lotus-floral-cake-cupcakes-combo-600x600.png.webp",
    touch: "images/sweet-celebration-pack-600x600.png.webp",
    delivery: "images/golden-treat-combo-600x600.webp",
  },

  flowers: {
    redBunch: "images/50-red-bunch-600x600.png.webp",
    budgetBloom: "images/budget-bloom-bouquet-600x600.png.webp",
    eliteRoses: "images/elite-red-roses-gift-bouquet-2-600x600.png.webp",
    mothersDay: "images/pink-blossom-mothers-day-bouquet-600x600.png.webp",
  },

  legacy: "images/baklawa-mix-image-600x600.png.webp",
};

window.applyIsfahanImages = function applyIsfahanImages() {
  const root = window.ISFAHAN_IMAGES;
  if (!root) return;

  function resolve(path) {
    return path
      .split(".")
      .reduce((acc, key) => (acc == null ? acc : acc[key]), root);
  }

  document.querySelectorAll("[data-img]").forEach((el) => {
    const src = resolve(el.getAttribute("data-img"));
    if (src) el.setAttribute("src", src);
  });

  document.querySelectorAll("[data-img-bg]").forEach((el) => {
    const src = resolve(el.getAttribute("data-img-bg"));
    if (src) el.style.backgroundImage = `url('${src}')`;
  });
};

document.addEventListener("DOMContentLoaded", window.applyIsfahanImages);
