// RARE LUXE — centralized SEO runtime helpers.
//
// The app is client-rendered, so per-route metadata is applied here on
// every navigation (App.js RouteEffects). Static fallbacks for crawlers
// that don't run JS live in public/index.html. Keep the two in sync.
//
// Canonical/OG/schema URLs are absolute. SITE_URL matches the domain
// already used in public/robots.txt, public/sitemap.xml and the site's
// published @rareluxe.com emails; override at build time with
// REACT_APP_SITE_URL if the production domain ever changes (and update
// robots.txt / sitemap.xml to match).

export const SITE_URL =
  (typeof process !== "undefined" && process.env.REACT_APP_SITE_URL) || "https://rareluxe.com";

export const SITE_NAME = "RARE LUXE";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/rare-luxe-logo.webp`;

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(data) {
  const id = "rl-page-jsonld";
  let el = document.getElementById(id);
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Apply title/meta/canonical/social tags + optional JSON-LD for a route.
 * @param {{title:string, description:string, path:string, type?:string,
 *          image?:string, noindex?:boolean, jsonLd?:object}} seo
 */
export function applySeo({ title, description, path, type = "website", image, noindex = false, jsonLd }) {
  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");

  const url = absoluteUrl(path);
  upsertCanonical(url);

  const ogImage = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE;
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:type", type);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:image", ogImage);

  upsertMeta("name", "twitter:card", image ? "summary_large_image" : "summary");
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", ogImage);

  upsertJsonLd(jsonLd || null);
}

/** BreadcrumbList JSON-LD. Items: [{ name, path }] — path omitted on the current page. */
export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

/** Product JSON-LD matching the visible detail page exactly.
 *  No Offer is emitted: RARE LUXE does not sell directly (pieces are
 *  enquired about and purchased via the brands' official retailers),
 *  so price/availability offers would misrepresent the visible content.
 *  No ratings/reviews: the site publishes none. */
export function productLd(product) {
  if (!product) return null;
  const images = ["front", "back", "right", "left"]
    .map((view) => product.images?.[view])
    .filter(Boolean)
    .map((src) => absoluteUrl(src));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    category: product.category,
    brand: { "@type": "Brand", name: product.brand },
    url: absoluteUrl(`/products/${product.id}`),
    ...(images.length ? { image: images } : {}),
  };
}

/** FAQPage JSON-LD built from the same data the FAQs page renders. */
export function faqLd(questions) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

/** ItemList JSON-LD for catalog pages (products / featured / brands). */
export function itemListLd(name, items) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { url: absoluteUrl(item.path) } : {}),
    })),
  };
}
