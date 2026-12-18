"use client";

import dynamic from "next/dynamic";
import { BookingForm } from "./BookingForm";
import { Near } from "./Near";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const RoomCanvas = dynamic(() => import("./RoomCanvas"), { ssr: false });

const links = [
  ["Treatments", "#treatments"],
  ["Consultation", "#consultation"],
  ["Results", "#results"],
  ["Prices", "#prices"],
  ["Questions", "#questions"],
];

/** The booking form and the footer share one room of wine satin. */
export function Booking() {
  const ref = useScene<HTMLDivElement>();
  return (
    <div ref={ref} className="relative overflow-hidden bg-wine text-petal">
      <Near className="absolute inset-0">{(active) => <RoomCanvas active={active} />}</Near>
      <section
        id="book"
        className="relative grid gap-12 px-5 py-28 wide:grid-cols-2 wide:gap-[6vw] wide:px-8 wide:py-40"
      >
        <div className="flex flex-col justify-between gap-12">
          <div>
            <Wave text="Come in and talk first" className="display" />
            <p data-rise className="mt-6 max-w-[29rem] text-pretty wide:mt-9 wide:text-[1.375rem]">
              Tell us when suits you. We call back the same day to agree a time. Nothing is treated
              at a first visit.
            </p>
          </div>
          <dl data-rise className="grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Where</dt>
              <dd className="mt-1">Nungambakkam, Chennai</dd>
            </div>
            <div>
              <dt className="font-semibold">When</dt>
              <dd className="mt-1">Monday to Saturday, 10 am to 7 pm</dd>
            </div>
          </dl>
        </div>
        <div data-rise="0.1" className="bg-blush p-5 text-ink sm:p-8 wide:p-10">
          <BookingForm />
        </div>
      </section>

      <footer className="relative px-5 pb-8 wide:px-8">
        <p
          aria-hidden
          data-wave
          className="-ml-[0.05em] overflow-hidden whitespace-nowrap text-[calc(51vw-1.4rem)] leading-[0.82] wide:text-[calc(51vw-2.2rem)] font-light tracking-[-0.05em] select-none"
        >
          {[..."Meni"].map((letter, i) => (
            <span key={i} data-char className="inline-block origin-bottom-left">
              {letter}
            </span>
          ))}
        </p>
        <div className="mt-10 flex flex-col gap-6 wide:flex-row wide:items-end wide:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8">
            {links.map(([name, href]) => (
              <a key={href} href={href} className="link py-2">
                {name}
              </a>
            ))}
          </nav>
          <p className="max-w-[34rem] text-[1.0625rem] text-pretty wide:text-right">
            Meni is a concept clinic. The people pictured are models. Photographs from Pexels.
          </p>
        </div>
      </footer>
    </div>
  );
}
