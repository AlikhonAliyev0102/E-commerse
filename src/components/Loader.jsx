/**
 * Centered spinner for loading states.
 */
export default function Loader({ size = "md" }) {
  const sizeClass = size === "sm" ? "w-6 h-6 border-2" : size === "lg" ? "w-12 h-12 border-2" : "w-8 h-8 border-2";
  return (
    <div className="flex items-center justify-center p-8" role="status" aria-label="Loading">
      <div
        className={`${sizeClass} border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin`}
      />
    </div>
  );
}
