import { createContext, useContext, useMemo, useState } from "react";
import { NEW_PRODUCTS } from "../data/newProducts";

const ProductsContext = createContext(null);

const MOCK_PRODUCTS = [
  { id: "1", name: "Classic Navy Suit", category: "suits", price: 499, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600"], featured: true, bestSeller: true, sizes: ["S", "M", "L", "XL"], createdAt: "2024-01-15" },
  { id: "2", name: "Wool Blend Overcoat", category: "jackets", price: 349, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600", featured: true, bestSeller: false, sizes: ["M", "L", "XL"], createdAt: "2024-02-01" },
  { id: "3", name: "White Oxford Shirt", category: "shirts", price: 89, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600", featured: false, bestSeller: true, sizes: ["S", "M", "L", "XL"], createdAt: "2024-02-10" },
  { id: "4", name: "Slim Fit Trousers", category: "trousers", price: 129, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae10?w=600", featured: true, bestSeller: false, sizes: ["30", "32", "34", "36"], createdAt: "2024-01-20" },
  { id: "5", name: "Leather Derby Shoes", category: "shoes", price: 279, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b82f?w=600", featured: true, bestSeller: true, sizes: ["40", "41", "42", "43", "44"], createdAt: "2024-03-01" },
  { id: "6", name: "Silk Pocket Square", category: "accessories", price: 45, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600", featured: false, bestSeller: false, sizes: ["One Size"], createdAt: "2024-02-15" },
  { id: "7", name: "Charcoal Wool Suit", category: "suits", price: 549, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600", featured: false, bestSeller: true, sizes: ["S", "M", "L", "XL"], createdAt: "2024-02-20" },
  { id: "8", name: "Lightweight Linen Jacket", category: "jackets", price: 199, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600", featured: true, bestSeller: false, sizes: ["S", "M", "L"], createdAt: "2024-03-05" },
  { id: "9", name: "Blue Dress Shirt", category: "shirts", price: 79, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600", featured: false, bestSeller: true, sizes: ["S", "M", "L", "XL"], createdAt: "2024-01-25" },
  { id: "10", name: "Chino Trousers", category: "trousers", price: 99, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae10?w=600", featured: false, bestSeller: false, sizes: ["30", "32", "34"], createdAt: "2024-02-28" },
  { id: "11", name: "Chelsea Boots", category: "shoes", price: 249, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", featured: true, bestSeller: true, sizes: ["40", "41", "42", "43"], createdAt: "2024-03-02" },
  { id: "12", name: "Leather Belt", category: "accessories", price: 65, image: "https://images.unsplash.com/photo-1624222247344-550fb60583f2?w=600", featured: false, bestSeller: false, sizes: ["S", "M", "L"], createdAt: "2024-01-10" },
];

export function ProductsProvider({ children }) {
  const [products] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(false);

  const value = useMemo(
    () => ({
      products,
      loading,
      setLoading,
      featured: products.filter((p) => p.featured),
      bestSellers: products.filter((p) => p.bestSeller),
      newArrivals: [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6),
      getByCategory: (cat) => products.filter((p) => p.category === cat),
      getById: (id) => products.find((p) => p.id === id),
      filterProducts: ({ category, query, minPrice, maxPrice, size, sort }) => {
        let result = [...products];
        if (category) result = result.filter((p) => p.category === category);
        if (query?.trim()) {
          const q = query.trim().toLowerCase();
          result = result.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q)
          );
        }
        if (minPrice != null && minPrice > 0) result = result.filter((p) => p.price >= minPrice);
        if (maxPrice != null && maxPrice < Infinity) result = result.filter((p) => p.price <= maxPrice);
        if (size) result = result.filter((p) => p.sizes?.includes(size));
        if (sort === "price_asc") result.sort((a, b) => a.price - b.price);
        else if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
        else if (sort === "newest") result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        else if (sort === "popular") result.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
        return result;
      },
    }),
    [products, loading]
  );

  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
