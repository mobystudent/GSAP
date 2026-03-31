import { NavLink } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <header className="header">
        <div className="header__container">
          <a className="header__logo" href="#" aria-label="Architect Studio home">
            <picture>
              <source
                srcSet="../assets/images/logo/logo@2x.webp 2x,
                        ../assets/images/logo/logo.webp 1x"
                type="image/webp"
              />
              <img
                src="../assets/images/logo/logo.png"
                alt="Architect Studio logo"
                width="135"
                height="24"
                loading="eager"
                decoding="async"
              />
            </picture>
          </a>
          <nav className="header__nav nav" aria-label="Primary">
            <ul className="nav__list">
              <li className="nav__item">
                <a className="nav__link nav__link--active" href="#">Home</a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="/about">About</a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#">Bases</a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#">Services</a>
              </li>
              <li className="nav__item">
                <a className="nav__link" href="#">Blog</a>
              </li>
            </ul>
          </nav>
          <a className="nav__link" href="#">Contact</a>
          <button className="header__menu-button" type="button" aria-label="Open menu">Menu</button>
        </div>
      </header>
      <main className="main">
        <section className="hero">
          <div className="container">
            <div className="hero__content">
              <p className="hero__eyebrow">Creative Architecture Agency</p>
              <h1 className="hero__title">A Creative Ecosystem for Collaboration and Growth</h1>
              <p className="hero__description">
                We design meaningful interiors and public spaces where ideas, aesthetics, and
                function work together.
              </p>
              <a className="hero__cta" href="#">Explore Projects</a>
            </div>
            <div className="hero__media">
              <img
                  className="hero__image"
                  src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1400&q=80"
                  alt="Modern architectural interior with warm natural materials"
              />
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="container">
            <p className="intro__label">About</p>
            <h2 className="intro__title">Design of Form, Function and Distinction</h2>
            <p className="intro__text">
              Our studio develops architectural concepts from the first sketch to final
              implementation, balancing context, comfort, and identity.
            </p>
          </div>
        </section>

        <section className="services">
          <div className="container">
            <ul className="services__list">
              <li className="services__item service-card">
                <div className="service-card__media">
                  <img
                      className="service-card__image"
                      src="https://images.unsplash.com/photo-1618221710640-9d6d7b7ec7f9?auto=format&fit=crop&w=1200&q=80"
                      alt="Cozy living room interior"
                  />
                </div>
                <div className="service-card__content">
                  <h3 className="service-card__title">Basel</h3>
                  <p className="service-card__description">Residential interiors with precise material palettes and calm
                    spatial rhythm.</p>
                  <a className="service-card__link" href="#">View project</a>
                </div>
              </li>
              <li className="services__item service-card">
                <div className="service-card__media">
                  <img
                      className="service-card__image"
                      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                      alt="Laboratory style clean workspace"
                  />
                </div>
                <div className="service-card__content">
                  <h3 className="service-card__title">AV Lab</h3>
                  <p className="service-card__description">
                    Advanced work environments designed for collaboration and experimentation.
                  </p>
                  <a className="service-card__link" href="#">View project</a>
                </div>
              </li>
              <li className="services__item service-card">
                <div className="service-card__media">
                  <img
                      className="service-card__image"
                      src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
                      alt="Minimalist technology office interior"
                  />
                </div>
                <div className="service-card__content">
                  <h3 className="service-card__title">Electric Lab</h3>
                  <p className="service-card__description">
                    Flexible architecture for technical teams and high-performance workflows.
                  </p>
                  <a className="service-card__link" href="#">View project</a>
                </div>
              </li>
              <li className="services__item service-card">
                <div className="service-card__media">
                  <img
                      className="service-card__image"
                      src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80"
                      alt="Contemporary gallery exhibition hall"
                  />
                </div>
                <div className="service-card__content">
                  <h3 className="service-card__title">Art Center</h3>
                  <p className="service-card__description">
                    Cultural spaces that support events, exhibitions, and educational programs.
                  </p>
                  <a className="service-card__link" href="#">View project</a>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="highlight">
          <div className="highlight__container">
            <div className="highlight__media">
              <img
                  className="highlight__image"
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80"
                  alt="Warm interior with circular architectural opening"
              />
            </div>
          </div>
        </section>

        <section className="showcase">
          <div className="showcase__container">
            <article className="showcase__card showcase__card--large">
              <img
                  className="showcase__image"
                  src="https://images.unsplash.com/photo-1521783988139-89397d761dce?auto=format&fit=crop&w=1400&q=80"
                  alt="Open plan office with modern furniture"
              />
              <div className="showcase__content">
                <p className="showcase__meta">Open Space Workspace</p>
                <h2 className="showcase__title">A Place to Build Any Idea You Need</h2>
                <a className="showcase__link" href="#">Read story</a>
              </div>
            </article>
            <article className="showcase__card showcase__card--small">
              <img
                  className="showcase__image"
                  src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80"
                  alt="Architectural model on a table"
              />
              <div className="showcase__content">
                <p className="showcase__meta">Concept Development</p>
                <h3 className="showcase__title">From Sketch to Space</h3>
                <a className="showcase__link" href="#">Learn more</a>
              </div>
            </article>
          </div>
        </section>

        <section className="benefits">
          <div className="benefits__container">
            <h2 className="benefits__title">Human-Centered Architecture Process</h2>
            <ul className="benefits__list">
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Research</h3>
                <p className="benefit-card__text">We analyze context, goals, and user behavior.</p>
              </li>
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Design</h3>
                <p className="benefit-card__text">We shape systems, aesthetics, and experience.</p>
              </li>
              <li className="benefits__item benefit-card">
                <h3 className="benefit-card__title">Delivery</h3>
                <p className="benefit-card__text">We supervise implementation and final details.</p>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer__container">
          <div className="footer__brand">
            <a className="footer__logo" href="#">BASIL</a>
            <p className="footer__text">Architecture and interior design studio.</p>
          </div>
          <nav className="footer__nav footer-nav" aria-label="Footer links">
            <ul className="footer__list">
              <li className="footer__item">
                <a className="footer__link" href="#">Work</a>
              </li>
              <li className="footer__item">
                <a className="footer__link" href="#">Studio</a>
              </li>
              <li className="footer__item">
                <a className="footer__link" href="#">Journal</a>
              </li>
              <li className="footer__item">

              </li>
            </ul>
          </nav>
          <address className="footer__contacts">
            <a className="footer__contact" href="mailto:hello@basil.studio">hello@basil.studio</a>
            <a className="footer__contact" href="tel:15552048245">+1 (555) 204-8245</a>
          </address>
        </div>
      </footer>
    </div>
  )
}

