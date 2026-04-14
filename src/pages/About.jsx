import Header from "../components/Header";
import Hero from "../components/Hero";
import FourBlocks from "../components/FourBlocks";
import InterestedIn from "../components/InterestedIn";
import Footer from "../components/Footer";
import SectionSlider from "../components/SectionSlider/index.jsx";

export default function About() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Hero />
        <SectionSlider />
        <FourBlocks />
        <InterestedIn />
      </main>
      <Footer />
    </div>
  )
}

