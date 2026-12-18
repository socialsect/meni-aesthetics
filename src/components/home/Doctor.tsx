"use client";

import Image from "next/image";
import gsap from "gsap";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const record = [
  ["Qualifications", "MBBS, MD in Dermatology"],
  ["Further training", "Fellowship in aesthetic medicine"],
  ["In practice", "14 years, the last six in aesthetics only"],
  ["Languages", "Tamil, English, Hindi"],
];

export function Doctor() {
  const ref = useScene<HTMLElement>((el) => {
    const st = { trigger: el, scrub: true };
    gsap.fromTo(
      "[data-curtain]",
      { clipPath: "inset(0% 0% 0% 100%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power2.out",
        scrollTrigger: { ...st, start: "top 85%", end: "top 10%" },
      },
    );
    gsap.fromTo(
      "[data-drift]",
      { yPercent: -5, scale: 1.14 },
      { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { ...st, start: "top bottom", end: "bottom top" } },
    );
  });

  return (
    <section ref={ref} id="doctor" className="overflow-hidden bg-blush wide:grid wide:grid-cols-2">
      <div data-curtain className="relative aspect-[4/5] overflow-hidden wide:order-2 wide:aspect-auto wide:min-h-[112svh]">
        <div data-drift className="absolute inset-0">
          <Image
            src="/images/home-doctor.webp"
            alt="Dr Ila Varadhan, in a white coat with a stethoscope, holding a notebook"
            fill
            sizes="(min-width: 768px) 60vw, 110vw"
            className="object-cover object-[45%_20%]"
          />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-16 px-5 py-20 wide:px-8 wide:py-32">
        <div>
          <Wave text="Dr Ila Varadhan sees you herself" className="display" />
          <blockquote data-rise className="mt-10 max-w-[30rem] text-[1.625rem] leading-[1.3] text-pretty wide:mt-14 wide:text-[2rem]">
            “If you don’t need a treatment, I’ll tell you. Most people leave the first visit
            with less than they came in asking for.”
          </blockquote>
        </div>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {record.map(([name, value], i) => (
            <div key={name} data-rise={i * 0.07}>
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-pretty">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
