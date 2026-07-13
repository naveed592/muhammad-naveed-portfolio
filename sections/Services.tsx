import {
  Search,
  MapPin,
  FileText,
  Link2,
  Wrench,
  Brain,
} from "lucide-react";

import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import FadeUp from "@/components/common/FadeUp";

const services = [
  {
    icon: Search,
    title: "Technical SEO",
    description:
      "Complete technical audits including crawl analysis, indexing fixes, Core Web Vitals, schema, sitemap optimization, robots.txt, canonicalization, redirects and site architecture.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description:
      "Google Business Profile optimization, local citations, map rankings, review strategy, NAP consistency and local landing pages.",
  },
  {
    icon: FileText,
    title: "On-Page SEO",
    description:
      "Keyword research, content optimization, internal linking, metadata optimization, topical authority and search intent optimization.",
  },
  {
    icon: Link2,
    title: "Off-Page SEO",
    description:
      "Authority link building, guest posting, business listings, citations, cloud stacks and high-quality backlink acquisition.",
  },
  {
    icon: Brain,
    title: "AI SEO (GEO / AEO)",
    description:
      "Optimize websites for Google AI Overviews, ChatGPT, Gemini and other AI-powered search experiences.",
  },
  {
    icon: Wrench,
    title: "SEO Strategy",
    description:
      "Competitor analysis, keyword gap analysis, growth planning, reporting dashboards and long-term SEO roadmaps.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
  className="relative overflow-hidden bg-black py-32"
>
  <BackgroundGlow />
      <Container>
        <FadeUp>

        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            SERVICES
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Complete SEO Solutions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            I help businesses improve rankings, increase organic traffic,
            generate qualified leads and grow sustainably using modern SEO
            strategies.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/[0.04]
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-blue-500/40
                "
              >

                <div className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-blue-600/10
                ">

                  <Icon
                    size={30}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {service.description}
                </p>

              </div>

            );

          })}

        </div>
</FadeUp>
      </Container>
    </section>
  );
}