import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function About() {
  return (
    <div className="container-tight py-12 md:py-20">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display text-display-md md:text-display-lg text-luxury-black mb-6 animate-fade-in">
          About ALISHOP.E
        </h1>
        <p className="text-luxury-charcoal leading-relaxed mb-6">
          ALISHOP.E is a premium men&apos;s fashion destination built for the modern gentleman.
          We curate suits, jackets, shirts, trousers, shoes, and accessories that combine
          timeless craftsmanship with contemporary style.
        </p>
        <p className="text-luxury-stone leading-relaxed mb-6">
          Our collections are inspired by the refined aesthetics of luxury houses and
          tailored for everyday excellence—whether for the office, an event, or
          elevated casual wear.
        </p>
        <h2 className="font-display text-xl font-semibold text-luxury-black mt-10 mb-4">Our values</h2>
        <ul className="space-y-3 text-luxury-stone">
          <li className="flex items-start gap-2"><span className="text-luxury-gold">•</span> Quality materials and construction in every piece</li>
          <li className="flex items-start gap-2"><span className="text-luxury-gold">•</span> Timeless design over fast trends</li>
          <li className="flex items-start gap-2"><span className="text-luxury-gold">•</span> Straightforward shopping and hassle-free returns</li>
          <li className="flex items-start gap-2"><span className="text-luxury-gold">•</span> Customer experience at the center of what we do</li>
        </ul>
        <div className="mt-12 pt-8 border-t border-luxury-cream">
          <Button to="/shop" variant="gold">Explore the collection</Button>
        </div>
      </div>
    </div>
  );
}
