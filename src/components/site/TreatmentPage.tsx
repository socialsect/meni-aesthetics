"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AnimatePresence, motion } from "motion/react";
import { details, type Detail } from "../treatments";
import { useMoving, useScene } from "../home/useScene";
import { Wave } from "../home/Wave";
import { Faq } from "./Faq";

const arrow = (
  <svg aria-hidden viewBox="0 0 32 16" className="w-7 transition-transform duration-500 ease-expo group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 8h28M23 2l7 6-7 6" />
  </svg>
);

/** The first screen: the name, the promise, the price, and the treatment itself in a tall picture. */
export function TreatmentLead({ d }: { d: Detail }) {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-curtain]",
      { clipPath: "inset(0% 0% 0% 100%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", delay: 0.15 },
    );
    gsap.fromTo("[data-photo]", { scale: 1.25 }, { scale: 1, duration: 2.4, ease: "expo.out", delay: 0.15 });
    gsap.to("[data-photo]", {
      yPercent: 8,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
    });
  });
  return (
    <section ref={ref} id="overview" className="bg-petal wide:grid wide:min-h-svh wide:grid-cols-[7fr_5fr]">
      <div className="flex flex-col justify-end px-5 pt-28 pb-12 wide:px-8 wide:pt-36 wide:pb-14">
        <Link href="/treatments" className="link mb-8 self-start py-2 font-semibold wide:mb-auto">
          All treatments
        </Link>
        <Wave
          as="h1"
          text={d.name}
          className="text-[clamp(3.5rem,9.4vw,10.5rem)] leading-[0.92] font-light tracking-[-0.04em]"
        />
        <p data-rise className="mt-8 max-w-[34rem] text-[1.75rem] leading-[1.2] font-light tracking-[-0.015em] text-pretty wide:mt-12 wide:text-[2.25rem]">
          {d.title}
        </p>
        <p data-rise="0.06" className="mt-5 max-w-[34rem] text-pretty">
          {d.lead}
        </p>
        <div data-rise="0.12" className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 wide:mt-10">
          <a
            href="#book"
            className="inline-flex min-h-14 items-center bg-wine px-8 font-semibold text-petal transition-colors duration-200 hover:bg-ink"
          >
            Book a consultation
          </a>
          <span className="font-semibold">From {d.from}</span>
        </div>
      </div>
      <div data-curtain className="relative aspect-[4/5] overflow-hidden wide:aspect-auto wide:mt-24 wide:mr-8 wide:mb-8">
        <div data-photo className="will-change-transform absolute inset-0">
          <Image
            src={d.photo.src}
            alt={d.photo.alt}
            fill
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/** The plain facts, set large. */
export function TreatmentFacts({ d }: { d: Detail }) {
  const ref = useScene<HTMLElement>();
  return (
    <section ref={ref} aria-label="At a glance" className="bg-blush px-5 py-16 wide:px-8 wide:py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 wide:grid-cols-4">
        {d.facts.map(([name, value], i) => (
          <div key={name} data-rise={i * 0.06}>
            <dt className="font-semibold">{name}</dt>
            <dd className="mt-2 text-[1.625rem] leading-[1.15] font-light tracking-[-0.015em] text-pretty wide:text-[2.25rem]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Who it suits, who should wait, and the clinic's view in one statement. */
export function TreatmentFit({ d }: { d: Detail }) {
  const ref = useScene<HTMLElement>((el) => {
    if (!d.second) return;
    gsap.fromTo(
      "[data-photo]",
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
  return (
    <section ref={ref} id="fit" className="scroll-mt-16 bg-wine px-5 py-20 text-petal wide:px-8 wide:py-28">
      <div className="wide:grid wide:grid-cols-12 wide:gap-x-8">
        <Wave text="Is it right for you?" className="display wide:col-span-7" />
        <p data-rise className="mt-8 text-[1.5rem] leading-[1.25] font-light text-pretty wide:col-span-7 wide:mt-12 wide:text-[2.25rem]">
          {d.what}
        </p>
        {d.second && (
          <div className="relative mt-12 aspect-[5/4] overflow-hidden wide:col-span-4 wide:col-start-9 wide:row-span-2 wide:row-start-1 wide:mt-0">
            <div data-photo className="will-change-transform absolute -inset-y-[10%] inset-x-0">
              <Image src={d.second.src} alt={d.second.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
      <div className="mt-14 grid gap-12 wide:mt-16 wide:grid-cols-2 wide:gap-[6vw]">
        {[
          ["A good fit if", d.good],
          ["Better to wait if", d.wait],
        ].map(([title, items], k) => (
          <div key={title as string} data-rise={k * 0.08}>
            <h3 className="text-[2rem] leading-tight font-light tracking-[-0.02em] wide:text-[2.75rem]">{title}</h3>
            <ul className="mt-6 space-y-4">
              {(items as string[]).map((item) => (
                <li key={item} className="flex gap-4 text-pretty">
                  <svg aria-hidden viewBox="0 0 24 24" className="mt-1.5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    {k === 0 ? <path d="m4 12.5 5 5L20 6.5" /> : <path d="M6 12h12" />}
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The days after treatment. On wide screens the moment in time stays large while its note scrolls past. */
export function TreatmentDays({ d }: { d: Detail }) {
  const moving = useMoving();
  const [now, setNow] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-day]",
      { scale: 1.2 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  useEffect(() => {
    const items = list.current?.querySelectorAll("li");
    if (!items) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setNow(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((li) => seen.observe(li));
    return () => seen.disconnect();
  }, []);

  return (
    <section ref={ref} id="recovery" className="scroll-mt-16 bg-petal px-5 py-20 wide:px-8 wide:py-28">
      <Wave text="What the days after look like" className="display max-w-[16ch]" />
      <div className="mt-10 wide:mt-10 wide:grid wide:grid-cols-2 wide:gap-[6vw]">
        <div className="wide:sticky wide:top-[12svh] wide:self-start">
          <div className="relative aspect-[4/5] overflow-hidden wide:h-[64svh] wide:max-w-full">
            <Image
              data-day
              src={d.day.src}
              alt={d.day.alt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover will-change-transform"
            />
          </div>
          <div aria-hidden className="hidden h-[clamp(5rem,9vw,10rem)] shrink-0 overflow-hidden wide:mt-6 wide:block">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={now}
                initial={moving ? { y: "100%", rotate: 4 } : false}
                animate={{ y: "0%", rotate: 0 }}
                exit={moving ? { y: "-100%", rotate: -4 } : undefined}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="origin-bottom-left text-[clamp(4rem,7.5vw,8.5rem)] leading-[1.05] font-light tracking-[-0.045em] text-wine"
              >
                {d.steps[now].when}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <ol ref={list} className="mt-10 space-y-16 wide:mt-0 wide:space-y-0 wide:py-[4svh]">
          {d.steps.map((s, i) => (
            <li
              key={s.when}
              data-i={i}
              className={`transition-opacity duration-500 wide:flex wide:min-h-[38svh] wide:flex-col wide:justify-center ${i === now ? "" : "wide:opacity-35"}`}
            >
              <h3 className="text-[2.25rem] leading-tight font-light tracking-[-0.02em] text-wine wide:sr-only">
                {s.when}
              </h3>
              <p className="mt-3 max-w-[30rem] text-[1.375rem] leading-[1.35] text-pretty wide:mt-0 wide:text-[2rem] wide:font-light">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Prices, then how the clinic keeps you safe and how to look after your skin. */
export function TreatmentCare({ d }: { d: Detail }) {
  const ref = useScene<HTMLElement>();
  return (
    <>
      <section ref={ref} id="prices" className="scroll-mt-16 bg-blush px-5 py-20 wide:px-8 wide:py-28">
        <div className="wide:grid wide:grid-cols-[5fr_7fr] wide:gap-[6vw]">
          <div>
            <Wave text="Prices" className="display" />
            <p data-rise className="mt-6 max-w-[26rem] text-pretty">
              GST included. Each price covers the review visit and any small top-up it needs.
            </p>
          </div>
          <dl className="mt-10 wide:mt-0">
            {d.prices.map(([name, price], i) => (
              <div
                key={name}
                data-rise={i * 0.04}
                className="flex items-baseline justify-between gap-6 py-4 odd:bg-[#f1d9d1] -mx-5 px-5 wide:mx-0 wide:px-6"
              >
                <dt className="text-[1.375rem] wide:text-[1.75rem] wide:font-light">{name}</dt>
                <dd className="text-[1.375rem] font-semibold whitespace-nowrap wide:text-[1.75rem]">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-petal px-5 py-20 wide:px-8 wide:py-28">
        <div className="grid gap-16 wide:grid-cols-2 wide:gap-[6vw]">
          {[
            ["How we keep it safe", d.safety],
            ["Looking after your skin", d.aftercare],
          ].map(([title, items]) => (
            <div key={title as string}>
              <Wave text={title as string} className="text-[clamp(2.25rem,4.4vw,5rem)] leading-[1.02] font-light tracking-[-0.025em]" />
              <ul className="mt-8 space-y-4">
                {(items as string[]).map((item, i) => (
                  <li key={item} data-rise={i * 0.05} className="flex gap-4 text-pretty">
                    <svg aria-hidden viewBox="0 0 24 24" className="mt-1.5 w-5 shrink-0 text-wine" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12.5 5 5L20 6.5" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** Questions about this treatment, and the other four. */
export function TreatmentMore({ d }: { d: Detail }) {
  const ref = useScene<HTMLElement>();
  const others = details.filter((x) => x.slug !== d.slug);
  return (
    <section ref={ref} id="questions" className="scroll-mt-24 bg-petal px-5 pb-20 wide:px-8 wide:pb-28">
      <Faq name="treatment" title={<Wave text="Questions" className="display self-start" />} items={d.questions} />
      <div className="mt-20 wide:mt-24">
        <Wave text="Other treatments" className="text-[clamp(2.25rem,4.4vw,5rem)] leading-[1.02] font-light tracking-[-0.025em]" />
        <ul className="mt-10 -mx-5 wide:-mx-8">
          {others.map((o, i) => (
            <li key={o.slug} data-rise={i * 0.06}>
              <Link
                href={`/treatments/${o.slug}`}
                className="group relative flex items-center justify-between gap-6 overflow-hidden px-5 py-6 -outline-offset-4 transition-colors duration-300 hover:text-petal focus-visible:text-petal wide:px-8"
              >
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-wine transition-transform duration-500 ease-expo group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="relative text-[clamp(2.25rem,4.4vw,5rem)] leading-[1.05] font-light tracking-[-0.025em] transition-transform duration-500 ease-expo wide:group-hover:translate-x-4">
                  {o.name}
                </span>
                <span className="relative hidden max-w-[24rem] text-pretty wide:block">{o.for}</span>
                <span className="relative">{arrow}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
