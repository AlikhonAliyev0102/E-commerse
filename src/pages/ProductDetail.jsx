import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Button from "../components/Button";
import { useProducts } from "../context/ProductsContext";
import { useCart } from "../context/CartContext";

const MOCK_REVIEWS = [
  { id: 1, author: "James M.", rating: 5, date: "2024-02-15", text: "Excellent quality and fit. Will buy again." },
  { id: 2, author: "Alex K.", rating: 4, date: "2024-02-01", text: "Very pleased. Shipping was fast." },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { getById, products } = useProducts();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const product = getById(id);
  const related = product
    ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  if (!product) {
    return (
      <div className="container-tight py-16 text-center">
        <h1 className="font-display text-display-md text-luxury-black">Product not found</h1>
        <Button to="/shop" variant="secondary" className="mt-6">Back to Shop</Button>
      </div>
    );
  }

  const { name, price, image, category, sizes = [], description } = product;
  const images = product.images && product.images.length > 0 ? product.images : [image];
  const defaultDescription = `Premium ${category} from ALISHOP.E. Crafted for the modern gentleman.`;

  const handleAddToCart = () => {
    const size = selectedSize || sizes[0];
    if (!size) return;
    addToCart({
      id: product.id,
      name,
      price,
      image,
      size,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container-tight py-8 md:py-12">
      <nav className="text-sm text-luxury-stone mb-6">
        <Link to="/" className="hover:text-luxury-gold">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-luxury-gold">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-luxury-charcoal">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="relative aspect-[3/4] overflow-hidden bg-luxury-cream rounded-sm group">
            <img
              src={images[selectedImageIndex]}
              alt={name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`shrink-0 w-16 h-20 md:w-20 md:h-24 overflow-hidden rounded-sm border-2 transition-colors ${
                    selectedImageIndex === idx ? "border-luxury-gold" : "border-luxury-cream hover:border-luxury-stone"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-center" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-wider text-luxury-stone mb-2">{category}</p>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-luxury-black mb-4">
            {name}
          </h1>
          <p className="text-xl font-medium text-luxury-charcoal mb-6">${price.toLocaleString()}</p>

          <p className="text-luxury-stone text-sm mb-8">{description || defaultDescription}</p>

          {/* Size */}
          {sizes.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-luxury-charcoal mb-2">Size</label>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[3rem] py-2 px-3 border rounded-sm text-sm font-medium transition-colors ${
                      selectedSize === s
                        ? "border-luxury-gold bg-luxury-gold text-luxury-black"
                        : "border-luxury-cream text-luxury-charcoal hover:border-luxury-stone"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-luxury-charcoal mb-2">Quantity</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 border border-luxury-cream rounded-sm flex items-center justify-center hover:bg-luxury-cream"
              >
                −
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 border border-luxury-cream rounded-sm flex items-center justify-center hover:bg-luxury-cream"
              >
                +
              </button>
            </div>
          </div>

          <Button
            variant="gold"
            onClick={handleAddToCart}
            disabled={sizes.length > 0 && !selectedSize}
            className="w-full md:w-auto min-w-[200px]"
          >
            {added ? "Added to cart" : "Add to cart"}
          </Button>

          <div className="mt-8 pt-8 border-t border-luxury-cream">
            <p className="text-sm text-luxury-stone">Free shipping on orders over $200. Easy returns.</p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 pt-12 border-t border-luxury-cream">
        <h2 className="font-display text-xl font-semibold text-luxury-black mb-6">Reviews</h2>
        <div className="space-y-4">
          {MOCK_REVIEWS.map((r) => (
            <div key={r.id} className="border-b border-luxury-cream pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-luxury-charcoal">{r.author}</span>
                <span className="text-luxury-stone text-sm">{r.date}</span>
                <span className="text-luxury-gold">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
              </div>
              <p className="text-sm text-luxury-stone">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-luxury-cream">
          <h2 className="font-display text-xl font-semibold text-luxury-black mb-6">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
