import Hero from "@/app/components/sections/Hero";
import About from "@/app/components/sections/About";
import Skills from "@/app/components/sections/Skills";
import Experience from "@/app/components/sections/Experience";
import Projects from "@/app/components/sections/Projects";
import Architecture from "@/app/components/sections/Architecture";
import Education from "@/app/components/sections/Education";
import Contact from "@/app/components/sections/Contact";
import Footer from "@/app/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Architecture />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
