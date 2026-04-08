import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
import Picture from "../../elements/Picture";

gsap.registerPlugin(ScrollTrigger);

export default function Workspace() {
  useEffect(() => {
    const container = document.querySelector(".workspace__container");
    const content = document.querySelectorAll(".line__text, .workspace__title, .workspace__text");
    const slides = document.querySelectorAll(".workspace__slide");
    const contentSplit = SplitText.create(content, {
      type: "lines",
    });
    const sliderWS = gsap.timeline({
      paused: true,
      repeat: -1,
      defaults: { ease: "power2.inOut" }
    });
    const totalSlides = slides.length;
    const wsTimelineSection  = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=800",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onLeave: () => {
          wsContentAnimation.restart();
          sliderWS.play();
        },
        onLeaveBack: () => {
          wsContentAnimation.timeScale(1.5).reverse();
          sliderWS.pause(0);
        }
      },
    });

    wsTimelineSection.fromTo(
      container,
      {
        clipPath: "inset(35% 40% 35% 40% round 50% 50% 0% 0%)",
        scale: 0.8
      },
      {
        clipPath: "inset(0% 0% 0% 0% round 0% 0% 0% 0%)",
        ease: "none",
        scale: 1,
        pinSpacing: false
      }
    );

    const wsContentAnimation = gsap.fromTo(
      contentSplit.lines,
      {
        yPercent: 30,
        opacity: 0
      },
      {
        yPercent: 0,
        opacity: 1,
        stagger: 0.1,
        ease: "expo.out",
        duration: 1,
        paused: true
      }
    );

    const step = 100 / totalSlides;

    sliderWS.to({}, { duration: 3 });
    for (let i = 1; i < totalSlides; i++) {
      sliderWS.to(".workspace__slider", {
        keyframes: [
          { xPercent: -step * i, duration: 1 }
        ]
      }).to({}, { duration: 3 });
    }
  }, []);

  return (
    <section className="workspace">
      <div className="workspace__container">
        <div className="container">
          <div className="workspace__wrapper">
            <div className="line">
              <span className="line__text line__text--light">More than a workspace —</span>
              <span className="line__text line__text--light">a place where ideas slow down, connect</span>
            </div>
            <footer className="workspace__footer">
              <div className="workspace__wrap">
                <h2 className="workspace__title">Startups & Entrepreneurs</h2>
                <p className="workspace__text">
                  Early-stage teams and founders building creative-driven products, services, and platforms.
                </p>
              </div>
              <button
                className="button button--workspace"
                type="button"
                aria-label="Learn more"
              >
                Learn more
              </button>
            </footer>
          </div>
        </div>
        <div className="workspace__slider">
          <div className="workspace__slide">
            <Picture
              folderName='workspace'
              fileName='workspace'
              alt='workspace picture'
              resolution='jpg'
              width='1440'
              height='785'
            />
          </div>
          <div className="workspace__slide">
            <Picture
              folderName='workspace'
              fileName='workspace'
              alt='workspace picture'
              resolution='jpg'
              width='1440'
              height='785'
            />
          </div>
          <div className="workspace__slide">
            <Picture
              folderName='workspace'
              fileName='workspace'
              alt='workspace picture'
              resolution='jpg'
              width='1440'
              height='785'
            />
          </div>
        </div>
      </div>
    </section>
  )
}