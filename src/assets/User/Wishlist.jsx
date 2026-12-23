import Navbar from "../../components/Navbar";
import { useSelector } from "react-redux"; 
import MediaCard from "../../components/Product"; 
import EmptyShow from "./EmptyShow";
import { Link } from "react-router";
import Breadcrumbs from "../../components/Breadcrumbs";

function WishList() {
  const wishListProducts = useSelector((state) => state.wishslice.wishproducts);

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-3 pb-10 pt-24 md:px-6">
        <Breadcrumbs items={[{ label: "Wishlist" }]} />
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155eef]">Saved for later</p>
            <h1 className="mt-1 text-2xl font-black text-slate-900">My wishlist</h1>
          </div>
          {wishListProducts.length > 0 && (
            <Link to="/landingpage" className="text-sm font-bold text-[#155eef] hover:underline">Continue shopping</Link>
          )}
        </div>
        {wishListProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {wishListProducts.map((item) => <MediaCard item={item} key={item.id} />)}
          </div>
        ) : (
          <EmptyShow />
        )}
      </main>
    </div>
  );
}
export default WishList; 