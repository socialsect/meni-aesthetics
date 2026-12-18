"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Near } from "./Near";
import { useMoving, useScene } from "./useScene";
import { Wave } from "./Wave";

const RibbonCanvas = dynamic(() => import("./RibbonCanvas"), { ssr: false });

const steps = [
  {
    title: "We talk",
    text: "Forty minutes with Dr Varadhan. What bothers you, your health, and what you have tried before.",
  },
  {
    title: "We look",
    text: "Your skin is checked under magnification and photographed, so any change can be measured later.",
  },
  {
    title: "You decide",
    text: "You take home a written plan with risks, recovery time and the full price. There is no deadline.",
  },
  {
    title: "We treat, then check",
    text: "Treatment is on another day. We call you the next morning and see you again after two weeks.",
  },
];

/** The consultation: one ribbon of satin runs through every step as the page moves along it. */
export function Journey() {
  const moving = useMoving();
  const along = useRef(0);
  const ref = useScene<HTMLElement>((el) => {
    const track = el.querySelector<HTMLElement>("[data-track]")!;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: ({ progress }) => {
        along.current = progress * (track.offsetWidth - innerWidth);
        track.style.transform = `translate3d(${-along.current}px,0,0)`;
      },
    });
    return () => {
      st.kill();
      track.style.transform = "";
    };
  });
  useEffect(() => ScrollTrigger.refresh(), [moving]);

  return (
    <section
      ref={ref}
      id="consultation"
      className={moving ? "relative h-[calc(100svh+346vw)] bg-petal wide:h-[calc(100svh+150vw)]" : "bg-petal"}
    >
      <div className={moving ? "sticky top-0 h-svh overflow-hidden" : ""}>
        {moving && (
          <Near className="absolute inset-0">
            {(active) => <RibbonCanvas along={along} active={active} />}
          </Near>
        )}
        <div
          data-track
          className={
            moving
              ? "relative flex h-full w-[446vw] items-start pt-[61svh] wide:w-[250vw] wide:pt-[61svh]"
              : "grid gap-12 px-5 py-28 wide:grid-cols-4 wide:px-8 wide:py-40"
          }
        >
          <Wave text="Your first visit is only a conversation" className={
              moving
                ? "display w-screen shrink-0 px-5 wide:w-[58vw] wide:px-8"
                : "display wide:col-span-4"
            } />
          <ol className="contents">
            {steps.map((s) => (
              <li
                key={s.title}
                className={moving ? "w-[84vw] shrink-0 px-5 wide:w-[46vw] wide:px-8" : ""}
              >
                <h3 className="text-[clamp(2.25rem,3.6vw,4rem)] leading-[1.02] font-light tracking-[-0.025em]">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-[27rem] text-pretty wide:text-[1.375rem]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
