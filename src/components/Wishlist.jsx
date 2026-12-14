import { products } from "../data/products";
import { useApp } from "../context/AppContext";
import { formatPrice } from "../utils/helpers";

export default function Wishlist() {
  const { wishlist, modals, closeModal, toggleWishlist, addToCart } = useApp();

  const items = wishlist
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);

  return (
    <div
      className={"modal wishlist-panel" + (modals.wishlistPanel ? " show" : "")}
      id="wishlistPanel"
    >

      <div className="cart-header">

        <h3>
          Wishlist (<span id="wishlistPanelCount">{items.length}</span>)
        </h3>

        <button className="modal-close" onClick={() => closeModal("wishlistPanel")}>
          ✕
        </button>

      </div>

      <div className="wishlist-items" id="wishlistItems">
        {!items.length ? (
          <p className="empty-msg">
            Your wishlist is empty.
            Tap the ♡ on any product to save it here.
          </p>
        ) : (
          items.map(product => (
            <div className="wishlist-item" key={product.id}>

              <img src={product.img} alt={product.name} />

              <div className="ci-details">

                <span className="ci-name">{product.name}</span>

                <span className="ci-price">{formatPrice(product.price)}</span>

                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => addToCart(product.id, 1)}
                >
                  ADD TO CART
                </button>

              </div>

              <button className="ci-remove" onClick={() => toggleWishlist(product.id)}>
                ✕
              </button>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
