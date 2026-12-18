"use client";

import gsap from "gsap";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const quotes = [
  {
    text: "I went in asking for fillers. Dr Varadhan talked me out of them, treated my pigmentation instead, and saved me a lot of money.",
    who: "Revathi, 41",
    place: "wide:col-start-1 wide:col-span-8",
  },
  {
    text: "Nobody at work has guessed. They keep telling me I look rested, and that is exactly what I wanted.",
    who: "Farah, 36",
    place: "wide:col-start-5 wide:col-span-8",
  },
  {
    text: "She called the next morning to ask how my skin felt. I have never had that from a salon, or from most hospitals.",
    who: "Joseph, 48",
    place: "wide:col-start-3 wide:col-span-8",
  },
];

/** The words come up to full strength as they are read. */
export function Quotes() {
  const ref = useScene<HTMLElement>((el) => {
    el.querySelectorAll<HTMLElement>("figure").forEach((f) => {
      gsap.fromTo(
        f.querySelectorAll("[data-word]"),
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.1,
          duration: 0.3,
          ease: "none",
          scrollTrigger: { trigger: f, start: "top 82%", end: "top 38%", scrub: true },
        },
      );
    });
  });
  return (
    <section ref={ref} className="bg-wine px-5 py-28 text-petal wide:px-8 wide:py-44">
      <Wave text="What people say afterwards" className="display" />
      <div className="mt-20 space-y-24 wide:mt-28 wide:space-y-28">
        {quotes.map((q) => (
          <div key={q.who} className="wide:grid wide:grid-cols-12">
            <figure className={q.place}>
              <blockquote className="text-[1.5rem] leading-[1.25] font-light tracking-[-0.015em] text-pretty wide:text-[2.25rem]">
                {`“${q.text}”`.split(" ").map((w, i) => (
                  <span key={i} data-word>
                    {w}{" "}
                  </span>
                ))}
              </blockquote>
              <figcaption className="mt-6 font-semibold">{q.who}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
