import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden bg-luxury-charcoal">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1920)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-transparent to-luxury-black/40" />

      <div className="container-tight relative z-10 text-center text-luxury-offwhite py-20">
        <p className="text-luxury-goldLight text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in">
          Premium Men&apos;s Fashion
        </p>
        <h1 className="font-display text-display-xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6 animate-slide-up">
          Elevate Your Style
        </h1>
        <p className="max-w-xl mx-auto text-lg md:text-xl text-luxury-cream/90 mb-10 animate-slide-up">
          Discover curated suits, jackets, and essentials for the modern gentleman.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center px-8 py-3 bg-luxury-gold text-luxury-black font-medium rounded-sm hover:bg-luxury-goldLight transition-all duration-300 hover:shadow-card-hover"
          >
            Shop Now
          </Link>
          <Link
            to="/shop?category=suits"
            className="inline-flex items-center justify-center px-8 py-3 border border-luxury-cream/60 text-luxury-offwhite font-medium rounded-sm hover:bg-luxury-offwhite/10 transition-all duration-300"
          >
            View Collection
          </Link>
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-luxury-offwhite to-transparent" />
    </section>
  );
}
