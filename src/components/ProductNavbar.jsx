import { Link, useLocation } from "react-router";

const categories = [
  { name: "Shirts", path: "/shirts", icon: "SH" },
  { name: "Sports", path: "/sports", icon: "SP" },
  { name: "Mobiles", path: "/mobiles", icon: "PH" },
  { name: "Laptops", path: "/laptops", icon: "LP" },
  { name: "Accessories", path: "/accessories", icon: "AC" },
];

function ProductNavbar() {
  const location = useLocation();
  return (
    <nav className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-start gap-2 overflow-x-auto px-3 py-2 md:justify-center md:gap-10">
        {categories.map((category) => {
          const active = location.pathname === category.path;
          return (
            <Link key={category.path} to={category.path} className="shrink-0">
              <div
                className={`flex min-w-[82px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  active ? "bg-blue-50 text-[#155eef]" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-[10px] tracking-wide">
                  {category.icon}
                </span>
                {category.name}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
export default ProductNavbar;