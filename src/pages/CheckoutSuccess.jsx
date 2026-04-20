import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function CheckoutSuccess() {
  return (
    <div className="container-tight py-16 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-luxury-gold/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-luxury-black mb-2">
          Thank you for your order
        </h1>
        <p className="text-luxury-stone mb-8">
          We&apos;ve received your order. You will receive a confirmation email shortly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button to="/shop" variant="gold">Continue shopping</Button>
          <Button to="/profile" variant="secondary">View orders</Button>
        </div>
      </div>
    </div>
  );
}
