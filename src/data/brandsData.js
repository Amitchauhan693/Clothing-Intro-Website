// Brand showcase derived from the central catalog (productsData.js),
// so Brands / Products / Wishlist / Search always agree on IDs and prices.
import { BRAND_META, PRODUCTS, VIEWS, slugify } from "./productsData";

export { VIEWS };

export const brands = BRAND_META.map(({ name }) => {
  const slug = slugify(name);
  return {
    name,
    slug,
    // Converted from the original ~2 MB ".png.png" files to compressed JPG.
    image: `/brands/${slug}.jpg`,
    products: PRODUCTS.filter((p) => p.brand === name),
  };
});
