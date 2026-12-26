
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

      <main id="main-content">

        {/* PROFESSIONAL INTRODUCTION */}
        <Hero />

        {/* TRUST AND CREDIBILITY */}
        <TrustBar />

        {/* ORIGINAL SEO CASE STUDY */}
        <CaseStudy />

        {/* LATEST CLIENT PROJECTS */}
        <LatestProjects />

        {/* CAREER EXPERIENCE */}
        <Experience />

        {/* SEO EXPERTISE */}
        <Skills />

        {/* PROFESSIONAL CAPABILITIES */}
        <Services />

        {/* SEO METHODOLOGY */}
        <Process />

        {/* PROFESSIONAL TOOLKIT */}
        <Tools />

        {/* PERSONAL PROFILE */}
        <About />

        {/* CLIENT FEEDBACK */}
        <Testimonials />

        {/* HIRING AND COLLABORATION */}
        <Contact />

      </main>

      <Footer />
    </>
  );
}
