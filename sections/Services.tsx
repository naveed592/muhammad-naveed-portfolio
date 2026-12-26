
import {
  Search,
  MapPin,
  FileText,
  Link2,
  Wrench,
  Sparkles,
  Target,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Layers,
  Globe,
} from "lucide-react";

import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import FadeUp from "@/components/common/FadeUp";

const services = [
  {
    number: "01",
    icon: Wrench,
    title: "Technical SEO & Website Audits",
    subtitle: "Technical Foundation",
    color: "#60a5fa",
    description:
      "Identify technical barriers that affect website discoverability, indexing and search performance, then develop a prioritized optimization strategy.",
    activities: [
      "Crawlability and indexing analysis",
      "Core Web Vitals and site architecture",
      "Canonicalization, redirects and structured data",
      "XML sitemaps and robots.txt optimization",
    ],
    deliverable:
      "Technical SEO audit with prioritized recommendations",
    objective:
      "Improve search engine accessibility",
    evidence: "View Technical SEO Evidence",
    href: "#case-study",
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "Organic Growth Strategy",
    subtitle: "Strategic Search Growth",
    color: "#a78bfa",
    description:
      "Develop business-focused SEO strategies that connect search demand, commercial opportunities and long-term organic growth objectives.",
    activities: [
      "Search opportunity identification",
      "Commercial keyword targeting",
      "SEO roadmap and implementation planning",
      "Growth opportunities and KPI alignment",
    ],
    deliverable:
      "Prioritized organic growth roadmap",
    objective:
      "Build sustainable organic visibility",
    evidence: "Explore Growth Projects",
    href: "#latest-projects",
  },
  {
    number: "03",
    icon: FileText,
    title: "On-Page & Content SEO",
    subtitle: "Content Relevance",
    color: "#22d3ee",
    description:
      "Align website content with customer search intent, improve page relevance and develop a structured approach to topical authority.",
    activities: [
      "Keyword research and intent mapping",
      "Metadata and heading optimization",
      "Content pruning and decay recovery",
      "Internal linking and topical authority",
    ],
    deliverable:
      "Page-level content optimization plan",
    objective:
      "Attract relevant organic search traffic",
    evidence: "View Content SEO Projects",
    href: "#latest-projects",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Local SEO & Google Maps",
    subtitle: "Local Business Discovery",
    color: "#34d399",
    description:
      "Develop location-focused search strategies that help businesses improve their visibility across Google Search, Maps and local customer discovery.",
    activities: [
      "Google Business Profile optimization",
      "Local citations and NAP consistency",
      "Location analysis and local landing pages",
      "Review strategy and Maps visibility",
    ],
    deliverable:
      "Local SEO and GBP optimization roadmap",
    objective:
      "Strengthen local customer discovery",
    evidence: "Explore Local SEO Results",
    href: "#latest-projects",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "AI Search Optimization",
    subtitle: "AEO, GEO & Modern Search",
    color: "#818cf8",
    description:
      "Develop search strategies for AI-powered discovery, helping businesses create relevant, structured and answer-focused content for modern search experiences.",
    activities: [
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Query fan-out and AI discovery research",
      "Google AI Overviews, ChatGPT and Gemini targeting",
    ],
    deliverable:
      "AI search visibility and content strategy",
    objective:
      "Expand discovery beyond traditional search",
    evidence: "View AI Search Evidence",
    href: "#latest-projects",
  },
  {
    number: "06",
    icon: Link2,
    title: "Off-Page SEO & Digital PR",
    subtitle: "Authority Development",
    color: "#fbbf24",
    description:
      "Develop relevant backlink opportunities and authority-building strategies through competitor research, outreach and responsible off-page SEO practices.",
    activities: [
      "Guest posting and outreach",
      "Competitor backlink and anchor text analysis",
      "Business listings and citation development",
      "Digital PR and relevant link acquisition",
    ],
    deliverable:
      "Backlink research and authority-building plan",
    objective:
      "Develop a stronger backlink profile",
    evidence: "Explore Off-Page SEO Projects",
    href: "#latest-projects",
  },
  {
    number: "07",
    icon: Target,
    title: "Competitor & Market Research",
    subtitle: "Competitive Intelligence",
    color: "#f472b6",
    description:
      "Analyze search competitors, identify content and keyword gaps, and uncover opportunities that support informed SEO planning.",
    activities: [
      "Organic competitor benchmarking",
      "Keyword and content gap analysis",
      "Commercial search intent research",
      "Competitor backlink opportunity analysis",
    ],
    deliverable:
      "Competitive SEO opportunity report",
    objective:
      "Identify untapped search opportunities",
    evidence: "Explore Research-Led Projects",
    href: "#latest-projects",
  },
  {
    number: "08",
    icon: BarChart3,
    title: "SEO Analytics & Reporting",
    subtitle: "Performance Intelligence",
    color: "#2dd4bf",
    description:
      "Translate search performance data into actionable insights through structured monitoring, historical comparisons and ongoing optimization recommendations.",
    activities: [
      "Google Search Console analysis",
      "GA4 and organic performance monitoring",
      "Keyword and landing page reporting",
      "SEO dashboards and action recommendations",
    ],
    deliverable:
      "SEO performance report with actionable insights",
    objective:
      "Support data-driven business decisions",
    evidence: "View Performance Case Study",
    href: "#case-study",
  },
];

