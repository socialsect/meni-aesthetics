"use client";

import Image from "next/image";
import gsap from "gsap";
import { useScene } from "../home/useScene";
import { Wave } from "../home/Wave";

export function ResultLead() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-curtain]",
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", delay: 0.15 },
    );
    gsap.to("[data-photo]", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
    });
  });
  return (
    <section ref={ref} className="bg-petal px-5 pt-28 pb-16 wide:grid wide:grid-cols-[7fr_5fr] wide:gap-[6vw] wide:px-8 wide:pt-36 wide:pb-28">
      <div className="flex flex-col justify-end">
        <Wave
          as="h1"
          text="Results take patience"
          className="text-[clamp(3.25rem,9vw,10rem)] leading-[0.95] font-light tracking-[-0.035em]"
        />
        <p data-rise className="mt-8 max-w-[32rem] text-[1.5rem] leading-[1.3] font-light text-pretty wide:mt-12 wide:text-[2rem]">
          Skin changes slowly. We photograph you the same way at every visit, so you can see the
          difference for yourself.
        </p>
      </div>
      <div data-curtain className="relative mt-10 aspect-[4/5] overflow-hidden wide:mt-0">
        <div data-photo className="will-change-transform absolute -inset-y-[6%] inset-x-0">
          <Image
            src="/images/results-rest.webp"
            alt="A woman lies back on a white pillow with her eyes closed, her skin clear"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/** When each treatment can be judged: from the first visible change to the full result, in weeks. */
const times: [string, number, number][] = [
  ["Botox", 0.5, 2],
  ["Fillers", 0, 4],
  ["Facials", 0, 1],
  ["Laser", 4, 24],
  ["Skin rejuvenation", 4, 26],
  ["Body contouring", 6, 12],
];
const SPAN = 26;
const ticks = [0, 4, 8, 12, 16, 20, 26];
const weeks = (n: number) => (n === 0 ? "the same day" : n < 1 ? "a few days" : `week ${n}`);

export function ResultTimes() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll("[data-bar]"), {
      scaleX: 0,
      duration: 1.4,
      stagger: 0.08,
      ease: "expo.out",
      scrollTrigger: { trigger: el.querySelector("table"), start: "top 75%", once: true },
    });
  });
  return (
    <section ref={ref} className="bg-blush px-5 py-20 wide:px-8 wide:py-28">
      <div className="wide:flex wide:items-end wide:justify-between wide:gap-16">
        <Wave text="When to judge a result" className="display wide:max-w-[56vw]" />
        <p data-rise className="mt-6 max-w-[27rem] text-pretty wide:mt-0">
          Each bar runs from the first change you will notice to the full result. Judging too early
          is the most common reason people think a treatment failed.
        </p>
      </div>
      <table className="mt-10 w-full border-collapse wide:mt-12">
        <caption className="sr-only">Weeks from treatment to the first change and to the full result</caption>
        <thead>
          <tr>
            <th scope="col" className="sr-only">Treatment</th>
            <th scope="col" className="pb-3 text-left font-normal">
              <span className="sr-only">From first change to full result</span>
              <span aria-hidden className="relative block h-6 text-[1.0625rem]">
                {ticks.map((t) => (
                  <span
                    key={t}
                    className={`absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full ${t % 8 ? "hidden wide:block" : ""}`}
                    style={{ left: `${(t / SPAN) * 100}%` }}
                  >
                    {t === 0 ? <><span className="hidden wide:inline">Week </span>0</> : t === SPAN ? <>{t}<span className="wide:hidden"> wk</span></> : t}
                  </span>
                ))}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {times.map(([name, from, to]) => (
            <tr key={name} className="group">
              <th scope="row" className="w-[34%] py-4 pr-6 text-left align-middle text-[1.375rem] font-light tracking-[-0.01em] wide:w-[22%] wide:text-[2rem]">
                {name}
              </th>
              <td className="py-4 align-middle">
                <div className="relative h-11 bg-[#f1d9d1]">
                  <div
                    data-bar
                    tabIndex={0}
                    aria-label={`${name}: first change ${weeks(from)}, full result ${weeks(to)}`}
                    className="absolute inset-y-2 origin-left rounded-[4px] bg-wine outline-offset-2"
                    style={{ left: `${(from / SPAN) * 100}%`, width: `max(0.75rem, ${((to - from) / SPAN) * 100}%)` }}
                  >
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-0 mb-3 hidden whitespace-nowrap bg-ink px-4 py-2 text-[1.0625rem] text-petal group-hover:block group-focus-within:block"
                    >
                      First change {weeks(from)}, full result {weeks(to)}
                    </span>
                  </div>
                </div>
                <p className="mt-1 text-[1.0625rem] wide:hidden" aria-hidden>
                  {from === 0 ? "From the same day" : `From ${weeks(from)}`} to {weeks(to)}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const record = [
  ["The same light", "A fixed lamp and a plain wall, so a shadow never looks like a change."],
  ["The same angles", "Front, both sides and three-quarters, at the same distance every time."],
  ["No filters", "Pictures are never retouched, smoothed or brightened."],
  ["Your consent", "Photos are for your record. We show them to others only if you say yes in writing."],
];

const plans = [
  {
    concern: "Melasma on the cheeks, worse after summer",
    plan: "Four laser sessions a month apart, a home cream, and SPF 50 every day.",
    cost: "₹32,000",
    judge: "At three months",
  },
  {
    concern: "Frown lines that make her look tired",
    plan: "Botox for frown lines, then a review two weeks later.",
    cost: "₹12,000",
    judge: "At two weeks",
  },
  {
    concern: "Rolling acne scars from teenage years",
    plan: "Three microneedling sessions with PRP, six weeks apart.",
    cost: "₹48,000",
    judge: "At six months",
  },
];

export function ResultRecord() {
  const ref = useScene<HTMLElement>();
  return (
    <>
      <section ref={ref} className="bg-petal px-5 py-20 wide:grid wide:grid-cols-2 wide:items-center wide:gap-[6vw] wide:px-8 wide:py-28">
        <div>
          <Wave text="How we record your progress" className="display max-w-[14ch]" />
          <ul className="mt-10 grid gap-x-[4vw] gap-y-12 wide:mt-12 wide:grid-cols-2">
            {record.map(([title, text], i) => (
              <li key={title} data-rise={(i % 2) * 0.07}>
                <h3 className="text-[2rem] leading-tight font-light tracking-[-0.02em] wide:text-[2.5rem]">{title}</h3>
                <p className="mt-4 text-pretty">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div data-rise className="relative mt-16 aspect-[5/4] overflow-hidden wide:mt-0">
          <Image
            src="/images/results-record.webp"
            alt="A practitioner shows a smiling client her progress photos on a tablet"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
      <section className="bg-wine px-5 py-20 text-petal wide:px-8 wide:py-28">
        <div className="wide:grid wide:grid-cols-[1fr_auto] wide:items-end wide:gap-[6vw]">
          <div>
            <Wave text="What a plan looks like" className="display" />
            <p data-rise className="mt-6 max-w-[34rem] text-pretty">
              Three example plans, so you know what you will take home. Yours is written for you
              after your consultation.
            </p>
          </div>
          <div data-rise className="relative mt-10 aspect-[4/5] overflow-hidden wide:mt-0 wide:h-[60svh]">
            <Image
              src="/images/results-body.webp"
              alt="A woman in a soft beige set sits on a white floor, relaxed and at ease"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="mt-10 wide:mt-12">
          {plans.map((p, i) => (
            <li
              key={p.concern}
              data-rise={i * 0.06}
              className="grid gap-x-10 gap-y-3 py-8 odd:bg-[#651428] -mx-5 px-5 wide:-mx-8 wide:grid-cols-[1.3fr_1.3fr_0.6fr_0.6fr] wide:px-8"
            >
              <h3 className="text-[1.75rem] leading-[1.15] font-light tracking-[-0.015em] text-pretty wide:text-[2.25rem]">{p.concern}</h3>
              <p className="text-pretty">{p.plan}</p>
              <p>
                <span className="block font-semibold">Total</span>
                {p.cost}
              </p>
              <p>
                <span className="block font-semibold">Judge it</span>
                {p.judge}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
