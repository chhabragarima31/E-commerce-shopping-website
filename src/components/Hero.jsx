import HashLink from "./HashLink";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-sparkles" aria-hidden="true">
        <span className="spark s1">✦</span>
        <span className="spark s2">✧</span>
        <span className="spark s3">✦</span>
        <span className="spark s4">✧</span>
        <span className="spark s5">✦</span>
        <span className="spark s6">✧</span>
      </div>

      <div className="hero-content container">

        <p className="hero-eyebrow">New Season Drop</p>

        <h1 className="hero-title">
          YOUR STYLE.<br />
          YOUR MOMENT.
        </h1>

        <p className="hero-sub">
          Curated fits for the girl who never blends in.
          Fresh drops weekly, made to be seen.
        </p>

        <HashLink href="#/shop" className="btn btn-primary shop-now">
          SHOP NOW
        </HashLink>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
          alt="Fashion model in pink outfit"
        />
      </div>

    </section>
  );
}
