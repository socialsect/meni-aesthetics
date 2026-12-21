import type { Metadata } from "next";
import { Booking } from "@/components/home/Booking";
import { AboutLead, AboutPeople, AboutPromises, AboutRooms } from "@/components/site/About";
import { Shell } from "@/components/site/Shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meni is a small, doctor-led aesthetics clinic in Nungambakkam, Chennai. Six appointments a day, written plans and one price.",
};

export default function About() {
  return (
    <Shell>
      <AboutLead />
      <AboutRooms />
      <AboutPromises />
      <AboutPeople />
      <Booking form={false} title="Meet the doctor first" text="Forty minutes, a skin scan and a written plan. Nothing is treated at a first visit." />
    </Shell>
  );
}
