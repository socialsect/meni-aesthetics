import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-between p-5 md:p-8">
      <Link href="/" className="text-[2.25rem] leading-none font-medium tracking-tight">
        Meni
      </Link>
      <div>
        <h1 className="display">We can’t find that page</h1>
        <p className="mt-8 max-w-md">The link may be old, or the page may have moved.</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-14 items-center bg-wine px-8 font-semibold text-petal"
        >
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
