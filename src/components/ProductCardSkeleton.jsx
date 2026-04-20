/**
 * Skeleton placeholder for ProductCard – used during loading states.
 */
export default function ProductCardSkeleton() {
  return (
    <div className="bg-luxury-offwhite rounded-sm overflow-hidden shadow-card animate-pulse">
      <div className="aspect-[3/4] bg-luxury-cream" />
      <div className="p-4 md:p-5 space-y-3">
        <div className="h-5 bg-luxury-cream rounded w-3/4" />
        <div className="h-5 bg-luxury-cream rounded w-1/3" />
        <div className="h-4 bg-luxury-cream rounded w-1/4" />
      </div>
    </div>
  );
}
