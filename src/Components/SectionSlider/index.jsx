import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionSlider() {
  const contentsData = [
    {
      title: "Creators & Artists",
      text: "Independent creatives exploring new ideas, formats, and collaborations across art, design, media, and culture."
    },
    {
      title: "Startups & Entrepreneurs",
      text: "Early-stage teams and founders building creative-driven products, services, and platforms."
    },
    {
      title: "Brands & Businesses",
      text: "Companies looking to collaborate with creative talent, test concepts, or engage with new audiences."
    }
  ];
  const contents = contentsData.map(({ title, text }) => {
    return (
      <div className="section-slider__content">
        <h2 className="section-slider__title">{ title }</h2>
        <p className="section-slider__text">{ text }</p>
      </div>
    )
  });

  useEffect(() => {
    const sliderSS = document.querySelector(".section-slider");
    const sliderNumbersWrap = document.querySelector(".section-slider__numbers-wrap");
    const numbers = document.querySelectorAll(".section-slider__number");
    const contents = document.querySelectorAll(".section-slider__content");
    const figure1 = document.querySelectorAll(".section-slider__figure--1");
    const figure2 = document.querySelectorAll(".section-slider__figure--2");
    const figure3 = document.querySelectorAll(".section-slider__figure--3");
    const sliderColors = [
    {
      color: "#F9F0E8",
      bg: "#312926"
    },{
      color: "#F9F0E8",
      bg: "#A9472C"
    }, {
      color: "#A9472C",
      bg: "#E6D2B5"
    }];
    const sliderWS = gsap.timeline({
      // scrollTrigger: {
      //   trigger: sliderSS,
      //   start: "top top",
      //   end: "+=300",
      //   pin: true,
      //   pinSpacing: true,
      //   scrub: true,
      //   anticipatePin: 1,
      // }
    });

    gsap.set(contents, {
      yPercent: 100,
      opacity: 0
    });
    gsap.set(contents[0], {
      yPercent: 0,
      opacity: 1
    });
    gsap.set(".section-slider__figure--1 path", {
      fill: "#F9F0E8",
    });
    gsap.set(".section-slider__figure--2 rect", {
      fill: "#F9F0E8",
    });
    gsap.set(".section-slider__figure--3 rect", {
      fill: "#F9F0E8",
    });

    sliderColors.forEach((color, i) => {
      sliderWS
        .to(sliderSS, {
          color: color.color,
          backgroundColor: color.bg,
          duration: 3
        })
        .to(sliderNumbersWrap, {
          xPercent: -100 * i,
          duration: 3
        }, "<")
        .to(numbers[i], {
          opacity: 1,
          duration: 1.5
        }, "<")
        .to(numbers[i - 1], {
          opacity: 0,
          duration: 1.5
        }, "<")
        .to(contents[i], {
          yPercent: 0,
          opacity: 1,
          duration: 1.5
        }, "<")
        .to(contents[i - 1], {
          yPercent: -100,
          opacity: 0,
          duration: 1.5
        }, "<");

      if (i === 1) {
        sliderWS
          .to(figure1, {
            xPercent: 100,
            rotation: 225,
            duration: 1,
          })
          .fromTo(figure2, {
            opacity: 1,
            scale: 1
          }, {
            opacity: 0,
            scale: 0,
            duration: 1,
          }, "<")
          .to(figure3, {
            xPercent: -100,
            rotation: -315,
            duration: 1,
          }, "<")
          .to(figure3, {
            opacity: 0,
            duration: 1
          }, "<")
      }

      if (i === 2) {
        sliderWS
          .to(figure1,{
            rotation: 0,
            className: "section-slider__figure--1 section-slider__figure section-slider__figure-transform",
            duration: 3,
          }, "<")
          .to(".section-slider__figure--1 svg", {
            attr: {
              viewBox: "0 0 175 288",
            },
          }, "<")
          .to(".section-slider__figure--1 path", {
            attr: {
              d: "M0 288V226.443L175 0V63.7557L0 288Z"
            },
            fill: "#A9472C",
            duration: 3,
          }, "<")
      }
    });
  }, []);

  return (
    <section className="section-slider">
      <div className="section-slider__track">
        <div className="container">
          <div className="section-slider__wrapper">
            <span className="section-slider__label">Who It’s For</span>
            <div className="section-slider__contents">
              { contents }
            </div>
            <div className="section-slider__figures">
              <figure className="section-slider__figure section-slider__figure--1">
                <svg viewBox="0 0 179 179" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M178.423 178.423H89.2109C138.481 178.423 178.423 138.481 178.423 89.2109C178.423 39.941 138.481 0 89.2109 0C39.9411 0.000202041 0.000121011 39.9411 0 89.2109C0 138.481 39.941 178.423 89.2109 178.423H0V0H178.423V178.423Z"/>
                </svg>
              </figure>
              <figure className="section-slider__figure section-slider__figure--2">
                <svg viewBox="0 0 179 179" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="178.12" height="178.12" rx="89.0602"/>
                </svg>
              </figure>
              <figure className="section-slider__figure section-slider__figure--3">
                <svg viewBox="0 0 179 179" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="178.12" height="178.12"/>
                </svg>
              </figure>
            </div>
            <div className="section-slider__numbers">
              <div className="section-slider__numbers-wrap">
                <span className="section-slider__number">1</span>
                <span className="section-slider__number">2</span>
                <span className="section-slider__number">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
)
}