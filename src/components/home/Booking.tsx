"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "./BookingForm";
import { Near } from "./Near";
import { useScene } from "./useScene";
import { Wave } from "./Wave";

const RoomCanvas = dynamic(() => import("./RoomCanvas"), { ssr: false });

const links = [
  ["Home", "/"],
  ["Treatments", "/treatments"],
  ["Results", "/results"],
  ["About", "/about"],
  ["Book", "/contact"],
];

type Props = {
  /** The form itself, or a link to the booking page. */
  form?: boolean;
  title?: string;
  text?: string;
  /** Fills in the form's treatment. */
  treatment?: string;
  /** False leaves only the footer, for a page that already holds the form. */
  cta?: boolean;
  /** The moving satin, for the homepage. Other pages show a still of it, which costs nothing to scroll. */
  live?: boolean;
};

/** The booking form and the footer share one room of wine satin. */
export function Booking({
  form = true,
  title = "Come in and talk first",
  text = "Tell us when suits you. We call back the same day to agree a time. Nothing is treated at a first visit.",
  treatment,
  cta = true,
  live = false,
}: Props) {
  const ref = useScene<HTMLDivElement>();
  return (
    <div ref={ref} className="relative overflow-hidden bg-wine text-petal">
      {live ? (
        <Near className="absolute inset-0">{(active) => <RoomCanvas active={active} />}</Near>
      ) : (
        <Image aria-hidden src="/images/satin-wine.webp" alt="" fill sizes="100vw" className="object-cover" />
      )}
      {cta && (
      <section
        id={form ? "book" : undefined}
        className="relative grid gap-12 px-5 py-20 wide:grid-cols-2 wide:gap-[6vw] wide:px-8 wide:py-28"
      >
        <div className="flex flex-col justify-between gap-12">
          <div>
            <Wave text={title} className="display" />
            <p data-rise className="mt-6 max-w-[29rem] text-pretty wide:mt-9 wide:text-[1.375rem]">
              {text}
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
        {form ? (
          <div data-rise="0.1" className="bg-blush p-5 text-ink sm:p-8 wide:p-10">
            <BookingForm initial={treatment} />
          </div>
        ) : (
          <div data-rise="0.1" className="flex items-end wide:justify-end">
            <Link
              href="/contact"
              className="group inline-flex min-h-20 items-center gap-6 bg-petal px-10 text-[1.5rem] font-semibold text-wine transition-colors duration-300 hover:bg-blush"
            >
              Book a consultation
              <svg aria-hidden viewBox="0 0 32 16" className="w-8 transition-transform duration-500 ease-expo group-hover:translate-x-2" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8h28M23 2l7 6-7 6" />
              </svg>
            </Link>
          </div>
        )}
      </section>
      )}

      <footer className={`relative px-5 pb-8 wide:px-8 ${cta ? "" : "pt-16 wide:pt-20"}`}>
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
              <Link key={href} href={href} className="link py-2">
                {name}
              </Link>
            ))}
          </nav>
          <p className="max-w-[34rem] text-[1.0625rem] text-pretty wide:text-right">
            Meni is a concept clinic. The people pictured are models. Photographs courtesy of Pexels.
          </p>
        </div>
      </footer>
    </div>
  );
}
