import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { discountPercent, formatPrice, getStars } from "../utils/helpers";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, buyNow, openProductModal } = useApp();

  const [pop, setPop] = useState(false);
  const popTimer = useRef(null);

  useEffect(() => () => clearTimeout(popTimer.current), []);

  const isWished = wishlist.includes(product.id);

  const onHeart = event => {
    event.stopPropagation();

    toggleWishlist(product.id);

    setPop(true);
    clearTimeout(popTimer.current);
    popTimer.current = setTimeout(() => setPop(false), 400);
  };

  const open = () => openProductModal(product.id);

  return (
    <div className="product-card" data-id={product.id}>

      <div className="product-img-wrap" onClick={open}>

        <span className="discount-tag">
          {discountPercent(product)}% OFF
        </span>

        <button
          className={"wishlist-heart" + (isWished ? " active" : "") + (pop ? " pop" : "")}
          onClick={onHeart}
        >
          {isWished ? "\u2665\uFE0F" : "\u2661"}
        </button>

        <img src={product.img} alt={product.name} loading="lazy" />

      </div>

      <div className="product-info">

        <span className="product-cat">{product.category}</span>

        <span className="product-name" onClick={open}>{product.name}</span>

        <span className="product-rating">{getStars(product.rating)}</span>

        <div className="product-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          <span className="price-original">{formatPrice(product.original)}</span>
        </div>

        <div className="product-actions">

          <button
            className="btn btn-outline"
            onClick={event => {
              event.stopPropagation();
              addToCart(product.id, 1);
            }}
          >
            ADD TO CART
          </button>

          <button
            className="btn btn-primary"
            onClick={event => {
              event.stopPropagation();
              buyNow(product.id, 1);
            }}
          >
            BUY NOW
          </button>

        </div>

      </div>

    </div>
  );
}
