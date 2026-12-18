"use client";

import { useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMoving, useScene } from "./useScene";

const reasons = [
  {
    title: "A doctor, every time",
    text: "The person who examines your skin also plans and gives your treatment. You are not passed to someone you have never met.",
  },
  {
    title: "The full price first",
    text: "You leave your consultation with a written plan and one total. Nothing is added on the day.",
  },
  {
    title: "Time to think",
    text: "We don’t treat on impulse or run flash sales. Take the plan home, and come back when you are sure.",
  },
  {
    title: "Care after you leave",
    text: "You get written aftercare, a call the next day, and a check-up two weeks later. Both are included.",
  },
];

/** Why Meni: the reception opens to the whole screen, then four plain reasons. */
export function Rooms() {
  const moving = useMoving();
  const opening = useScene<HTMLDivElement>((el) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top 12%", end: "bottom bottom", scrub: true },
    });
    const wide = matchMedia("(min-width: 768px) and (min-aspect-ratio: 95/100)").matches;
    tl.fromTo(
      "[data-window]",
      { clipPath: wide ? "inset(35% 34% 9% 34%)" : "inset(34% 16% 24% 16%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" },
      0.15,
    )
      .fromTo("[data-photo]", { scale: 1.35 }, { scale: 1, duration: 1.15, ease: "power1.out" }, 0)
      .to("[data-left]", { xPercent: -115, duration: 0.6, ease: "power1.in" }, 0.12)
      .to("[data-right]", { xPercent: 115, duration: 0.6, ease: "power1.in" }, 0.12)
      .to({}, { duration: 0.2 });
  });
  const list = useScene<HTMLDivElement>((el) => {
    gsap.fromTo(
      "[data-second]",
      { clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelectorAll("li")[2],
          start: "top 80%",
          end: "top 35%",
          scrub: true,
        },
      },
    );
  });
  useEffect(() => ScrollTrigger.refresh(), [moving]);

  return (
    <section id="why" className="bg-petal">
      <div ref={opening} className={moving ? "relative h-[240svh]" : "relative"}>
        <div
          className={
            moving
              ? "sticky top-0 flex h-svh flex-col justify-between overflow-hidden p-5 py-24 wide:block wide:p-8"
              : "p-5 pt-24 wide:p-8 wide:pt-32"
          }
        >
          <h2 className="contents text-[clamp(3.25rem,10.5vw,12rem)] leading-[0.95] font-light tracking-[-0.035em]">
            <span data-left className={moving ? "block wide:absolute wide:top-[11svh] wide:left-8" : "block"}>
              Quiet rooms,
            </span>{" "}
            <span data-right className={moving ? "block text-right wide:absolute wide:right-8 wide:bottom-[9svh]" : "block"}>
              no rush
            </span>
          </h2>
          <div
            data-window
            className={moving ? "absolute inset-0 z-10" : "relative mt-10 aspect-[3/2]"}
          >
            <div className="absolute inset-0 overflow-hidden">
              <div data-photo className="absolute inset-0">
                <Image
                  src="/images/home-room.webp"
                  alt="The reception: cream curved sofas, a stone desk and tall shaded windows"
                  fill
                  sizes="(max-aspect-ratio: 95/100) 170vh, 100vw"
                  className="object-cover object-[45%_50%] wide:object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={list} className="px-5 py-28 wide:grid wide:grid-cols-2 wide:gap-x-[8vw] wide:px-8 wide:py-44">
        <div className="mb-16 wide:sticky wide:top-[12svh] wide:mb-0 wide:h-[76svh]">
          <div className="relative aspect-square overflow-hidden wide:aspect-auto wide:h-full">
          <Image
            src="/images/home-scan.webp"
            alt="A clinician looks closely at a woman's skin through a magnifying camera"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[35%_50%]"
          />
          <div data-second className="absolute inset-0">
            <Image
              src="/images/home-talk.webp"
              alt="A clinician smiles as she goes through the scan with the same woman"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[70%_50%]"
            />
          </div>
          </div>
        </div>
        <ul className="space-y-14 wide:space-y-[17svh] wide:py-[12svh]">
          {reasons.map((r) => (
            <li key={r.title}>
              <h3
                data-rise
                className="text-[clamp(2.25rem,4.4vw,5rem)] leading-[1.02] font-light tracking-[-0.025em]"
              >
                {r.title}
              </h3>
              <p data-rise="0.08" className="mt-4 max-w-[34rem] text-pretty wide:mt-6 wide:text-[1.375rem]">
                {r.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
