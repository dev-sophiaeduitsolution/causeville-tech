import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyCauseVille } from "@/components/sections/WhyCauseVille";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { CallToAction } from "@/components/sections/CallToAction";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyCauseVille />
      <WhoWeServe />
      <CallToAction />
      <Contact />
    </>
  );
}
