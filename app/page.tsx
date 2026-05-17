import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import FeaturedProject from "@/components/FeaturedProject";
import Marquee from "@/components/Marquee";
import StudioPortrait from "@/components/StudioPortrait";
import Process from "@/components/Process";
import KnownFor from "@/components/KnownFor";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <FeaturedProject />
      <Marquee />
      <StudioPortrait />
      <Process />
      <KnownFor />
      <ContactFooter />
    </main>
  );
}
