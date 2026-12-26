import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import FadeUp from "@/components/common/FadeUp";

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] pt-36">
<BackgroundGlow />
      

      <Container>
        <FadeUp>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div className="max-w-xl">

            <p className="text-xl font-semibold text-blue-400">
              Muhammad Naveed
            </p>

            <div className="mt-5 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              SEO Specialist
            </div>

            <h1 className="mt-8 text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              Driving

              <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Organic Growth
              </span>

              Through SEO
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              I help US and Pakistani businesses improve organic visibility through technical SEO, local search, content strategy and AI search optimization. Based in Lahore, open to SEO Specialist and SEO Executive opportunities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                Technical SEO
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                Local SEO
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                GEO / AEO
              </span>

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

  <a
    href="#case-study"
    className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-2xl hover:shadow-blue-500/30"
  >
    View Results →
  </a>

  <a
    href="/resume/Muhammad_Naveed_SEO-updatedCV.pdf"
    target="_blank"
    className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
  >
    Download Resume
  </a>

</div>

          </div>

          {/* RIGHT */}

          <div className="w-full">

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-400">
                    SEO Performance
                  </p>

                  <h2 className="text-2xl font-bold text-white">
                    Growth Dashboard
                  </h2>

                </div>

                <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                  Live
                </span>

              </div>

              <div className="mt-8 grid grid-cols-2 gap-5">

                <StatCard title="Backlinks" value="2000+" />

                <StatCard title="Search impressions in 45 days" value="~10K" />

                <StatCard title="Business profiles managed" value="8" />

                <StatCard title="AI search appearances" value="453" />

              </div>

              <div className="mt-5 space-y-3">

                <div className="flex justify-between rounded-xl border border-white/10 bg-black/30 p-4">

                  <span className="text-gray-400">
                    AI Overview
                  </span>

                  <span className="font-semibold text-white">
                    Visible
                  </span>

                </div>

                <div className="flex justify-between rounded-xl border border-white/10 bg-black/30 p-4">

                  <span className="text-gray-400">
                    ChatGPT
                  </span>

                  <span className="font-semibold text-white">
                    Recommended
                  </span>

                </div>

              </div>

            </div>

            {/* Recent SEO Wins */}

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6">

              <h3 className="text-lg font-semibold text-white">
                Recent SEO Wins
              </h3>

              <div className="mt-6 space-y-5">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="font-semibold text-white">
                      Escape With Colors
                    </p>

                    <p className="text-sm text-gray-400">
                      Healthcare SEO
                    </p>

                  </div>

                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                    547 GBP interactions
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <div>

                    <p className="font-semibold text-white">
                      Pinetrix
                    </p>

                    <p className="text-sm text-gray-400">
                      Healthcare SEO
                    </p>

                  </div>

                  <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
                    AI SEO
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <div>

                    <p className="font-semibold text-white">
                      Career-wide link building
                    </p>

                    <p className="text-sm text-gray-400">
                      Link Building
                    </p>

                  </div>

                  <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-400">
                    2000+ Links
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>
        </FadeUp>
      </Container>

    </section>
  );
}
