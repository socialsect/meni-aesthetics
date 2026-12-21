import type { Metadata } from "next";
import { Booking } from "@/components/home/Booking";
import { ResultLead, ResultRecord, ResultTimes } from "@/components/site/ResultsPage";
import { Shell } from "@/components/site/Shell";

export const metadata: Metadata = {
  title: "Results",
  description:
    "How long each treatment takes to show, how Meni photographs your progress, and what a written treatment plan looks like.",
};

export default function ResultsPage() {
  return (
    <Shell>
      <ResultLead />
      <ResultTimes />
      <ResultRecord />
      <Booking form={false} title="See your own progress" text="Your first visit includes a skin scan and photos, so every change after it can be measured." />
    </Shell>
  );
}
