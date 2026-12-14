import { useApp } from "../context/AppContext";
import HashLink from "./HashLink";

export function Newsletter() {
  const { showToast } = useApp();

  const onSubmit = event => {
    event.preventDefault();

    showToast("Subscribed! Check your inbox for your code ✨");

    event.currentTarget.reset();
  };

  return (
    <section className="newsletter">

      <div className="container newsletter-inner">

        <h2>Join the Lumora Club</h2>

        <p>Get 10% off your first order + early access to drops.</p>

        <form id="newsletterForm" onSubmit={onSubmit}>

          <input
            type="email"
            id="newsletterEmail"
            placeholder="Enter your email"
            required
          />

          <button type="submit" className="btn btn-primary">
            SUBSCRIBE
          </button>

        </form>

      </div>

    </section>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="container footer-grid">

        <div>

          <h3 className="logo">LUM<span>O</span>RA</h3>

          <p>
            Fashion that feels like you. Designed for the bold,
            the soft, and everything between.
          </p>

        </div>


        <div>

          <h4>Shop</h4>

          <HashLink href="#/women">Women</HashLink>
          <HashLink href="#/men">Men</HashLink>
          <HashLink href="#/kids">Kids</HashLink>
          <HashLink href="#/sale">Sale</HashLink>

        </div>


        <div>

          <h4>Help</h4>

          <HashLink href="#">Track Order</HashLink>
          <HashLink href="#">Returns</HashLink>
          <HashLink href="#">Shipping Info</HashLink>
          <HashLink href="#">Contact Us</HashLink>

        </div>


        <div>

          <h4>Follow</h4>

          <HashLink href="#">Instagram</HashLink>
          <HashLink href="#">TikTok</HashLink>
          <HashLink href="#">Pinterest</HashLink>

        </div>

      </div>


      <p className="footer-bottom">
        © 2026 LUMORA. All rights reserved.
      </p>

    </footer>
  );
}
