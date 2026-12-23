import { Link, useParams } from "react-router";
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar";
import Breadcrumbs from "../../components/Breadcrumbs";

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const order = useSelector((state) => state.orderslice.orders.find((savedOrder) => savedOrder.id === orderId));

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-3 pb-12 pt-24 md:px-6">
        <Breadcrumbs items={[{ label: "Order history", href: "/orders" }, { label: "Order details" }]} />
        {order ? (
          <section className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl text-green-700">✓</div>
            <div className="mt-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-700">Order confirmed</p>
              <h1 className="mt-1 text-2xl font-black text-slate-900">Thank you for your order</h1>
              <p className="mt-2 text-sm text-slate-500">Order {order.id} · {new Date(order.placedAt).toLocaleString()}</p>
            </div>
            <section aria-label="Order tracking" className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-slate-900">Order tracking</h2>
                <p className="text-xs font-semibold text-slate-500">Estimated delivery: {new Date(Date.parse(order.placedAt) + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
              </div>
              <ol className="mt-4 grid grid-cols-4 gap-2">
                {["Confirmed", "Packed", "Shipped", "Delivered"].map((stage, index) => (
                  <li key={stage} className="text-center">
                    <span className={`mx-auto grid h-7 w-7 place-items-center rounded-full text-xs font-black ${index === 0 ? "bg-green-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                      {index === 0 ? "✓" : index + 1}
                    </span>
                    <p className={`mt-2 text-[10px] font-bold sm:text-xs ${index === 0 ? "text-green-700" : "text-slate-400"}`}>{stage}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-center text-[11px] text-slate-500">Tracking is a demo preview and does not receive live carrier updates.</p>
            </section>
            {order.addressSaved === false && (
              <p role="status" className="mt-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">The order was saved, but this browser could not save the delivery address for next time.</p>
            )}
            <div className="mt-6 grid gap-5 border-y border-slate-100 py-5 sm:grid-cols-2">
              <div>
                <h2 className="font-bold text-slate-900">Delivering to</h2>
                <p className="mt-2 text-sm text-slate-600">{order.address.fullName}</p>
                <p className="text-sm text-slate-600">{order.address.addressLine}</p>
                <p className="text-sm text-slate-600">{order.address.city}, {order.address.state} {order.address.pincode}</p>
                <p className="mt-1 text-sm text-slate-500">{order.address.phone} · {order.address.email}</p>
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Payment</h2>
                <p className="mt-2 text-sm text-slate-600">{order.paymentMethod === "cash-on-delivery" ? "Cash on delivery" : `${order.paymentMethod === "upi-demo" ? "UPI" : "Card"} demo selection`}</p>
                <p className="mt-1 text-xs text-slate-500">Demo only — no payment was processed.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.thumbnail || item.images?.[0]} alt="" className="h-14 w-14 rounded-lg bg-slate-50 object-contain" />
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{item.title} <span className="font-normal text-slate-500">× {item.quantity}</span></p>
                  <span className="text-sm font-bold text-slate-800">${(Number(item.price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <dl className="ml-auto mt-5 max-w-xs space-y-2 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>${Number(order.subtotal).toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Delivery</dt><dd>{order.deliveryFee ? `$${Number(order.deliveryFee).toFixed(2)}` : "Free"}</dd></div>
              {order.discount > 0 && <div className="flex justify-between text-green-700"><dt>Discount</dt><dd>−${Number(order.discount).toFixed(2)}</dd></div>}
              <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-black"><dt>Total</dt><dd>${Number(order.total).toFixed(2)}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/orders" className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:border-[#155eef]">View order history</Link>
              <Link to="/landingpage" className="rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white hover:bg-[#1849a9]">Continue shopping</Link>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <h1 className="text-xl font-black text-slate-900">Order not found</h1>
            <p className="mt-2 text-sm text-slate-500">This order may have been cleared from this browser.</p>
            <Link to="/orders" className="mt-5 inline-block rounded-lg bg-[#155eef] px-5 py-3 text-sm font-bold text-white">Go to order history</Link>
          </section>
        )}
      </main>
    </div>
  );
}
