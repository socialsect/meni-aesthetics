import type { Metadata } from "next";
import { Booking } from "@/components/home/Booking";
import { ContactLead, ContactVisit } from "@/components/site/Contact";
import { Shell } from "@/components/site/Shell";
import { treatments } from "@/components/treatments";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Book a ₹1,500 consultation with Dr Ila Varadhan at Meni, Nungambakkam, Chennai. We call back the same working day.",
};

type Props = { searchParams: Promise<{ treatment?: string }> };

export default async function Contact({ searchParams }: Props) {
  const asked = (await searchParams).treatment;
  const treatment = treatments.find((t) => t.name === asked)?.name;
  return (
    <Shell>
      <ContactLead treatment={treatment} />
      <ContactVisit />
      <Booking cta={false} />
    </Shell>
  );
}
