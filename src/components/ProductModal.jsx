import { useState } from "react";
import { colors, products, sizes } from "../data/products";
import { useApp } from "../context/AppContext";
import { discountPercent, formatPrice, getStars } from "../utils/helpers";

function ProductModalBody({ product }) {
  const { addToCart, buyNow } = useApp();

  const [size, setSize] = useState("M");
  const [color, setColor] = useState(colors[0]);
  const [qty, setQty] = useState(1);

  return (
    <>
      <div className="pm-image">
        <img src={product.img} alt={product.name} />
      </div>

      <div className="pm-details">

        <span className="product-cat">{product.category}</span>

        <h2>{product.name}</h2>

        <span className="product-rating">{getStars(product.rating)}</span>

        <div className="pm-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          <span className="price-original">{formatPrice(product.original)}</span>
          <span className="discount-tag" style={{ position: "static" }}>
            {discountPercent(product)}% OFF
          </span>
        </div>

        <p className="pm-desc">{product.desc}</p>


        <span className="pm-section-label">Size</span>

        <div className="size-options" id="sizeOptions">
          {sizes.map(item => (
            <button
              key={item}
              className={"size-opt" + (item === size ? " selected" : "")}
              onClick={() => setSize(item)}
            >
              {item}
            </button>
          ))}
        </div>


        <span className="pm-section-label">Color</span>

        <div className="color-options" id="colorOptions">
          {colors.map(item => (
            <button
              key={item}
              className={"color-opt" + (item === color ? " selected" : "")}
              style={{
                background: item,
                ...(item === "#ffffff" ? { boxShadow: "inset 0 0 0 1px #eee" } : {})
              }}
              onClick={() => setColor(item)}
            ></button>
          ))}
        </div>


        <span className="pm-section-label">Quantity</span>

        <div className="qty-selector">
          <button id="pmQtyDec" onClick={() => setQty(value => (value > 1 ? value - 1 : value))}>−</button>
          <span id="pmQtyValue">{qty}</span>
          <button id="pmQtyInc" onClick={() => setQty(value => value + 1)}>+</button>
        </div>


        <div className="pm-actions">

          <button
            className="btn btn-outline"
            id="pmAddCart"
            onClick={() => addToCart(product.id, qty, size, color)}
          >
            ADD TO CART
          </button>

          <button
            className="btn btn-primary"
            id="pmBuyNow"
            onClick={() => buyNow(product.id, qty, size, color)}
          >
            BUY NOW
          </button>

        </div>

      </div>
    </>
  );
}

export default function ProductModal() {
  const { modals, closeModal, productId, productOpenKey } = useApp();

  const product = products.find(item => item.id === productId);

  return (
    <div
      className={"modal product-modal" + (modals.productModal ? " show" : "")}
      id="productModal"
    >
      <button className="modal-close" onClick={() => closeModal("productModal")}>
        ✕
      </button>

      <div className="product-modal-body" id="productModalBody">
        {/* key resets size / colour / quantity every time the modal is opened */}
        {product && <ProductModalBody key={productOpenKey} product={product} />}
      </div>
    </div>
  );
}
