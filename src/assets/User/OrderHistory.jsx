import { Link } from "react-router";
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar";
import Breadcrumbs from "../../components/Breadcrumbs";

export default function OrderHistory() {
  const orders = useSelector((state) => state.orderslice.orders);

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-3 pb-12 pt-24 md:px-6">
        <Breadcrumbs items={[{ label: "Order history" }]} />
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155eef]">Your account</p>
            <h1 className="mt-1 text-2xl font-black text-slate-900">Order history</h1>
          </div>
          <Link to="/landingpage" className="text-sm font-bold text-[#155eef] hover:underline">Continue shopping</Link>
        </div>

        {orders.length ? (
          <div className="mt-5 space-y-4">
            {orders.map((order) => (
              <article key={order.id} className="rounded-xl bg-white p-4 shadow-sm md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-sm font-black text-slate-900">Order {order.id}</p>
                    <p className="mt-1 text-xs text-slate-500">{new Date(order.placedAt).toLocaleString()}</p>
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">{order.status}</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex -space-x-2">
                      {order.items.slice(0, 3).map((item) => (
                        <img key={item.id} src={item.thumbnail || item.images?.[0]} alt="" className="h-12 w-12 rounded-lg border-2 border-white bg-slate-50 object-contain" />
                      ))}
                    </div>
                    <p className="max-w-sm text-sm text-slate-600">
                      {order.items.length === 1 ? order.items[0].title : `${order.items.length} products`}
                      {" · "}{order.items.reduce((count, item) => count + item.quantity, 0)} items
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-black text-slate-900">${Number(order.total).toFixed(2)}</p>
                    <Link to={`/order-confirmation/${order.id}`} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:border-[#155eef] hover:text-[#155eef]">
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="mt-5 rounded-2xl bg-white px-5 py-14 text-center shadow-sm">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blue-50 text-3xl">📦</div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">No orders yet</h2>
            <p className="mt-2 text-sm text-slate-500">Your completed demo checkouts will appear here.</p>
            <Link to="/landingpage" className="mt-5 inline-block rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white">Explore products</Link>
          </section>
        )}
      </main>
    </div>
  );
}
