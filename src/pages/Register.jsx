import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const returnTo = location.state?.returnTo || "/profile";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    try {
      register(name.trim(), email.trim(), password);
      navigate(returnTo, { replace: true });
    } catch (err) {
      setError(err.message || "Registration failed.");
    }
  };

  return (
    <div className="container-tight py-12 md:py-16 max-w-md mx-auto">
      <h1 className="font-display text-display-md text-luxury-black mb-2">Create account</h1>
      <p className="text-luxury-stone text-sm mb-8">Register for a new ALISHOP.E account.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div>
          <label htmlFor="reg-name" className="block text-sm font-medium text-luxury-charcoal mb-1">Full name</label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            placeholder="John Doe"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="reg-email" className="block text-sm font-medium text-luxury-charcoal mb-1">Email</label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="reg-password" className="block text-sm font-medium text-luxury-charcoal mb-1">Password</label>
          <input
            id="reg-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            placeholder="••••••••"
            autoComplete="new-password"
          />
        </div>
        <Button type="submit" variant="gold" className="w-full">Create account</Button>
      </form>

      <p className="text-center text-luxury-stone text-sm mt-6">
        Already have an account?{" "}
        <Link to="/login" state={{ returnTo }} className="text-luxury-gold hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
