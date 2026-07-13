import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import {
  BadgeCheck,
  Globe,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "5+ US SEO Projects",
  },
  {
    icon: BadgeCheck,
    title: "2000+ Backlinks Built",
  },
  {
    icon: Globe,
    title: "30+ Keywords Ranked",
  },
  {
    icon: GraduationCap,
    title: "BS Computer Science",
  },
];

export default function About() {
  return (
    <section id="about"
  className="bg-[#050505] py-32">
  <BackgroundGlow />
      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <div>

            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              ABOUT ME
            </span>

            <h2 className="mt-6 text-5xl font-bold text-white">
              SEO Specialist Focused on
              Organic Growth
            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-400">
              I'm Muhammad Naveed, an SEO Specialist from Lahore,
              Pakistan. I help businesses increase organic traffic,
              improve keyword rankings and generate more qualified
              leads through Technical SEO, Local SEO, On-Page SEO,
              Off-Page SEO and AI Search Optimization.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-400">
              I have worked on SEO projects targeting the
              US market, building high-quality backlinks, optimizing
              technical SEO and improving search visibility through
              data-driven strategies.
            </p>

          </div>

          <div className="grid gap-6">

            {highlights.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-7"
                >

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10">

                    <Icon
                      className="text-blue-400"
                      size={30}
                    />

                  </div>

                  <h3 className="text-2xl font-semibold text-white">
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