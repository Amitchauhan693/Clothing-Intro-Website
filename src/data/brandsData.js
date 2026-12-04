// Har brand ke apne kapde. Naya kapda add karna ho to CATEGORIES me naam likh do.
export const VIEWS = [
  { key: "front", label: "Front" },
  { key: "back", label: "Back" },
  { key: "right", label: "Right" },
  { key: "left", label: "Left" },
];

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const CATEGORIES = [
  "Shirt",
  "T-Shirt",
  "Polo T-Shirt",
  "Jacket",
  "Denim Jacket",
  "Sweatshirt",
  "Hoodie",
  "Denim Jeans",
  "Trousers",
  "Blazer",
  "Sweater",
  "Shorts",
];

const BRAND_NAMES = [
  "U.S. POLO ASSN.",
  "RALPH LAUREN",
  "LOUIS PHILIPPE",
  "GUCCI",
  "ZARA",
  "TOMMY HILFIGER",
];

export const brands = BRAND_NAMES.map((name) => {
  const brandSlug = slugify(name);
  return {
    name,
    slug: brandSlug,
    products: CATEGORIES.map((category) => {
      const catSlug = slugify(category);
      return {
        id: `${brandSlug}-${catSlug}`,
        brand: name,
        category,
        name: `${name} ${category}`,
        // Photos yahan rakho: public/products/<brand>/<kapda>/front.jpg, back.jpg, right.jpg, left.jpg
        images: VIEWS.reduce((acc, v) => {
          acc[v.key] = `/products/${brandSlug}/${catSlug}/${v.key}.jpg`;
          return acc;
        }, {}),
      };
    }),
  };
});