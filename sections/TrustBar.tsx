
import Container from "@/components/common/Container";

import {
  HeartPulse,
  ShoppingCart,
  House,
  Trophy,
  TrendingUp,
  Palette,
  Sprout,
  GraduationCap,
  Store,
  Globe,
  CheckCircle,
  ShieldCheck,
  BarChart3,
  Sparkles,
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    description: "Medical & healthcare businesses",
    icon: HeartPulse,
    color: "#34d399",
  },
  {
    name: "E-commerce",
    description: "Product & category optimization",
    icon: ShoppingCart,
    color: "#60a5fa",
  },
  {
    name: "Home Services",
    description: "Roofing, paving & cleaning",
    icon: House,
    color: "#fbbf24",
  },
  {
    name: "Sports & Fitness",
    description: "Sports businesses & facilities",
    icon: Trophy,
    color: "#c084fc",
  },
  {
    name: "Digital Marketing",
    description: "Agencies & digital services",
    icon: TrendingUp,
    color: "#22d3ee",
  },
  {
    name: "Entertainment",
    description: "Activities & event businesses",
    icon: Palette,
    color: "#f472b6",
  },
  {
    name: "Agriculture",
    description: "Agricultural & dairy machinery",
    icon: Sprout,
    color: "#86efac",
  },
  {
    name: "Education",
    description: "Learning & educational services",
    icon: GraduationCap,
    color: "#818cf8",
  },
  {
    name: "Local Businesses",
    description: "Maps & local search visibility",
    icon: Store,
    color: "#fb923c",
  },
];

const principles = [
  {
    name: "Data-Driven SEO",
    icon: BarChart3,
  },
  {
    name: "Ethical SEO Strategies",
    icon: ShieldCheck,
  },
  {
    name: "AI-Ready Search",
    icon: Sparkles,
  },
  {
    name: "Measurable Performance",
    icon: CheckCircle,
  },
];

export default function TrustBar() {
  return (
    <section
      id="industry-experience"
      className="relative isolate overflow-hidden bg-[#050505] py-16 lg:py-24"
    >

      <Container>

        <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0c1019] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.3)] sm:p-8 lg:p-12">

          {/* PREMIUM BACKGROUND */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-purple-500/[0.06] blur-[100px]"
          />

          <div className="relative">

            {/* SECTION HEADER */}

            <div className="mx-auto max-w-3xl text-center">

              <span className="section-label">
                Cross-Industry SEO Experience
              </span>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

                Different Industries.

                <span className="gradient-text block">
                  One Growth Mindset.
                </span>

              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">

                Practical SEO experience across diverse
                industries, business models and competitive
                markets, combining technical expertise with
                search-focused growth strategies.

              </p>

            </div>

            {/* INDUSTRY EXPERIENCE GRID */}

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">

              {industries.map((industry) => {

                const Icon = industry.icon;

                return (

                  <div
                    key={industry.name}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.045]"
                  >

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
                      style={{
                        backgroundColor: industry.color,
                      }}
                    />

                    <div className="relative flex items-center gap-4">

                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: industry.color,
                          backgroundColor:
                            `${industry.color}12`,
                        }}
                      >

                        <Icon size={23} />

                      </div>

                      <div className="min-w-0">

                        <h3 className="text-sm font-semibold text-white sm:text-base">

                          {industry.name}

                        </h3>

                        <p className="mt-1 text-xs leading-5 text-gray-400">

                          {industry.description}

                        </p>

                      </div>

                    </div>

                  </div>

                );

              })}

            </div>

            {/* INTERNATIONAL MARKET EXPERIENCE */}

            <div className="mt-10 border-t border-white/10 pt-8">

              <div className="flex items-center justify-center gap-2">

                <Globe
                  size={16}
                  className="text-blue-400"
                />

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">

                  Markets I Have Worked In

                </p>

              </div>

              <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">

                {/* USA */}

                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/[0.07] to-transparent p-5 transition hover:border-blue-500/30">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-3xl">

                    🇺🇸

                  </div>

                  <div>

                    <h3 className="text-lg font-bold text-white">

                      United States

                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-400">

                      International client projects,
                      local SEO and AI search visibility.

                    </p>

                  </div>

                </div>

                {/* PAKISTAN */}

                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.07] to-transparent p-5 transition hover:border-emerald-500/30">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-3xl">

                    🇵🇰

                  </div>

                  <div>

                    <h3 className="text-lg font-bold text-white">

                      Pakistan

                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-400">

                      Domestic SEO, organic growth
                      and commercial search strategies.

                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* PROFESSIONAL PRINCIPLES */}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-white/10 pt-7">

              {principles.map((principle) => {

                const Icon = principle.icon;

                return (

                  <div
                    key={principle.name}
                    className="flex items-center gap-2"
                  >

                    <Icon
                      size={16}
                      className="text-emerald-400"
                    />

                    <span className="text-xs font-medium text-gray-300">

                      {principle.name}

                    </span>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}
