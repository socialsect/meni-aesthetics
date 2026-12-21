"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Header } from "./Header";
import {
  COVER_FULL,
  COVER_GONE,
  COVER_REST,
  COVER_START,
  createStage,
  isUpright,
  pictureFrame,
  TURN_START,
  type Stage,
} from "./stage";
import { treatments } from "./treatments";

const loadSilk = () => import("./SilkCanvas");
const SilkCanvas = dynamic(loadSilk, { ssr: false });
// Start fetching the cloth while the page is still hydrating, not after.
if (typeof window !== "undefined") void loadSilk();

/** The scroll, in screens: the cloth closes, carries the heading, then opens on the ring of pictures,
 *  which unfolds around the viewer and turns from one treatment to the next. */
const CLOSE = 0.9;
const OPEN = 1.55;
const FIRST = 3.45;
const STEP = 0.78;
const LENGTH = FIRST + STEP * (treatments.length - 1) + 0.35;

/** If WebGL fails, the still photograph underneath stays on screen. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const WIDE = "(min-width: 768px) and (min-aspect-ratio: 95/100)";

const hasWebGL = () => {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<Stage>(createStage());
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  // The still stays underneath until the moving version has faded in over it.
  const [covered, setCovered] = useState(false);
  // Until the cloth is drawn, a plain field of its colour stands in for it. It goes when
  // there will be no cloth (reduced motion, no WebGL) or the cloth takes too long.
  const [plain, setPlain] = useState(false);
  const [slow, setSlow] = useState(false);
  // The words of the scene show only once the timeline has put them in their first place.
  const [armed, setArmed] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const goTo = useRef<(i: number) => void>(() => {});

  // Everything below moves when the scene takes its full height.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();
  }, [live]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) {
      const frame = requestAnimationFrame(() => setPlain(true));
      return () => cancelAnimationFrame(frame);
    }
    const frame = requestAnimationFrame(() => setLive(true));
    const seen = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (root.current) seen.observe(root.current);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (ready || plain) return;
    const wait = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(wait);
  }, [ready, plain]);

  // The cloth covers everything, then is drawn back to the side. Scrolling closes it
  // again over the portrait, and when it opens the gallery is behind it.
  useEffect(() => {
    const el = root.current;
    if (!ready || !el) return;
    gsap.registerPlugin(ScrollTrigger);
    const s = stage.current;
    const draw = { intro: 0, close: 0, open: 0 };
    const all = (q: string) => [...el.querySelectorAll<HTMLElement>(q)];
    const screen = all("[data-screen]")[0];
    const tints = all("[data-tint]");
    const panels = all("[data-treatment]").map((node) => ({
      node,
      letters: [...node.querySelectorAll<HTMLElement>("[data-letter]")],
      note: node.querySelector<HTMLElement>("[data-note]")!,
    }));
    const hit = all("[data-hit]")[0] as HTMLAnchorElement;
    const { interpolate, clamp } = gsap.utils;
    let held = COVER_REST;
    let upright = false;
    let centres: number[] = [];
    let front = -2;

    const set = () => {
      const rest = interpolate(COVER_START, held, draw.intro);
      s.cover = interpolate(interpolate(rest, COVER_FULL, draw.close), COVER_GONE, draw.open);
      s.gallery = draw.open > 0;
      screen.style.backgroundColor = s.gallery ? "var(--color-wine)" : "";
      // Each word in the header changes as the edge of the cloth passes it.
      const bare = 1 - s.cover;
      tints.forEach((t, i) =>
        t.toggleAttribute("data-light", s.gallery && bare > (upright ? 0.06 : centres[i])),
      );
      // The words wait until the ring has opened out.
      const wait = 1.5 * clamp(0, 1, s.ring / 0.35);
      panels.forEach(({ node, letters, note }, i) => {
        const d = wait > 0 ? Math.max(i - s.turn, wait) : i - s.turn;
        const near = Math.abs(d);
        // Later letters have further to come, so the word arrives as a wave.
        letters.forEach((letter, k) => {
          letter.style.transform = `translateY(${clamp(-150, 150, d * (170 + k * 26))}%)`;
        });
        note.style.transform = `translateY(${clamp(-40, 40, d * 60)}px)`;
        note.style.opacity = String(clamp(0, 1, 1 - near * 2.6));
        node.style.pointerEvents = near < 0.4 ? "auto" : "none";
      });
      const now = s.gallery && s.ring < 0.1 ? Math.round(s.turn) : -1;
      if (now !== front) {
        front = now;
        hit.style.display = now < 0 ? "none" : "block";
        if (now >= 0) hit.href = treatments[now].href;
      }
    };

    const measure = () => {
      upright = isUpright(innerWidth, innerHeight);
      centres = tints.map((t) => {
        const r = t.getBoundingClientRect();
        return (r.left + r.width / 2) / innerWidth;
      });
      // On phones the cloth reaches high enough to sit behind all of the intro.
      const first = el.querySelector<HTMLElement>("[data-intro] h1");
      held = COVER_REST;
      if (upright && first) {
        const block = first.offsetParent as HTMLElement;
        const below = block.offsetHeight - first.offsetTop + 24;
        held = Math.max(held, (below + innerWidth * 0.092) / innerHeight);
      }
      const f = pictureFrame(innerWidth, innerHeight);
      hit.style.width = `${f.w}px`;
      hit.style.height = `${f.h}px`;
      hit.style.top = `${f.y - f.h / 2}px`;
      set();
    };
    measure();

    const intro = gsap.to(draw, {
      intro: 1,
      duration: 2.2,
      ease: "power3.out",
      onUpdate: set,
    });
    const swap = setTimeout(() => setCovered(true), 700);
    const arm = requestAnimationFrame(() => setArmed(true));

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: set,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onRefresh: measure,
        },
      });
      tl.to("[data-intro]", { y: -70, autoAlpha: 0, duration: 0.42, ease: "power1.in" }, 0.06)
        .to(s, { zoom: 1, duration: CLOSE, ease: "power1.inOut" }, 0)
        .to(draw, { close: 1, duration: CLOSE - 0.1, ease: "power2.inOut" }, 0.1)
        .fromTo(
          "[data-line]",
          { yPercent: 130, rotation: 9 },
          { yPercent: 0, rotation: 0, duration: 0.4, stagger: 0.016, ease: "power3.out" },
          0.58,
        )
        .fromTo("[data-promise]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22 }, 0.92)
        .to("[data-line]", { yPercent: -130, duration: 0.28, stagger: 0.008, ease: "power2.in" }, OPEN - 0.12)
        .to("[data-promise]", { autoAlpha: 0, duration: 0.16 }, OPEN - 0.12)
        .to(draw, { open: 1, duration: 0.95, ease: "power2.inOut" }, OPEN + 0.1)
        .fromTo(s, { turn: TURN_START }, { turn: 0, duration: 1.45, ease: "power2.out" }, OPEN + 0.1)
        .fromTo(s, { ring: 1 }, { ring: 0, duration: 0.85, ease: "power2.inOut" }, OPEN + 1);
      for (let i = 1; i < treatments.length; i++) {
        tl.to(
          s,
          { turn: i, duration: STEP * 0.78, ease: "power2.inOut" },
          FIRST + STEP * (i - 1) + STEP * 0.22,
        );
      }
      tl.to({}, { duration: 0.01 }, LENGTH - 0.01);

      goTo.current = (i) => {
        const st = tl.scrollTrigger!;
        const at = (FIRST + STEP * i + 0.06) / LENGTH;
        scrollTo({ top: st.start + (st.end - st.start) * at, behavior: "instant" });
      };
    }, el);

    return () => {
      ctx.revert();
      intro.kill();
      clearTimeout(swap);
      cancelAnimationFrame(arm);
    };
  }, [ready]);

  return (
    <section
      ref={root}
      className="relative"
      style={live ? { height: `${(LENGTH + 1) * 100}svh` } : undefined}
    >
      {live && (
        <span id="treatments" className="absolute" style={{ top: `${(FIRST + 0.06) * 100}svh` }} />
      )}
      <div data-screen className={live ? "sticky top-0 h-svh overflow-hidden" : "relative"}>
        <Header />
        <link rel="preload" as="image" href="/images/hero-cloth.webp" media={WIDE} fetchPriority="high" />
        <link rel="preload" as="image" href="/images/hero-cloth-small.webp" media={`not all and ${WIDE}`} fetchPriority="high" />
        <link rel="preload" as="image" href="/images/hero-portrait-mid.webp" media="(min-width: 768px)" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/images/hero-portrait-small.webp" media="(max-width: 767.98px)" crossOrigin="anonymous" />

        {/* Still version: first paint, reduced motion, and no WebGL. */}
        <div
          className={`absolute inset-x-0 top-0 h-[54svh] overflow-hidden wide:h-svh wide:w-1/2 bg-blush ${covered ? "invisible" : "still"}`}
        >
          {/* Placed exactly where the moving version draws the same file, so the swap is invisible. */}
          <div className="absolute top-14 left-0 aspect-[9/5] w-[min(216vw,112.5svh)] wide:top-21 wide:w-[180svh]">
          <Image
            src="/images/hero-portrait.webp"
            alt="A woman with curly hair and clear skin, one hand resting on her cheek"
            fill
            preload
            sizes="180vh"
            className="object-cover"
          />
          </div>
        </div>

        {!plain && !slow && !covered && (
          <div data-veil aria-hidden className="absolute inset-0">
          <picture>
            {/* A still of the cloth as it first covers the screen, so the first paint is already the design. */}
            <source media={WIDE} srcSet="/images/hero-cloth.webp" />
            <img src="/images/hero-cloth-small.webp" alt="" className="absolute inset-0 size-full object-cover" />
          </picture>
          </div>
        )}
        <noscript>
          <style>{"[data-veil]{display:none}"}</style>
        </noscript>

        {live && (
          <div
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <Quiet>
              <SilkCanvas stage={stage} active={onScreen} onReady={() => setReady(true)} />
            </Quiet>
          </div>
        )}

        <div
          data-intro
          className="relative z-10 flex min-h-svh flex-col justify-end p-5 pb-8 wide:ml-[56vw] wide:justify-center wide:p-0 wide:pr-8"
        >
          <h1 className="display rise">Good skin, in a doctor’s hands</h1>
          <p className="rise mt-5 max-w-[29rem] text-pretty [animation-delay:90ms] wide:mt-9 wide:text-[1.375rem]">
            Meni is a private aesthetics clinic in Chennai for Botox and fillers, laser, skin
            rejuvenation, body contouring and facials.
          </p>
          <div className="rise mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 [animation-delay:180ms] wide:mt-10">
            <motion.a
              href="#book"
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className="inline-flex min-h-14 items-center bg-wine px-8 font-semibold text-petal transition-colors duration-200 hover:bg-ink"
            >
              Book a consultation
            </motion.a>
            <Link href="/treatments" className="link link-on py-2 font-semibold">
              See treatments
            </Link>
          </div>
        </div>

        {live ? (
          <Scene onFocus={(i) => goTo.current(i)} shown={armed} />
        ) : (
          <StillTreatments />
        )}
      </div>
    </section>
  );
}

