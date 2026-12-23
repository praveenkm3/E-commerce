import { Link } from "react-router";
import { useEffect, useState } from "react";
import HomeProduct from "./HomeProduct";

const categories = [
  { title: "Mobiles", path: "/mobiles", tone: "from-[#155eef] to-[#84adff]" },
  { title: "Laptops", path: "/laptops", tone: "from-[#0c4a6e] to-[#38bdf8]" },
  { title: "Accessories", path: "/accessories", tone: "from-[#7c3aed] to-[#c4b5fd]" },
  { title: "Sports", path: "/sports", tone: "from-[#15803d] to-[#86efac]" },
];

function ProductSection({ title, subtitle, path, products }) {
  return (
    <section className="mt-5 rounded-xl bg-white p-4 shadow-sm md:p-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <Link
          to={path}
          className="rounded-full bg-[#155eef] px-4 py-2 text-sm font-bold text-white hover:bg-[#1849a9]"
        >
          View all
        </Link>
      </div>
      {products.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {products.slice(0, 5).map((item) => (
            <HomeProduct item={item} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-64 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      )}
    </section>
  );
}

function Home() {
  const [data, setData] = useState({ accessories: [], mobiles: [], sports: [], laptops: [] });

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("https://dummyjson.com/products/category/mobile-accessories").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/smartphones").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/sports-accessories").then((res) => res.json()),
      fetch("https://dummyjson.com/products/category/laptops").then((res) => res.json()),
    ])
      .then(([accessories, mobiles, sports, laptops]) => {
        if (!active) return;
        setData({
          accessories: accessories.products || [],
          mobiles: mobiles.products || [],
          sports: sports.products || [],
          laptops: laptops.products || [],
        });
      })
      .catch((error) => console.error("Unable to load marketplace products", error));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-3 pb-2 md:px-6">
      <section className="mt-4 grid min-h-[280px] overflow-hidden rounded-2xl bg-gradient-to-r from-[#172b4d] via-[#155eef] to-[#4f46e5] text-white md:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col justify-center px-7 py-10 md:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-100">Big shopping days</p>
          <h1 className="mt-3 max-w-xl text-4xl font-black leading-tight md:text-6xl">
            Upgrade your everyday
          </h1>
          <p className="mt-4 max-w-lg text-sm text-blue-100 md:text-base">
            Discover mobiles, laptops, accessories and more with carefully curated deals.
          </p>
          <div className="mt-7 flex gap-3">
            <Link to="/mobiles" className="rounded-lg bg-[#ffb800] px-5 py-3 text-sm font-black text-[#172b4d]">
              Shop deals
            </Link>
            <Link to="/laptops" className="rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white">
              Explore laptops
            </Link>
          </div>
        </div>
        <div className="hidden items-center justify-center p-8 md:flex">
          <div className="grid h-48 w-48 rotate-6 grid-cols-2 gap-3 rounded-[2rem] border border-white/20 bg-white/10 p-4 backdrop-blur">
            <div className="rounded-2xl bg-white/80" />
            <div className="mt-8 rounded-2xl bg-[#ffb800]" />
            <div className="rounded-2xl bg-[#86efac]" />
            <div className="-mt-8 rounded-2xl bg-white/60" />
          </div>
        </div>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-white p-3 shadow-sm md:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.path}
            to={category.path}
            className={`group flex min-h-24 items-center justify-between rounded-xl bg-gradient-to-br ${category.tone} px-4 text-white`}
          >
            <span className="text-lg font-bold">{category.title}</span>
            <span className="text-2xl transition group-hover:translate-x-1">→</span>
          </Link>
        ))}
      </section>

      <ProductSection title="Top accessories" subtitle="Popular picks for work and entertainment" path="/accessories" products={data.accessories} />
      <ProductSection title="Mobile bestsellers" subtitle="Latest smartphones at great prices" path="/mobiles" products={data.mobiles} />
      <ProductSection title="Sports essentials" subtitle="Gear up for every game" path="/sports" products={data.sports} />
      <ProductSection title="Laptop deals" subtitle="Powerful machines for every need" path="/laptops" products={data.laptops} />
    </div>
  );
}

export default Home;
