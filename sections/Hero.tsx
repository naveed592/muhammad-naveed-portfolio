
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import FadeUp from "@/components/common/FadeUp";

import {
  ArrowUpRight,
  ArrowRight,
  Download,
 ExternalLink,
  MapPin,
  Globe2,
  TrendingUp,
  Search,
  Link2,
  Sparkles,
  Target,
  Building2,
  BarChart3,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";

const metrics = [
  {
    title: "Backlinks Built",
    value: "2,000+",
    icon: Link2,
    color: "#60a5fa",
  },
  {
    title: "AI Search Appearances",
    value: "453",
    icon: Sparkles,
    color: "#c084fc",
  },
  {
    title: "Business Profiles Managed",
    value: "8",
    icon: MapPin,
    color: "#34d399",
  },
  {
    title: "GoHighLevel Keywords",
    value: "45+",
    icon: Search,
    color: "#22d3ee",
  },
  {
    title: "AI Discovery Prompts",
    value: "50",
    icon: Target,
    color: "#fbbf24",
  },
  {
    title: "Client Projects",
    value: "16",
    icon: Building2,
    color: "#f472b6",
  },
];

const expertise = [
  "Technical SEO",
  "On-Page SEO",
  "Off-Page SEO",
  "Local SEO",
  "AEO & GEO",
  "SEO Strategy",
];

const wins = [
  {
    name: "Pinetrix",
    category: "Organic Growth",
    result: "115 → ~10K",
    detail: "Search impressions in 45 days",
    color: "#60a5fa",
    icon: TrendingUp,
  },
  {
    name: "Escape With Colors",
    category: "Local SEO",
    result: "547",
    detail: "Google Business Profile interactions",
    color: "#34d399",
    icon: MapPin,
  },
  {
    name: "Triple H Paving",
    category: "AI Search Visibility",
    result: "Top 3*",
    detail: "Observed ChatGPT recommendations",
    color: "#c084fc",
    icon: Sparkles,
  },
  {
    name: "Three Crosses Roofing",
    category: "Local SEO & GEO",
    result: "Top 2*",
    detail: "Observed ChatGPT recommendations",
    color: "#22d3ee",
    icon: Target,
  },
  {
    name: "Career-wide Results",
    category: "Off-Page SEO",
    result: "2,000+",
    detail: "Backlinks built across projects",
    color: "#fbbf24",
    icon: Link2,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#050505] pb-20 pt-32 sm:pt-40 lg:pb-24 lg:pt-44"
    >

      <BackgroundGlow />

      {/* PREMIUM BACKGROUND GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* AMBIENT LIGHTING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/[0.08] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 -z-10 h-[500px] w-[500px] rounded-full bg-purple-600/[0.08] blur-[130px]"
      />

      <Container>

        <div className="relative z-10">

          <FadeUp>

            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] xl:gap-20">

              {/* LEFT — PERSONAL BRAND */}

              <div className="min-w-0">

                {/* AVAILABILITY */}

                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-2">

                  <span className="relative flex h-2 w-2">

                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />

                  </span>

                  <span className="text-[10px] font-semibold tracking-wider text-emerald-400 sm:text-xs">
                    OPEN TO SEO OPPORTUNITIES
                  </span>

                </div>

                {/* NAME AND PROFESSIONAL IDENTITY */}

                <div className="mt-7">

                  <p className="text-xl font-semibold tracking-tight text-blue-400 sm:text-2xl">
                    Hi, I&apos;m Muhammad Naveed.
                  </p>

                  <p className="mt-3 text-sm font-medium tracking-wide text-gray-400">
                    SEO Specialist | Technical SEO, Local SEO & AI Search
                  </p>

                </div>

                {/* PRIMARY HEADLINE */}

                <h1 className="mt-7 text-[42px] font-bold leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl xl:text-[65px]">

                  I Turn Search

                  <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Visibility Into
                  </span>

                  <span className="block">
                    Business Growth.
                  </span>

                </h1>

                {/* PROFESSIONAL SUMMARY */}

                <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">

                  I help US and Pakistani businesses improve
                  organic visibility through technical SEO,
                  search intent research, content strategy,
                  authority building, local search, and
                  AI-powered discovery.

                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">

                  With a Computer Science background and
                  hands-on agency experience, I combine
                  technical problem-solving with data-driven
                  SEO strategies to deliver measurable results.

                </p>

                {/* EXPERTISE TAGS */}

                <div className="mt-7 flex flex-wrap gap-2.5">

                  {expertise.map((skill) => (

                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300"
                    >

                      <CheckCircle2
                        size={13}
                        className="text-blue-400"
                      />

                      {skill}

                    </span>

                  ))}

                </div>

                {/* PRIMARY CTA */}

                <div className="mt-9 flex flex-wrap items-center gap-3">

                  <a
                    href="#case-study"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,99,235,0.4)]"
                  >

                    Explore My Results

                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </a>

                  <a
                    href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10"
                  >

                    <Download size={17} />

                    Download Resume

                  </a>

                  <a
                    href="https://www.linkedin.com/in/hafiz-muhammad-naveed-410291384"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Muhammad Naveed on LinkedIn"
                    className="flex h-[54px] w-[54px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10"
                  >

                   <ExternalLink size={21} />

                  </a>

                </div>

                <a
                  href="#latest-projects"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                >

                  Explore All Client Projects

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </a>

                {/* PROFESSIONAL DETAILS */}

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">

                  <div className="flex items-center gap-2 text-xs text-gray-400">

                    <MapPin
                      size={15}
                      className="text-blue-400"
                    />

                    Lahore, Pakistan

                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400">

                    <Globe2
                      size={15}
                      className="text-blue-400"
                    />

                    US & Pakistan Markets

                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400">

                    <GraduationCap
                      size={16}
                      className="text-blue-400"
                    />

                    BS Computer Science

                  </div>

                </div>

              </div>

              {/* RIGHT — SEO ANALYTICS DASHBOARD */}

              <div className="relative min-w-0">

                <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[40px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0c1019]/95 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">

                  {/* DASHBOARD HEADER */}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] px-5 py-5 sm:px-7">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">

                        <BarChart3 size={23} />

                      </div>

                      <div>

                        <p className="text-[10px] font-semibold tracking-widest text-gray-500">
                          PERFORMANCE OVERVIEW
                        </p>

                        <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">
                          SEO Growth Dashboard
                        </h2>

                      </div>

                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-medium text-emerald-400">

                      <CheckCircle2 size={12} />

                      Recorded Results

                    </span>

                  </div>

                  <div className="p-4 sm:p-6">

                    {/* FEATURED ORGANIC GROWTH */}

                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-blue-500/[0.06] via-[#0b0f18] to-purple-500/[0.05] p-5">

                      <div className="flex items-start justify-between gap-3">

                        <div>

                          <p className="text-xs font-medium text-gray-400">
                            Organic Search Impressions
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-2">

                            <span className="text-2xl font-bold text-gray-400 sm:text-3xl">
                              115
                            </span>

                            <ArrowRight
                              size={20}
                              className="text-gray-500"
                            />

                            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                              ~10K
                            </span>

                          </div>

                          <p className="mt-2 text-xs text-gray-400">
                            Pinetrix · Approximately 45 days
                          </p>

                        </div>

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">

                          <TrendingUp size={23} />

                        </div>

                      </div>

                      {/* ACTUAL BEFORE / AFTER GRAPH */}

                      <svg
                        viewBox="0 0 320 142"
                        className="mt-5 h-auto w-full"
                        role="img"
                        aria-label="Search impressions increased from 115 to approximately 10,000 in about 45 days"
                      >

                        <defs>

                          <linearGradient
                            id="heroGrowthGradient"
                            x1="0"
                            y1="1"
                            x2="0"
                            y2="0"
                          >

                            <stop
                              offset="0%"
                              stopColor="#2563eb"
                              stopOpacity="0.45"
                            />

                            <stop
                              offset="100%"
                              stopColor="#818cf8"
                            />

                          </linearGradient>

                        </defs>

                        {[15, 40, 65, 90, 115].map(
                          (y) => (

                            <line
                              key={y}
                              x1="28"
                              y1={y}
                              x2="310"
                              y2={y}
                              stroke="#ffffff"
                              strokeOpacity="0.07"
                              strokeDasharray="4 4"
                            />

                          )
                        )}

                        <text
                          x="0"
                          y="18"
                          fill="#64748b"
                          fontSize="8"
                        >
                          10K
                        </text>

                        <text
                          x="4"
                          y="68"
                          fill="#64748b"
                          fontSize="8"
                        >
                          5K
                        </text>

                        <text
                          x="13"
                          y="118"
                          fill="#64748b"
                          fontSize="8"
                        >
                          0
                        </text>

                        <rect
                          x="70"
                          y="113.85"
                          width="70"
                          height="1.15"
                          fill="#60a5fa"
                        />

                        <text
                          x="105"
                          y="105"
                          fill="#94a3b8"
                          fontSize="11"
                          textAnchor="middle"
                        >
                          115
                        </text>

                        <rect
                          x="215"
                          y="15"
                          width="70"
                          height="100"
                          rx="5"
                          fill="url(#heroGrowthGradient)"
                        />

                        <text
                          x="250"
                          y="34"
                          fill="#ffffff"
                          fontSize="12"
                          fontWeight="600"
                          textAnchor="middle"
                        >
                          ~10K
                        </text>

                        <text
                          x="105"
                          y="133"
                          fill="#94a3b8"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          Starting Point
                        </text>

                        <text
                          x="250"
                          y="133"
                          fill="#94a3b8"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          After 45 Days
                        </text>

                      </svg>

                    </div>

                    {/* KEY PERFORMANCE METRICS */}

                    <div className="mt-4 grid grid-cols-2 gap-3">

                      {metrics.map((metric) => {

                        const Icon = metric.icon;

                        return (

                          <div
                            key={metric.title}
                            className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] sm:p-4"
                          >

                            <div
                              className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-30"
                              style={{
                                backgroundColor:
                                  metric.color,
                              }}
                            />

                            <div
                              className="flex h-8 w-8 items-center justify-center rounded-lg"
                              style={{
                                color: metric.color,
                                backgroundColor:
                                  `${metric.color}15`,
                              }}
                            >

                              <Icon size={16} />

                            </div>

                            <p className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">

                              {metric.value}

                            </p>

                            <p className="mt-1 text-[11px] leading-5 text-gray-400 sm:text-xs">

                              {metric.title}

                            </p>

                          </div>

                        );

                      })}

                    </div>

                    {/* AI SEARCH VISIBILITY */}

                    <div className="mt-4 space-y-2">

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3 sm:px-4">

                        <div className="flex items-center gap-2.5">

                          <Sparkles
                            size={16}
                            className="shrink-0 text-blue-400"
                          />

                          <span className="text-xs text-gray-300 sm:text-sm">
                            Google AI Overview
                          </span>

                        </div>

                        <span className="text-xs font-semibold text-emerald-400">
                          Visible
                        </span>

                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3 sm:px-4">

                        <div className="flex items-center gap-2.5">

                          <Search
                            size={16}
                            className="shrink-0 text-purple-400"
                          />

                          <span className="text-xs text-gray-300 sm:text-sm">
                            ChatGPT
                          </span>

                        </div>

                        <span className="text-xs font-semibold text-emerald-400">
                          Recommended
                        </span>

                      </div>

                    </div>

                    <p className="mt-4 text-[10px] leading-5 text-gray-500 sm:text-xs">

                      Recorded results across selected client
                      projects. AI search visibility and
                      recommendations may change over time.

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </FadeUp>

          {/* RECENT SEO WINS */}

          <FadeUp>

            <div className="mt-20 border-t border-white/10 pt-10">

              <div className="flex flex-wrap items-end justify-between gap-5">

                <div>

                  <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                    PROVEN PERFORMANCE
                  </p>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Recent SEO Wins
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Real projects. Documented outcomes.
                    Measurable search visibility.
                  </p>

                </div>

                <a
                  href="#latest-projects"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >

                  View All Projects

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </a>

              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

                {wins.map((win) => {

                  const Icon = win.icon;

                  return (

                    <div
                      key={win.name}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c1019] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                    >

                      <div
                        className="absolute inset-x-0 top-0 h-px opacity-70"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${win.color}, transparent)`,
                        }}
                      />

                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor:
                            `${win.color}15`,
                          color: win.color,
                        }}
                      >

                        <Icon size={20} />

                      </div>

                      <p className="mt-5 text-[10px] font-medium uppercase tracking-wider text-gray-500">

                        {win.category}

                      </p>

                      <h3 className="mt-2 text-sm font-semibold text-white">

                        {win.name}

                      </h3>

                      <p
                        className="mt-4 text-2xl font-bold tracking-tight"
                        style={{
                          color: win.color,
                        }}
                      >

                        {win.result}

                      </p>

                      <p className="mt-2 text-xs leading-5 text-gray-400">

                        {win.detail}

                      </p>

                    </div>

                  );

                })}

              </div>

              <p className="mt-5 text-xs leading-6 text-gray-500">

                *Positions observed in documented ChatGPT
                responses for selected discovery prompts.
                These are not guaranteed or permanent rankings.

              </p>

            </div>

          </FadeUp>

        </div>

      </Container>

    </section>
  );
}
