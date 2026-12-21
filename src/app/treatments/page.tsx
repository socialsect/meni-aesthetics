import type { Metadata } from "next";
import { Booking } from "@/components/home/Booking";
import { Shell } from "@/components/site/Shell";
import { TreatmentIntro, TreatmentStack } from "@/components/site/TreatmentList";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Botox and fillers, laser, skin rejuvenation, body contouring and medical facials in Chennai, each planned and given by Dr Ila Varadhan.",
};

export default function Treatments() {
  return (
    <Shell>
      <TreatmentIntro />
      <TreatmentStack />
      <Booking
        form={false}
        title="Not sure which one?"
        text="That is what the consultation is for. Forty minutes with the doctor, a skin scan and a written plan, for ₹1,500."
      />
    </Shell>
  );
}
