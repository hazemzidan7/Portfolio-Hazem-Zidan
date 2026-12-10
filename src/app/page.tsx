import { Hero } from "@/components/home/hero";
import { SelectedProjects } from "@/components/home/selected-projects";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Contact } from "@/components/home/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
