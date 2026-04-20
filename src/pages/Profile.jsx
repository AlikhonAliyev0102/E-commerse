import { useState } from "react";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils";

const MOCK_ORDERS = [
  { id: "ORD-001", date: "2024-03-01", total: 648, status: "Delivered", items: ["Classic Navy Suit", "White Oxford Shirt"] },
  { id: "ORD-002", date: "2024-02-15", total: 279, status: "Delivered", items: ["Leather Derby Shoes"] },
  { id: "ORD-003", date: "2024-02-01", total: 129, status: "Delivered", items: ["Slim Fit Trousers"] },
];

export default function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("orders"); // orders | details | addresses

  if (!user) {
    return (
      <div className="container-tight py-16 text-center">
        <h1 className="font-display text-display-md text-luxury-black">Sign in required</h1>
        <p className="text-luxury-stone mt-2">Please log in to view your profile.</p>
        <Button to="/login" variant="gold" className="mt-6">Sign in</Button>
      </div>
    );
  }

  return (
    <div className="container-tight py-8 md:py-12">
      <h1 className="font-display text-display-md text-luxury-black mb-8">My account</h1>

      <div className="flex flex-wrap gap-2 border-b border-luxury-cream mb-8">
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "orders" ? "border-b-2 border-luxury-gold text-luxury-black" : "text-luxury-stone hover:text-luxury-charcoal"
          }`}
        >
          Orders
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("details")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "details" ? "border-b-2 border-luxury-gold text-luxury-black" : "text-luxury-stone hover:text-luxury-charcoal"
          }`}
        >
          Profile details
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("addresses")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "addresses" ? "border-b-2 border-luxury-gold text-luxury-black" : "text-luxury-stone hover:text-luxury-charcoal"
          }`}
        >
          Addresses
        </button>
      </div>

      {activeTab === "orders" && (
        <section>
          <h2 className="font-display text-lg font-semibold text-luxury-black mb-4">Order history</h2>
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => (
              <div
                key={order.id}
                className="border border-luxury-cream rounded-sm p-4 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-luxury-charcoal">{order.id}</p>
                  <p className="text-sm text-luxury-stone">{order.date}</p>
                  <p className="text-sm text-luxury-stone mt-1">{order.items.join(", ")}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium text-luxury-charcoal">{formatPrice(order.total)}</span>
                  <span className="text-xs px-2 py-1 rounded bg-luxury-cream text-luxury-stone">{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === "details" && (
        <section>
          <h2 className="font-display text-lg font-semibold text-luxury-black mb-4">Profile details</h2>
          <div className="max-w-md space-y-4">
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-1">Name</label>
              <p className="px-4 py-2 bg-luxury-cream/50 rounded-sm text-luxury-charcoal">{user.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-1">Email</label>
              <p className="px-4 py-2 bg-luxury-cream/50 rounded-sm text-luxury-charcoal">{user.email}</p>
            </div>
            <p className="text-sm text-luxury-stone">To update your details, contact support.</p>
          </div>
        </section>
      )}

      {activeTab === "addresses" && (
        <section>
          <h2 className="font-display text-lg font-semibold text-luxury-black mb-4">Saved addresses</h2>
          <div className="max-w-md space-y-4">
            <div className="border border-luxury-cream rounded-sm p-4">
              <p className="font-medium text-luxury-charcoal">Default address</p>
              <p className="text-sm text-luxury-stone mt-1">123 Main Street</p>
              <p className="text-sm text-luxury-stone">New York, NY 10001</p>
              <p className="text-sm text-luxury-stone">United States</p>
            </div>
            <Button variant="secondary" type="button">Add new address</Button>
          </div>
        </section>
      )}
    </div>
  );
}
