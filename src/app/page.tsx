import { Hero } from "@/components/Hero";
import { Booking } from "@/components/home/Booking";
import { Doctor } from "@/components/home/Doctor";
import { Journey } from "@/components/home/Journey";
import { Prices } from "@/components/home/Prices";
import { Questions } from "@/components/home/Questions";
import { Quotes } from "@/components/home/Quotes";
import { Results } from "@/components/home/Results";
import { Rooms } from "@/components/home/Rooms";
import { TopBar } from "@/components/home/TopBar";

export default function Home() {
  return (
    <>
      <TopBar after="why" />
      <main>
        <Hero />
        <Rooms />
        <Doctor />
        <Journey />
        <Results />
        <Quotes />
        <Prices />
        <Questions />
        <Booking live />
      </main>
    </>
  );
}
