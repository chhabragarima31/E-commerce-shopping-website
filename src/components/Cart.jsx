import { products } from "../data/products";
import { useApp } from "../context/AppContext";
import { cartTotals, formatPrice } from "../utils/helpers";

export default function Cart() {
  const { cart, modals, closeModal, changeQty, removeFromCart, openCheckout } = useApp();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const { subtotal, discount, delivery, total } = cartTotals(cart);

  return (
    <div className={"modal cart-panel" + (modals.cartPanel ? " show" : "")} id="cartPanel">

      <div className="cart-header">

        <h3>
          Your Bag (<span id="cartPanelCount">{totalItems}</span>)
        </h3>

        <button className="modal-close" onClick={() => closeModal("cartPanel")}>
          ✕
        </button>

      </div>

      <div className="cart-items" id="cartItems">
        {!cart.length ? (
          <p className="empty-msg">
            Your bag is empty.
            Let's find something you'll love ✨
          </p>
        ) : (
          cart.map((item, index) => {
            const product = products.find(p => p.id === item.id);

            if (!product) return null;

            return (
              <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>

                <img src={product.img} alt={product.name} />

                <div className="ci-details">

                  <span className="ci-name">{product.name}</span>

                  <span className="ci-meta">
                    Size: {item.size}
                    {" \u00a0•\u00a0 "}
                    <span
                      style={{
                        display: "inline-block",
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: item.color,
                        verticalAlign: "middle"
                      }}
                    ></span>
                  </span>

                  <span className="ci-price">{formatPrice(product.price * item.qty)}</span>

                  <div className="ci-qty">
                    <button onClick={() => changeQty(index, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(index, 1)}>+</button>
                  </div>

                </div>

                <button className="ci-remove" onClick={() => removeFromCart(index)}>
                  ✕
                </button>

              </div>
            );
          })
        )}
      </div>

      <div className="cart-summary" id="cartSummary">
        {cart.length > 0 && (
          <>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal + discount)}</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>−{formatPrice(discount)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>{delivery ? formatPrice(delivery) : "FREE"}</span>
            </div>

            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <button
              className="btn btn-primary btn-full"
              id="proceedCheckout"
              onClick={() => openCheckout()}
            >
              PROCEED TO CHECKOUT
            </button>
          </>
        )}
      </div>

    </div>
  );
}
