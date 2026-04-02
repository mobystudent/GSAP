import Header from "../components/Header";
import Workspace from "../components/PrivateBases";
import PrivateBases from "../components/PrivateBases";
import Services from "../components/Services";
import InterestedIn from "../components/InterestedIn";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="app">
      <Header />
      <main className="main">
      {/*  <section className="hero">*/}
      {/*    <div className="container">*/}
      {/*      <div className="hero__content">*/}
      {/*        <p className="hero__eyebrow">Creative Architecture Agency</p>*/}
      {/*        <h1 className="hero__title">A Creative Ecosystem for Collaboration and Growth</h1>*/}
      {/*        <p className="hero__description">*/}
      {/*          We design meaningful interiors and public spaces where ideas, aesthetics, and*/}
      {/*          function work together.*/}
      {/*        </p>*/}
      {/*        <a className="hero__cta" href="#">Explore Projects</a>*/}
      {/*      </div>*/}
      {/*      <div className="hero__media">*/}
      {/*        <picture>*/}
      {/*          <source*/}
      {/*            srcSet="/images/interior-placeholder.svg 2x, /images/interior-placeholder.svg 1x"*/}
      {/*            type="image/svg+xml"*/}
      {/*          />*/}
      {/*          <img*/}
      {/*            className="hero__image"*/}
      {/*            src="/images/interior-placeholder.svg"*/}
      {/*            alt="Modern architectural interior with warm natural materials"*/}
      {/*          />*/}
      {/*        </picture>*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  </section>*/}

      {/*  <section className="intro">*/}
      {/*    <div className="container">*/}
      {/*      <p className="intro__label">About</p>*/}
      {/*      <h2 className="intro__title">Design of Form, Function and Distinction</h2>*/}
      {/*      <p className="intro__text">*/}
      {/*        Our studio develops architectural concepts from the first sketch to final*/}
      {/*        implementation, balancing context, comfort, and identity.*/}
      {/*      </p>*/}
      {/*    </div>*/}
      {/*  </section>*/}

      {/*  <section className="services">*/}
      {/*    <div className="container">*/}
      {/*      <ul className="services__list">*/}
      {/*        <li className="services__item service-card">*/}
      {/*          <div className="service-card__media">*/}
      {/*            <picture>*/}
      {/*              <source*/}
      {/*                srcSet="/images/interior-placeholder.svg 2x, /images/interior-placeholder.svg 1x"*/}
      {/*                type="image/svg+xml"*/}
      {/*              />*/}
      {/*              <img*/}
      {/*                className="service-card__image"*/}
      {/*                src="/images/interior-placeholder.svg"*/}
      {/*                alt="Cozy living room interior"*/}
      {/*              />*/}
      {/*            </picture>*/}
      {/*          </div>*/}
      {/*          <div className="service-card__content">*/}
      {/*            <h3 className="service-card__title">Basel</h3>*/}
      {/*            <p className="service-card__description">Residential interiors with precise material palettes and calm*/}
      {/*              spatial rhythm.</p>*/}
      {/*            <a className="service-card__link" href="#">View project</a>*/}
      {/*          </div>*/}
      {/*        </li>*/}
      {/*        <li className="services__item service-card">*/}
      {/*          <div className="service-card__media">*/}
      {/*            <picture>*/}
      {/*              <source*/}
      {/*                srcSet="/images/interior-placeholder.svg 2x, /images/interior-placeholder.svg 1x"*/}
      {/*                type="image/svg+xml"*/}
      {/*              />*/}
      {/*              <img*/}
      {/*                className="service-card__image"*/}
      {/*                src="/images/interior-placeholder.svg"*/}
      {/*                alt="Laboratory style clean workspace"*/}
      {/*              />*/}
      {/*            </picture>*/}
      {/*          </div>*/}
      {/*          <div className="service-card__content">*/}
      {/*            <h3 className="service-card__title">AV Lab</h3>*/}
      {/*            <p className="service-card__description">*/}
      {/*              Advanced work environments designed for collaboration and experimentation.*/}
      {/*            </p>*/}
      {/*            <a className="service-card__link" href="#">View project</a>*/}
      {/*          </div>*/}
      {/*        </li>*/}
      {/*        <li className="services__item service-card">*/}
      {/*          <div className="service-card__media">*/}
      {/*            <picture>*/}
      {/*              <source*/}
      {/*                srcSet="/images/interior-placeholder.svg 2x, /images/interior-placeholder.svg 1x"*/}
      {/*                type="image/svg+xml"*/}
      {/*              />*/}
      {/*              <img*/}
      {/*                className="service-card__image"*/}
      {/*                src="/images/interior-placeholder.svg"*/}
      {/*                alt="Minimalist technology office interior"*/}
      {/*              />*/}
      {/*            </picture>*/}
      {/*          </div>*/}
      {/*          <div className="service-card__content">*/}
      {/*            <h3 className="service-card__title">Electric Lab</h3>*/}
      {/*            <p className="service-card__description">*/}
      {/*              Flexible architecture for technical teams and high-performance workflows.*/}
      {/*            </p>*/}
      {/*            <a className="service-card__link" href="#">View project</a>*/}
      {/*          </div>*/}
      {/*        </li>*/}
      {/*        <li className="services__item service-card">*/}
      {/*          <div className="service-card__media">*/}
      {/*            <picture>*/}
      {/*              <source*/}
      {/*                srcSet="/images/interior-placeholder.svg 2x, /images/interior-placeholder.svg 1x"*/}
      {/*                type="image/svg+xml"*/}
      {/*              />*/}
      {/*              <img*/}
      {/*                className="service-card__image"*/}
      {/*                src="/images/interior-placeholder.svg"*/}
      {/*                alt="Contemporary gallery exhibition hall"*/}
      {/*              />*/}
      {/*            </picture>*/}
      {/*          </div>*/}
      {/*          <div className="service-card__content">*/}
      {/*            <h3 className="service-card__title">Art Center</h3>*/}
      {/*            <p className="service-card__description">*/}
      {/*              Cultural spaces that support events, exhibitions, and educational programs.*/}
      {/*            </p>*/}
      {/*            <a className="service-card__link" href="#">View project</a>*/}
      {/*          </div>*/}
      {/*        </li>*/}
      {/*      </ul>*/}
      {/*    </div>*/}
      {/*  </section>*/}
        <Workspace />
        <PrivateBases />
        <Services />
        <InterestedIn />
      </main>
      <Footer />
    </div>
  )
}

