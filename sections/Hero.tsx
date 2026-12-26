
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
      <p className="mt-2 text-2xl font-bold text-white md:text-3xl">
        {value}
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] pb-16 pt-36">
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
                SEO Executive | AEO & GEO
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                Driving

                <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Organic Growth
                </span>

                Through SEO & AI Search
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
                I help US and Pakistani businesses improve
                organic visibility, strengthen search rankings,
                and attract qualified traffic through
                Technical SEO, Local SEO, content optimization,
                and AI Search strategies.
              </p>

              <p className="mt-4 text-base leading-7 text-gray-400">
                Based in Lahore, Pakistan, with a background in
                Computer Science and hands-on experience across
                multiple industries. Open to SEO Executive and
                SEO Specialist opportunities.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {[
                  "Technical SEO",
                  "On-Page SEO",
                  "Off-Page SEO",
                  "Local SEO",
                  "AEO / GEO",
                  "AI Search Optimization",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              <div className="mt-10 flex flex-wrap gap-4">

                <a
                  href="#case-study"
                  className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-2xl hover:shadow-blue-500/30"
                >
                  View Results →
                </a>

                <a
                  href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  Download Resume
                </a>

              </div>

              <a
                href="#latest-projects"
                className="mt-6 inline-block text-sm font-medium text-blue-400 transition hover:text-blue-300"
              >
                Explore Latest Client Projects →
              </a>

            </div>

            {/* RIGHT */}

            <div className="w-full min-w-0">

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-8">

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <p className="text-sm text-gray-400">
                      SEO Performance
                    </p>

                    <h2 className="text-2xl font-bold text-white">
                      Growth Dashboard
                    </h2>
                  </div>

                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                    Recorded Results
                  </span>

                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5">

                  <StatCard
                    title="Backlinks Built"
                    value="2,000+"
                  />

                  <StatCard
                    title="Impressions in 45 Days"
                    value="~10K"
                  />

                  <StatCard
                    title="Business Profiles Managed"
                    value="8"
                  />

                  <StatCard
                    title="AI Search Appearances"
                    value="453"
                  />

                  <StatCard
                    title="GoHighLevel Keywords"
                    value="45+"
                  />

                  <StatCard
                    title="AI Discovery Prompts Targeted"
                    value="50"
                  />

                </div>

                <div className="mt-5 space-y-3">

                  <div className="flex justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-4">

                    <span className="text-gray-400">
                      Google AI Overview
                    </span>

                    <span className="font-semibold text-green-400">
                      Visible
                    </span>

                  </div>

                  <div className="flex justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-4">

                    <span className="text-gray-400">
                      ChatGPT
                    </span>

                    <span className="font-semibold text-green-400">
                      Recommended
                    </span>

                  </div>

                </div>

                <p className="mt-4 text-xs leading-5 text-gray-500">
                  Recorded results across selected client projects.
                  AI search visibility may vary over time.
                </p>

              </div>

              {/* Recent SEO Wins */}

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6">

                <h3 className="text-lg font-semibold text-white">
                  Recent SEO Wins
                </h3>

                <div className="mt-6 space-y-5">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="font-semibold text-white">
                        Escape With Colors
                      </p>

                      <p className="text-sm text-gray-400">
                        Local SEO & AI Search
                      </p>
                    </div>

                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                      547 GBP Interactions
                    </span>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="font-semibold text-white">
                        Pinetrix
                      </p>

                      <p className="text-sm text-gray-400">
                        Organic Growth & AI Search
                      </p>
                    </div>

                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
                      115 → ~10K Impressions
                    </span>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="font-semibold text-white">
                        Triple H Paving
                      </p>

                      <p className="text-sm text-gray-400">
                        Local SEO & GEO
                      </p>
                    </div>

                    <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-400">
                      ChatGPT Top 3*
                    </span>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="font-semibold text-white">
                        Three Crosses Roofing
                      </p>

                      <p className="text-sm text-gray-400">
                        Local SEO & AI Visibility
                      </p>
                    </div>

                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-400">
                      ChatGPT Top 2*
                    </span>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="font-semibold text-white">
                        Career-wide Link Building
                      </p>

                      <p className="text-sm text-gray-400">
                        Off-Page SEO
                      </p>
                    </div>

                    <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-400">
                      2,000+ Links
                    </span>

                  </div>

                </div>

                <p className="mt-5 text-xs leading-5 text-gray-500">
                  *Positions observed in documented ChatGPT
                  responses for selected search prompts.
                </p>

              </div>

            </div>

          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
