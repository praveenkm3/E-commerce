
import { Link } from "react-router";

function PageNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#eef4fb] px-4">
      <section className="w-full max-w-lg rounded-3xl bg-gradient-to-br from-[#172b4d] to-[#155eef] p-8 text-center text-white shadow-xl sm:p-12">
        <p className="text-7xl font-black">404</p>
        <h1 className="mt-4 text-2xl font-black">Page not found</h1>
        <p className="mt-3 text-sm text-blue-100">The page you requested does not exist or may have moved.</p>
        <Link to="/landingpage" className="mt-7 inline-block rounded-lg bg-[#ffb800] px-5 py-3 font-black text-[#172b4d]">
          Go to marketplace
        </Link>
      </section>
    </main>
  );
}
export default PageNotFound;
