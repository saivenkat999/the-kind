import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { BrewMorph } from "@/components/home/BrewMorph";
import { BrewMorphMobile } from "@/components/home/BrewMorphMobile";
import { Philosophy } from "@/components/home/Philosophy";
import { Gallery } from "@/components/home/Gallery";
import { Locations } from "@/components/home/Locations";

export default function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <Pillars />
      <BrewMorph />
      <BrewMorphMobile />
      <Philosophy />
      <Gallery />
      <Locations />
      <Footer />
    </>
  );
}
