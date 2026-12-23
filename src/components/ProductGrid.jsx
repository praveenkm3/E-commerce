import { useMemo, useState } from "react";
import MediaCard from "./Product";
import Breadcrumbs from "./Breadcrumbs";

const PAGE_SIZE = 12;

export default function ProductGrid({ title, subtitle, products, showHeader = true }) {
  const [sortBy, setSortBy] = useState("featured");
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [minimumRating, setMinimumRating] = useState("0");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const min = minimumPrice === "" ? 0 : Number(minimumPrice);
    const max = maximumPrice === "" ? Number.POSITIVE_INFINITY : Number(maximumPrice);
    const filtered = products.filter((product) => {
      const price = Number(product.price || 0);
      const rating = Number(product.rating || 0);
      const hasStock = typeof product.stock !== "number" || product.stock > 0;
      return price >= min && price <= max && rating >= Number(minimumRating) && (!inStockOnly || hasStock);
    });

    if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sortBy === "name") filtered.sort((a, b) => a.title.localeCompare(b.title));
    return filtered;
  }, [products, minimumPrice, maximumPrice, minimumRating, inStockOnly, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function resetFilters() {
    setSortBy("featured");
    setMinimumPrice("");
    setMaximumPrice("");
    setMinimumRating("0");
    setInStockOnly(false);
    setPage(1);
  }

  function updateFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  return (
    <div className={showHeader ? "mx-auto max-w-[1440px] px-3 pb-10 pt-24 md:px-6" : "mt-5"}>
      {showHeader && (
        <Breadcrumbs items={[{ label: title }]} />
      )}
      {showHeader && (
        <header className="rounded-2xl bg-white px-5 py-5 shadow-sm md:px-7">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155eef]">Shopkart marketplace</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="text-2xl font-black text-slate-900 md:text-3xl">{title}</h1>
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              {products.length} {products.length === 1 ? "product" : "products"}
            </span>
          </div>
        </header>
      )}

      <section aria-label="Product filters" className="mt-4 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
        <label className="flex min-w-36 flex-1 flex-col gap-1 text-xs font-bold text-slate-600">
          Sort by
          <select value={sortBy} onChange={(event) => updateFilter(setSortBy, event.target.value)} className="h-10 rounded-lg border border-slate-300 bg-white px-2 text-sm font-medium text-slate-800">
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Customer rating</option>
            <option value="name">Name</option>
          </select>
        </label>
        <label className="flex min-w-24 flex-1 flex-col gap-1 text-xs font-bold text-slate-600">
          Min price
          <input type="number" min="0" value={minimumPrice} onChange={(event) => updateFilter(setMinimumPrice, event.target.value)} placeholder="$0" className="h-10 rounded-lg border border-slate-300 px-2 text-sm font-medium text-slate-800" />
        </label>
        <label className="flex min-w-24 flex-1 flex-col gap-1 text-xs font-bold text-slate-600">
          Max price
          <input type="number" min="0" value={maximumPrice} onChange={(event) => updateFilter(setMaximumPrice, event.target.value)} placeholder="Any" className="h-10 rounded-lg border border-slate-300 px-2 text-sm font-medium text-slate-800" />
        </label>
        <label className="flex min-w-32 flex-1 flex-col gap-1 text-xs font-bold text-slate-600">
          Rating
          <select value={minimumRating} onChange={(event) => updateFilter(setMinimumRating, event.target.value)} className="h-10 rounded-lg border border-slate-300 bg-white px-2 text-sm font-medium text-slate-800">
            <option value="0">Any rating</option>
            <option value="3">3★ and up</option>
            <option value="4">4★ and up</option>
          </select>
        </label>
        <label className="flex h-10 items-center gap-2 px-1 text-sm font-semibold text-slate-700">
          <input type="checkbox" checked={inStockOnly} onChange={(event) => updateFilter(setInStockOnly, event.target.checked)} className="h-4 w-4 accent-[#155eef]" />
          In stock
        </label>
        <button type="button" onClick={resetFilters} className="h-10 rounded-lg px-3 text-sm font-bold text-[#155eef] hover:bg-blue-50">
          Clear
        </button>
      </section>

      {filteredProducts.length ? (
        <>
          <p className="mt-4 text-sm font-semibold text-slate-600" aria-live="polite">
            Showing {visibleProducts.length} of {filteredProducts.length} products
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {visibleProducts.map((item) => <MediaCard item={item} key={item.id} />)}
          </div>
          {pageCount > 1 && (
            <nav aria-label="Product pages" className="mt-6 flex items-center justify-center gap-4">
              <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40">
                Previous
              </button>
              <span className="text-sm font-semibold text-slate-600">Page {currentPage} of {pageCount}</span>
              <button type="button" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40">
                Next
              </button>
            </nav>
          )}
        </>
      ) : (
        <section className="mt-4 rounded-2xl bg-white px-5 py-14 text-center shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">No products match these filters</h2>
          <p className="mt-2 text-sm text-slate-500">Adjust your price or rating filters to see more products.</p>
          <button type="button" onClick={resetFilters} className="mt-4 rounded-lg bg-[#155eef] px-4 py-2 text-sm font-bold text-white">
            Clear filters
          </button>
        </section>
      )}
    </div>
  );
}
