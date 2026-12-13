import { useEffect, useRef } from "react";
import { SHOP_ROUTES, useApp } from "../context/AppContext";
import HashLink from "./HashLink";
import Navbar from "./Navbar";

export default function Header() {
  const {
    cart, wishlist, route, search, setSearch, navOpen, setNavOpen,
    openModal, cartBump, productsRef, goToShopWithSearch
  } = useApp();

  const cartBtnRef = useRef(null);

  const cartTotal = cart.reduce((sum, item) => sum + item.qty, 0);

  // Restart the "bump" animation each time something is added to the cart.
  useEffect(() => {
    const button = cartBtnRef.current;

    if (!cartBump || !button) return;

    button.classList.remove("bump");
    void button.offsetWidth;
    button.classList.add("bump");
  }, [cartBump]);

  const onSearchInput = event => {
    const value = event.target.value;

    setSearch(value);

    // On a shop page the grid reacts to the search text; elsewhere jump to the shop.
    if (!SHOP_ROUTES[route.name] && value.trim()) {
      goToShopWithSearch();
    }
  };

  const onSearchClick = () => {
    if (SHOP_ROUTES[route.name]) {
      if (productsRef.current) {
        productsRef.current.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      goToShopWithSearch();
    }
  };

  return (
    <header className="site-header" id="siteHeader">

      <div className="header-top container">

        <button
          className="hamburger"
          id="hamburger"
          aria-label="Menu"
          onClick={() => setNavOpen(open => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <HashLink href="#/home" className="logo">LUM<span>O</span>RA</HashLink>

        <div className="search-bar">
          <input
            type="text"
            id="searchInput"
            placeholder="Search dresses, jeans, co-ords..."
            value={search}
            onChange={onSearchInput}
          />
          <button id="searchBtn" onClick={onSearchClick}>🔍</button>
        </div>

        <div className="header-icons">

          <button
            className="icon-btn"
            id="wishlistBtn"
            aria-label="Wishlist"
            onClick={() => openModal("wishlistPanel")}
          >
            ♡
            <span className="badge" id="wishlistCount">{wishlist.length}</span>
          </button>

          <button
            className="icon-btn"
            id="cartBtn"
            aria-label="Cart"
            ref={cartBtnRef}
            onClick={() => openModal("cartPanel")}
          >
            🛍
            <span className="badge" id="cartCount">{cartTotal}</span>
          </button>

        </div>

      </div>

      <Navbar />

    </header>
  );
}
