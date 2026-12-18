"use client";

import Image from "next/image";
import gsap from "gsap";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const questions = [
  {
    q: "Will it look obvious?",
    a: "It shouldn’t. We use small doses and review after two weeks. We would rather add a little later than do too much at once.",
  },
  {
    q: "Does it hurt?",
    a: "Most people describe a quick pinch or some warmth. We use numbing cream where it helps, and you can stop at any point.",
  },
  {
    q: "How do you keep treatments safe?",
    a: "A doctor gives every injection and sets every laser. Needles are single use, products are opened in front of you, and we note the batch number in your record.",
  },
  {
    q: "What happens afterwards?",
    a: "You leave with written aftercare for your treatment. We call the next day and see you again after two weeks. If anything worries you before that, you speak to the doctor.",
  },
  {
    q: "Who should wait?",
    a: "We don’t use Botox or fillers during pregnancy or breastfeeding, and some conditions and medicines need care. Tell us at your consultation, and we will say if it is better to wait.",
  },
];

export function Questions() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-drift]",
      { yPercent: -6, scale: 1.14 },
      {
        yPercent: 6,
        scale: 1.14,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
  return (
    <section ref={ref} id="questions" className="bg-blush wide:grid wide:grid-cols-[5fr_7fr]">
      <div className="relative aspect-[5/4] overflow-hidden wide:aspect-auto">
        <div data-drift className="absolute inset-0">
          <Image
            src="/images/home-serum.webp"
            alt="Hands hold a small brown glass dropper bottle"
            fill
            sizes="(min-width: 768px) 48vw, 110vw"
            className="object-cover object-[60%_60%]"
          />
        </div>
      </div>
      <div className="px-5 py-20 wide:px-[5vw] wide:py-40">
        <Wave text="Before you ask" className="display" />
        <div className="mt-10 wide:mt-16">
          {questions.map((item, i) => (
            <details key={item.q} name="questions" open={i === 0} className="answer py-2">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 text-[1.625rem] leading-tight font-light tracking-[-0.015em] wide:text-[2rem]">
                {item.q}
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="w-6 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M3 12h18" />
                  <path className="upright" d="M12 3v18" />
                </svg>
              </summary>
              <p className="max-w-[38rem] pt-2 pb-5 text-pretty">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
