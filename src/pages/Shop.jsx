import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../context/ProductsContext";
import { CATEGORIES, SORT_OPTIONS, PRICE_RANGES } from "../utils/constants";

const PAGE_SIZE = 8;

function getAllSizes(products) {
  const set = new Set();
  products.forEach((p) => p.sizes?.forEach((s) => set.add(s)));
  return Array.from(set).sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    if (a === "One Size") return 1;
    if (b === "One Size") return -1;
    return String(a).localeCompare(String(b));
  });
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filterProducts } = useProducts();
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const category = searchParams.get("category") || "";
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "newest";
  const pageParam = searchParams.get("page");
  const currentPage = Math.max(1, parseInt(pageParam, 10) || 1);
  const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : null;
  const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : null;
  const size = searchParams.get("size") || "";

  const filteredProducts = useMemo(
    () =>
      filterProducts({
        category: category || undefined,
        query: q,
        minPrice: minPrice ?? undefined,
        maxPrice: maxPrice ?? undefined,
        size: size || undefined,
        sort,
      }),
    [filterProducts, category, q, minPrice, maxPrice, size, sort]
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  const paginatedProducts = useMemo(
    () => filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredProducts, page]
  );

  const availableSizes = useMemo(() => {
    const withoutSize = filterProducts({
      category: category || undefined,
      query: q,
      minPrice: minPrice ?? undefined,
      maxPrice: maxPrice ?? undefined,
      size: undefined,
      sort,
    });
    return getAllSizes(withoutSize);
  }, [filterProducts, category, q, minPrice, maxPrice, sort]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [category, q, minPrice, maxPrice, size, sort, page]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value == null || value === "") next.delete(key);
      else next.set(key, String(value));
    });
    if (!("page" in updates)) next.delete("page");
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams({});
    setMobileFiltersOpen(false);
  };

  const hasActiveFilters = category || q || minPrice != null || maxPrice != null || size;

  return (
    <div className="container-wide py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters sidebar */}
        <aside
          className={`lg:w-64 shrink-0 ${
            mobileFiltersOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-luxury-black">
                Filters
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm text-luxury-gold hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Search (inline for desktop, or keep in navbar) */}
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-2">
                Search
              </label>
              <input
                type="search"
                placeholder="Search products..."
                value={q}
                onChange={(e) => updateParams({ q: e.target.value })}
                className="w-full px-3 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => updateParams({ category: e.target.value })}
                className="w-full px-3 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite"
              >
                <option value="">All categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price range */}
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-2">
                Price
              </label>
              <select
                value={
                  !minPrice && !maxPrice
                    ? ""
                    : `${minPrice ?? 0}-${maxPrice == null || maxPrice === Infinity ? "max" : maxPrice}`
                }
                onChange={(e) => {
                  const v = e.target.value;
                  if (!v) {
                    updateParams({ minPrice: null, maxPrice: null });
                    return;
                  }
                  const [minStr, maxStr] = v.split("-");
                  const min = minStr === "" ? null : Number(minStr);
                  const max = maxStr === "max" ? null : Number(maxStr);
                  updateParams({ minPrice: min, maxPrice: max });
                }}
                className="w-full px-3 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite"
              >
                <option value="">Any price</option>
                {PRICE_RANGES.map((r) => (
                  <option
                    key={r.label}
                    value={`${r.min}-${r.max === Infinity ? "max" : r.max}`}
                  >
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-medium text-luxury-charcoal mb-2">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {availableSizes.length ? (
                  availableSizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updateParams({ size: size === s ? "" : s })}
                      className={`min-w-[2.5rem] h-10 px-2 rounded-sm border text-sm font-medium transition-colors ${
                        size === s
                          ? "border-luxury-gold bg-luxury-gold text-luxury-black"
                          : "border-luxury-cream bg-luxury-offwhite text-luxury-charcoal hover:border-luxury-stone"
                      }`}
                    >
                      {s}
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-luxury-stone">No sizes available</p>
                )}
              </div>
            </div>

            {mobileFiltersOpen && (
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-2 border border-luxury-charcoal text-luxury-charcoal rounded-sm lg:hidden"
              >
                Apply & close
              </button>
            )}
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="font-display text-display-md text-luxury-black">
                Shop
              </h1>
              <p className="text-luxury-stone text-sm mt-1">
                {loading
                  ? "Loading..."
                  : `${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""}${totalPages > 1 ? ` · Page ${page} of ${totalPages}` : ""}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden px-4 py-2 border border-luxury-cream rounded-sm text-sm font-medium text-luxury-charcoal hover:bg-luxury-cream"
              >
                Filters
              </button>
              <select
                value={sort}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="px-3 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 bg-luxury-offwhite text-luxury-charcoal text-sm"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <ProductGrid loading skeletonCount={PAGE_SIZE} />
          ) : (
            <>
              <ProductGrid products={paginatedProducts} />
              {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
                  <button
                    type="button"
                    onClick={() => updateParams({ page: page - 1 })}
                    disabled={page <= 1}
                    className="w-10 h-10 flex items-center justify-center border border-luxury-cream rounded-sm text-luxury-charcoal hover:bg-luxury-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ‹
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => updateParams({ page: p })}
                      className={`w-10 h-10 flex items-center justify-center rounded-sm text-sm font-medium transition-colors ${
                        p === page
                          ? "bg-luxury-gold text-luxury-black"
                          : "border border-luxury-cream text-luxury-charcoal hover:bg-luxury-cream"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => updateParams({ page: page + 1 })}
                    disabled={page >= totalPages}
                    className="w-10 h-10 flex items-center justify-center border border-luxury-cream rounded-sm text-luxury-charcoal hover:bg-luxury-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ›
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filters overlay */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
