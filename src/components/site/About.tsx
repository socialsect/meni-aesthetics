"use client";

import Image from "next/image";
import gsap from "gsap";
import { useMoving, useScene } from "../home/useScene";
import { Wave } from "../home/Wave";

/** The one number that explains the clinic: six people a day. */
export function AboutLead() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-word]",
      { yPercent: 30, scale: 0.86 },
      { yPercent: 0, scale: 1, duration: 1.8, ease: "expo.out", delay: 0.2 },
    );
    gsap.to("[data-word]", {
      yPercent: -18,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
    });
  });
  return (
    <section ref={ref} className="overflow-hidden bg-petal px-5 pt-28 pb-16 wide:px-8 wide:pt-36 wide:pb-28">
      <div className="wide:grid wide:grid-cols-2 wide:gap-[6vw]">
        <div>
          <Wave as="h1" text="A small clinic, on purpose" className="display" />
          <p data-rise className="mt-8 max-w-[32rem] text-[1.5rem] leading-[1.3] font-light text-pretty wide:mt-12 wide:text-[2rem]">
            Dr Ila Varadhan opened Meni in 2021, after eight years in hospital dermatology. She
            wanted a place where nobody is rushed and nothing is sold.
          </p>
          <p data-rise="0.08" className="mt-6 max-w-[32rem] text-pretty">
            Each appointment is booked for forty minutes or more. Every plan starts with a conversation, and most first
            visits end without any treatment at all. That is how it should be.
          </p>
        </div>
        <figure className="mt-16 wide:mt-0 wide:self-end">
          <p
            data-word
            aria-hidden="true"
            className="origin-bottom-left text-[clamp(12rem,34vw,30rem)] leading-[0.8] font-light tracking-[-0.06em] lining-nums text-wine"
          >
            6
          </p>
          <figcaption data-rise className="mt-6 text-[1.375rem] font-semibold">
            Six people a day, at most.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Two rooms drift past each other while the reason for them stays still between them. */
export function AboutRooms() {
  const moving = useMoving();
  const ref = useScene<HTMLElement>((el) => {
    const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo("[data-up]", { yPercent: 22 }, { yPercent: -22, ease: "none", scrollTrigger: st });
    gsap.fromTo("[data-down]", { yPercent: -22 }, { yPercent: 22, ease: "none", scrollTrigger: st });
  });
  return (
    <section ref={ref} className="overflow-hidden bg-blush px-5 py-20 wide:px-8 wide:py-24">
      <div className="grid gap-12 wide:min-h-[90svh] wide:grid-cols-[1fr_1.1fr_1fr] wide:items-center wide:gap-[4vw]">
        <div data-up={moving ? "" : undefined} className="relative aspect-[4/5]">
          <Image
            src="/images/about-room.webp"
            alt="A bright treatment room with a couch, a ring light and medical equipment"
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="wide:text-center">
          <Wave text="Time is the treatment" className="display" />
          <p data-rise className="mx-auto mt-8 max-w-[26rem] text-pretty">
            Every appointment is booked with room on either side. You won’t wait, and you won’t
            pass anyone in the corridor.
          </p>
        </div>
        <div data-down={moving ? "" : undefined} className="relative aspect-[4/5]">
          <Image
            src="/images/about-care.webp"
            alt="A clinician in a mask treats a woman's face while she lies back with her eyes closed"
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>
    </section>
  );
}

const promises = [
  ["You see the doctor", "Not a sales consultant. Dr Varadhan examines you and gives every injection herself."],
  ["You can say no", "There is no deposit and no deadline. Plans are valid for three months."],
  ["One price, written down", "Your plan shows the total, including the review visit and any top-up."],
  ["Nothing hidden in the bottle", "Products are opened in front of you, and batch numbers go in your record."],
  ["We stay in touch", "A call the next day and a review after two weeks, for every treatment."],
  ["Your photos stay yours", "We never share them without your written consent, and you can ask us to delete them."],
];

export function AboutPromises() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-reception]",
      { scale: 1.18 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
  return (
    <section ref={ref} className="bg-petal px-5 py-20 wide:grid wide:grid-cols-[5fr_7fr] wide:gap-[6vw] wide:px-8 wide:py-28">
      <div className="wide:sticky wide:top-[10svh] wide:self-start"><div className="relative aspect-[4/5] overflow-hidden wide:aspect-auto wide:h-[80svh]">
        <Image
          data-reception
          src="/images/about-reception.webp"
          alt="The clinic's reception, with a marble desk, a pale chair and shelves of skin care"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover will-change-transform"
        />
      </div></div>
      <div className="mt-16 wide:mt-0">
        <Wave text="What we promise" className="display" />
        <ul className="mt-10 grid gap-y-10 wide:mt-12 wide:gap-y-12">
          {promises.map(([title, text]) => (
            <li key={title} data-rise>
              <h3 className="text-[clamp(2.25rem,3.4vw,3.75rem)] leading-[1.02] font-light tracking-[-0.025em]">{title}</h3>
              <p className="mt-4 max-w-[32rem] text-pretty">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const people = [
  {
    name: "Dr Ila Varadhan",
    role: "Founder and lead doctor",
    text: "MBBS and MD in Dermatology, with a fellowship in aesthetic medicine. Fourteen years in practice, the last six in aesthetics only. She plans and gives every treatment.",
  },
  {
    name: "Priya Sundar",
    role: "Nurse in charge",
    text: "Nine years in dermatology nursing. Priya prepares you for treatment, stays with you afterwards, and makes the call the next morning.",
  },
  {
    name: "Kavin Raj",
    role: "Clinic coordinator",
    text: "Kavin books your visits, sends your written plan, and answers the phone. If you need something, start with him.",
  },
];

export function AboutPeople() {
  const ref = useScene<HTMLElement>();
  return (
    <section ref={ref} className="bg-wine px-5 py-20 text-petal wide:px-8 wide:py-28">
      <div className="wide:grid wide:grid-cols-[1fr_auto] wide:items-end wide:gap-[6vw]">
        <div>
          <Wave text="Who you will meet" className="display" />
          <p data-rise className="mt-6 max-w-[32rem] text-pretty">
            Three people run the clinic. You will see the same faces at every visit.
          </p>
        </div>
        <div data-rise className="relative mt-10 aspect-[4/5] overflow-hidden wide:mt-0 wide:h-[60svh]">
          <Image
            src="/images/about-room-two.webp"
            alt="The clinic's hallway, with glass doors to the treatment rooms on either side"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <ul className="mt-10 grid gap-14 wide:mt-10 wide:grid-cols-3 wide:gap-[4vw]">
        {people.map((p, i) => (
          <li key={p.name} data-rise={i * 0.08}>
            <h3 className="text-[clamp(2.25rem,3.4vw,3.75rem)] leading-[1.02] font-light tracking-[-0.025em]">{p.name}</h3>
            <p className="mt-3 font-semibold">{p.role}</p>
            <p className="mt-5 text-pretty">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
