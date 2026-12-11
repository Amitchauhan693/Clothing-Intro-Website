// RARE LUXE — single source of truth for the catalog.
//
// Audit notes (why this file changed):
// - Previously Header/Products/Wishlist/Home each duplicated their own
//   copy of prices/brands/products, and IDs diverged between pages
//   (e.g. Home featured a "sweater"/"blazer" that does not exist on disk).
// - "TOMMY HILFIGER" was listed everywhere but has no product folder, so
//   every image 404'd into a placeholder. It is replaced by RARE LUXE,
//   whose brand folder and products do exist.
// - Every product keeps the four-angle contract:
//     /products/<brand-slug>/<category-slug>/{front,back,right,left}.jpg
//   RARE LUXE's polo/sweatshirt/t-shirt photos were loose PNGs with long
//   filenames; they were converted to the same four .jpg names.

export const VIEWS = [
  { key: "front", label: "Front" },
  { key: "back", label: "Back" },
  { key: "right", label: "Right" },
  { key: "left", label: "Left" },
];

export const BASE_PRICE = {
  Shirt: 2499,
  "T-Shirt": 1499,
  "Polo T-Shirt": 1799,
  Jacket: 3999,
  "Denim Jacket": 3499,
  Sweatshirt: 2799,
  Hoodie: 2999,
  "Denim Jeans": 2999,
};

export const CATEGORIES = Object.keys(BASE_PRICE);

// brand name -> price multiplier, brand showcase image (public/brands/*.jpg)
export const BRAND_META = [
  { name: "U.S. POLO ASSN.", factor: 1 },
  { name: "RALPH LAUREN", factor: 1.7 },
  { name: "LOUIS PHILIPPE", factor: 1.2 },
  { name: "GUCCI", factor: 3 },
  { name: "ZARA", factor: 1.1 },
  { name: "RARE LUXE", factor: 1.3 },
];

export const BRAND_NAMES = BRAND_META.map((b) => b.name);

export const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const imagesFor = (brandSlug, catSlug) => {
  const base = `/products/${brandSlug}/${catSlug}`;
  return {
    front: `${base}/front.jpg`,
    back: `${base}/back.jpg`,
    right: `${base}/right.jpg`,
    left: `${base}/left.jpg`,
  };
};

// Only these RARE LUXE categories have real photos on disk
// (public/products/rare-luxe/<cat>/{front,back,right,left}.jpg).
// The other five folders contain only .gitkeep placeholders, so
// generating products for them produced 20 broken image paths.
// Add the category here once its four photos are added to disk.
const BRAND_CATEGORIES = {
  "RARE LUXE": ["Polo T-Shirt", "Sweatshirt", "T-Shirt"],
};

export const PRODUCTS = BRAND_META.flatMap(({ name: brand, factor }) => {
  const brandSlug = slugify(brand);
  const categories = BRAND_CATEGORIES[brand] || CATEGORIES;
  return categories.map((category) => {
    const catSlug = slugify(category);
    return {
      id: `${brandSlug}-${catSlug}`,
      brand,
      category,
      name: `${brand} ${category}`,
      price: Math.round((BASE_PRICE[category] * factor) / 100) * 100,
      images: imagesFor(brandSlug, catSlug),
    };
  });
});

export const ALL_PRODUCTS = PRODUCTS;

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
export const getProductById = (id) => byId.get(id);

// Curated picks used by the header search overlay.
export const MUST_HAVE_IDS = [
  "gucci-jacket",
  "ralph-lauren-shirt",
  "zara-denim-jacket",
  "louis-philippe-polo-t-shirt",
  "rare-luxe-t-shirt",
  "u-s-polo-assn-t-shirt",
];
export const ICONIC_IDS = [
  "ralph-lauren-polo-t-shirt",
  "gucci-hoodie",
  "louis-philippe-shirt",
  "rare-luxe-sweatshirt",
  "zara-denim-jeans",
  "gucci-sweatshirt",
];

// Homepage featured pieces — all categories below exist on disk.
export const FEATURED_PRODUCTS = [
  "gucci-jacket",
  "ralph-lauren-sweatshirt",
  "louis-philippe-shirt",
  "zara-denim-jacket",
].map(getProductById).filter(Boolean);
