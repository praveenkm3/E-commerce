import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { sendPasswordResetEmail, signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import UseAuth from "../assets/User/AuthContext";

export default function Login() {
  const { userActivate } = UseAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", password: "" });
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("userlogged") === "true") navigate("/landingpage");
  }, [navigate]);

  function handleChange(event) {
    const { name, value } = event.target;
    setUser((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!user.email || !user.password) {
      alert("Enter your email and password");
      return;
    }
    let storedUser;
    try {
      storedUser = JSON.parse(localStorage.getItem("user"));
    } catch {
      storedUser = null;
    }
    if (storedUser?.email === user.email && storedUser?.password === user.password) {
      alert("Login successful");
      userActivate();
      navigate("/landingpage");
    } else {
      alert("Invalid email or password");
    }
  }

  async function handleForgotPassword() {
    if (!user.email) {
      alert("Enter your email address first");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, user.email);
      alert("Password reset email sent");
    } catch (error) {
      alert(error.message);
    }
  }

  async function handleGoogleSignIn() {
    setAuthError("");
    try {
      await signInWithPopup(auth, provider);
      userActivate();
      navigate("/landingpage");
    } catch (error) {
      if (error.code === "auth/unauthorized-domain") {
        setAuthError("Google sign-in is blocked for this local address. Use http://localhost:5173 or authorize this domain in Firebase Authentication settings.");
      } else if (error.code === "auth/popup-blocked") {
        setAuthError("The browser blocked the Google sign-in popup. Allow popups and try again.");
      } else if (error.code !== "auth/popup-closed-by-user") {
        setAuthError(error.message);
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#eef4fb]">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5">
        <Link to="/login" className="flex items-center gap-2 text-xl font-black text-[#172b4d]">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#155eef] text-sm text-white">SK</span>
          Shopkart
        </Link>
        <div className="flex gap-2">
          <Link to="/login" className="rounded-lg bg-[#155eef] px-4 py-2 text-sm font-bold text-white">Sign in</Link>
          <Link to="/signup" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">Sign up</Link>
        </div>
      </header>
      <main className="mx-auto grid min-h-[calc(100vh-64px)] max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2">
        <section className="hidden min-h-[560px] rounded-3xl bg-gradient-to-br from-[#172b4d] to-[#155eef] p-12 text-white md:flex md:flex-col md:justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">Welcome to Shopkart</p>
          <h1 className="mt-4 text-5xl font-black leading-tight">Everything you need, in one place.</h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-blue-100">Sign in to save items, manage your cart and continue shopping across every category.</p>
        </section>
        <section className="mx-auto w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-9">
          <h2 className="text-3xl font-black text-slate-900">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">Sign in to your account</p>
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <input name="email" type="email" value={user.email} onChange={handleChange} placeholder="Email address" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#155eef]" />
            <input name="password" type="password" value={user.password} onChange={handleChange} placeholder="Password" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#155eef]" />
            <button type="button" onClick={handleForgotPassword} className="block text-sm font-bold text-[#155eef]">Forgot password?</button>
            <button type="submit" className="w-full rounded-xl bg-[#172b4d] px-5 py-3 font-black text-white">Sign in</button>
          </form>
          <div className="my-6 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />OR<span className="h-px flex-1 bg-slate-200" /></div>
          <button type="button" onClick={handleGoogleSignIn} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-800">
            <img src="/google_icon.svg" alt="" className="h-5 w-5" /> Continue with Google
          </button>
          {authError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-bold text-red-700">{authError}</p>}
        </section>
      </main>
    </div>
  );
}
