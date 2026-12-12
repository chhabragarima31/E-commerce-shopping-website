import { useEffect, useState } from "react";
import { products } from "../data/products";
import { SHOP_ROUTES, useApp } from "../context/AppContext";
import { discountPercent } from "../utils/helpers";
import ProductCard from "./ProductCard";

function getFilteredProducts(filter, search, maxPrice, sort) {
  let filtered = [...products];

  if (filter === "new") {
    filtered = filtered.filter(product => product.badges.includes("new"));
  } else if (filter === "sale") {
    filtered = filtered.filter(product => discountPercent(product) >= 30);
  } else if (filter !== "all") {
    filtered = filtered.filter(
      product => product.category === filter || product.tag === filter
    );
  }

  if (search.trim()) {
    const term = search.toLowerCase().trim();

    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  }

  filtered = filtered.filter(product => product.price <= maxPrice);

  if (sort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

export default function ProductGrid() {
  const {
    route, search, setSearch, filter, setFilter, maxPrice, setMaxPrice,
    sort, setSort, navigate, productsRef
  } = useApp();

  const config = SHOP_ROUTES[route.name];
  const { param } = route;

  const [shown, setShown] = useState(() =>
    getFilteredProducts(filter, search, maxPrice, sort)
  );
  const [fading, setFading] = useState(false);

  // Small fade, then show the new results (same 180ms as the original).
  useEffect(() => {
    setFading(true);

    const timer = setTimeout(() => {
      setShown(getFilteredProducts(filter, search, maxPrice, sort));
      setFading(false);
    }, 180);

    return () => clearTimeout(timer);
  }, [filter, search, maxPrice, sort, route.tick]);

  const resetFilters = () => {
    setSearch("");
    navigate("#/shop");
  };

  return (
    <section className="products-section" id="products" ref={productsRef}>
      <div className="container">

        <h2 className="section-title" id="shopTitle">{param || config.title}</h2>

        <p className="shop-sub" id="shopSub">
          {param ? "Browse all " + param.toLowerCase() : config.sub}
        </p>


        <div className="filters-bar">

          <div className="filter-group">

            <label htmlFor="categoryFilter">Category</label>

            <select
              id="categoryFilter"
              value={["all", "new", "sale"].includes(filter) ? "all" : filter}
              onChange={event => setFilter(event.target.value)}
            >
              <option value="all">All</option>
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Kids">Kids</option>
              <option value="Dresses">Dresses</option>
              <option value="Tops">Tops</option>
              <option value="Jeans">Jeans</option>
              <option value="Co-ords">Co-ords</option>
              <option value="Accessories">Accessories</option>
            </select>

          </div>


          <div className="filter-group">

            <label htmlFor="priceFilter">
              Max Price: ₹<span id="priceValue">{maxPrice}</span>
            </label>

            <input
              type="range"
              id="priceFilter"
              min="300"
              max="3000"
              step="100"
              value={maxPrice}
              onChange={event => setMaxPrice(Number(event.target.value))}
            />

          </div>


          <div className="filter-group">

            <label htmlFor="sortSelect">Sort By</label>

            <select
              id="sortSelect"
              value={sort}
              onChange={event => setSort(event.target.value)}
            >
              <option value="default">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

          </div>


          <button className="btn btn-outline" id="resetFilters" onClick={resetFilters}>
            Show All
          </button>

        </div>


        <p className="results-count" id="resultsCount">
          {`${shown.length} product${shown.length !== 1 ? "s" : ""} found`}
        </p>

        <div className={"product-grid" + (fading ? " loading-fade" : "")} id="productGrid">
          {shown.length ? (
            shown.map(product => <ProductCard key={product.id} product={product} />)
          ) : (
            <p className="empty-msg">No products match your filters.</p>
          )}
        </div>

      </div>
    </section>
  );
}
