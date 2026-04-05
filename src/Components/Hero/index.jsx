export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__wrapper">
          <div className="hero__hgroup">
            <h1 className="hero__title">A Creative Ecosystem for Collaboration and Growth</h1>
            <p className="hero__text">
              Base39 connects creators, innovators, and businesses in a shared environment designed to support ideas,
              collaboration, and real-world outcomes.
            </p>
          </div>
          <div className="hero__buttons">
            <button
              className="button button--hero-1"
              type="button"
              aria-label="Explore the Spaces"
            >
              Explore the Spaces
            </button>
            <button
              className="button button--hero-2"
              type="button"
              aria-label="Get Involved"
            >
              Get Involved
            </button>
          </div>
          <div className="line line--dark">
            <span className="line__text line__text--dark">More than a workspace —</span>
            <span className="line__text line__text--dark">a place where ideas slow down, connect</span>
          </div>
        </div>
      </div>
    </section>
  )
}