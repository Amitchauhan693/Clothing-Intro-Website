// Shared LocalStorage helpers for wishlist / cart.
// Keys and custom-event names are preserved from the original implementation
// so existing visitors' saved items keep working.

export const WL_KEY = "rareluxe_wishlist";
export const CART_KEY = "rareluxe_cart";
// Frontend-only profile (name + email). There is no auth backend on this
// site, so nothing sensitive is ever stored here — no passwords.
export const USER_KEY = "rareluxe_user";

export const readWishlist = () => {
  try {
    const v = JSON.parse(localStorage.getItem(WL_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export const writeWishlist = (ids) => {
  try {
    localStorage.setItem(WL_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event("rareluxe-wishlist"));
  } catch {
    /* storage unavailable (private mode, quota) — fail silently */
  }
};

export const readCart = () => {
  try {
    const v = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export const writeCart = (items) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("rareluxe-cart"));
  } catch {
    /* storage unavailable — fail silently */
  }
};

export const toggleId = (list, id) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export const readUser = () => {
  try {
    const v = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    return v && typeof v === "object" && v.email ? v : null;
  } catch {
    return null;
  }
};

// user: { name, email } to save, or null to sign out (removes the key).
export const writeUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify({ name: user.name || "", email: user.email || "" }));
    } else {
      localStorage.removeItem(USER_KEY);
    }
    window.dispatchEvent(new Event("rareluxe-user"));
  } catch {
    /* storage unavailable — fail silently */
  }
};

const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const fallbackImg = (name) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
      <rect width="400" height="480" fill="#0d1b2c"/>
      <rect x="16" y="16" width="368" height="448" fill="none" stroke="#d4b878" stroke-opacity="0.35" stroke-width="1"/>
      <text x="200" y="245" fill="#d4b878" font-family="Arial,sans-serif" font-size="14" text-anchor="middle">${esc(name)}</text>
    </svg>`
  );
