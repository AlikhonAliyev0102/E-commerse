import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

/**
 * ProductCard – premium product card with image zoom, quick add, and hover effects.
 */
export default function ProductCard({ product, showQuickAdd = true }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { id, name, price, image, category } = product;
  const defaultSize = product.sizes?.[0] ?? "M";

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addToCart({
      id,
      name,
      price,
      image,
      size: defaultSize,
      quantity: 1,
    });
  };

  return (
    <Link
      to={`/product/${id}`}
      className="group block bg-luxury-offwhite rounded-sm overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-400"
    >
      {/* Image container with zoom effect */}
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream">
        <img
          src={image}
          alt={name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${!imageLoaded ? "opacity-0" : "opacity-100"}`}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-luxury-cream animate-pulse" />
        )}
        {/* Quick Add overlay on hover */}
        {showQuickAdd && (
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-full py-2.5 text-sm font-medium bg-luxury-gold text-luxury-black rounded-sm hover:bg-luxury-goldLight transition-colors"
            >
              Quick Add
            </button>
          </div>
        )}
        {/* Category badge */}
        <span className="absolute top-3 left-3 text-xs font-medium uppercase tracking-wider text-luxury-charcoal/80 bg-luxury-offwhite/90 px-2 py-1 rounded">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <h3 className="font-display text-lg font-semibold text-luxury-black group-hover:text-luxury-goldDark transition-colors line-clamp-2">
          {name}
        </h3>
        <p className="mt-1 text-luxury-stone font-medium">
          ${price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}
