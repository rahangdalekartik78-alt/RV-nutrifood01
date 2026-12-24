import { CATEGORIES as SOURCE_CATEGORIES, PRODUCTS as SOURCE_PRODUCTS } from './products';

const DEVELOPMENT_PRICE_PAISE = {
  'rv-nutrifood-01': 99900,
  'rv-creatine-monohydrate': 79900,
  'rv-joint-mobility-collagen': 109900,
  'rv-hair-nail-collagen': 104900,
  'rv-post-workout-creatine': 84900,
  'rv-daily-hydration-collagen': 114900,
  'rv-endurance-creatine': 129900,
  'rv-active-bone-collagen': 109900,
  'rv-cognitive-creatine': 89900,
};

export const CATEGORIES = SOURCE_CATEGORIES;
export const PRODUCTS = SOURCE_PRODUCTS.map((product) => ({
  ...product,
  price: Number.isInteger(DEVELOPMENT_PRICE_PAISE[product.id])
    ? DEVELOPMENT_PRICE_PAISE[product.id] / 100
    : null,
  stock: null,
  isPreviewPrice: true,
}));

export function listProducts() {
  return PRODUCTS;
}

export function findProductBySlug(slug) {
  return PRODUCTS.find((product) => product.id === slug);
}

export function listProductsByCategory(categoryId) {
  return PRODUCTS.filter((product) => product.categories.includes(categoryId));
}

export function searchProducts(query) {
  const search = query.trim().toLowerCase();
  if (!search) return PRODUCTS;
  return PRODUCTS.filter((product) => [
    product.name,
    product.subtitle,
    product.description,
    product.categoryLabel,
    ...product.ingredients,
  ].some((value) => value.toLowerCase().includes(search)));
}
