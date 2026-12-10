import { brands as BRAND_SHOWCASE } from "./brandsData";

export const BASE_PRICE = {
  "Shirt": 2499,
  "T-Shirt": 1499,
  "Polo T-Shirt": 1799,
  "Jacket": 3999,
  "Denim Jacket": 3499,
  "Sweatshirt": 2799,
  "Hoodie": 2999,
  "Denim Jeans": 2999,
};

export const BRANDS = [
  ["U.S. POLO ASSN.", 1],
  ["RALPH LAUREN", 1.7],
  ["LOUIS PHILIPPE", 1.2],
  ["GUCCI", 3],
  ["ZARA", 1.1],
  ["TOMMY HILFIGER", 1.4],
];

export const CATEGORIES = Object.keys(BASE_PRICE);

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const PRODUCTS = BRANDS.flatMap(([brand, factor]) =>
  CATEGORIES.map((category) => {
    const base = `/products/${slugify(brand)}/${slugify(category)}`;
    return {
      id: `${slugify(brand)}-${slugify(category)}`,
      brand,
      category,
      name: `${brand} ${category}`,
      price: Math.round((BASE_PRICE[category] * factor) / 100) * 100,
      images: {
        front: `${base}/front.jpg`,
        back: `${base}/back.jpg`,
        left: `${base}/left.jpg`,
        right: `${base}/right.jpg`,
      },
    };
  })
);

const combinedMap = new Map();
PRODUCTS.forEach((p) => combinedMap.set(p.id, p));
BRAND_SHOWCASE.forEach((b) => {
  b.products.forEach((p) => {
    if (!combinedMap.has(p.id)) {
      combinedMap.set(p.id, {
        ...p,
        price: BASE_PRICE[p.category] || 2999,
      });
    }
  });
});

export const ALL_PRODUCTS = Array.from(combinedMap.values());