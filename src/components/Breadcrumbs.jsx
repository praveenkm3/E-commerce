import { Link } from "react-router";

export default function Breadcrumbs({ items }) {
  const breadcrumbs = [{ label: "Home", href: "/landingpage" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        {breadcrumbs.map((item, index) => {
          const current = index === breadcrumbs.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true" className="text-slate-300">/</span>}
              {current || !item.href ? (
                <span aria-current={current ? "page" : undefined} className={current ? "text-slate-800" : ""}>{item.label}</span>
              ) : (
                <Link to={item.href} className="hover:text-[#155eef]">{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
