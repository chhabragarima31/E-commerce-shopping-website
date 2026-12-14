import { categoryImages } from "../data/products";
import { useApp } from "../context/AppContext";

export default function Categories() {
  const { navigate } = useApp();

  const goTo = category => {
    navigate(
      ["Women", "Men", "Kids"].includes(category)
        ? "#/" + category.toLowerCase()
        : "#/shop/" + encodeURIComponent(category)
    );
  };

  return (
    <section className="categories" id="categories">
      <div className="container">

        <h2 className="section-title">Shop by Category</h2>

        <div className="category-grid" id="categoryGrid">
          {Object.keys(categoryImages).map(category => (
            <div
              className="category-card"
              key={category}
              onClick={() => goTo(category)}
            >
              <img src={categoryImages[category]} alt={category} />
              <span>{category}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
