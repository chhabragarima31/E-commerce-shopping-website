import { products, reviews } from "../data/products";
import Hero from "./Hero";
import Categories from "./Categories";
import ProductStrip from "./ProductStrip";
import HashLink from "./HashLink";

function SaleBanner() {
  return (
    <section className="sale-banner" id="sale">

      <div className="container sale-banner-inner">
        <div>

          <p className="hero-eyebrow light">Limited Time</p>

          <h2>UP TO 50% OFF</h2>

          <p>Grab your favorites before they're gone ✨</p>

          <HashLink href="#/sale" className="btn btn-light">
            SHOP THE SALE
          </HashLink>

        </div>
      </div>

    </section>
  );
}

function Reviews() {
  return (
    <section className="reviews">
      <div className="container">

        <h2 className="section-title">Loved By Our Customers</h2>

        <div className="review-grid" id="reviewGrid">
          {reviews.map(review => (
            <div className="review-card" key={review.name}>

              <div className="review-stars">
                {"★".repeat(review.stars)} {"☆".repeat(5 - review.stars)}
              </div>

              <p>{`"${review.text}"`}</p>

              <p className="review-name">— {review.name}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function InstaGallery() {
  return (
    <section className="insta-gallery">
      <div className="container">

        <h2 className="section-title">@lumora.style</h2>

        <div className="insta-grid" id="instaGrid">
          {products.slice(0, 6).map(product => (
            <img
              key={product.id}
              src={product.img}
              alt="Lumora style gallery"
              loading="lazy"
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductStrip id="trending" title="Trending Now" badge="trending" />
      <ProductStrip id="newArrivals" title="New Arrivals" badge="new" alt />
      <ProductStrip id="bestSellers" title="Best Sellers" badge="bestseller" />
      <SaleBanner />
      <Reviews />
      <InstaGallery />
    </>
  );
}
