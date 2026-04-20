import { Link as RouterLink } from "react-router-dom";

/**
 * Reusable button with variants.
 */
export default function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  to,
  ...props
}) {
  const base = "inline-flex items-center justify-center font-medium rounded-sm transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ";
  const variants = {
    primary: "bg-luxury-black text-luxury-offwhite hover:bg-luxury-charcoal px-6 py-3",
    secondary: "border border-luxury-charcoal text-luxury-charcoal hover:bg-luxury-charcoal hover:text-luxury-offwhite px-6 py-3",
    gold: "bg-luxury-gold text-luxury-black hover:bg-luxury-goldLight px-6 py-3",
    ghost: "text-luxury-charcoal hover:bg-luxury-cream px-4 py-2",
  };
  const cn = base + (variants[variant] || variants.primary) + (className ? " " + className : "");

  if (to != null) {
    return <RouterLink to={to} className={cn} {...props}>{children}</RouterLink>;
  }
  return <button type={type} className={cn} disabled={disabled} {...props}>{children}</button>;
}
