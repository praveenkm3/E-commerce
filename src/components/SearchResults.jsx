import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import Navbar from "./Navbar";
import ProductGrid from "./ProductGrid";
import Breadcrumbs from "./Breadcrumbs";
import { getCategoryLabel, getCategoryPath } from "../assets/User/searchUtils";

export default function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q")?.trim() || "";
  const [result, setResult] = useState({
    query: "",
    products: [],
    loading: false,
    error: "",
  });

  useEffect(() => {
    if (!query) return undefined;
    const controller = new AbortController();
    fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Search is temporarily unavailable.");
        return response.json();
      })
      .then((data) => setResult({ query, products: data.products || [], loading: false, error: "" }))
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") {
          setResult({ query, products: [], loading: false, error: fetchError.message });
        }
      })
    return () => controller.abort();
  }, [query]);

  const loading = Boolean(query) && result.query !== query;
  const products = result.query === query ? result.products : [];
  const error = result.query === query ? result.error : "";
  const categoryPath = getCategoryPath(query);
  const categoryLabel = categoryPath ? getCategoryLabel(categoryPath) : "";

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-3 pb-10 pt-24 md:px-6">
        <Breadcrumbs items={[{ label: "Search results" }]} />
        <section className="rounded-xl bg-white p-4 shadow-sm md:p-6">
          <h1 className="text-xl font-black text-slate-900 md:text-2xl">Search results</h1>
          <p className="mt-1 text-sm text-slate-500">
            {query ? `Showing matches for “${query}”` : "Enter a product name in the search bar."}
          </p>
        </section>
        {categoryPath && (
          <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <div>
              <h2 className="font-bold capitalize text-slate-900">Browse {categoryLabel}</h2>
              <p className="mt-1 text-sm text-slate-600">Go directly to this category.</p>
            </div>
            <Link to={categoryPath} className="rounded-lg bg-[#155eef] px-4 py-2 text-sm font-bold capitalize text-white hover:bg-[#1849a9]">
              View category
            </Link>
          </section>
        )}
        {loading ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, index) => <div key={index} className="h-72 animate-pulse rounded-xl bg-white" />)}
          </div>
        ) : error ? (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 p-5 text-sm font-semibold text-red-700">{error}</p>
        ) : products.length ? (
          <ProductGrid title="" subtitle="" products={products} showHeader={false} />
        ) : (
          <section className="mt-5 rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">No products found</h2>
            <p className="mt-2 text-sm text-slate-500">Try another product name or a broader search.</p>
          </section>
        )}
      </main>
    </div>
  );
}
