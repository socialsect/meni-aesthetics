import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Booking } from "@/components/home/Booking";
import { Shell } from "@/components/site/Shell";
import { TreatmentBar } from "@/components/site/TreatmentBar";
import {
  TreatmentCare,
  TreatmentDays,
  TreatmentFacts,
  TreatmentFit,
  TreatmentLead,
  TreatmentMore,
} from "@/components/site/TreatmentPage";
import { detail, details } from "@/components/treatments";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return details.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = detail((await params).slug);
  return d ? { title: d.name, description: d.description } : {};
}

export default async function Treatment({ params }: Props) {
  const d = detail((await params).slug);
  if (!d) notFound();
  return (
    <Shell>
      <TreatmentLead d={d} />
      <TreatmentFacts d={d} />
      <TreatmentFit d={d} />
      <TreatmentDays d={d} />
      <TreatmentCare d={d} />
      <TreatmentMore d={d} />
      <TreatmentBar name={d.name} from={d.from} />
      <Booking
        title={`Ask about ${d.name.startsWith("Botox") ? d.name : d.name.toLowerCase()}`}
        treatment={d.name}
      />
    </Shell>
  );
}
