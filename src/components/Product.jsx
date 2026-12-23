import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { addProduct } from "../slices/CartSlice";
import { addToWish, removeFromWish } from "../slices/WishlistSlice";

export default function MediaCard({ item }) {
  const products = useSelector((state) => state.cartslice.products);
  const wishListProducts = useSelector((state) => state.wishslice.wishproducts);
  const dispatch = useDispatch();
  const cartItem = products.find((product) => product.id === item.id);
  const quantity = cartItem?.quantity ?? 0;
  const isWished = wishListProducts.some((product) => product.id === item.id);
  const image = item.thumbnail || item.images?.[0];
  const originalPrice = item.discountPercentage
    ? item.price / (1 - item.discountPercentage / 100)
    : item.price;
  const outOfStock = item.stock === 0;

  function toggleWishlist() {
    dispatch(isWished ? removeFromWish(item) : addToWish(item));
  }

  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative bg-slate-50 p-3">
        <Link
          to={`/single/${item.id}`}
          state={{ product: item }}
          aria-label={`View ${item.title}`}
          className="flex h-36 items-center justify-center rounded-xl bg-white sm:h-48"
        >
          {image ? (
            <img src={image} alt={item.title} loading="lazy" className="h-full w-full object-contain p-3" />
          ) : (
            <span className="text-xs text-slate-400">Image unavailable</span>
          )}
        </Link>
        {item.discountPercentage > 0 && (
          <span className="absolute left-5 top-5 rounded-full bg-green-700 px-2.5 py-1 text-[11px] font-black text-white">
            {Math.round(item.discountPercentage)}% off
          </span>
        )}
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={isWished ? `Remove ${item.title} from wishlist` : `Add ${item.title} to wishlist`}
          className={`absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105 ${
            isWished ? "text-pink-600" : "text-slate-500 hover:text-pink-600"
          }`}
        >
          {isWished ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          to={`/single/${item.id}`}
          state={{ product: item }}
          className="line-clamp-2 min-h-11 text-sm font-bold leading-5 text-slate-900 hover:text-[#155eef]"
        >
          {item.title}
        </Link>
        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
          {item.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="rounded-md bg-green-50 px-2 py-1 text-xs font-bold text-green-800">
            {Number(item.rating || 0).toFixed(1)} ★
          </span>
          <span className={`text-xs font-semibold ${outOfStock ? "text-red-600" : "text-slate-500"}`}>
            {outOfStock ? "Out of stock" : `${item.stock ?? "—"} in stock`}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-lg font-black text-slate-900">${Number(item.price).toFixed(2)}</span>
          {item.discountPercentage > 0 && (
            <span className="text-xs text-slate-400 line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button
            type="button"
            aria-label={`Add ${item.title} to cart`}
            disabled={outOfStock}
            onClick={() => dispatch(addProduct(item))}
            className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#155eef] px-2 text-xs font-bold text-white hover:bg-[#1849a9] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <AddShoppingCartIcon sx={{ fontSize: 17 }} />
            {quantity ? `Add (${quantity})` : <><span className="sm:hidden">Add</span><span className="hidden sm:inline">Add to cart</span></>}
          </button>
          <Link
            to={`/single/${item.id}`}
            state={{ product: item }}
            className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2 text-xs font-bold text-slate-700 hover:border-[#155eef] hover:text-[#155eef]"
          >
            <VisibilityIcon sx={{ fontSize: 17 }} />
            <span className="sm:hidden">View</span><span className="hidden sm:inline">Details</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
