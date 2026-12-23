import { Link } from "react-router";

function EmptyShow() {
  return (
    <div className="mx-auto flex min-h-[420px] max-w-md flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-sm">
      <div className="grid h-20 w-20 place-items-center rounded-full bg-blue-50 text-4xl">🛍️</div>
      <h2 className="mt-5 text-xl font-black text-slate-900">Nothing here yet</h2>
      <p className="mt-2 text-sm text-slate-500">Explore the marketplace and add something you love.</p>
      <Link
        to="/landingpage"
        className="mt-6 rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white"
      >
        Continue shopping
      </Link>
    </div>
  );
}
export default EmptyShow;
