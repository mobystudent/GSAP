import Picture from "../../elements/Picture/index.jsx";

export default function Info({
  title = '',
  subtitle = '',
  text = ''
}) {
  return (
    <section className="info">
      <div className="container">
        <div className="info__wrap">
          <div className="info__content">
            <div className="info__hgroup">
              <h2 className="info__title">{ title }</h2>
              { subtitle && <span className="info__subtitle">{subtitle}</span> }
            </div>
            <p className="info__text">{ text }</p>
            <button
              className="button button--info"
              type="button"
              aria-label="Learn more"
            >
              Learn more
            </button>
          </div>
          <div className="info__picture">
            <Picture
              folderName='info'
              fileName='info'
              resolution='jpg'
              alt='info picture'
              width='945'
              height='600'
            />
          </div>
        </div>
      </div>
    </section>
  )
}