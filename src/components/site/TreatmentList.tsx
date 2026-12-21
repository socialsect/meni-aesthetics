"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { details } from "../treatments";
import { useMoving, useScene } from "../home/useScene";
import { Wave } from "../home/Wave";

const concerns: [string, string[]][] = [
  ["Lines and wrinkles", ["botox-and-fillers", "skin-rejuvenation"]],
  ["Lost volume", ["botox-and-fillers"]],
  ["Pigment and melasma", ["laser", "skin-rejuvenation"]],
  ["Redness", ["laser", "facials"]],
  ["Unwanted hair", ["laser"]],
  ["Acne scars", ["skin-rejuvenation"]],
  ["Dull, tired skin", ["facials", "skin-rejuvenation"]],
  ["Stubborn fat", ["body-contouring"]],
  ["Loose skin", ["body-contouring", "skin-rejuvenation"]],
];

const grounds = ["bg-petal", "bg-blush", "bg-wine text-petal", "bg-petal", "bg-blush"];

/** The opening: what Meni treats, and a way to find the right treatment by concern. */
export function TreatmentIntro() {
  const [pick, setPick] = useState<number | null>(null);
  const ref = useScene<HTMLElement>();
  const matches = pick === null ? [] : concerns[pick][1];

  return (
    <section ref={ref} className="bg-petal px-5 pt-28 pb-16 wide:px-8 wide:pt-36 wide:pb-20">
      <Wave
        as="h1"
        text="Five treatments, one doctor"
        className="text-[clamp(3.25rem,9vw,10rem)] leading-[0.95] font-light tracking-[-0.035em]"
      />
      <div className="mt-12 wide:mt-12 wide:grid wide:grid-cols-[5fr_7fr] wide:gap-[6vw]">
        <p data-rise className="max-w-[30rem] text-pretty wide:text-[1.375rem]">
          Each one is planned and given by Dr Ila Varadhan. Not sure where to start? Choose what
          you would like to change.
        </p>
        <div data-rise="0.08" className="mt-10 wide:mt-0">
          <div role="group" aria-label="What would you like to change?" className="flex flex-wrap gap-2">
            {concerns.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={pick === i}
                onClick={() => setPick(pick === i ? null : i)}
                className="min-h-12 cursor-pointer bg-blush px-5 text-[1.0625rem] font-semibold transition-colors duration-200 hover:bg-[#e2bcb0] aria-pressed:bg-wine aria-pressed:text-petal"
              >
                {name}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-8 min-h-[3.5em] text-[1.625rem] leading-snug font-light tracking-[-0.015em] text-pretty wide:text-[2rem]">
            {pick === null ? (
              "We will suggest where to start."
            ) : (
              <>
                Usually{" "}
                {matches.map((slug, i) => {
                  const d = details.find((x) => x.slug === slug)!;
                  return (
                    <span key={slug}>
                      {i > 0 && (i === matches.length - 1 ? " or " : ", ")}
                      <Link href={`/treatments/${slug}`} className="link link-on">
                        {d.name.toLowerCase().replace("botox", "Botox")}
                      </Link>
                    </span>
                  );
                })}
                . Your consultation decides.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/** One screen for each treatment. Each new one slides over the last, which sinks back. */
export function TreatmentStack() {
  const moving = useMoving();
  const ref = useScene<HTMLOListElement>((el) => {
    const panels = [...el.querySelectorAll<HTMLElement>("[data-panel]")];
    panels.slice(0, -1).forEach((panel, i) => {
      gsap.to(panel.querySelector("[data-sink]"), {
        scale: 0.9,
        yPercent: -4,
        ease: "none",
        scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top top", scrub: true },
      });
    });
    panels.forEach((panel) => {
      gsap.fromTo(
        panel.querySelector("[data-photo]"),
        { scale: 1.18 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true },
        },
      );
    });
  });

  return (
    <ol ref={ref} aria-label="Treatments">
      {details.map((d, i) => (
        <li
          key={d.slug}
          data-panel
          className={moving ? "sticky top-0 h-svh overflow-hidden" : "relative"}
          style={{ zIndex: i + 1 }}
        >
          <div
            data-sink
            className={`grid h-full origin-top will-change-transform grid-rows-[45%_1fr] wide:grid-cols-2 wide:grid-rows-1 ${grounds[i]}`}
          >
            <div className={`relative overflow-hidden ${moving ? "" : "aspect-[5/4] wide:aspect-auto"}`}>
              <div data-photo className="will-change-transform absolute inset-0">
                <Image
                  src={d.list.src}
                  alt={d.list.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-6 px-5 pt-6 pb-8 wide:px-[5vw] wide:pt-28 wide:pb-12">
              <div>
                <h2 className="text-[clamp(2.75rem,6.4vw,7rem)] leading-[0.95] font-light tracking-[-0.035em] text-balance">
                  {d.name}
                </h2>
                <p className="mt-4 max-w-[30rem] text-pretty wide:mt-8 wide:text-[1.375rem]">For {d.for.charAt(0).toLowerCase() + d.for.slice(1)}.</p>
              </div>
              <div>
                <dl className="grid grid-cols-3 gap-4 max-wide:text-[1.0625rem]">
                  <div>
                    <dt className="font-semibold">Takes</dt>
                    <dd>{d.facts[0][1]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Back to work</dt>
                    <dd>{d.facts[1][1]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">From</dt>
                    <dd>{d.from}</dd>
                  </div>
                </dl>
                <Link
                  href={`/treatments/${d.slug}`}
                  className={`group mt-6 inline-flex min-h-14 items-center gap-5 px-7 font-semibold transition-colors duration-300 wide:mt-10 ${i === 2 ? "bg-petal text-wine hover:bg-blush" : "bg-wine text-petal hover:bg-ink"}`}
                >
                  See {d.name.startsWith("Botox") ? d.name : d.name.toLowerCase()}
                  <svg aria-hidden viewBox="0 0 32 16" className="w-7 transition-transform duration-500 ease-expo group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 8h28M23 2l7 6-7 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