const promise = "Every plan starts with a consultation and an honest opinion.";

/** A line whose letters move one after another. Screen readers get the whole text elsewhere. */
function Letters({ text, mark }: { text: string; mark: "line" | "letter" }) {
  return (
    <span aria-hidden className="block whitespace-pre">
      {[...text].map((letter, i) => (
        <span
          key={i}
          {...{ [`data-${mark}`]: "" }}
          className="inline-block origin-bottom-left"
          style={mark === "letter" ? { transform: "translateY(150%)" } : undefined}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

/** The words of the scene: the heading on the cloth, then one treatment at a time. */
function Scene({ shown, onFocus }: { shown: boolean; onFocus: (i: number) => void }) {
  return (
    <div className={shown ? "" : "invisible"}>
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center p-5 wide:p-8">
        <h2
          aria-label="We look before we treat"
          className="text-[clamp(3.25rem,10.5vw,12rem)] leading-[0.95] font-light tracking-[-0.035em] short:text-[4rem]">
          <span className="block overflow-hidden pb-[0.12em]">
            <Letters text="We look" mark="line" />
          </span>{" "}
          <span className="-mt-[0.12em] block overflow-hidden pb-[0.16em]">
            <Letters text="before we treat" mark="line" />
          </span>
        </h2>
        <p data-promise style={{ opacity: 0, visibility: "hidden" }} className="mt-4 max-w-[29rem] text-pretty wide:mt-6 wide:text-[1.375rem]">
          {promise}
        </p>
      </div>

      <a
        data-hit
        aria-hidden
        tabIndex={-1}
        href={treatments[0].href}
        className="absolute left-1/2 z-10 hidden -translate-x-1/2"
      />

      <ul className="text-petal">
        {treatments.map((t, i) => (
          <li
            key={t.href}
            data-treatment
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 pb-7 wide:flex wide:items-end wide:justify-between wide:gap-12 wide:p-8"
          >
            <h3 className="display overflow-hidden pb-[0.2em] whitespace-nowrap max-wide:text-[clamp(2.25rem,11vw,5rem)] wide:-mb-[0.2em]">
              <span className="sr-only">{t.name}</span>
              <Letters text={t.name} mark="letter" />
            </h3>
            <div data-note className="opacity-0 wide:w-[22rem] wide:shrink-0">
              <p className="text-pretty wide:min-h-0">{t.note}</p>
              <Link
                href={t.href}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && onFocus(i)}
                className="link link-on mt-1 inline-block py-2 font-semibold"
              >
                See {t.name.startsWith("Botox") ? t.name : t.name.toLowerCase()}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The same content without the scene: reduced motion, no WebGL, no script. */
function StillTreatments() {
  return (
    <div id="treatments" className="relative bg-wine px-5 py-20 text-petal wide:px-8 wide:py-32">
      <h2 className="display">We look before we treat</h2>
      <p className="mt-5 max-w-[29rem] text-pretty">{promise}</p>
      <ul className="mt-12 grid gap-x-8 gap-y-14 wide:mt-20 wide:grid-cols-6">
        {treatments.map((t, i) => (
          <li key={t.href} className={i < 2 ? "wide:col-span-3" : "wide:col-span-2"}>
            <Link href={t.href} className="link block">
              <Image
                src={`${t.image}.webp`}
                alt={t.alt}
                width={1500}
                height={1200}
                sizes={i < 2 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="w-full"
              />
              <h3 className="mt-5 text-[2rem] leading-tight font-light">{t.name}</h3>
            </Link>
            <p className="mt-1">{t.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
