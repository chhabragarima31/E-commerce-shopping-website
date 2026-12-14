import { useRef } from "react";
import { useApp } from "../context/AppContext";
import { cartTotals, formatPrice } from "../utils/helpers";

export default function Checkout() {
  const { cart, modals, closeModal, placeOrder } = useApp();

  // The summary is captured while the modal is open, so it does not flash empty
  // while the modal fades out after an order is placed.
  const summary = useRef(null);

  if (modals.checkoutModal) {
    summary.current = {
      ...cartTotals(cart),
      itemCount: cart.reduce((sum, item) => sum + item.qty, 0)
    };
  }

  const onSubmit = event => {
    event.preventDefault();
    placeOrder();
    event.currentTarget.reset();
  };

  const s = summary.current;

  return (
    <div
      className={"modal checkout-modal" + (modals.checkoutModal ? " show" : "")}
      id="checkoutModal"
    >

      <button className="modal-close" onClick={() => closeModal("checkoutModal")}>
        ✕
      </button>

      <div className="checkout-body">

        <h2>Checkout</h2>

        <form id="checkoutForm" onSubmit={onSubmit}>

          <div className="checkout-grid">

            <div className="checkout-fields">

              <input type="text" id="ckName" placeholder="Full Name" required />

              <input type="email" id="ckEmail" placeholder="Email" required />

              <input
                type="tel"
                id="ckPhone"
                placeholder="Phone Number"
                required
                pattern="[0-9]{10}"
              />

              <input type="text" id="ckAddress" placeholder="Address" required />


              <div className="field-row">
                <input type="text" id="ckCity" placeholder="City" required />
                <input type="text" id="ckState" placeholder="State" required />
              </div>


              <input
                type="text"
                id="ckPincode"
                placeholder="Pincode"
                required
                pattern="[0-9]{6}"
              />


              <p className="pay-label">Payment Method</p>

              <div className="pay-options">

                <label>
                  <input type="radio" name="payment" value="COD" defaultChecked />
                  Cash on Delivery
                </label>

                <label>
                  <input type="radio" name="payment" value="UPI" />
                  UPI
                </label>

                <label>
                  <input type="radio" name="payment" value="Card" />
                  Card
                </label>

              </div>

            </div>


            <div className="checkout-order-summary">

              <h4>Order Summary</h4>

              <div id="checkoutSummary">
                {s && (
                  <>
                    <div className="summary-row">
                      <span>Items ({s.itemCount})</span>
                      <span>{formatPrice(s.subtotal + s.discount)}</span>
                    </div>

                    <div className="summary-row">
                      <span>Discount</span>
                      <span>−{formatPrice(s.discount)}</span>
                    </div>

                    <div className="summary-row">
                      <span>Delivery</span>
                      <span>{s.delivery ? formatPrice(s.delivery) : "FREE"}</span>
                    </div>

                    <div className="summary-row total">
                      <span>Total</span>
                      <span>{formatPrice(s.total)}</span>
                    </div>
                  </>
                )}
              </div>

              <button type="submit" className="btn btn-primary place-order-btn">
                PLACE ORDER
              </button>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}