const principles = [
  {
    icon: Search,
    title: "Research First",
    description:
      "Understand the business, market, audience and search opportunities before implementation.",
    color: "#60a5fa",
  },
  {
    icon: Layers,
    title: "Prioritized Execution",
    description:
      "Focus on meaningful SEO improvements based on relevance, business impact and available resources.",
    color: "#a78bfa",
  },
  {
    icon: BarChart3,
    title: "Measurable Performance",
    description:
      "Monitor search performance, evaluate outcomes and continuously refine the strategy.",
    color: "#34d399",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[#050505] py-20 lg:py-28"
    >
      <BackgroundGlow />

      <Container>
        <div className="relative z-10">

          {/* SECTION HEADER */}

          <FadeUp>
            <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">

              <div>

                <span className="section-label">
                  How I Can Contribute
                </span>

                <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">

                  Search Strategies.

                  <span className="gradient-text block">
                    Business Impact.
                  </span>

                </h2>

              </div>

              <div className="lg:pb-2">

                <p className="max-w-xl text-sm leading-8 text-gray-400 sm:text-base">

                  I combine technical SEO, content
                  strategy, local search, authority
                  development and AI search
                  optimization to help businesses
                  build stronger organic visibility
                  and attract relevant audiences.

                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-gray-400">

                  <span className="flex items-center gap-2">

                    <CheckCircle2
                      size={15}
                      className="text-emerald-400"
                    />

                    Business Focused

                  </span>

                  <span className="flex items-center gap-2">

                    <CheckCircle2
                      size={15}
                      className="text-emerald-400"
                    />

                    Data Driven

                  </span>

                  <span className="flex items-center gap-2">

                    <CheckCircle2
                      size={15}
                      className="text-emerald-400"
                    />

                    AI Ready

                  </span>

                </div>

              </div>

            </div>
          </FadeUp>

          {/* SERVICE SUMMARY STRIP */}

          <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0c1019] lg:grid-cols-4">

            {[
              {
                value: "08",
                label: "SEO Service Areas",
                icon: Layers,
              },
              {
                value: "16",
                label: "Client Projects",
                icon: Target,
              },
              {
                value: "02",
                label: "Business Markets",
                icon: Globe,
              },
              {
                value: "360°",
                label: "SEO Approach",
                icon: TrendingUp,
              },
            ].map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.label}
                  className={`flex items-center gap-3 border-white/[0.08] p-4 sm:gap-4 sm:p-6 ${
                    index % 2 === 0
                      ? "border-r"
                      : ""
                  } ${
                    index < 2
                      ? "border-b lg:border-b-0"
                      : ""
                  } ${
                    index < 3
                      ? "lg:border-r"
                      : ""
                  }`}
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:h-12 sm:w-12">

                    <Icon size={21} />

                  </div>

                  <div>

                    <p className="text-xl font-bold tracking-tight text-white sm:text-3xl">

                      {item.value}

                    </p>

                    <p className="mt-1 text-[10px] leading-4 text-gray-400 sm:text-xs">

                      {item.label}

                    </p>

                  </div>

                </div>

              );

            })}

          </div>

          {/* MAIN SERVICE GRID */}

          <div className="mt-10 grid gap-5 lg:grid-cols-2">

            {services.map((service) => {

              const Icon = service.icon;

              return (

                <article
                  key={service.title}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0c1019] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(37,99,235,0.07)]"
                >

                  {/* ACCENT LINE */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-10 top-0 h-px"
                    style={{
                      background:
                        `linear-gradient(90deg, transparent, ${service.color}90, transparent)`,
                    }}
                  />

                  {/* AMBIENT GLOW */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[0.06] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.12]"
                    style={{
                      backgroundColor:
                        service.color,
                    }}
                  />

                  <div className="relative flex flex-1 flex-col p-6 sm:p-8">

                    {/* ICON & SERVICE NUMBER */}

                    <div className="flex items-center justify-between gap-4">

                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: service.color,
                          backgroundColor:
                            `${service.color}15`,
                        }}
                      >

                        <Icon size={28} />

                      </div>

                      <span className="text-5xl font-bold tracking-tight text-white/[0.06]">

                        {service.number}

                      </span>

                    </div>

                    {/* SERVICE INTRODUCTION */}

                    <p
                      className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em]"
                      style={{
                        color: service.color,
                      }}
                    >

                      {service.subtitle}

                    </p>

                    <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">

                      {service.title}

                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">

                      {service.description}

                    </p>

                    {/* SERVICE SCOPE */}

                    <div className="mt-6 border-t border-white/[0.08] pt-6">

                      <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">

                        Scope of Work

                      </p>

                      <ul className="mt-4 space-y-3">

                        {service.activities.map(
                          (activity) => (

                            <li
                              key={activity}
                              className="flex items-start gap-2.5 text-sm leading-6 text-gray-300"
                            >

                              <CheckCircle2
                                size={16}
                                className="mt-1 shrink-0"
                                style={{
                                  color:
                                    service.color,
                                }}
                              />

                              <span>
                                {activity}
                              </span>

                            </li>

                          )
                        )}

                      </ul>

                    </div>

                    {/* DELIVERABLE */}

                    <div className="mt-auto pt-7">

                      <div
                        className="rounded-xl border p-4 sm:p-5"
                        style={{
                          borderColor:
                            `${service.color}20`,
                          backgroundColor:
                            `${service.color}08`,
                        }}
                      >

                        <div className="flex items-center gap-2">

                          <FileText
                            size={15}
                            style={{
                              color:
                                service.color,
                            }}
                          />

                          <p
                            className="text-[10px] font-semibold uppercase tracking-wider"
                            style={{
                              color:
                                service.color,
                            }}
                          >

                            Key Deliverable

                          </p>

                        </div>

                        <p className="mt-3 text-sm font-semibold leading-6 text-white">

                          {service.deliverable}

                        </p>

                        <div className="mt-3 flex items-start gap-2 border-t border-white/[0.07] pt-3">

                          <Target
                            size={14}
                            className="mt-0.5 shrink-0 text-gray-500"
                          />

                          <p className="text-xs leading-5 text-gray-400">

                            {service.objective}

                          </p>

                        </div>

                      </div>

                    </div>

                    {/* PROJECT EVIDENCE LINK */}

                    <a
                      href={service.href}
                      className="group/link mt-5 flex items-center justify-between gap-3 rounded-lg py-2 text-sm font-medium transition hover:opacity-80"
                      style={{
                        color: service.color,
                      }}
                    >

                      <span>
                        {service.evidence}
                      </span>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />

                    </a>

                  </div>

                </article>

              );

            })}

          </div>

          {/* INTEGRATED SEO APPROACH */}

          <div className="relative mt-14 overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/[0.07] via-[#0c1019] to-purple-500/[0.06] p-6 sm:p-9 lg:p-12">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
            />

            <div className="relative">

              <div className="grid items-center gap-6 lg:grid-cols-2">

                <div>

                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400">

                    Strategy Meets Execution

                  </p>

                  <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">

                    One Integrated

                    <span className="gradient-text block">

                      SEO Approach.

                    </span>

                  </h3>

                </div>

                <p className="text-sm leading-8 text-gray-400 sm:text-base">

                  SEO is not a collection of
                  isolated tasks. I connect
                  research, technical optimization,
                  content relevance, local
                  visibility and performance
                  monitoring into a structured
                  approach aligned with business
                  objectives.

                </p>

              </div>

              {/* EXECUTION PRINCIPLES */}

              <div className="mt-9 grid gap-4 lg:grid-cols-3">

                {principles.map(
                  (principle, index) => {

                    const Icon = principle.icon;

                    return (

                      <div
                        key={principle.title}
                        className="relative rounded-2xl border border-white/[0.08] bg-black/20 p-6 transition duration-300 hover:border-white/20"
                      >

                        <div className="flex items-center justify-between">

                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-xl"
                            style={{
                              color:
                                principle.color,
                              backgroundColor:
                                `${principle.color}15`,
                            }}
                          >

                            <Icon size={24} />

                          </div>

                          <span className="text-xs font-semibold text-gray-500">

                            0{index + 1}

                          </span>

                        </div>

                        <h4 className="mt-5 text-lg font-semibold text-white">

                          {principle.title}

                        </h4>

                        <p className="mt-3 text-sm leading-7 text-gray-400">

                          {principle.description}

                        </p>

                      </div>

                    );

                  }
                )}

              </div>

              <div className="mt-8 text-center">

                <a
                  href="#process"
                  className="group inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-6 py-3.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
                >

                  Explore My SEO Process

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </a>

              </div>

            </div>

          </div>

          {/* HIRING-FOCUSED CTA */}

          <div className="relative mt-10 overflow-hidden rounded-[28px] border border-blue-500/20 bg-gradient-to-r from-[#101c35] via-[#101521] to-[#1a1330] p-7 sm:p-10">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]"
            />

            <div className="relative flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left">

              <div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400">

                  Open to Professional Opportunities

                </p>

                <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">

                  Ready to Contribute to Your SEO Team.

                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">

                  Looking for an SEO Specialist
                  with technical understanding,
                  practical client experience and
                  knowledge of modern AI search?
                  Let's discuss how I can
                  contribute to your business
                  objectives.

                </p>

              </div>

              <div className="flex shrink-0 flex-wrap justify-center gap-3">

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
                >

                  Discuss an Opportunity

                  <ArrowUpRight size={17} />

                </a>

                <a
                  href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >

                  View Resume

                </a>

              </div>

            </div>

          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-gray-500">

            SEO deliverables and implementation
            priorities depend on website
            requirements, business objectives
            and available resources. Search
            rankings and traffic outcomes are
            not guaranteed.

          </p>

        </div>
      </Container>
    </section>
  );
}
