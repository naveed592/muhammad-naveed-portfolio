import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import { Search, Target, Wrench, TrendingUp } from "lucide-react";
import FadeUp from "@/components/common/FadeUp";

const steps = [
  {
    icon: Search,
    title: "SEO Audit",
    desc: "Technical audit, indexing, Core Web Vitals, crawl analysis.",
  },
  {
    icon: Target,
    title: "Keyword Research",
    desc: "Competitor analysis, keyword gap and search intent.",
  },
  {
    icon: Wrench,
    title: "Optimization",
    desc: "On-page, Local SEO, Technical SEO and Link Building.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "Track rankings, traffic and continuously improve results.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-[#050505]">
       
  <BackgroundGlow />
      <Container>
<FadeUp>
        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            MY PROCESS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            How I Grow Websites
          </h2>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step) => {

            const Icon = step.icon;

            return (

              <div
                key={step.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-8"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10">

                  <Icon className="text-blue-400" size={30} />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {step.desc}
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