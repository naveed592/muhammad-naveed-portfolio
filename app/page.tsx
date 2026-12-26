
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
import Container from "@/components/common/Container";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content">

        <Hero />

        <LatestProjects />

        <CaseStudy />

        <Experience />

        <Skills />

        <section
          id="additional-expertise"
          className="bg-[#050505] pb-12"
        >
          <Container>
            <details className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1019]">
              <summary className="cursor-pointer px-6 py-5 text-base font-semibold text-white transition hover:bg-white/5 sm:px-8">
                Explore SEO Services, Methodology & Tools
              </summary>

              <div className="border-t border-white/10">
                <Services />
                <Process />
                <Tools />
              </div>
            </details>
          </Container>
        </section>

        <About />

        <TrustBar />

        <Testimonials />

        <Contact />

      </main>

      <Footer />
    </>
  );
}
