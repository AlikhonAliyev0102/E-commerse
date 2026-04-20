/**
 * Stripe checkout – expects backend to create a Checkout Session and return { url }.
 * Set VITE_API_URL to your backend; create endpoint POST /api/create-checkout-session
 * with body: { items: [{ id, name, price, quantity, image }], customerEmail, shippingAddress }
 * and return { url: stripeCheckoutSession.url }.
 */
const API_BASE = import.meta.env.VITE_API_URL || "";

export async function createCheckoutSession({ items, customerEmail, shippingAddress }) {
  if (!API_BASE) {
    // Demo: simulate redirect to success after delay (no backend)
    return { url: null, demo: true };
  }
  const res = await fetch(`${API_BASE}/api/create-checkout-session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
      })),
      customerEmail,
      shippingAddress,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to create checkout session");
  }
  const data = await res.json();
  return { url: data.url };
}
