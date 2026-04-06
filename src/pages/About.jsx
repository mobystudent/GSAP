import { NavLink } from 'react-router-dom'
import Header from "../components/Header";
import Hero from "../components/Hero";
import FourBlocks from "../components/FourBlocks";
import InterestedIn from "../components/InterestedIn";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="app">
      <Header />
      {/*<header className="header">*/}
      {/*  <div className="header__container">*/}
      {/*    <nav className="header__nav nav" aria-label="Primary">*/}
      {/*      <ul className="nav__list">*/}
      {/*        <li className="nav__item">*/}
      {/*          <NavLink*/}
      {/*            to="/"*/}
      {/*            end*/}
      {/*            className={({ isActive }) =>*/}
      {/*              `nav__link ${isActive ? 'nav__link--active' : ''}`.trim()*/}
      {/*            }*/}
      {/*          >*/}
      {/*            Home*/}
      {/*          </NavLink>*/}
      {/*        </li>*/}
      {/*        <li className="nav__item">*/}
      {/*          <a className="nav__link" href="#">*/}
      {/*            Projects*/}
      {/*          </a>*/}
      {/*        </li>*/}
      {/*        <li className="nav__item">*/}
      {/*          <NavLink*/}
      {/*            to="/about"*/}
      {/*            className={({ isActive }) =>*/}
      {/*              `nav__link ${isActive ? 'nav__link--active' : ''}`.trim()*/}
      {/*            }*/}
      {/*          >*/}
      {/*            About*/}
      {/*          </NavLink>*/}
      {/*        </li>*/}
      {/*        <li className="nav__item">*/}
      {/*          <a className="nav__link" href="#">*/}
      {/*            Contact*/}
      {/*          </a>*/}
      {/*        </li>*/}
      {/*      </ul>*/}
      {/*    </nav>*/}
      {/*  </div>*/}
      {/*</header>*/}
      <main className="main">
        <Hero />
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
        <FourBlocks />
        <InterestedIn />
      </main>
      <Footer />
    </div>
  )
}

