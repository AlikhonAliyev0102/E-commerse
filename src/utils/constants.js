export const CATEGORIES = [
  { label: "Suits", slug: "suits" },
  { label: "Jackets", slug: "jackets" },
  { label: "Shirts", slug: "shirts" },
  { label: "Trousers", slug: "trousers" },
  { label: "Shoes", slug: "shoes" },
  { label: "Accessories", slug: "accessories" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const PRICE_RANGES = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 – $250", min: 100, max: 250 },
  { label: "$250 – $500", min: 250, max: 500 },
  { label: "Over $500", min: 500, max: Infinity },
];
