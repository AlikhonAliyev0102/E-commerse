import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import Button from "../components/Button";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils";

export default function Cart() {
  const { cart, cartCount, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container-tight py-16 text-center">
        <h1 className="font-display text-display-md text-luxury-black">Your cart is empty</h1>
        <p className="text-luxury-stone mt-2">Add items from the shop to get started.</p>
        <Button to="/shop" variant="gold" className="mt-6">Continue shopping</Button>
      </div>
    );
  }

  return (
    <div className="container-tight py-8 md:py-12">
      <h1 className="font-display text-display-md text-luxury-black mb-8">Shopping cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {cart.map((item) => (
            <CartItem key={`${item.id}-${item.size}`} item={item} />
          ))}
        </div>

        <div className="lg:pl-8">
          <div className="sticky top-24 bg-luxury-offwhite border border-luxury-cream rounded-sm p-6">
            <h2 className="font-display text-lg font-semibold text-luxury-black mb-4">Order summary</h2>
            <div className="flex justify-between text-luxury-stone text-sm mb-2">
              <span>Subtotal ({cartCount} item{cartCount !== 1 ? "s" : ""})</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <p className="text-xs text-luxury-stone mb-6">Shipping and taxes calculated at checkout.</p>
            <div className="flex justify-between font-semibold text-luxury-black text-lg mb-6">
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <Button to="/checkout" variant="gold" className="w-full">Proceed to checkout</Button>
            <Link to="/shop" className="block text-center text-sm text-luxury-gold hover:underline mt-4">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
