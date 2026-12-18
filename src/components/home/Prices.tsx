"use client";

import { useScene } from "./useScene";
import { Wave } from "./Wave";

const packages = [
  {
    name: "First consultation",
    text: "Forty minutes with Dr Varadhan, skin scan and written plan. Taken off your first treatment.",
    price: "₹1,500",
    ask: "Not sure yet",
  },
  {
    name: "Soft lines",
    text: "Botox for forehead, frown and eyes, with a two-week check and any small top-up.",
    price: "from ₹18,000",
    ask: "Botox and fillers",
  },
  {
    name: "Even tone",
    text: "Four laser sessions for pigment or redness, with home care between visits.",
    price: "from ₹32,000",
    ask: "Laser",
  },
  {
    name: "Twelve-week skin",
    text: "Three microneedling sessions and three medical facials, spaced for healing.",
    price: "from ₹45,000",
    ask: "Skin rejuvenation",
  },
];

export function Prices() {
  const ref = useScene<HTMLElement>();
  return (
    <section ref={ref} id="prices" className="bg-petal py-28 wide:py-44">
      <div className="px-5 wide:flex wide:items-end wide:justify-between wide:gap-16 wide:px-8">
        <Wave text="Prices you can plan around" className="display wide:max-w-[56vw]" />
        <p data-rise className="mt-6 max-w-[27rem] text-pretty wide:mt-0">
          GST is included. Your written plan gives the exact total before you agree to anything.
        </p>
      </div>
      <ul className="mt-12 wide:mt-20">
        {packages.map((p, i) => (
          <li key={p.name} data-rise={i * 0.06}>
            <a
              href="#book"
              data-ask={p.ask}
              className="group relative grid gap-x-10 gap-y-2 overflow-hidden px-5 py-7 -outline-offset-4 sm:grid-cols-[1fr_auto] transition-colors duration-300 hover:text-petal focus-visible:text-petal wide:grid-cols-[1.1fr_1.2fr_auto] wide:items-center wide:px-8 wide:py-9"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-wine transition-transform duration-500 ease-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <span className="relative text-[clamp(2.25rem,3.6vw,4rem)] leading-[1.05] font-light tracking-[-0.025em] transition-transform duration-500 ease-expo wide:group-hover:translate-x-4">
                {p.name}
              </span>
              <span className="relative max-w-[30rem] text-pretty max-wide:sm:col-start-1 max-wide:sm:row-start-2">{p.text}</span>
              <span className="relative text-[1.625rem] wide:min-w-[13rem] wide:text-right wide:text-[2rem]">
                {p.price}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
