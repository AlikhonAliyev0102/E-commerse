import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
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
      login(email.trim(), password);
      navigate(returnTo, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed.");
    }
  };

  return (
    <div className="container-tight py-12 md:py-16 max-w-md mx-auto">
      <h1 className="font-display text-display-md text-luxury-black mb-2">Login</h1>
      <p className="text-luxury-stone text-sm mb-8">Sign in to your account.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-luxury-charcoal mb-1">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-luxury-charcoal mb-1">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>
        <Button type="submit" variant="gold" className="w-full">Sign in</Button>
      </form>

      <p className="text-center text-luxury-stone text-sm mt-6">
        Don&apos;t have an account?{" "}
        <Link to="/register" state={{ returnTo }} className="text-luxury-gold hover:underline">Create one</Link>
      </p>
    </div>
  );
}
