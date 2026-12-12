import { useEffect } from "react";
import { getPageTitle, useApp } from "./context/AppContext";
import Loader from "./components/Loader";
import Sparkles from "./components/Sparkles";
import Header from "./components/Header";
import Home from "./components/Home";
import ProductGrid from "./components/ProductGrid";
import { Login, Signup } from "./components/Auth";
import Footer, { Newsletter } from "./components/Footer";
import ProductModal from "./components/ProductModal";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Checkout from "./components/Checkout";
import Toast from "./components/Toast";

export default function App() {
  const { route, anyModalOpen, closeAllModals } = useApp();

  // On every page change: update the tab title, scroll to top and let the
  // sparkle canvas resize to the new page height.
  useEffect(() => {
    document.title = "LUMORA — " + getPageTitle(route);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.dispatchEvent(new Event("resize"));
  }, [route]);

  return (
    <>
      <Loader />
      <Sparkles />
      <Header />

      {route.view === "home" && <Home />}
      {route.view === "shop" && <ProductGrid />}
      {route.view === "login" && <Login />}
      {route.view === "signup" && <Signup />}

      <Newsletter />
      <Footer />

      <div
        className={"overlay" + (anyModalOpen ? " show" : "")}
        id="overlay"
        onClick={closeAllModals}
      ></div>

      <ProductModal />
      <Cart />
      <Wishlist />
      <Checkout />

      <Toast />
    </>
  );
}
