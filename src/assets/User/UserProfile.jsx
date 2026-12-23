import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { Link } from "react-router";

function UserProfile() {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [savedUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setFirebaseUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const email = firebaseUser?.email || savedUser?.email || "User";
  const displayName = firebaseUser?.displayName || email.split("@")[0];

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pt-24">
        <h1 className="text-2xl font-black text-slate-900">My account</h1>
        <section className="mt-5 grid gap-5 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="h-fit rounded-xl bg-white p-6 text-center shadow-sm">
            {firebaseUser?.photoURL ? (
              <img src={firebaseUser.photoURL} alt={displayName} className="mx-auto h-20 w-20 rounded-full" />
            ) : (
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#155eef] text-3xl font-black text-white">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
            <h2 className="mt-4 font-black text-slate-900">{displayName}</h2>
            <p className="mt-1 text-sm text-slate-500">{email}</p>
          </aside>
          <div className="space-y-4">
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="font-black text-slate-900">Personal information</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Name</p>
                  <p className="mt-1 text-sm text-slate-800">{displayName}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">Email</p>
                  <p className="mt-1 text-sm text-slate-800">{email}</p>
                </div>
              </div>
            </section>
            <section className="grid gap-3 sm:grid-cols-2">
              <Link to="/orders" className="rounded-xl border border-slate-200 bg-white p-5 text-sm font-bold text-slate-800 shadow-sm hover:border-blue-300">
                View order history
              </Link>
              <Link to="/wishlist" className="rounded-xl border border-slate-200 bg-white text-slate-800 p-5 text-sm font-bold shadow-sm hover:border-blue-300">
                View saved items
              </Link>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}
export default UserProfile;
