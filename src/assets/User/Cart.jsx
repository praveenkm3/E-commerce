import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { nanoid } from "@reduxjs/toolkit";
import Navbar from "../../components/Navbar";
import Breadcrumbs from "../../components/Breadcrumbs";
import EmptyShow from "./EmptyShow";
import { addOrder } from "../../slices/OrdersSlice";
import {
  removeProduct,
  addProduct,
  decreaseQuantity,
  cartCheckout,
} from "../../slices/CartSlice";

const EMPTY_ADDRESS = {
  fullName: "",
  email: "",
  phone: "",
  addressLine: "",
  city: "",
  state: "",
  pincode: "",
};

function readSavedAddress() {
  try {
    const savedAddress = localStorage.getItem("shopkart-saved-address");
    if (!savedAddress) return EMPTY_ADDRESS;
    const parsedAddress = JSON.parse(savedAddress);
    if (!parsedAddress || typeof parsedAddress !== "object" || Array.isArray(parsedAddress)) {
      throw new Error("Saved address has an unexpected format.");
    }
    return { ...EMPTY_ADDRESS, ...parsedAddress };
  } catch (error) {
    console.error("Unable to load saved delivery address.", error);
    return EMPTY_ADDRESS;
  }
}

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.cartslice.products);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [address, setAddress] = useState(readSavedAddress);
  const [saveAddress, setSaveAddress] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("cash-on-delivery");
  const [checkoutError, setCheckoutError] = useState("");

  const subtotal = products.reduce(
    (total, item) => total + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 49;
  const total = subtotal - discount + deliveryFee;

  function applyCoupon() {
    const validCoupon = coupon.trim().toUpperCase() === "SAVE10";
    setCouponApplied(validCoupon);
  }

  function updateAddress(event) {
    const { name, value } = event.target;
    setAddress((currentAddress) => ({
      ...currentAddress,
      [name]: name === "pincode" || name === "phone" ? value.replace(/\D/g, "") : value,
    }));
  }

  function handlePlaceOrder(event) {
    event.preventDefault();
    if (!/^\d{6}$/.test(address.pincode)) {
      setCheckoutError("Enter a valid 6-digit delivery PIN code.");
      return;
    }

    const order = {
      id: `SK-${nanoid(10)}`,
      placedAt: new Date().toISOString(),
      status: "Confirmed",
      items: products.map((item) => ({ ...item })),
      address: { ...address },
      subtotal,
      discount,
      deliveryFee,
      total,
      couponCode: couponApplied ? "SAVE10" : "",
      paymentMethod,
      addressSaved: true,
    };

    if (saveAddress) {
      try {
        localStorage.setItem("shopkart-saved-address", JSON.stringify(address));
      } catch (error) {
        console.error("Unable to save delivery address.", error);
        order.addressSaved = false;
      }
    }

    dispatch(addOrder(order));
    dispatch(cartCheckout());
    navigate(`/order-confirmation/${order.id}`);
  }

  function updateQuantity(item, change) {
    if (change > 0) {
      if (typeof item.stock === "number" && item.quantity >= item.stock) return;
      dispatch(addProduct(item));
      return;
    }
    dispatch(decreaseQuantity(item));
  }

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-3 pb-12 pt-24 md:px-6">
        <Breadcrumbs items={[{ label: "Cart" }]} />
        <h1 className="mb-5 text-2xl font-black text-slate-900">My Cart</h1>
        {products.length > 0 ? (
          <form onSubmit={handlePlaceOrder} className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              <section className="space-y-4" aria-label="Cart items">
                {products.map((item) => (
                  <article key={item.id} className="grid gap-4 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-[140px_minmax(0,1fr)_120px]">
                    <Link to={`/single/${item.id}`} state={{ product: item }} className="flex h-36 items-center justify-center rounded-lg bg-slate-50">
                      <img src={item.images?.[0] || item.thumbnail} alt={item.title} className="h-full w-full object-contain p-2" />
                    </Link>
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-bold text-slate-900">{item.title}</h2>
                      <p className="mt-2 text-xs text-slate-500">{item.returnPolicy}</p>
                      <p className="text-xs text-slate-500">{item.shippingInformation}</p>
                      <p className="mt-4 text-xl font-black text-slate-900">${item.price}</p>
                      {item.discountPercentage > 0 && (
                        <p className="mt-1 text-xs font-bold text-green-700">{Math.round(item.discountPercentage)}% product discount</p>
                      )}
                      <button type="button" className="mt-4 text-sm font-bold text-red-600" onClick={() => dispatch(removeProduct(item))}>
                        Remove
                      </button>
                    </div>
                    <div className="flex items-center justify-start gap-2 sm:justify-center">
                      <button type="button" aria-label={`Decrease ${item.title}`} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-lg" onClick={() => updateQuantity(item, -1)}>
                        −
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.title}`}
                        disabled={typeof item.stock === "number" && item.quantity >= item.stock}
                        className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-lg disabled:cursor-not-allowed disabled:opacity-40"
                        onClick={() => updateQuantity(item, 1)}
                      >
                        +
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              <section className="rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-black text-slate-900">Delivery address</h2>
                <p className="mt-1 text-sm text-slate-500">Where should we deliver your order?</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    ["fullName", "Full name", "text"],
                    ["email", "Email address", "email"],
                    ["phone", "Phone number", "tel"],
                    ["pincode", "6-digit PIN code", "text"],
                    ["addressLine", "Street address", "text"],
                    ["city", "City", "text"],
                    ["state", "State", "text"],
                  ].map(([name, label, type]) => (
                    <label key={name} className={`flex flex-col gap-1 text-xs font-bold text-slate-600 ${name === "addressLine" ? "sm:col-span-2" : ""}`}>
                      {label}
                      <input
                        required
                        type={type}
                        name={name}
                        value={address[name]}
                        maxLength={name === "pincode" ? 6 : name === "phone" ? 15 : undefined}
                        inputMode={name === "phone" || name === "pincode" ? "numeric" : undefined}
                        onChange={updateAddress}
                        className="h-10 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-800 outline-none focus:border-[#155eef] focus:ring-2 focus:ring-blue-100"
                      />
                    </label>
                  ))}
                </div>
                <label className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" checked={saveAddress} onChange={(event) => setSaveAddress(event.target.checked)} className="h-4 w-4 accent-[#155eef]" />
                  Save this address on this device for next time
                </label>
              </section>

              <section className="rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-black text-slate-900">Payment method</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {[
                    ["cash-on-delivery", "Cash on delivery"],
                    ["upi-demo", "UPI (demo)"],
                    ["card-demo", "Card (demo)"],
                  ].map(([value, label]) => (
                    <label key={value} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm font-semibold ${paymentMethod === value ? "border-[#155eef] bg-blue-50 text-slate-900" : "border-slate-200 text-slate-600"}`}>
                      <input type="radio" name="paymentMethod" value={value} checked={paymentMethod === value} onChange={(event) => setPaymentMethod(event.target.value)} className="accent-[#155eef]" />
                      {label}
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">This is a demo checkout. No card/UPI details are collected and no payment is processed.</p>
              </section>
            </div>

            <aside className="h-fit rounded-xl bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-lg font-black text-slate-900">Price details</h2>
              <div className="mt-4 space-y-3 border-b border-dashed border-slate-200 pb-4 text-sm">
                <div className="flex justify-between"><span>Price ({products.reduce((count, item) => count + item.quantity, 0)} items)</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span className={deliveryFee ? "" : "font-bold text-green-700"}>{deliveryFee ? `$${deliveryFee}` : "FREE"}</span></div>
                {couponApplied && <div className="flex justify-between text-green-700"><span>Coupon discount</span><span>−${discount.toFixed(2)}</span></div>}
              </div>
              <div className="flex justify-between py-4 text-lg font-black"><span>Total</span><span>${total.toFixed(2)}</span></div>
              <div className="flex gap-2">
                <input value={coupon} onChange={(event) => { setCoupon(event.target.value); setCouponApplied(false); }} placeholder="Coupon: SAVE10" aria-label="Coupon code" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#155eef]" />
                <button type="button" onClick={applyCoupon} className="rounded-lg bg-slate-900 px-3 text-sm font-bold text-white">Apply</button>
              </div>
              {coupon.length > 0 && !couponApplied && <p className="mt-2 text-xs text-red-600">Enter SAVE10 for 10% off.</p>}
              {couponApplied && <p className="mt-2 text-xs font-bold text-green-700">SAVE10 applied</p>}
              {checkoutError && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{checkoutError}</p>}
              <button type="submit" className="mt-5 w-full rounded-lg bg-[#ffb800] px-5 py-3 font-black text-[#172b4d] shadow hover:bg-[#e6a600]">
                Confirm demo order
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">Your order will be saved in Order history.</p>
            </aside>
          </form>
        ) : (
          <EmptyShow />
        )}
      </main>
    </div>
  );
}
