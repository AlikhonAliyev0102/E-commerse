import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <div className="container-tight py-20 text-center">
      <h1 className="font-display text-6xl md:text-8xl font-semibold text-luxury-gold/30 mb-4">404</h1>
      <h2 className="font-display text-xl md:text-2xl font-semibold text-luxury-black mb-2">Page not found</h2>
      <p className="text-luxury-stone mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button to="/" variant="gold">Go home</Button>
        <Button to="/shop" variant="secondary">Browse shop</Button>
      </div>
    </div>
  );
}
