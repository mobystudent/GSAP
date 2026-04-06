import Header from "../components/Header";
import Hero from "../components/Hero";
import AboutBase from "../components/AboutBase";
import Intro from "../components/Intro";
import Info from "../components/Info";
import Workspace from "../components/Workspace";
import PrivateBases from "../components/PrivateBases";
import FourBlocks from "../components/FourBlocks";
import InterestedIn from "../components/InterestedIn";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Hero />
        <AboutBase />
        <Intro />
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
        <FourBlocks />
        <InterestedIn />
      </main>
      <Footer />
    </div>
  )
}

