import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { CATEGORIES } from "../utils/constants";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-luxury-offwhite/95 backdrop-blur-md border-b border-luxury-cream shadow-card">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-xl md:text-2xl font-semibold tracking-wide text-luxury-black hover:text-luxury-gold transition-colors duration-300"
          >
            ALISHOP.E
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/shop"
              className="text-sm font-medium text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300"
            >
              Shop
            </Link>
            <div className="relative group">
              <button
                type="button"
                className="text-sm font-medium text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300 flex items-center gap-1"
              >
                Categories
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="bg-luxury-offwhite border border-luxury-cream shadow-glass rounded-md py-2 min-w-[160px]">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/shop?category=${cat.slug}`}
                      className="block px-4 py-2 text-sm text-luxury-charcoal hover:bg-luxury-cream hover:text-luxury-gold transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Search, Cart, Auth */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Search toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              className="p-2 text-luxury-charcoal hover:text-luxury-gold transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <Link
              to="/cart"
              className="relative p-2 text-luxury-charcoal hover:text-luxury-gold transition-colors"
              aria-label="Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-luxury-gold text-luxury-offwhite text-xs font-medium flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link to="/profile" className="hidden sm:inline-block text-sm font-medium text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300">
                  Profile
                </Link>
                <button type="button" onClick={() => logout()} className="hidden sm:inline-block text-sm font-medium text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline-block text-sm font-medium text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300">
                  Login
                </Link>
                <Link to="/register" className="hidden sm:inline-block text-sm font-medium bg-luxury-black text-luxury-offwhite px-4 py-2 rounded-sm hover:bg-luxury-charcoal transition-colors duration-300">
                  Register
                </Link>
              </>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden p-2 text-luxury-charcoal"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <div className="py-3 border-t border-luxury-cream animate-fade-in">
            <div className="flex gap-2">
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`)}
                className="flex-1 px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
                autoFocus
              />
              <Link
                to={`/shop?q=${encodeURIComponent(searchQuery)}`}
                className="px-4 py-2 bg-luxury-black text-luxury-offwhite rounded-sm hover:bg-luxury-charcoal transition-colors"
                onClick={() => setSearchOpen(false)}
              >
                Search
              </Link>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-luxury-cream animate-fade-in">
            <nav className="flex flex-col gap-2">
              <Link to="/shop" className="py-2 text-luxury-charcoal hover:text-luxury-gold" onClick={() => setMobileMenuOpen(false)}>
                Shop
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/shop?category=${cat.slug}`}
                  className="py-2 text-luxury-charcoal hover:text-luxury-gold pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link to="/profile" className="py-2 text-luxury-charcoal hover:text-luxury-gold" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
                  <button type="button" onClick={() => { logout(); setMobileMenuOpen(false); }} className="py-2 text-left text-luxury-charcoal hover:text-luxury-gold w-full">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="py-2 text-luxury-charcoal hover:text-luxury-gold" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                  <Link to="/register" className="py-2 text-luxury-charcoal hover:text-luxury-gold" onClick={() => setMobileMenuOpen(false)}>Register</Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
