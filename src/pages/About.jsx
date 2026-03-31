import { NavLink } from 'react-router-dom'

export default function About() {
  return (
    <div className="page">
      <header className="header">
        <div className="header__container">
          <a className="header__logo" href="#" aria-label="Architect Studio home">
            BASIL
          </a>
          <nav className="header__nav nav" aria-label="Primary">
            <ul className="nav__list">
              <li className="nav__item">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav__link ${isActive ? 'nav__link--active' : ''}`.trim()
                  }
                >
                  Home
                </NavLink>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#">
                  Projects
                </a>
              </li>
              <li className="nav__item">
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `nav__link ${isActive ? 'nav__link--active' : ''}`.trim()
                  }
                >
                  About
                </NavLink>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <button className="header__menu-button" type="button" aria-label="Open menu">
            Menu
          </button>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="container">
            <div className="hero__content">
              <p className="hero__eyebrow">About Architect Studio</p>
              <h1 className="hero__title">Design with intention, built for life</h1>
              <p className="hero__description">
                We combine careful research with bold spatial decisions to create places
                that feel coherent, functional, and distinctly human.
              </p>
              <a className="hero__cta" href="#">
                Our approach
              </a>
            </div>
            <div className="hero__media">
              <picture>
                <source srcSet="/images/interior-placeholder.svg" type="image/svg+xml" />
                <img
                  className="hero__image"
                  src="/images/interior-placeholder.svg"
                  alt="Architectural corridor with natural light"
                />
              </picture>
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="container">
            <p className="intro__label">Studio</p>
            <h2 className="intro__title">Design of Form, Function and Distinction</h2>
            <p className="intro__text">
              From the first sketch to the last detail, our process balances aesthetics,
              comfort, and identity—so every space performs as beautifully as it looks.
            </p>
          </div>
        </section>

        <section className="benefits">
          <div className="benefits__container">
            <h2 className="benefits__title">A collaborative, iterative workflow</h2>
            <ul className="benefits__list">
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Listen</h3>
                <p className="benefit-card__text">We start with your goals and real constraints.</p>
              </li>
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Prototype</h3>
                <p className="benefit-card__text">We test layouts and material palettes early.</p>
              </li>
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Deliver</h3>
                <p className="benefit-card__text">We refine details and support implementation.</p>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__container">
          <div className="footer__brand">
            <a className="footer__logo" href="#">
              BASIL
            </a>
            <p className="footer__text">Architecture and interior design studio.</p>
          </div>
          <nav className="footer__nav footer-nav" aria-label="Footer links">
            <ul className="footer__list">
              <li className="footer__item">
                <a className="footer__link" href="#">
                  Work
                </a>
              </li>
              <li className="footer__item">
                <a className="footer__link" href="#">
                  Studio
                </a>
              </li>
              <li className="footer__item">
                <a className="footer__link" href="#">
                  Journal
                </a>
              </li>
              <li className="footer__item">
                <a className="footer__link" href="#">
                  Contacts
                </a>
              </li>
            </ul>
          </nav>
          <address className="footer__contacts">
            <a className="footer__contact" href="mailto:hello@basil.studio">
              hello@basil.studio
            </a>
            <a className="footer__contact" href="tel:15552048245">
              +1 (555) 204-8245
            </a>
          </address>
        </div>
      </footer>
    </div>
  )
}

