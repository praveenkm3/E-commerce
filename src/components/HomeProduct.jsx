import { Link } from "react-router";

export default function HomeProduct({ item }) {
  const originalPrice = item.discountPercentage
    ? item.price / (1 - item.discountPercentage / 100)
    : item.price;
  return (
    <Link
      to={`/single/${item.id}`}
      state={{ product: item }}
      className="group min-w-0 rounded-xl border border-slate-100 bg-white p-3 transition hover:border-blue-200 hover:shadow-lg"
    >
      <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg bg-slate-50">
        <img
          src={item.images?.[0]}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-3 min-w-0">
        <p className="truncate text-sm font-semibold text-slate-800">{item.title}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-base font-black text-slate-900">${item.price}</span>
          {item.discountPercentage > 0 && (
            <span className="text-xs text-slate-400 line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>
        {item.discountPercentage > 0 && (
          <p className="mt-1 text-xs font-bold text-green-700">
            {Math.round(item.discountPercentage)}% off
          </p>
        )}
      </div>
    </Link>
  );
}
