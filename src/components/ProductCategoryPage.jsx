import { useEffect, useState } from "react";
import UseSearch from "../assets/User/SearchContext";
import Navbar from "./Navbar";
import ProductGrid from "./ProductGrid";

export default function ProductCategoryPage({ category, title, subtitle }) {
  const { searchText } = UseSearch();
  const [retryCount, setRetryCount] = useState(0);
  const [result, setResult] = useState({ products: [], status: "loading", error: "" });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://dummyjson.com/products/category/${encodeURIComponent(category)}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Products are temporarily unavailable.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.products)) throw new Error("The product service returned an unexpected response.");
        setResult({ products: data.products, status: "ready", error: "" });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(`Unable to load ${category} products.`, error);
          setResult({ products: [], status: "error", error: error.message });
        }
      });

    return () => controller.abort();
  }, [category, retryCount]);

  const query = searchText.trim().toLowerCase();
  const filteredProducts = result.products.filter((product) => {
    if (!query) return true;
    const searchableText = [product.title, product.description, ...(product.tags || [])]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return searchableText.includes(query);
  });

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      {result.status === "loading" ? (
        <main aria-label={`Loading ${title}`} aria-busy="true" className="mx-auto max-w-[1440px] px-3 pb-10 pt-24 md:px-6">
          <div className="h-28 animate-pulse rounded-2xl bg-white" />
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => <div key={index} className="h-72 animate-pulse rounded-xl bg-white" />)}
          </div>
        </main>
      ) : result.status === "error" ? (
        <main className="mx-auto max-w-2xl px-3 pb-10 pt-24 md:px-6">
          <section role="alert" className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-black text-slate-900">Could not load {title.toLowerCase()}</h1>
            <p className="mt-2 text-sm text-slate-500">{result.error}</p>
            <button
              type="button"
              onClick={() => {
                setResult({ products: [], status: "loading", error: "" });
                setRetryCount((count) => count + 1);
              }}
              className="mt-5 rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white"
            >
              Try again
            </button>
          </section>
        </main>
      ) : (
        <ProductGrid title={title} subtitle={subtitle} products={filteredProducts} />
      )}
    </div>
  );
}
