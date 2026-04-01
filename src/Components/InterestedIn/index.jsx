import Picture from '../../elements/Picture';

export default function InterestedIn() {
  return (
    <section className="interested-in">
      <div className="container">
        <div className="interested-in__wrap">
          <div className="interested-in__content">
            <h2 className="interested-in__title">Interested in Base39?</h2>
            <p className="interested-in__text">Get in touch to learn more about our spaces, services, and opportunities
              and discover how you can become part of the Base39 ecosystem.</p>
            <button
              className="interested-in__button"
              type="button"
              aria-label="Get in Touch"
            >
              Get in Touch
            </button>
          </div>
          <div className="interested-in__picture">
            <Picture
              folderName = 'interested-in'
              fileName = 'interested-in'
              alt = 'interested in picture'
              resolution = 'jpg'
              width = '703'
              height = '703'
            />
          </div>
        </div>
      </div>
  </section>
);
}