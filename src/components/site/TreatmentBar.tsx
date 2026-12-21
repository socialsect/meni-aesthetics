"use client";

import { useEffect, useState } from "react";

const parts = [
  ["fit", "Is it for you"],
  ["recovery", "Recovery"],
  ["prices", "Prices"],
  ["questions", "Questions"],
] as const;

/**
 * A bar along the foot of the screen once the first screen has passed: where you are on the page,
 * a jump to each part, the price and the way to book. It steps aside when the booking form arrives.
 */
export function TreatmentBar({ name, from }: { name: string; from: string }) {
  const [shown, setShown] = useState(false);
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const lead = document.getElementById("overview");
    const book = document.getElementById("book");
    let past = false;
    let atForm = false;
    const update = () => setShown(past && !atForm);
    const leadSeen = new IntersectionObserver(([e]) => {
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    const bookSeen = new IntersectionObserver(
      ([e]) => {
        atForm = e.isIntersecting || e.boundingClientRect.top < 0;
        update();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    const partSeen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setNow(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (lead) leadSeen.observe(lead);
    if (book) bookSeen.observe(book);
    for (const [id] of parts) {
      const el = document.getElementById(id);
      if (el) partSeen.observe(el);
    }
    return () => {
      leadSeen.disconnect();
      bookSeen.disconnect();
      partSeen.disconnect();
    };
  }, []);

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 bg-ink text-petal transition-transform duration-500 ease-expo ${shown ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="flex min-h-16 items-center justify-between gap-6 pl-5 wide:pl-8">
        <p className="font-semibold">
          {name}
          <span className="hidden font-normal sm:inline"> · from {from}</span>
        </p>
        <nav aria-label="On this page" className="hidden items-center gap-8 wide:flex">
          {parts.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={now === id ? "true" : undefined}
              className="link py-2"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#book"
          className="group inline-flex min-h-16 items-center gap-4 bg-wine px-6 font-semibold text-petal transition-colors duration-200 hover:bg-[#7a1a33] wide:px-10"
        >
          Book<span className="hidden wide:inline">&nbsp;a consultation</span>
          <svg aria-hidden viewBox="0 0 32 16" className="w-6 transition-transform duration-500 ease-expo group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 8h28M23 2l7 6-7 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
