import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { id, name, price, image, size, quantity } = item;
  const subtotal = price * quantity;

  return (
    <div className="flex gap-4 md:gap-6 py-6 border-b border-luxury-cream">
      <Link to={`/product/${id}`} className="shrink-0 w-24 h-32 md:w-28 md:h-36 overflow-hidden rounded-sm bg-luxury-cream">
        <img src={image} alt={name} className="w-full h-full object-cover object-center" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/product/${id}`} className="font-display font-semibold text-luxury-black hover:text-luxury-gold transition-colors">
          {name}
        </Link>
        <p className="text-sm text-luxury-stone mt-0.5">Size: {size}</p>
        <p className="text-luxury-charcoal font-medium mt-2">{formatPrice(subtotal)}</p>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center border border-luxury-cream rounded-sm transition-shadow hover:shadow-card">
            <button
              type="button"
              onClick={() => updateQuantity(id, size, quantity - 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-luxury-cream text-luxury-charcoal transition-colors duration-200"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(id, size, quantity + 1)}
              className="w-9 h-9 flex items-center justify-center hover:bg-luxury-cream text-luxury-charcoal transition-colors duration-200"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(id, size)}
            className="text-sm text-luxury-stone hover:text-red-600 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
