import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { useSelector } from "react-redux";
import UseAuth from "../assets/User/AuthContext";
import UseSearch from "../assets/User/SearchContext";
import AccountCircle from "@mui/icons-material/AccountCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import { getCategoryPath } from "../assets/User/searchUtils";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Navbar() {
  const { userDeActivate } = UseAuth();
  const { searchText, addSearch, removeSearch } = UseSearch();
  const location = useLocation();
  const navigate = useNavigate();
  const products = useSelector((state) => state.cartslice.products);
  const wishProducts = useSelector((state) => state.wishslice.wishproducts);
  const [user, setUser] = useState(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [suggestions, setSuggestions] = useState({ query: "", products: [] });
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (location.pathname === "/search") {
      addSearch(new URLSearchParams(location.search).get("q") || "");
    }
  }, [location.pathname, location.search, addSearch]);

  useEffect(() => {
    const query = searchText.trim();
    if (query.length < 2) return undefined;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=5`, {
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) throw new Error("Product suggestions are temporarily unavailable.");
          return response.json();
        })
        .then((data) => setSuggestions({ query, products: data.products || [] }))
        .catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Unable to load product suggestions.", error);
            setSuggestions({ query, products: [] });
          }
        });
    }, 250);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [searchText]);

  function handleSearch(event) {
    event.preventDefault();
    const query = searchText.trim();
    if (!query) return;
    const categoryPath = getCategoryPath(query);
    if (categoryPath) {
      removeSearch();
      navigate(categoryPath);
      return;
    }
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  async function handleLogout() {
    userDeActivate();
    await auth.signOut();
    setAccountMenuOpen(false);
    removeSearch();
    navigate("/login");
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center gap-3 px-3 py-2 md:gap-6 md:px-6">
        <Link to="/landingpage" aria-label="Shopkart home" className="flex shrink-0 items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#155eef] text-white">
            <ShoppingCartIcon fontSize="small" />
          </span>
          <span className="hidden text-xl font-black tracking-tight text-[#172b4d] sm:inline">Shopkart</span>
        </Link>

        <div className="relative min-w-0 flex-1">
          <form
            role="search"
            onSubmit={handleSearch}
            className="flex h-11 min-w-0 items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus-within:border-[#155eef] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
          >
            <input
              type="search"
              aria-label="Search products"
              aria-expanded={suggestionsOpen}
              placeholder="Search for products, brands and more"
              value={searchText}
              onFocus={() => setSuggestionsOpen(true)}
              onChange={(event) => addSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSuggestionsOpen(false);
              }}
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-800 outline-none md:px-4"
            />
            <button type="submit" aria-label="Search" className="grid h-full w-12 shrink-0 place-items-center bg-[#155eef] text-white transition hover:bg-[#1849a9]">
              <SearchIcon />
            </button>
          </form>
          {suggestionsOpen && searchText.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-12 z-50 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              {getCategoryPath(searchText) && (
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    navigate(getCategoryPath(searchText));
                    setSuggestionsOpen(false);
                    removeSearch();
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm font-bold capitalize text-[#155eef] hover:bg-blue-50"
                >
                  Browse {getCategoryPath(searchText).slice(1)}
                </button>
              )}
              {suggestions.query === searchText.trim() && suggestions.products.map((product) => (
                <button
                  type="button"
                  key={product.id}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    navigate(`/single/${product.id}`, { state: { product } });
                    setSuggestionsOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                >
                  <img src={product.thumbnail} alt="" className="h-10 w-10 rounded-md object-contain" />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{product.title}</span>
                  <span className="text-sm font-bold text-slate-900">${product.price}</span>
                </button>
              ))}
              {suggestions.query === searchText.trim() && suggestions.products.length === 0 && !getCategoryPath(searchText) && (
                <p className="px-3 py-3 text-sm text-slate-500">No quick matches. Press Enter to search all products.</p>
              )}
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  handleSearch({ preventDefault: () => {} });
                  setSuggestionsOpen(false);
                }}
                className="mt-1 w-full rounded-lg bg-slate-50 px-3 py-2 text-left text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                Search all for “{searchText.trim()}”
              </button>
            </div>
          )}
        </div>

        <nav aria-label="Account and shopping" className="flex shrink-0 items-center gap-1 md:gap-3">
          <Link to="/landingpage" aria-label="Home" className="hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100 sm:grid">
            <HomeIcon />
          </Link>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishProducts.length} items`} className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100">
            <FavoriteIcon />
            {wishProducts.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-pink-600 px-1 text-[10px] font-bold text-white">{wishProducts.length}</span>}
          </Link>
          <Link to="/cart" aria-label={`Cart, ${products.length} items`} className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100">
            <ShoppingCartIcon />
            {products.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#155eef] px-1 text-[10px] font-bold text-white">{products.length}</span>}
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-label="Account menu"
              aria-expanded={accountMenuOpen}
              onClick={() => setAccountMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              {user?.photoURL ? <img src={user.photoURL} alt="" className="h-full w-full object-cover" /> : <AccountCircle />}
            </button>
            {accountMenuOpen && (
              <div className="absolute right-0 top-12 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <Link to="/profile" onClick={() => setAccountMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  My profile
                </Link>
                <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <LogoutIcon fontSize="small" /> Sign out
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
