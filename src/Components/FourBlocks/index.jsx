import { services } from '../../data';

export default function Services() {
  const servicesList = services.map((item) => {
    const {
      title = '',
      icon = '',
      width = 0,
      height = 0,
      text = ''
    } = item;
    return (
      <li key={title} className="services__item">
        <header className="services__item-header">
          <img
            className="services__item-icon"
            src={icon}
            alt={title}
            width={width}
            height={height}
            loading="eager"
            decoding="async"
          />
          <h3 className="services__item-title">{title}</h3>
        </header>
        <p className="services__text">{text}</p>
      </li>
    );
  });

  return (
    <section className="services">
      <div className="container">
        <header className="tab tab--services">
          <span className="tab__text">/ Private Bases</span>
        </header>
        <div className="services__info">
          <h2 className="services__title">License Packages</h2>
          <p className="services__small-text">Early-stage teams and founders building creative-driven products,
            services, and platforms.</p>
        </div>
        <ul className="services__list">
          {servicesList}
          <li className="services__item services__item--dark">
            <header className="services__item-header">
              <h3 className="services__item-title services__item-title--dark">Not sure which license is right for
                you?</h3>
            </header>
            <button
              className="services__button"
              type="button"
              aria-label="Get License Details"
            >
              Get License Details
            </button>
          </li>
        </ul>
      </div>
    </section>
  )
}