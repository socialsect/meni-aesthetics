"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { Near } from "./Near";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const ClothCanvas = dynamic(() => import("./ClothCanvas"), { ssr: false });

const cases = [
  { name: "Fine lines", plan: "Botox, one visit", wait: "Settles in two weeks", image: "/images/cloth-lines.webp" },
  { name: "Pigmentation", plan: "Laser, four visits", wait: "Judged at three months", image: "/images/cloth-pigment.webp" },
  { name: "Acne scars", plan: "Microneedling, three visits", wait: "Judged at six months", image: "/images/cloth-scars.webp" },
];

/** Before and after. The visitor presses the cloth smooth with the handle. */
export function Results() {
  const [kind, setKind] = useState(0);
  const split = useRef(0.5);
  const frame = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const touched = useRef(false);

  const move = (percent: number) => {
    split.current = percent / 100;
    frame.current?.style.setProperty("--split", `${percent}%`);
  };

  const ref = useScene<HTMLElement>(() => {
    // The first press happens by itself, so it is clear that the handle moves.
    const s = { at: 92 };
    gsap.to(s, {
      at: 46,
      duration: 2.2,
      ease: "power3.inOut",
      scrollTrigger: { trigger: frame.current, start: "top 55%", once: true },
      onUpdate: () => {
        if (touched.current) return;
        move(s.at);
        if (range.current) range.current.value = String(s.at);
      },
    });
  });

  const now = cases[kind];
  return (
    <section ref={ref} id="results" className="bg-petal pb-28 wide:pb-44">
      <div className="px-5 wide:flex wide:items-end wide:justify-between wide:gap-16 wide:px-8">
        <Wave text="Drag to see the difference" className="display wide:max-w-[56vw]" />
        <p data-rise className="mt-6 max-w-[27rem] text-pretty wide:mt-0">
          Drawn in satin, not photographed. Patients’ own pictures stay private, and Dr Varadhan
          can show you consented ones at your visit.
        </p>
      </div>

      <div
        ref={frame}
        className="relative mt-12 h-[68svh] overflow-hidden bg-blush [--split:50%] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink wide:mx-8 wide:mt-16 wide:h-[78svh]"
      >
        <Image key={now.image} src={now.image} alt="" fill sizes="100vw" className="object-cover" />
        <Near className="absolute inset-0">
          {(active) => <ClothCanvas split={split} kind={kind} active={active} />}
        </Near>
        <span className="pointer-events-none absolute top-5 left-5 bg-petal px-4 py-2 font-semibold">
          Before
        </span>
        <span className="pointer-events-none absolute top-5 right-5 bg-petal px-4 py-2 font-semibold">
          After
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[var(--split)] w-0.5 -translate-x-1/2 bg-petal"
        >
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-wine text-petal">
            <svg
              viewBox="0 0 32 16"
              className="w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 2 2 8l6 6M24 2l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          ref={range}
          type="range"
          min={4}
          max={96}
          step={0.5}
          defaultValue={50}
          aria-label={`${now.name}: move between before and after`}
          onPointerDown={() => {
            touched.current = true;
          }}
          onKeyDown={() => {
            touched.current = true;
          }}
          onChange={(e) => move(+e.currentTarget.value)}
          className="press absolute inset-0 h-full w-full"
        />
      </div>

      <div className="mt-8 px-5 wide:flex wide:items-start wide:justify-between wide:px-8">
        <div role="group" aria-label="Choose a concern" className="flex flex-wrap gap-x-8 gap-y-1">
          {cases.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={i === kind}
              onClick={() => setKind(i)}
              className={`link min-h-12 cursor-pointer text-[1.625rem] font-light tracking-[-0.02em] wide:text-[2rem] ${i === kind ? "link-on" : ""}`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 wide:mt-2 wide:text-right">
          <span className="block font-semibold">{now.plan}</span>
          {now.wait}. Results differ from person to person.
        </p>
      </div>
    </section>
  );
}
