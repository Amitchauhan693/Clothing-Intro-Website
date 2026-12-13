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
//
// Dec 2026 — new luxury products:
// - The five remaining RARE LUXE categories (Shirt, Jacket, Denim Jacket,
//   Hoodie, Denim Jeans) now have real four-angle photos on disk
//   (1086x1448 originals compressed to the catalog-standard 800x1067,
//   ~40-85 KB each), so RARE LUXE joins the other brands at the full
//   8 categories: 48 products total, up from 43. No existing product,
//   ID or price was changed to add them.
// - Every product now also carries description, sizes, colors,
//   stockStatus, featured and tags for the product-details page.
//   No real specifications were supplied with the new photos, so
//   descriptions/sizes/colors are clearly-labelled standard
//   placeholders ("to be confirmed" / confirmed on enquiry in the UI),
//   originalPrice stays null (no invented discounts) and stockStatus
//   is "available" (there is no inventory backend on this site).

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

// Homepage featured pieces. The two RARE LUXE arrivals (Jacket, Hoodie)
// join the original four; existing picks and their order are preserved.
export const FEATURED_IDS = [
  "gucci-jacket",
  "ralph-lauren-sweatshirt",
  "louis-philippe-shirt",
  "zara-denim-jacket",
  "rare-luxe-jacket",
  "rare-luxe-hoodie",
];

// Products added with the Dec 2026 four-angle photo sets.
export const NEW_PRODUCT_IDS = [
  "rare-luxe-shirt",
  "rare-luxe-jacket",
  "rare-luxe-denim-jacket",
  "rare-luxe-hoodie",
  "rare-luxe-denim-jeans",
];

// Placeholder-detail defaults (real specs were not supplied — see the
// header note). Sizes/colors are the standard size runs for each
// category; the details page states they are confirmed on enquiry.
const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZES_BY_CATEGORY = {
  "Denim Jeans": ["28", "30", "32", "34", "36"],
};

const COLORS_BY_CATEGORY = {
  Shirt: ["White", "Blue", "Black"],
  "T-Shirt": ["White", "Black", "Navy"],
  "Polo T-Shirt": ["White", "Navy", "Black"],
  Jacket: ["Black", "Navy", "Brown"],
  "Denim Jacket": ["Blue", "Black"],
  Sweatshirt: ["Grey", "Black", "White"],
  Hoodie: ["Brown", "Grey", "Black"],
  "Denim Jeans": ["Light Blue", "Dark Blue", "Black"],
};

const CATEGORY_BLURB = {
  Shirt: "a tailored shirt",
  "T-Shirt": "an everyday t-shirt",
  "Polo T-Shirt": "a polo t-shirt",
  Jacket: "a structured jacket",
  "Denim Jacket": "a classic denim jacket",
  Sweatshirt: "a relaxed sweatshirt",
  Hoodie: "a cosy hoodie",
  "Denim Jeans": "a pair of denim jeans",
};

// All six brands now have all eight categories photographed on disk
// (public/products/<brand>/<category>/{front,back,right,left}.jpg):
// 6 brands x 8 categories = 48 products.
export const PRODUCTS = BRAND_META.flatMap(({ name: brand, factor }) => {
  const brandSlug = slugify(brand);
  return CATEGORIES.map((category) => {
    const catSlug = slugify(category);
    const id = `${brandSlug}-${catSlug}`;
    return {
      id,
      brand,
      category,
      name: `${brand} ${category}`,
      price: Math.round((BASE_PRICE[category] * factor) / 100) * 100,
      // No discount was supplied for any product — never invent one.
      originalPrice: null,
      description:
        `${brand} ${category} — ${CATEGORY_BLURB[category] || "a luxury piece"} ` +
        `from the RARE LUXE collection, shown in front, back, right and left views. ` +
        `Exact fabric and fit specifications are to be confirmed; please enquire before ordering.`,
      sizes: SIZES_BY_CATEGORY[category] || APPAREL_SIZES,
      colors: COLORS_BY_CATEGORY[category] || ["As Pictured"],
      // No inventory backend exists on this site; "available" means the
      // piece can be saved to the bag/wishlist and enquired about.
      stockStatus: "available",
      featured: FEATURED_IDS.includes(id),
      tags: [
        brandSlug,
        catSlug,
        "luxury",
        ...(NEW_PRODUCT_IDS.includes(id) ? ["new arrival"] : []),
      ],
      images: imagesFor(brandSlug, catSlug),
    };
  });
});

export const ALL_PRODUCTS = PRODUCTS;

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
export const getProductById = (id) => byId.get(id);

// Related pieces for the details page: same brand first, then the same
// category from other brands, then any remaining catalog pieces.
export const getRelatedProducts = (product, limit = 4) => {
  if (!product) return [];
  const seen = new Set([product.id]);
  const related = [];
  const pools = [
    PRODUCTS.filter((p) => p.brand === product.brand),
    PRODUCTS.filter((p) => p.category === product.category),
    PRODUCTS,
  ];
  for (const pool of pools) {
    for (const candidate of pool) {
      if (related.length >= limit) return related;
      if (!seen.has(candidate.id)) {
        seen.add(candidate.id);
        related.push(candidate);
      }
    }
  }
  return related;
};

// Curated picks used by the header search overlay.
export const MUST_HAVE_IDS = [
  "gucci-jacket",
  "ralph-lauren-shirt",
  "zara-denim-jacket",
  "louis-philippe-polo-t-shirt",
  "rare-luxe-t-shirt",
  "u-s-polo-assn-t-shirt",
  "rare-luxe-jacket",
];
export const ICONIC_IDS = [
  "ralph-lauren-polo-t-shirt",
  "gucci-hoodie",
  "louis-philippe-shirt",
  "rare-luxe-sweatshirt",
  "zara-denim-jeans",
  "gucci-sweatshirt",
  "rare-luxe-hoodie",
];

// Homepage featured pieces — all categories below exist on disk.
export const FEATURED_PRODUCTS = FEATURED_IDS.map(getProductById).filter(Boolean);
