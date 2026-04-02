import Picture from "../../elements/Picture/index.jsx";

export default function PrivateBases() {
  return (
    <section className="private-bases">
      <div className="container">
        <div className="private-bases__wrap">
          <div className="private-bases__content">
            <header className="tab">
              <span className="tab__text">/ Private Bases</span>
            </header>
            <h2 className="private-bases__title">A Place to Build and Grow Your Base</h2>
            <p className="private-bases__text">
              Private bases at Base39 are designed for teams and businesses seeking focus, flexibility, and connection.
              Work independently — while remaining part of a larger creative ecosystem.
            </p>
            <button
              className="button button--private-bases"
              type="button"
              aria-label="Learn more"
            >
              Learn more
            </button>
          </div>
          <div className="private-bases__picture">
            <Picture
              folderName='private-bases'
              fileName='private-bases'
              alt='private bases picture'
              width='885'
              height='760'
            />
          </div>
        </div>
      </div>
    </section>
  )
}