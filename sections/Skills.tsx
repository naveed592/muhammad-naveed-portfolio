
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";

import {
  Code2,
  Search,
  MapPin,
  Link2,
  Sparkles,
  BarChart3,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Layers,
  Target,
  TrendingUp,
  Globe,
} from "lucide-react";

const skills = [
  {
    number: "01",
    title: "Technical SEO",
    subtitle: "Search Engine Accessibility",
    icon: Code2,
    color: "#60a5fa",
    description:
      "Optimizing website architecture, crawlability, indexability and technical performance to support efficient search engine discovery.",
    items: [
      "Comprehensive Technical SEO Audits",
      "Crawl Budget Optimization",
      "Crawlability & Indexing Analysis",
      "Canonicalization",
      "XML Sitemap Optimization",
      "Robots.txt Optimization",
      "301 & 302 Redirect Management",
      "Schema Markup & Structured Data",
      "Core Web Vitals",
    ],
    project: "Sahara West & Circle International",
    href: "#case-study",
    outcome:
      "Improved technical accessibility and search readiness.",
  },
  {
    number: "02",
    title: "On-Page & Content SEO",
    subtitle: "Search Relevance & Authority",
    icon: Search,
    color: "#a78bfa",
    description:
      "Building search-focused content strategies that connect user intent, website structure, topical relevance and commercial opportunities.",
    items: [
      "Advanced Keyword Research",
      "Search Intent Mapping",
      "Competitor & Content Gap Analysis",
      "Content Optimization",
      "Metadata & Heading Optimization",
      "Content Pruning",
      "Content Decay Recovery",
      "Internal Link Siloing",
      "Entity SEO",
      "Topical Authority",
      "E-E-A-T Optimization",
      "Programmatic SEO",
    ],
    project: "Pinetrix & Circle International",
    href: "#latest-projects",
    outcome:
      "Stronger content relevance and organic search opportunities.",
  },
  {
    number: "03",
    title: "Local SEO",
    subtitle: "Local Discovery & Google Maps",
    icon: MapPin,
    color: "#34d399",
    description:
      "Developing location-focused SEO strategies to improve business discovery across Google Search, Maps and local customer journeys.",
    items: [
      "Google Business Profile Audits",
      "Google Business Profile Optimization",
      "Google Maps Ranking Strategies",
      "Local Keyword Research",
      "Local Citations",
      "NAP Consistency",
      "Local Competitor Analysis",
      "Business Location Analysis",
      "GBP Performance Monitoring",
    ],
    project: "8 Google Business Profiles",
    href: "#latest-projects",
    outcome:
      "Stronger local visibility and customer discovery.",
  },
  {
    number: "04",
    title: "AI Search Optimization",
    subtitle: "AEO, GEO & LLM Visibility",
    icon: Sparkles,
    color: "#22d3ee",
    description:
      "Adapting SEO strategies for AI-powered search experiences, answer engines and conversational customer discovery.",
    items: [
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Query Fan-Out Optimization",
      "Google AI Overview Optimization",
      "ChatGPT Search Visibility",
      "LLM Optimization",
      "AI Discovery Prompt Research",
      "FAQ & Answer-Focused Content",
      "Conversational Search Intent",
      "Gemini & Perplexity Targeting",
      "AI Visibility Monitoring",
    ],
    project: "453 AI Search Appearances",
    href: "#latest-projects",
    outcome:
      "Search strategies designed for evolving AI discovery.",
  },
  {
    number: "05",
    title: "Off-Page SEO & Digital PR",
    subtitle: "Authority & Backlink Development",
    icon: Link2,
    color: "#fbbf24",
    description:
      "Developing relevant authority-building strategies through backlink research, outreach and off-page SEO activities.",
    items: [
      "Guest Posting & Blogger Outreach",
      "Niche Edits",
      "Anchor Text Planning",
      "Backlink Profile Analysis",
      "Competitor Backlink Research",
      "Digital PR",
      "HARO & Journalist Outreach",
      "High-Authority Link Building",
      "Business Listings & Directories",
      "Web 2.0 & Cloud Stack Strategies",
    ],
    project: "2,000+ Backlinks Built",
    href: "#latest-projects",
    outcome:
      "Relevant backlink opportunities and website authority development.",
  },
  {
    number: "06",
    title: "SEO Analytics & Tools",
    subtitle: "Data-Driven Decision Making",
    icon: BarChart3,
    color: "#f472b6",
    description:
      "Using industry-standard SEO platforms to research opportunities, identify issues and monitor organic search performance.",
    items: [
      "Google Search Console",
      "Google Analytics 4 (GA4)",
      "Ahrefs",
      "SEMrush",
      "Screaming Frog SEO Spider",
      "Google Keyword Planner",
      "Rank Math SEO",
      "Keyword Performance Monitoring",
      "Organic Search Reporting",
      "SEO Competitor Benchmarking",
    ],
    project: "16 Client Projects",
    href: "#latest-projects",
    outcome:
      "Evidence-led SEO analysis and performance reporting.",
  },
];

