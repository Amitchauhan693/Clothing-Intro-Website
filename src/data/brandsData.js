// Product views
export const VIEWS = [
  { key: "front", label: "Front" },
  { key: "back", label: "Back" },
  { key: "right", label: "Right" },
  { key: "left", label: "Left" },
];


// Slug function
export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");


// Product categories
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


// All brands with their fashion images
const BRAND_DATA = [
  {
    name: "U.S. POLO ASSN.",
    image: "/brands/u-s-polo-assn.png.png",
  },
  {
    name: "RALPH LAUREN",
    image: "/brands/ralph-lauren.png.png",
  },
  {
    name: "LOUIS PHILIPPE",
    image: "/brands/louis-philippe.png.png",
  },
  {
    name: "GUCCI",
    image: "/brands/gucci.png.png",
  },
  {
    name: "ZARA",
    image: "/brands/zara.png.png",
  },
  {
    name: "RARE LUXE",
    image: "/brands/rare-luxe.png.png",
  },
];


// Generate brands and products
export const brands = BRAND_DATA.map((brand) => {

  const brandSlug = slugify(brand.name);

  return {
    name: brand.name,
    slug: brandSlug,

    // Brand fashion model image
    image: brand.image,

    // Brand products
    products: CATEGORIES.map((category) => {

      const catSlug = slugify(category);

      return {
        id: `${brandSlug}-${catSlug}`,

        brand: brand.name,

        category,

        name: `${brand.name} ${category}`,

        // Product images
        images: VIEWS.reduce((acc, v) => {

          acc[v.key] =
            `/products/${brandSlug}/${catSlug}/${v.key}.jpg`;

          return acc;

        }, {}),
      };

    }),
  };

});