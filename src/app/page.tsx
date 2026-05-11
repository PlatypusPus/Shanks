import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ShortsRail } from "@/components/sections/ShortsRail";
import { Live } from "@/components/sections/Live";
import { OffCamera } from "@/components/sections/OffCamera";
import { Numbers } from "@/components/sections/Numbers";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Manifesto />
      <FeaturedWork />
      <ShortsRail />
      <Live />
      <OffCamera />
      <Numbers />
      <Contact />
      <Footer />
    </main>
  );
}