const advantages = [
  {
    icon: GraduationCap,
    title: "Computer Science Background",
    description:
      "Technical understanding of websites, web architecture and problem-solving.",
    color: "#60a5fa",
  },
  {
    icon: Target,
    title: "Search Intent First",
    description:
      "Connecting keyword opportunities with real customer needs and business objectives.",
    color: "#a78bfa",
  },
  {
    icon: TrendingUp,
    title: "Performance Focused",
    description:
      "Using search data and documented evidence to evaluate SEO performance.",
    color: "#34d399",
  },
  {
    icon: Globe,
    title: "International Experience",
    description:
      "Hands-on SEO experience across US and Pakistani business markets.",
    color: "#22d3ee",
  },
];

const totalSkills = skills.reduce(
  (total, skill) => total + skill.items.length,
  0
);

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-[#050505] py-20 lg:py-28"
    >
      <BackgroundGlow />

      <Container>
        <div className="relative z-10">

          {/* SECTION HEADER */}

          <div className="mx-auto max-w-4xl text-center">

            <span className="section-label">
              Professional SEO Competencies
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">

              Beyond Traditional SEO.

              <span className="gradient-text block">
                Built for Modern Search.
              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-400 sm:text-base">

              My SEO expertise combines technical
              website optimization, search intent
              strategies, content development,
              local search, authority building
              and AI-powered search visibility.

              From traditional organic search
              to modern answer engines, I focus
              on understanding how businesses
              are discovered online.

            </p>

          </div>

          {/* EXPERTISE SUMMARY */}

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-2 sm:gap-4">

            {[
              {
                value: skills.length,
                label: "Expertise Areas",
                icon: Layers,
                color: "#60a5fa",
              },
              {
                value: `${totalSkills}+`,
                label: "SEO Competencies",
                icon: Target,
                color: "#a78bfa",
              },
              {
                value: "16",
                label: "Client Projects",
                icon: Globe,
                color: "#34d399",
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c1019] p-3 text-center sm:p-6"
                >

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-10 blur-2xl"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  <div className="relative">

                    <Icon
                      size={22}
                      className="mx-auto"
                      style={{ color: item.color }}
                    />

                    <p className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">

                      {item.value}

                    </p>

                    <p className="mt-2 text-[10px] leading-5 text-gray-400 sm:text-sm">

                      {item.label}

                    </p>

                  </div>

                </div>
              );

            })}

          </div>

          {/* MAIN EXPERTISE GRID */}

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {skills.map((skill) => {

              const Icon = skill.icon;

              return (

                <article
                  key={skill.title}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0c1019] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(37,99,235,0.08)]"
                >

                  {/* TOP ACCENT LINE */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px"
                    style={{
                      background:
                        `linear-gradient(90deg, transparent, ${skill.color}90, transparent)`,
                    }}
                  />

                  {/* BACKGROUND GLOW */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-[0.07] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.14]"
                    style={{
                      backgroundColor: skill.color,
                    }}
                  />

                  <div className="relative flex flex-1 flex-col p-6 sm:p-7">

                    {/* ICON AND NUMBER */}

                    <div className="flex items-center justify-between">

                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] transition-transform duration-300 group-hover:scale-105"
                        style={{
                          color: skill.color,
                          backgroundColor:
                            `${skill.color}15`,
                        }}
                      >

                        <Icon size={27} />

                      </div>

                      <span className="text-4xl font-bold tracking-tight text-white/[0.06]">

                        {skill.number}

                      </span>

                    </div>

                    {/* CATEGORY INTRO */}

                    <p
                      className="mt-6 text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: skill.color }}
                    >

                      {skill.subtitle}

                    </p>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">

                      {skill.title}

                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">

                      {skill.description}

                    </p>

                    {/* SKILLS LIST */}

                    <div className="mt-6 border-t border-white/[0.08] pt-6">

                      <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">

                        Core Competencies

                      </p>

                      <ul className="mt-4 space-y-3.5">

                        {skill.items.map((item) => (

                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] leading-6 text-gray-300"
                          >

                            <CheckCircle2
                              size={15}
                              className="mt-1 shrink-0"
                              style={{
                                color: skill.color,
                              }}
                            />

                            <span>{item}</span>

                          </li>

                        ))}

                      </ul>

                    </div>

                    {/* BUSINESS OBJECTIVE */}

                    <div className="mt-auto pt-7">

                      <div
                        className="rounded-xl border p-4"
                        style={{
                          borderColor:
                            `${skill.color}20`,
                          backgroundColor:
                            `${skill.color}08`,
                        }}
                      >

                        <div className="flex items-center gap-2">

                          <Target
                            size={14}
                            style={{
                              color: skill.color,
                            }}
                          />

                          <p
                            className="text-[10px] font-semibold uppercase tracking-wider"
                            style={{
                              color: skill.color,
                            }}
                          >

                            Strategic Objective

                          </p>

                        </div>

                        <p className="mt-2 text-xs leading-6 text-gray-400">

                          {skill.outcome}

                        </p>

                      </div>

                    </div>

                    {/* RELATED PROJECT EVIDENCE */}

                    <div className="mt-5 border-t border-white/[0.08] pt-5">

                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">

                        Related Project Experience

                      </p>

                      <a
                        href={skill.href}
                        className="group/link mt-2 flex items-center justify-between gap-3 rounded-lg py-1 text-sm font-medium transition hover:opacity-80"
                        style={{
                          color: skill.color,
                        }}
                      >

                        <span>{skill.project}</span>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />

                      </a>

                    </div>

                  </div>

                </article>

              );

            })}

          </div>

          {/* COMPETITIVE ADVANTAGE */}

          <div className="relative mt-14 overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/[0.06] via-[#0c1019] to-purple-500/[0.06] p-6 sm:p-9 lg:p-12">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
            />

            <div className="relative">

              <div className="mx-auto max-w-3xl text-center">

                <span className="section-label">

                  My Competitive Advantage

                </span>

                <h3 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">

                  Computer Science

                  <span className="gradient-text block">

                    × SEO × AI Search

                  </span>

                </h3>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">

                  My Computer Science background
                  complements my SEO experience,
                  helping me understand website
                  architecture, technical challenges,
                  search data and the evolving
                  relationship between traditional
                  search engines and AI-powered
                  discovery.

                </p>

              </div>

              {/* ADVANTAGE CARDS */}

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {advantages.map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.title}
                      className="group rounded-2xl border border-white/[0.08] bg-black/20 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                    >

                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{
                          color: item.color,
                          backgroundColor:
                            `${item.color}15`,
                        }}
                      >

                        <Icon size={22} />

                      </div>

                      <h4 className="mt-5 text-base font-semibold leading-6 text-white">

                        {item.title}

                      </h4>

                      <p className="mt-3 text-xs leading-7 text-gray-400">

                        {item.description}

                      </p>

                    </div>

                  );

                })}

              </div>

            </div>

          </div>

          {/* PROFESSIONAL CTA */}

          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-center sm:p-8 lg:flex-row lg:text-left">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400">

                Expertise Backed by Experience

              </p>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">

                Explore How I Apply These Skills.

              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">

                Review my client projects,
                documented SEO performance
                and professional experience
                across multiple industries.

              </p>

            </div>

            <div className="flex flex-wrap justify-center gap-3">

              <a
                href="#latest-projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
              >

                Explore Projects

                <ArrowUpRight size={17} />

              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >

                My Experience

              </a>

            </div>

          </div>

        </div>
      </Container>

    </section>
  );
}
