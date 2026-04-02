import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Workspace() {
  useEffect(() => {
    const window = document.querySelector(".workspace__container")

    gsap.fromTo(
      window,
      {
        clipPath: "inset(65% 80% 65% 80% round 50% 50% 0% 0%)",
      },
      {
        clipPath: "inset(0% 0% 0% 0% round 0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: {
          trigger: window,
          start: "top center",
          end: "387px center",
          scrub: true,
          pointerEvents: "none"
        },
      }
    )
  }, [])

  return (
    <section className="workspace">
      <div
        className="workspace__container"
      >
        <div className="container">
          <div className="workspace__wrapper">
            <header className="workspace__header">
              <span className="workspace__header-text">More than a workspace —</span>
              <span className="workspace__header-text">a place where ideas slow down, connect</span>
            </header>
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
      </div>
    </section>
  )
}