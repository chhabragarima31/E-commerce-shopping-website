import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { products, colors, categoryImages } from "../data/products";
import { getCurrentUser } from "../utils/helpers";

const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

export const SHOP_ROUTES = {
  shop:  { filter: "all",   title: "All Products",  sub: "Everything in one place" },
  women: { filter: "Women", title: "Women",         sub: "Dresses, tops, co-ords and more" },
  men:   { filter: "Men",   title: "Men",           sub: "Easy, relaxed everyday fits" },
  kids:  { filter: "Kids",  title: "Kids",          sub: "Cosy and playful picks" },
  new:   { filter: "new",   title: "New Arrivals",  sub: "Fresh drops, just landed" },
  sale:  { filter: "sale",  title: "Sale",          sub: "30% off and more on your favorites" }
};

const NO_MODALS = {
  productModal: false,
  cartPanel: false,
  wishlistPanel: false,
  checkoutModal: false
};

function loadList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
}

function parseRoute() {
  let parts;

  try {
    parts = decodeURIComponent(window.location.hash.replace(/^#\/?/, "")).split("/");
  } catch (error) {
    parts = [];
  }

  let name = parts[0] || "home";
  let param = parts[1] || "";

  if (!SHOP_ROUTES[name] && !["home", "login", "signup"].includes(name)) {
    name = "home";
  }

  if (name === "shop" && param && !categoryImages[param]) {
    param = "";
  }

  return { name, param };
}

function resolveRoute() {
  let { name, param } = parseRoute();

  // Logged-in users do not need the login/signup pages.
  if ((name === "login" || name === "signup") && getCurrentUser()) {
    name = "home";
    window.history.replaceState(null, "", "#/home");
  }

  return { name, param, view: SHOP_ROUTES[name] ? "shop" : name };
}

export function getPageTitle(route) {
  if (route.view === "shop") return route.param || SHOP_ROUTES[route.name].title;
  if (route.view === "login") return "Login";
  if (route.view === "signup") return "Sign Up";
  return "Your Style. Your Moment.";
}

export function AppProvider({ children }) {
  const initialRoute = useRef(null);
  if (!initialRoute.current) initialRoute.current = resolveRoute();
  const first = initialRoute.current;

  // Shopping state
  const [cart, setCart] = useState(() => loadList("lumora_cart"));
  const [wishlist, setWishlist] = useState(() => loadList("lumora_wishlist"));

  // Filters
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(
    first.view === "shop" ? first.param || SHOP_ROUTES[first.name].filter : "all"
  );
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sort, setSort] = useState("default");

  // UI state
  const [route, setRoute] = useState({ ...first, tick: 0 });
  const [navOpen, setNavOpen] = useState(false);
  const [modals, setModals] = useState(NO_MODALS);
  const [productId, setProductId] = useState(null);
  const [productOpenKey, setProductOpenKey] = useState(0);
  const [toast, setToast] = useState({ text: "", show: false });
  const [cartBump, setCartBump] = useState(0);
  const [user, setUser] = useState(() => getCurrentUser());

  const searchNavRef = useRef(false);
  const authNoticeRef = useRef(null);
  const toastTimer = useRef(null);
  const productsRef = useRef(null);
  const modalWasOpen = useRef(false);


  /* Persist cart and wishlist */

  useEffect(() => {
    localStorage.setItem("lumora_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("lumora_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);


  /* Toast */

  const showToast = useCallback(text => {
    setToast({ text, show: true });

    clearTimeout(toastTimer.current);

    toastTimer.current = setTimeout(() => {
      setToast(current => ({ ...current, show: false }));
    }, 2200);
  }, []);


  /* Modals */

  const openModal = useCallback(id => {
    setModals(current => ({ ...current, [id]: true }));
  }, []);

  const closeModal = useCallback(id => {
    setModals(current => ({ ...current, [id]: false }));
  }, []);

  const closeAllModals = useCallback(() => setModals(NO_MODALS), []);

  const anyModalOpen = Object.values(modals).some(Boolean);

  useEffect(() => {
    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
      modalWasOpen.current = true;
    } else if (modalWasOpen.current) {
      document.body.style.overflow = "";
      modalWasOpen.current = false;
    }
  }, [anyModalOpen]);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === "Escape") closeAllModals();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeAllModals]);


  /* Routing (hash based, so back/forward and direct links work) */

  const handleRoute = useCallback(() => {
    const next = resolveRoute();

    setModals(NO_MODALS);
    setNavOpen(false);

    if (next.view === "shop") {
      setFilter(next.param || SHOP_ROUTES[next.name].filter);
      setMaxPrice(3000);
      setSort("default");

      if (!searchNavRef.current) setSearch("");
    }

    searchNavRef.current = false;

    setRoute(previous => ({ ...next, tick: previous.tick + 1 }));
  }, []);

  useEffect(() => {
    window.addEventListener("hashchange", handleRoute);
    return () => window.removeEventListener("hashchange", handleRoute);
  }, [handleRoute]);

  const navigate = useCallback(hash => {
    if (window.location.hash === hash) {
      handleRoute();
    } else {
      window.location.hash = hash;
    }
  }, [handleRoute]);

  const goToShopWithSearch = () => {
    searchNavRef.current = true;
    navigate("#/shop");
  };


  /* Wishlist */

  const toggleWishlist = id => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      showToast("Removed from wishlist");
    } else {
      setWishlist([...wishlist, id]);
      showToast("Added to wishlist!");
    }
  };


  /* Cart */

  const addToCart = (id, quantity, size, color) => {
    const finalSize = size || "M";
    const finalColor = color || colors[0];

    setCart(current => {
      const exists = current.some(item =>
        item.id === id && item.size === finalSize && item.color === finalColor
      );

      if (exists) {
        return current.map(item =>
          item.id === id && item.size === finalSize && item.color === finalColor
            ? { ...item, qty: item.qty + quantity }
            : item
        );
      }

      return [...current, { id, qty: quantity, size: finalSize, color: finalColor }];
    });

    setCartBump(count => count + 1);
    showToast("Added to cart!");
  };

  const changeQty = (index, amount) => {
    setCart(current =>
      current
        .map((item, i) => (i === index ? { ...item, qty: item.qty + amount } : item))
        .filter(item => item.qty > 0)
    );
  };

  const removeFromCart = index => {
    setCart(current => current.filter((item, i) => i !== index));
    showToast("Product removed from cart");
  };


  /* Product modal and checkout */

  const openProductModal = id => {
    if (!products.some(item => item.id === id)) return;

    setProductId(id);
    setProductOpenKey(key => key + 1);
    openModal("productModal");
  };

  const openCheckout = () => {
    if (!cart.length) {
      showToast("Your bag is empty");
      return;
    }

    setModals(current => ({ ...current, cartPanel: false, checkoutModal: true }));
  };

  // Add to cart, then go straight to checkout (cart is known to be non-empty).
  const buyNow = (id, quantity, size, color) => {
    addToCart(id, quantity, size, color);

    setModals(current => ({
      ...current,
      productModal: false,
      cartPanel: false,
      checkoutModal: true
    }));
  };

  const placeOrder = () => {
    setCart([]);
    closeModal("checkoutModal");
    showToast("Order placed successfully!");
  };


  /* Auth */

  const login = loggedInUser => {
    localStorage.setItem("lumora_session", loggedInUser.email);
    setUser(loggedInUser);
    navigate("#/home");
    showToast("Welcome back, " + loggedInUser.name.split(" ")[0] + "! 💖");
  };

  const logout = () => {
    localStorage.removeItem("lumora_session");
    setUser(null);
    navigate("#/home");
    showToast("You're logged out. See you soon! 💕");
  };

  const setAuthNotice = notice => {
    authNoticeRef.current = notice;
  };

  const takeAuthNotice = () => {
    const notice = authNoticeRef.current;
    authNoticeRef.current = null;
    return notice;
  };


  const value = {
    cart, wishlist, user,
    search, setSearch, filter, setFilter, maxPrice, setMaxPrice, sort, setSort,
    route, navOpen, setNavOpen, modals, anyModalOpen, productId, productOpenKey,
    toast, cartBump, productsRef,
    showToast, openModal, closeModal, closeAllModals,
    refreshRoute: handleRoute, navigate, goToShopWithSearch,
    toggleWishlist, addToCart, changeQty, removeFromCart,
    openProductModal, openCheckout, buyNow, placeOrder,
    login, logout, setAuthNotice, takeAuthNotice
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
