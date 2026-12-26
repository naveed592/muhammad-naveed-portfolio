
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import {
  BadgeCheck,
  Globe,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "5+ US SEO Projects",
  },
  {
    icon: BadgeCheck,
    title: "2,000+ Backlinks Built",
  },
  {
    icon: Globe,
    title: "45+ GoHighLevel Keywords",
  },
  {
    icon: MapPin,
    title: "8 Google Business Profiles",
  },
  {
    icon: Sparkles,
    title: "453 AI Search Appearances",
  },
  {
    icon: GraduationCap,
    title: "BS Computer Science",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#050505] py-32">
      <BackgroundGlow />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          <div>
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              ABOUT ME
            </span>

            <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
              SEO Executive Focused on
              Organic Growth & AI Search
            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-400">
              I&apos;m Muhammad Naveed, an SEO Executive based in
              Lahore, Pakistan, with hands-on experience in
              Technical SEO, On-Page SEO, Off-Page SEO, Local SEO,
              and AI Search Optimization. I help businesses
              improve organic visibility, strengthen keyword
              rankings, and attract qualified traffic through
              data-driven SEO strategies.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              My professional experience includes working with
              US and Pakistani businesses across healthcare,
              home improvement, education, entertainment,
              and digital marketing industries. My work includes
              technical audits, keyword research, competitor
              analysis, link building, content optimization,
              and Google Business Profile management.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              I also specialize in Answer Engine Optimization
              (AEO) and Generative Engine Optimization (GEO),
              developing strategies to improve business visibility
              across Google AI Overviews, ChatGPT, Gemini,
              and Perplexity.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              With a Bachelor&apos;s degree in Computer Science,
              I combine technical knowledge with analytical
              thinking and practical SEO experience. My focus
              is on measurable results, sustainable organic
              growth, and adapting to the evolving search
              landscape.
            </p>

          </div>

          <div className="grid gap-6">

            {highlights.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:border-blue-500/30"
                >

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600/10">

                    <Icon
                      className="text-blue-400"
                      size={30}
                    />

                  </div>

                  <h3 className="text-xl font-semibold text-white md:text-2xl">
                    {item.title}
                  </h3>

                </div>
              );

            })}

          </div>

        </div>

      </Container>
    </section>
  );
}
