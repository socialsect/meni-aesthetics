"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const pages = [
  { name: "Treatments", href: "#treatments" },
  { name: "Results", href: "#results" },
  { name: "The doctor", href: "#doctor" },
  { name: "Book", href: "#book" },
];

/** `bar` is the copy that follows the page once the first scene is over. */
export function Header({ bar = false, shown = true }: { bar?: boolean; shown?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    document.documentElement.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", close);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      inert={!shown && !open}
      className={`inset-x-0 top-0 flex items-center justify-between p-4 pl-5 text-ink ${
        bar
          ? `fixed z-30 bg-petal transition-[translate] duration-500 ease-expo wide:px-8 wide:py-4 ${shown || open ? "" : "-translate-y-full"}`
          : "absolute z-20 wide:p-8"
      }`}
    >
      <Link
        href="/"
        data-tint
        className="relative z-10 text-[1.75rem] leading-none wide:text-[2.25rem] font-medium tracking-tight"
      >
        Meni
      </Link>

      <nav
        aria-label="Main"
        className="hidden w-[calc(44vw-2rem)] justify-between wide:flex"
      >
        {pages.map((page) => (
          <a key={page.href} href={page.href} data-tint className="link py-2">
            {page.name}
          </a>
        ))}
      </nav>

      <button
        type="button"
        data-tint
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="relative z-10 -my-3 min-h-12 py-3 pl-6 wide:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id={id}
            aria-label="Main"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 flex h-svh flex-col justify-end gap-2 bg-petal p-5 pb-10 text-ink wide:hidden"
          >
            {pages.map((page) => (
              <a
                key={page.href}
                href={page.href}
                onClick={() => setOpen(false)}
                className="py-1 text-5xl font-light tracking-tight"
              >
                {page.name}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
