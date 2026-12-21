import type { Metadata } from "next";
import Link from "next/link";
import { Booking } from "@/components/home/Booking";
import { Shell } from "@/components/site/Shell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <section className="flex min-h-svh flex-col justify-end bg-petal px-5 pt-32 pb-20 wide:px-8 wide:pb-28">
        <h1 className="text-[clamp(3.25rem,9vw,10rem)] leading-[0.95] font-light tracking-[-0.035em]">
          We can’t find that page
        </h1>
        <p className="mt-8 max-w-md text-pretty">The link may be old, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href="/"
            className="inline-flex min-h-14 items-center bg-wine px-8 font-semibold text-petal transition-colors duration-200 hover:bg-ink"
          >
            Go to the homepage
          </Link>
          <Link href="/treatments" className="link link-on py-2 font-semibold">
            See treatments
          </Link>
        </div>
      </section>
      <Booking cta={false} />
    </Shell>
  );
}
