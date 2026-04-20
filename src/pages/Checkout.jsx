import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils";
import { createCheckoutSession } from "../services/stripe";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    postalCode: "",
    country: "United States",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email || !emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.name?.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!form.address?.trim() || !form.city?.trim() || !form.postalCode?.trim()) {
      setError("Please fill in all required address fields.");
      return;
    }
    setLoading(true);
    try {
      const { url, demo } = await createCheckoutSession({
        items: cart,
        customerEmail: form.email,
        shippingAddress: form,
      });
      if (demo) {
        // No backend: simulate success and redirect
        await new Promise((r) => setTimeout(r, 1500));
        clearCart();
        navigate("/checkout/success", { replace: true });
        return;
      }
      if (url) {
        window.location.href = url;
        return;
      }
      setError("Could not start checkout.");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !loading) {
    return (
      <div className="container-tight py-16 text-center">
        <h1 className="font-display text-display-md text-luxury-black">No items to checkout</h1>
        <Button to="/shop" variant="gold" className="mt-6">Continue shopping</Button>
      </div>
    );
  }

  return (
    <div className="container-tight py-8 md:py-12">
      <h1 className="font-display text-display-md text-luxury-black mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="font-display text-lg font-semibold text-luxury-black">Contact & shipping</h2>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-luxury-charcoal mb-1">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-luxury-charcoal mb-1">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-luxury-charcoal mb-1">Address</label>
            <input
              id="address"
              name="address"
              type="text"
              required
              value={form.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
              placeholder="123 Main St"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-luxury-charcoal mb-1">City</label>
              <input
                id="city"
                name="city"
                type="text"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
                placeholder="New York"
              />
            </div>
            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-luxury-charcoal mb-1">Postal code</label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                required
                value={form.postalCode}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
                placeholder="10001"
              />
            </div>
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-luxury-charcoal mb-1">Country</label>
            <input
              id="country"
              name="country"
              type="text"
              required
              value={form.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            />
          </div>
        </div>

        <div>
          <div className="sticky top-24 bg-luxury-cream/50 border border-luxury-cream rounded-sm p-6">
            <h2 className="font-display text-lg font-semibold text-luxury-black mb-4">Order summary</h2>
            <ul className="space-y-3 mb-6">
              {cart.map((item) => (
                <li key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                  <span className="text-luxury-charcoal">
                    {item.name} × {item.quantity}
                    {item.size && ` (${item.size})`}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between font-semibold text-luxury-black text-lg border-t border-luxury-stone/30 pt-4 mb-6">
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <Button
              type="submit"
              variant="gold"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Processing…" : "Pay with Stripe"}
            </Button>
            <p className="text-xs text-luxury-stone mt-3">
              Demo mode: no backend configured. Click to simulate successful payment and redirect to success page.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
