import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Picture from "../../elements/Picture";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function AboutBase() {
  useEffect(() => {
    const aboutBase = document.querySelector(".about-base");
    const aboutBaseTitle = document.querySelector(".about-base__title");

    // gsap.set(".about-base__title", { opacity: 0.5 });
    const split = SplitText.create(aboutBaseTitle, {
        type: "lines, words, chars",
        mask: "words",
        linesClass: "lines",
        autoSplit: true,
      }
    );

    gsap.fromTo(split.chars,
{
      opacity: 0.8,
    },
{
        duration: 50,
        opacity: 1,
        stagger: 1,
        scrollTrigger: {
          trigger: aboutBase,
          start: "top 80%",
          end: "top 20%",
          scrub: 0.5
        }
      }
    );

    // SplitText.create(split, {
    //   // type: "lines, words",
    //   type: "lines, words",
    //   mask: "lines",
    //   autoSplit: true,
    //   onSplit(self) {
    //     return gsap.from(self.words, {
    //       duration: 1,
    //       y: 100,
    //       autoAlpha: 0,
    //       stagger: 0.05
    //     });
    //   }
    // });

    // return () => {
    //   ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    // };
  }, []);

  return (
    <section className="about-base">
      <div className="container">
        <div className="about-base__wrapper">
          <div className="about-base__hgroup">
            <header className="tab tab--about-base">
              <span className="tab__text">/ About Base39</span>
            </header>
            <h2 className="about-base__title">
              Base39 is a creative ecosystem built to connect people, ideas, and opportunities. It brings together
              creators, startups, brands, and institutions in a shared environment where collaboration is encouraged and
              ideas can evolve into meaningful initiatives.
            </h2>
          </div>
          <div className="about-base__wrap">
            <div className="about-base__picture">
              <Picture
                folderName='about-base'
                fileName='about-base'
                alt='about base picture'
                resolution='jpg'
                width='265'
                height='263'
              />
            </div>
            <div className="about-base__content">
              <p className="about-base__text">
                Through flexible spaces, shared resources, and a community-driven approach, Base39 supports creative
                professionals at different stages of their journey.
              </p>
              <button
                className="button button--about-base"
                type="button"
                aria-label="Learn More About Base39"
              >
                Learn More About Base39
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}