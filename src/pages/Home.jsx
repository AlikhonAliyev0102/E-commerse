import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../context/ProductsContext";
import { CATEGORIES } from "../utils/constants";

export default function Home() {
  const { featured, bestSellers, newArrivals, products } = useProducts();
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [sectionsLoading, setSectionsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setFeaturedLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setSectionsLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Hero />

      {/* Featured */}
      <section className="container-tight py-16 md:py-24" aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="font-display text-display-md md:text-display-lg text-center text-luxury-black mb-4">
          Featured
        </h2>
        <p className="text-center text-luxury-stone max-w-xl mx-auto mb-12">
          Handpicked pieces for the modern gentleman.
        </p>
        <ProductGrid products={featured} loading={featuredLoading} skeletonCount={4} />
      </section>

      {/* Best Sellers */}
      <section className="bg-luxury-cream/50 py-16 md:py-24" aria-labelledby="bestsellers-heading">
        <div className="container-tight">
          <h2 id="bestsellers-heading" className="font-display text-display-md md:text-display-lg text-center text-luxury-black mb-4">
            Best Sellers
          </h2>
          <p className="text-center text-luxury-stone max-w-xl mx-auto mb-12">
            Our most loved styles this season.
          </p>
          <ProductGrid products={bestSellers} loading={sectionsLoading} skeletonCount={4} />
          <div className="text-center mt-10">
            <Link
              to="/shop"
              className="inline-block px-6 py-3 border border-luxury-charcoal text-luxury-charcoal font-medium rounded-sm hover:bg-luxury-charcoal hover:text-luxury-offwhite transition-colors duration-300"
            >
              View all
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container-tight py-16 md:py-24" aria-labelledby="newarrivals-heading">
        <h2 id="newarrivals-heading" className="font-display text-display-md md:text-display-lg text-center text-luxury-black mb-4">
          New Arrivals
        </h2>
        <p className="text-center text-luxury-stone max-w-xl mx-auto mb-12">
          Fresh styles, just landed.
        </p>
        <ProductGrid products={newArrivals} loading={sectionsLoading} skeletonCount={6} />
        <div className="text-center mt-10">
          <Link
            to="/shop?sort=newest"
            className="inline-block px-6 py-3 border border-luxury-charcoal text-luxury-charcoal font-medium rounded-sm hover:bg-luxury-charcoal hover:text-luxury-offwhite transition-colors duration-300"
          >
            See latest
          </Link>
        </div>
      </section>

      {/* Promo banner */}
      <section className="bg-luxury-charcoal text-luxury-offwhite py-12 md:py-16">
        <div className="container-tight text-center">
          <p className="text-luxury-goldLight text-sm uppercase tracking-widest mb-2">Limited time</p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-3">
            Free shipping on orders over $200
          </h2>
          <p className="text-luxury-silver max-w-md mx-auto mb-6">
            Elevate your wardrobe with complimentary delivery. No code needed.
          </p>
          <Link
            to="/shop"
            className="inline-block px-6 py-3 bg-luxury-gold text-luxury-black font-medium rounded-sm hover:bg-luxury-goldLight transition-colors duration-300"
          >
            Shop now
          </Link>
        </div>
      </section>

      {/* Category highlights */}
      <section className="container-tight py-16 md:py-24" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="font-display text-display-md text-center text-luxury-black mb-12">
          Shop by category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/shop?category=${cat.slug}`}
                className="group block p-6 rounded-sm border border-luxury-cream bg-luxury-offwhite text-center hover:border-luxury-gold hover:shadow-card transition-all duration-300"
              >
                <span className="font-display font-semibold text-luxury-black group-hover:text-luxury-gold transition-colors block">
                  {cat.label}
                </span>
                <span className="text-sm text-luxury-stone mt-1 block">{count} items</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Newsletter – simple CTA */}
      <section className="border-t border-luxury-cream py-12 md:py-16">
        <div className="container-tight text-center">
          <h2 className="font-display text-xl md:text-2xl font-semibold text-luxury-black mb-2">
            Join the club
          </h2>
          <p className="text-luxury-stone text-sm mb-6 max-w-md mx-auto">
            Subscribe for exclusive drops, early access, and 10% off your first order.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-luxury-black text-luxury-offwhite font-medium rounded-sm hover:bg-luxury-charcoal transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
