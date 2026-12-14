import { products } from "../data/products";
import ProductCard from "./ProductCard";

/* Horizontal product row: Trending, New Arrivals, Best Sellers */
export default function ProductStrip({ id, title, badge, alt }) {
  return (
    <section className={"strip" + (alt ? " alt" : "")} id={id}>
      <div className="container">

        <h2 className="section-title">{title}</h2>

        <div className="product-scroll" id={id + "Scroll"}>
          {products
            .filter(product => product.badges.includes(badge))
            .map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>

      </div>
    </section>
  );
}
