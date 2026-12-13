import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechStrip } from "@/components/TechStrip";
import { Stats } from "@/components/Stats";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Stack } from "@/components/Stack";
import { Writing } from "@/components/Writing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <TechStrip />
        <Stats />
        <Projects />
        <About />
        <Stack />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
