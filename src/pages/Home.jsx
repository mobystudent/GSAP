import Header from "../components/Header";
import Info from "../components/Info";
import Workspace from "../components/Workspace";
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
        <Info
          title="Base1"
          subtitle="Central Gathering Space"
          text="The beating heart of Base39. Base1 serves as our community HQ—a collaborative co-working and event space where creators gather, ideas take root, and culture is made. It’s where Base39 begins and where connections grow."
        />
        <Info
          title="AV lab"
          text="A production space built for makers of sound and story. Equipped for audio, video, and digital content creation, Base2 empowers creatives in music, film, podcasting, and everything in between."
        />
        <Info
          title="Design lab"
          text="Where concepts meet creation. From fashion and product design to prototyping and architecture, Base3 is the sandbox for builders and designers to experiment, prototype, and launch ideas — supported by tools and technical partners like SOILAB."
        />
        <Info
          title="Art center"
          text="Curated and operated by Aswar Art Centre, Base4 is a visual arts studio and exhibition space that nurtures expression across painting, sculpture, mixed media, and more. It’s a space for both practice and public engagement."
        />
        <Workspace />
        <PrivateBases />
        <Services />
        <InterestedIn />
      </main>
      <Footer />
    </div>
  )
}

