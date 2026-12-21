"use client";

import Image from "next/image";
import gsap from "gsap";
import { BookingForm } from "../home/BookingForm";
import { useScene } from "../home/useScene";
import { Wave } from "../home/Wave";

const next = [
  ["We call you back", "The same working day, from a Chennai number, to agree a time."],
  ["You get a short form", "A few questions about your health and medicines, to read before you come."],
  ["You meet the doctor", "Forty minutes, a skin scan, and a written plan to take home."],
];

export function ContactLead({ treatment }: { treatment?: string }) {
  const ref = useScene<HTMLElement>();
  return (
    <section ref={ref} className="bg-petal px-5 pt-28 pb-16 wide:grid wide:grid-cols-2 wide:gap-[6vw] wide:px-8 wide:pt-36 wide:pb-28">
      <div>
        <Wave
          as="h1"
          text="Book a consultation"
          className="text-[clamp(3.25rem,8vw,9rem)] leading-[0.95] font-light tracking-[-0.035em]"
        />
        <p data-rise className="mt-8 max-w-[30rem] text-[1.5rem] leading-[1.3] font-light text-pretty wide:mt-12 wide:text-[2rem]">
          ₹1,500 for forty minutes with Dr Varadhan, taken off your first treatment.
        </p>
        <ol className="mt-10 space-y-8 wide:mt-12">
          {next.map(([title, text], i) => (
            <li key={title} data-rise={0.1 + i * 0.07} className="max-w-[30rem]">
              <h2 className="text-[1.75rem] leading-tight font-light tracking-[-0.015em] wide:text-[2.25rem]">{title}</h2>
              <p className="mt-2 text-pretty">{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div data-rise="0.1" className="mt-16 self-start bg-blush p-5 sm:p-8 wide:sticky wide:top-28 wide:mt-0 wide:p-10">
        <BookingForm initial={treatment} />
      </div>
    </section>
  );
}

const hours = [
  ["Monday to Friday", "10 am to 7 pm"],
  ["Saturday", "10 am to 5 pm"],
  ["Sunday", "Closed"],
];

export function ContactVisit() {
  const ref = useScene<HTMLElement>((el) => {
    gsap.fromTo(
      "[data-photo]",
      { scale: 1.2 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true },
      },
    );
  });
  return (
    <section ref={ref} className="bg-blush wide:grid wide:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden wide:aspect-auto">
        <div data-photo className="will-change-transform absolute inset-0">
          <Image
            src="/images/contact-room.webp"
            alt="A calm treatment room in pale pink, with a cushioned couch and soft lamps"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="px-5 py-20 wide:px-[5vw] wide:py-28">
        <Wave text="Visiting us" className="display" />
        <dl className="mt-12 grid gap-10 sm:grid-cols-2 wide:mt-16">
          <div data-rise>
            <dt className="font-semibold">Where</dt>
            <dd className="mt-2 text-[1.5rem] leading-snug font-light">
              First floor, Nungambakkam, Chennai
            </dd>
          </div>
          <div data-rise="0.06">
            <dt className="font-semibold">Getting here</dt>
            <dd className="mt-2 text-pretty">
              Five minutes from Nungambakkam metro. Parking for four cars in front, and a lift.
            </dd>
          </div>
          <div data-rise="0.12">
            <dt className="font-semibold">Hours</dt>
            <dd className="mt-2">
              <table className="w-full">
                <tbody>
                  {hours.map(([day, time]) => (
                    <tr key={day}>
                      <th scope="row" className="py-1 pr-4 text-left font-normal">{day}</th>
                      <td className="py-1 text-right whitespace-nowrap">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </dd>
          </div>
          <div data-rise="0.18">
            <dt className="font-semibold">Please bring</dt>
            <dd className="mt-2 text-pretty">
              A list of your medicines, and the names of any skin products you use.
            </dd>
          </div>
        </dl>
        <figure data-rise className="mt-16 wide:mt-12">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/contact-corridor.webp"
              alt="A quiet corridor with pale floors and bamboo planters, leading to the treatment rooms"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3">The corridor to the treatment rooms, past the lift.</figcaption>
        </figure>
      </div>
    </section>
  );
}
