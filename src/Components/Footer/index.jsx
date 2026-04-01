import { pages, locations, followUs } from '../../data';

export default function Footer() {
  const renderList = (items) => (
    items.map(({ title, href }) => (
      <li key={ title } className="footer__item">
        <a className="footer__link" href={ href }>{ title }</a>
      </li>
    ))
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__container">
          <nav className="footer__nav" aria-label="Footer links">
            <div className="footer__wrap">
              <span className="footer__title">Pages</span>
              <ul className="footer__list">
                { renderList(pages) }
              </ul>
            </div>
            <div className="footer__wrap">
              <span className="footer__title">Location</span>
              <ul className="footer__list">
                { renderList(locations) }
              </ul>
            </div>
            <div className="footer__wrap">
              <span className="footer__title">Follow Us</span>
              <ul className="footer__list">
                { renderList(followUs) }
              </ul>
            </div>
          </nav>
          <a className="footer__mail" href="mailto:email@email.com">email@email.com</a>
          <p className="footer__copyright">&copy; 2O26 Worth Agency. All rights reserved.</p>
        </div>
        <div className="footer__logo">
          <picture>
            <source
              srcSet="/images/footer-logo/logo@2x.webp 2x, /images/footer-logo/logo.webp 1x"
              type="image/svg+xml"
            />
            <img
              src="/images/footer-logo/logo.png"
              alt="Base/39"
              width="1354"
              height="240"
              loading="eager"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </footer>
  )
}