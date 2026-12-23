import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import Review from "./Review";
import { addProduct, decreaseQuantity } from "../slices/CartSlice";
import { addToWish, removeFromWish } from "../slices/WishlistSlice";
import Breadcrumbs from "./Breadcrumbs";
import { getCategoryLabel, getCategoryPath } from "../assets/User/searchUtils";

export default function QuiltedImageList() {
  const location = useLocation();
  const { productId: routeProductId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [productResult, setProductResult] = useState({
    id: null,
    product: null,
    error: "",
  });
  const stateProduct = location.state?.product;
  const productId = Number(routeProductId || stateProduct?.id);

  useEffect(() => {
    if (!productId) return undefined;
    const controller = new AbortController();
    fetch(`https://dummyjson.com/products/${productId}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load full product details.");
        return response.json();
      })
      .then((product) => setProductResult({ id: productId, product, error: "" }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setProductResult({ id: productId, product: null, error: error.message });
        }
      });
    return () => controller.abort();
  }, [productId]);

  const cartProducts = useSelector((state) => state.cartslice.products);
  const wishProducts = useSelector((state) => state.wishslice.wishproducts);
  const matchingStateProduct = stateProduct?.id === productId ? stateProduct : null;
  const currentProduct =
    productResult.id === productId && productResult.product
      ? productResult.product
      : matchingStateProduct;
  const productError = productResult.id === productId ? productResult.error : "";
  const categoryPath = currentProduct ? getCategoryPath(currentProduct.category || "") : "";
  const categoryLabel = categoryPath ? getCategoryLabel(categoryPath) : "";

  if (!currentProduct) {
    return (
      <div className="min-h-screen bg-[#f1f5f9]">
        <Navbar />
        <main className="mx-auto max-w-xl px-4 pt-32 text-center">
          <h1 className="text-2xl font-black text-slate-900">
            {productError ? "Unable to load product" : productId ? "Loading product…" : "Product unavailable"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {productError || "Open a product from a category or search result to view details."}
          </p>
          <Link to="/landingpage" className="mt-6 inline-block rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white">
            Continue shopping
          </Link>
        </main>
      </div>
    );
  }

  const cartItem = cartProducts.find((item) => item.id === currentProduct.id);
  const quantity = cartItem?.quantity || 0;
  const wished = wishProducts.some((item) => item.id === currentProduct.id);
  const originalPrice = currentProduct.discountPercentage
    ? currentProduct.price / (1 - currentProduct.discountPercentage / 100)
    : currentProduct.price;
  const images = [
    ...new Set([
      ...(currentProduct.thumbnail ? [currentProduct.thumbnail] : []),
      ...(currentProduct.images || []),
    ]),
  ];
  const reviews = currentProduct.reviews || [];
  const dimensions = currentProduct.dimensions;
  const metadata = currentProduct.meta;
  const stockCount = typeof currentProduct.stock === "number" ? currentProduct.stock : null;
  const outOfStock = stockCount === 0;
  const stockLimitReached = stockCount !== null && quantity >= stockCount;
  const minimumOrderQuantity = currentProduct.minimumOrderQuantity;
  const formatDate = (value) =>
    value ? new Date(value).toLocaleDateString() : "Not provided";

  function toggleWishlist() {
    if (wished) dispatch(removeFromWish(currentProduct));
    else dispatch(addToWish(currentProduct));
  }

  function buyNow() {
    dispatch(addProduct(currentProduct));
    navigate("/cart");
  }

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-3 pb-12 pt-24 md:px-6">
        <Breadcrumbs
          items={categoryPath
            ? [{ label: categoryLabel, href: categoryPath }, { label: currentProduct.title }]
            : [{ label: currentProduct.title }]}
        />
        <div className="grid gap-5 lg:grid-cols-[minmax(420px,0.9fr)_minmax(0,1.1fr)]">
          <section className="h-fit rounded-xl bg-white p-4 shadow-sm lg:sticky lg:top-24">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-slate-50">
              {images[selectedImage] ? (
                <img
                  src={images[selectedImage]}
                  alt={currentProduct.title}
                  className="h-full w-full object-contain p-6"
                />
              ) : (
                <span className="text-sm text-slate-400">Image unavailable</span>
              )}
              <button
                type="button"
                onClick={toggleWishlist}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                className={`absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border bg-white text-xl shadow ${
                  wished ? "border-pink-200 text-pink-600" : "border-slate-200 text-slate-700"
                }`}
              >
                {wished ? "♥" : "♡"}
              </button>
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    type="button"
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(index)}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-50 p-1 ${
                      selectedImage === index ? "border-[#155eef]" : "border-transparent"
                    }`}
                  >
                    <img src={image} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155eef]">
              {currentProduct.category || "Marketplace"}
            </p>
            <h1 className="mt-2 text-2xl font-black text-slate-900 md:text-4xl">{currentProduct.title}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-green-700 px-2 py-1 text-sm font-bold text-white">
                {Number(currentProduct.rating || 0).toFixed(1)} ★
              </span>
              <span className="text-sm text-slate-500">
                {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
              {currentProduct.brand && (
                <span className="text-sm font-bold text-slate-600">Brand: {currentProduct.brand}</span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">${currentProduct.price}</span>
              {currentProduct.discountPercentage > 0 && (
                <>
                  <span className="text-base text-slate-400 line-through">${originalPrice.toFixed(2)}</span>
                  <span className="text-sm font-bold text-green-700">
                    {Math.round(currentProduct.discountPercentage)}% off
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-600">{currentProduct.description}</p>
            {productError && (
              <p role="status" className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                Showing the available product preview. Full details could not be refreshed: {productError}
              </p>
            )}

            {currentProduct.tags?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {currentProduct.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-800">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Availability</p>
                <p className={`mt-1 text-sm font-bold ${outOfStock ? "text-red-700" : "text-green-700"}`}>
                  {outOfStock ? "Out of stock" : currentProduct.availabilityStatus || "Not provided"}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Warranty</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{currentProduct.warrantyInformation || "Standard warranty"}</p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Weight</p>
                <p className="mt-1 text-sm font-bold text-slate-700">
                  {currentProduct.weight ? `${currentProduct.weight} g` : "Not specified"}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Units in stock</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{currentProduct.stock ?? "Not provided"}</p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Minimum order</p>
                <p className="mt-1 text-sm font-bold text-slate-700">
                  {minimumOrderQuantity != null
                    ? `${minimumOrderQuantity} ${minimumOrderQuantity === 1 ? "unit" : "units"}`
                    : "Not provided"}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-400">Dimensions (W × H × D)</p>
                <p className="mt-1 text-sm font-bold text-slate-700">
                  {dimensions
                    ? `${dimensions.width} × ${dimensions.height} × ${dimensions.depth} cm`
                    : "Not provided"}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-900">Delivery & returns</p>
              <p className="mt-1 text-sm text-slate-600">{currentProduct.shippingInformation || "Standard delivery"}</p>
              <p className="mt-1 text-sm text-slate-600">{currentProduct.returnPolicy || "Check return policy"}</p>
            </div>

            {(currentProduct.sku || metadata?.barcode || metadata?.qrCode || metadata?.createdAt || metadata?.updatedAt) && (
              <details className="mt-4 rounded-lg border border-slate-200 p-4">
                <summary className="cursor-pointer text-sm font-bold text-slate-800">Product identifiers & catalog info</summary>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-xs text-slate-400">Product ID</dt><dd className="mt-1 font-semibold text-slate-700">{currentProduct.id}</dd></div>
                  <div><dt className="text-xs text-slate-400">SKU</dt><dd className="mt-1 font-semibold text-slate-700">{currentProduct.sku || "Not provided"}</dd></div>
                  <div><dt className="text-xs text-slate-400">Barcode</dt><dd className="mt-1 font-semibold text-slate-700">{metadata?.barcode || "Not provided"}</dd></div>
                  <div><dt className="text-xs text-slate-400">Added to catalog</dt><dd className="mt-1 font-semibold text-slate-700">{formatDate(metadata?.createdAt)}</dd></div>
                  <div><dt className="text-xs text-slate-400">Last catalog update</dt><dd className="mt-1 font-semibold text-slate-700">{formatDate(metadata?.updatedAt)}</dd></div>
                </dl>
                {metadata?.qrCode && (
                  <div className="mt-4 flex items-center gap-3">
                    <img src={metadata.qrCode} alt="Product QR code" className="h-20 w-20 rounded border border-slate-200 p-1" />
                    <p className="text-xs text-slate-500">Scan the product catalog code</p>
                  </div>
                )}
              </details>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {quantity > 0 ? (
                <div className="flex h-12 items-center justify-center gap-4 rounded-lg border border-slate-300 px-4">
                  <button type="button" aria-label="Decrease quantity" onClick={() => dispatch(decreaseQuantity(currentProduct))} className="text-xl">−</button>
                  <span className="w-8 text-center font-black">{quantity}</span>
                  <button type="button" aria-label="Increase quantity" disabled={stockLimitReached} onClick={() => dispatch(addProduct(currentProduct))} className="text-xl disabled:cursor-not-allowed disabled:text-slate-300">+</button>
                </div>
              ) : outOfStock ? (
                <button type="button" disabled className="h-12 cursor-not-allowed rounded-lg bg-slate-200 px-7 font-black text-slate-500">
                  Out of stock
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => dispatch(addProduct(currentProduct))}
                  className="h-12 rounded-lg bg-[#ffb800] px-7 font-black text-[#172b4d]"
                >
                  Add to cart
                </button>
              )}
              <button
                type="button"
                onClick={buyNow}
                disabled={outOfStock}
                className="h-12 rounded-lg bg-[#155eef] px-7 font-black text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Buy now
              </button>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-xl bg-white p-5 shadow-sm md:p-8">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">Customer reviews</h2>
              <p className="mt-1 text-sm text-slate-500">{reviews.length} verified experiences</p>
            </div>
          </div>
          {reviews.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <Review product={{ ...currentProduct, reviews }} />
            </div>
          ) : (
            <p className="rounded-lg bg-slate-50 p-5 text-sm text-slate-500">No reviews yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}
