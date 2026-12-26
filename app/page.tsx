import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero";
import TrustBar from "@/sections/TrustBar";
import CaseStudy from "@/sections/CaseStudy";
import LatestProjects from "@/sections/LatestProjects";
import Services from "@/sections/Services";
import Process from "@/sections/Process";
import Tools from "@/sections/Tools";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Testimonials from "@/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <CaseStudy />
      <LatestProjects />
      <About />
      <Services />
      <Process />
      <Tools />
      <Experience />
      <Skills />
      
      <Testimonials />
      <Contact />
      <Footer />
      
    </>
  );
}
