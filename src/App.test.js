import { render, screen } from '@testing-library/react';
import App from './App';
import { ALL_PRODUCTS, FEATURED_PRODUCTS, getProductById } from './data/productsData';

test('renders RARE LUXE header and hero', () => {
  render(<App />);
  // Header brand + hero headline (the old CRA test asserted a
  // "learn react" link that never existed on this site).
  expect(screen.getAllByText(/RARE LUXE/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/STYLE IS/i)).toBeInTheDocument();
});

test('catalog is consistent: unique ids, four angles, valid brands', () => {
  const ids = ALL_PRODUCTS.map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
  // 5 brands x 8 categories + RARE LUXE x 3 (only polo/sweatshirt/t-shirt
  // have real photos on disk; see BRAND_CATEGORIES in productsData.js).
  expect(ALL_PRODUCTS).toHaveLength(43);
  for (const p of ALL_PRODUCTS) {
    expect(p.images.front).toContain('/products/');
    expect(p.images.back).toContain('/back.jpg');
    expect(p.images.right).toContain('/right.jpg');
    expect(p.images.left).toContain('/left.jpg');
    expect(p.price).toBeGreaterThan(0);
  }
  expect(getProductById('gucci-jacket')?.brand).toBe('GUCCI');
  expect(FEATURED_PRODUCTS).toHaveLength(4);
  for (const p of FEATURED_PRODUCTS) expect(getProductById(p.id)).toBe(p);
});
