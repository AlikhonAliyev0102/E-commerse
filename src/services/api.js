/**
 * API service – use with your backend base URL.
 * For demo, endpoints can be mocked or point to a local server.
 */
const API_BASE = import.meta.env.VITE_API_URL || "";

export async function getProducts(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = API_BASE ? `${API_BASE}/api/products${qs ? `?${qs}` : ""}` : null;
  if (!url) return { data: [] };
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProductById(id) {
  if (!API_BASE) return { data: null };
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}
