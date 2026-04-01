import { useState, useEffect, useRef } from "react";
import { headerPages, contactPage } from '../../data';
import gsap from "gsap";

export default function Header() {
  const [ statusMenu, setStatusMenu ] = useState(false);
  const menuRef = useRef(null);
  const navList = headerPages.map((item) => {
    return (
      <li key={ item.title } className="nav__item">
        <a className="nav__link" href={ item.href }>{ item.title }</a>
      </li>
    );
  });
  const changeMenuStatus = () => {
    setStatusMenu((prev) => !prev);
  }

  useEffect(() => {
    const menu = menuRef.current;

    if (!menu) return;

    if (statusMenu) {
      gsap.fromTo(
        menu,
        { autoAlpha: 0, y: -16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          pointerEvents: "auto"
        }
      );
    } else {
      gsap.to(menu, {
        autoAlpha: 0,
        y: -16,
        duration: 0.25,
        ease: "power2.in",
        pointerEvents: "none"
      });
    }
  }, [statusMenu])

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrap">
          <a className="header__logo" href="/" aria-label="Base/39">
            <picture>
              <source
                srcSet="/images/logo/logo@2x.webp 2x, /images/logo/logo.webp 1x"
                type="image/svg+xml"
              />
              <img
                src="/images/logo/logo.png"
                alt="Base/39 logo"
                width="135"
                height="24"
                loading="eager"
                decoding="async"
              />
            </picture>
          </a>
          <nav className="header__nav nav" aria-label="Primary">
            <ul className="nav__list">
              { navList }
            </ul>
          </nav>
          <a className="nav__link nav__link--contact" href={ contactPage.href }>{ contactPage.title }</a>
          <button
            className="header__menu-button"
            type="button"
            aria-label="Open menu"
            aria-expanded={ statusMenu }
            onClick={ changeMenuStatus }
          >
            { statusMenu ? 'Close' : 'Menu' }
          </button>
        </div>
        <div
          ref={ menuRef }
          className="header__mobile-menu"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <nav className="header__nav nav" aria-label="Primary">
            <ul className="nav__list">
              { navList }
            </ul>
          </nav>
          <div className="nav__link-wrap">
            <a className="nav__link nav__link--contact" href={ contactPage.href }>{ contactPage.title }</a>
          </div>
        </div>
      </div>
    </header>
  );
}