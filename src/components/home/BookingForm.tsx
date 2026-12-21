"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { treatments } from "../treatments";

type Errors = Partial<Record<"name" | "phone" | "date", string>>;

const pad = (n: number) => String(n).padStart(2, "0");
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const never = () => () => {};
const UNSURE = "Not sure yet";

const field =
  "mt-2 block h-14 w-full appearance-none rounded-none border-0 bg-petal px-4 text-ink caret-wine outline-offset-2 aria-invalid:outline-2 aria-invalid:outline-wine";

function Wrong({ id, text }: { id: string; text?: string }) {
  return (
    <p id={id} role={text ? "alert" : undefined} className="mt-1 text-[1.0625rem] font-semibold text-wine empty:hidden">
      {text}
    </p>
  );
}

export function BookingForm({ initial = UNSURE }: { initial?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ name: string; treatment: string; date: string } | null>(null);
  const [treatment, setTreatment] = useState(initial);
  const earliest = useSyncExternalStore(never, tomorrow, () => "");
  const thanks = useRef<HTMLHeadingElement>(null);

  // Any link with data-ask fills in the treatment it belongs to.
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const ask = (e.target as Element).closest<HTMLElement>("[data-ask]")?.dataset.ask;
      if (!ask) return;
      setTreatment(ask);
      setSent(null);
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  useEffect(() => thanks.current?.focus({ preventScroll: true }), [sent]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).replace(/[\s()-]/g, "");
    const date = String(data.get("date"));
    const day = new Date(`${date}T12:00`);
    const found: Errors = {};
    if (!name) found.name = "Tell us your name.";
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(phone)) found.phone = "Enter a 10-digit mobile number.";
    if (!date) found.date = "Choose a date.";
    else if (date < tomorrow()) found.date = "Choose a date from tomorrow on.";
    else if (day.getDay() === 0) found.date = "We are closed on Sundays. Choose another day.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    setSent({
      name,
      treatment,
      date: day.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }),
    });
  };

  if (sent) {
    return (
      <div className="flex min-h-[30rem] flex-col justify-center">
        <h3
          ref={thanks}
          tabIndex={-1}
          className="text-[2.5rem] leading-[1.05] font-light tracking-[-0.025em] break-words outline-none"
        >
          Thank you, {sent.name}
        </h3>
        <p className="mt-5 text-pretty">
          You asked for {sent.date}, about{" "}
          {sent.treatment === UNSURE
            ? "what would suit you"
            : sent.treatment.toLowerCase().replace("botox", "Botox")}
          .
        </p>
        <p className="mt-3 text-pretty">
          This is a demonstration site, so nothing was sent. On the live site, the clinic would call
          you to confirm a time.
        </p>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="link link-on mt-6 min-h-12 cursor-pointer self-start font-semibold"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="font-semibold">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby="name-wrong"
          className={field}
        />
        <Wrong id="name-wrong" text={errors.name} />
      </div>
      <div>
        <label htmlFor="phone" className="font-semibold">
          Mobile number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby="phone-wrong"
          className={field}
        />
        <Wrong id="phone-wrong" text={errors.phone} />
      </div>
      <div>
        <label htmlFor="treatment" className="font-semibold">
          Treatment of interest
        </label>
        <select
          id="treatment"
          name="treatment"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className={`${field} choose`}
        >
          <option>{UNSURE}</option>
          {treatments.map((t) => (
            <option key={t.name}>{t.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="date" className="font-semibold">
          Preferred date
        </label>
        <input
          id="date"
          name="date"
          type="date"
          min={earliest || undefined}
          aria-invalid={!!errors.date}
          aria-describedby="date-wrong"
          className={field}
        />
        <Wrong id="date-wrong" text={errors.date} />
      </div>
      <button
        type="submit"
        className="min-h-16 w-full cursor-pointer bg-wine px-8 font-semibold text-petal transition-[background-color,scale] duration-200 hover:bg-ink active:scale-[0.98]"
      >
        Request a consultation
      </button>
    </form>
  );
}
