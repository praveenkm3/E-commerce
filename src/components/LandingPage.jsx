import Navbar from "./Navbar";
import Footer from "./Footer";
import ProductNavbar from "./ProductNavbar";
import Home from "./Home";
function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      <Navbar />
      <div className="fixed right-0 top-[64px] z-40 w-full">
        <ProductNavbar />
      </div>
      <main className="pt-[137px]">
        <Home />
        <Footer />
      </main>
    </div>
  );
}
export default LandingPage;
