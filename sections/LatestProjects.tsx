
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";

import {
  Search,
  TrendingUp,
  MapPin,
  Sparkles,
  HeartPulse,
  Trophy,
  Sprout,
  Palette,
  GraduationCap,
  Building2,
  Globe,
  Link2,
  Layers,
  BarChart3,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  CheckCircle2,
} from "lucide-react";

const projectImages: Record<
  string,
  { src: string; caption: string }[]
> = {
  "Escape With Colors": [
    {
      src: "/escape-gbp.png",
      caption: "GBP Performance",
    },
    {
      src: "/escape-ai-1.png",
      caption: "ChatGPT Visibility",
    },
    {
      src: "/escape-ai-2.png",
      caption: "ChatGPT Recommendation",
    },
  ],
  Pinetrix: [
    {
      src: "/pinetrix-ai-1.png",
      caption: "Google AI Overview",
    },
    {
      src: "/pinetrix-ai-2.png",
      caption: "Google AI Search Visibility",
    },
  ],
  "Triple H Paving": [
    {
      src: "/triple-h-ai-1.png",
      caption: "ChatGPT Recommendation 1",
    },
    {
      src: "/triple-h-ai-2.png",
      caption: "ChatGPT Recommendation 2",
    },
  ],
  "Three Crosses Roofing & Restoration": [
    {
      src: "/three-crosses-ai-1.png",
      caption: "ChatGPT Recommendation 1",
    },
    {
      src: "/three-crosses-ai-2.png",
      caption: "ChatGPT Recommendation 2",
    },
  ],
  "Flo-Lina Pavement Solutions": [
    {
      src: "/flo-lina-gbp.png",
      caption: "GBP Performance",
    },
  ],
  "HeavenPro Cleaning": [
    {
      src: "/heavenpro-gbp.jpeg",
      caption: "GBP Website Clicks",
    },
  ],
  "Learn With Element": [
    {
      src: "/learn-element-gbp.jpeg",
      caption: "GBP Interactions",
    },
  ],
  "Octopus Contractors": [
    {
      src: "/octopus-gbp.png",
      caption: "GBP Website Clicks",
    },
  ],
};

const filters = [
  "All Projects",
  "Technical SEO",
  "On-Page SEO",
  "Off-Page SEO",
  "Local SEO",
  "AI Search",
  "Content SEO",
];

const projects = [
  {
    name: "Pinetrix",
    location: "Pakistan",
    industry: "Digital Marketing",
    icon: TrendingUp,
    color: "#60a5fa",
    featured: true,
    measured: true,
    result: "115 → ~10K",
    resultLabel:
      "Search impressions in approximately 45 days",
    description:
      "I developed search-focused content and AI search strategies to improve organic visibility for a digital marketing business.",
    categories: [
      "Technical SEO",
      "On-Page SEO",
      "AI Search",
      "Content SEO",
    ],
    tags: [
      "AEO",
      "GEO",
      "Search Intent",
      "Content Strategy",
    ],
    work: [
      "Commercial keyword research and search intent mapping",
      "AEO-focused blog and FAQ optimization",
      "GoHighLevel commercial keyword targeting",
      "Google Search Console performance monitoring",
      "AI search visibility optimization",
    ],
    outcomes: [
      "453 recorded AI search appearances",
      "45+ GoHighLevel commercial keywords targeted",
      "Visibility in documented Google AI Overviews",
    ],
    caseStudy: false,
  },
  {
    name: "Escape With Colors",
    location: "Coral Springs, Florida, USA",
    industry: "Entertainment",
    icon: Palette,
    color: "#f472b6",
    featured: true,
    measured: true,
    result: "547",
    resultLabel: "Recorded GBP interactions",
    description:
      "I developed local SEO and AI search strategies for an entertainment business offering creative activities and private events.",
    categories: [
      "Local SEO",
      "AI Search",
    ],
    tags: [
      "GBP",
      "AEO",
      "GEO",
      "Query Fan-Out",
    ],
    work: [
      "Google Business Profile optimization",
      "Local market and customer discovery research",
      "Development of 25 AI discovery prompts",
      "Search intent segmentation for events and activities",
      "ChatGPT, Gemini and Perplexity targeting strategy",
    ],
    outcomes: [
      "Leading recommendation in documented ChatGPT responses",
      "Best-match appearance for a selected splatter paint room prompt",
      "First-listed recommendation for a selected private creative event prompt",
    ],
    caseStudy: false,
  },
  {
    name: "Triple H Paving",
    location: "Pennsylvania, USA",
    industry: "Paving & Home Services",
    icon: Building2,
    color: "#fbbf24",
    featured: true,
    measured: true,
    result: "ChatGPT Top 3*",
    resultLabel:
      "Observed recommendation for selected prompts",
    description:
      "I worked on local search visibility, Google Business Profile optimization and AI discovery strategies for paving services.",
    categories: [
      "Local SEO",
      "AI Search",
      "Off-Page SEO",
    ],
    tags: [
      "GBP",
      "Local Citations",
      "GEO",
      "Maps SEO",
    ],
    work: [
      "Google Business Profile audit and optimization",
      "Local competitor and location analysis",
      "Local citation development",
      "Paving-related search intent research",
      "Targeting 8 AI discovery prompts",
    ],
    outcomes: [
      "Third-listed recommendation in two documented ChatGPT responses",
      "Improved profile completeness and local discovery strategy",
    ],
    caseStudy: false,
  },
  {
    name: "Three Crosses Roofing & Restoration",
    location: "Sherman, Texas, USA",
    industry: "Roofing & Restoration",
    icon: Building2,
    color: "#a78bfa",
    featured: true,
    measured: true,
    result: "ChatGPT Top 2*",
    resultLabel:
      "Observed recommendation for selected prompts",
    description:
      "I worked on local SEO and AI search visibility for a roofing and restoration business serving the Sherman, Texas market.",
    categories: [
      "Local SEO",
      "AI Search",
    ],
    tags: [
      "GBP",
      "AEO",
      "GEO",
      "Local Search",
    ],
    work: [
      "Local search and competitor research",
      "Google Business Profile optimization",
      "Roofing service search intent analysis",
      "Veteran-owned business discovery strategy",
      "Targeting 17 AI discovery prompts",
    ],
    outcomes: [
      "Second-listed recommendation in two documented ChatGPT responses",
      "AI discovery targeting for roofing, drone inspections and emergency repairs",
    ],
    caseStudy: false,
  },
  {
    name: "Sahara West Urgent Care",
    location: "United States",
    industry: "Healthcare",
    icon: HeartPulse,
    color: "#34d399",
    featured: true,
    measured: false,
    result: "31 Evidence Screenshots",
    resultLabel:
      "Detailed SEO performance case study",
    description:
      "I contributed to on-page SEO, technical audits, internal linking and backlink-related activities for a healthcare website.",
    categories: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Content SEO",
    ],
    tags: [
      "Healthcare SEO",
      "GSC",
      "Metadata",
      "Internal Linking",
    ],
    work: [
      "Metadata and heading structure optimization",
      "Internal linking improvements",
      "Basic technical SEO audits",
      "Google Search Console monitoring",
      "Backlink-related SEO activities",
    ],
    outcomes: [
      "Documented keyword ranking evidence",
      "Google AI Overview and ChatGPT visibility evidence",
      "Core Web Vitals and organic performance reports",
    ],
    caseStudy: true,
  },
  {
    name: "Circle International",
    location: "Pakistan",
    industry: "Agriculture & Dairy Machinery",
    icon: Sprout,
    color: "#86efac",
    featured: false,
    measured: false,
    result: "Complete Website SEO",
    resultLabel:
      "Product and category search optimization",
    description:
      "I worked on website SEO for agricultural and dairy machinery, focusing on buyer-intent searches and product visibility.",
    categories: [
      "Technical SEO",
      "On-Page SEO",
      "Content SEO",
    ],
    tags: [
      "Product SEO",
      "Category SEO",
      "Buyer Intent",
      "Internal Linking",
    ],
    work: [
      "Buyer-intent keyword research",
      "Product and category page optimization",
      "Metadata improvements",
      "Internal linking structure",
      "Technical SEO analysis",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "365 Baseball & Softball",
    location: "United States",
    industry: "Sports",
    icon: Trophy,
    color: "#fbbf24",
    featured: false,
    measured: false,
    result: "Multi-Channel SEO",
    resultLabel:
      "On-page, technical and local optimization",
    description:
      "I worked on website optimization and local search visibility for a baseball and softball business.",
    categories: [
      "Technical SEO",
      "On-Page SEO",
      "Local SEO",
    ],
    tags: [
      "Sports SEO",
      "Website SEO",
      "Local Search",
    ],
    work: [
      "On-page SEO analysis",
      "Technical SEO improvements",
      "Local search optimization",
      "Website content and search relevance",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "MetaBacheck",
    location: "San Francisco Bay Area, USA",
    industry: "Healthcare",
    icon: HeartPulse,
    color: "#2dd4bf",
    featured: false,
    measured: false,
    result: "Healthcare SEO",
    resultLabel:
      "Technical, on-page and local SEO",
    description:
      "I contributed to technical website optimization, on-page improvements and local search strategies for a healthcare business.",
    categories: [
      "Technical SEO",
      "On-Page SEO",
      "Local SEO",
    ],
    tags: [
      "Healthcare SEO",
      "Technical Audits",
      "Local Visibility",
    ],
    work: [
      "Technical SEO analysis",
      "On-page optimization",
      "Local search visibility improvements",
      "Website search relevance analysis",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "Flo-Lina Pavement Solutions",
    location: "Largo, Florida, USA",
    industry: "Paving Services",
    icon: Building2,
    color: "#38bdf8",
    featured: false,
    measured: true,
    result: "25",
    resultLabel: "Recorded GBP interactions",
    description:
      "I worked on Google Business Profile optimization and local search visibility for pavement services.",
    categories: ["Local SEO"],
    tags: [
      "GBP",
      "Maps SEO",
      "Local Search",
    ],
    work: [
      "Google Business Profile analysis",
      "Business information optimization",
      "Local discovery improvements",
      "GBP performance monitoring",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "HeavenPro Cleaning",
    location: "Virginia, USA",
    industry: "Cleaning Services",
    icon: Sparkles,
    color: "#22d3ee",
    featured: false,
    measured: true,
    result: "37",
    resultLabel: "Recorded GBP website clicks",
    description:
      "I optimized the business profile to strengthen local discovery and website visibility.",
    categories: ["Local SEO"],
    tags: [
      "GBP",
      "Local Search",
      "Business Optimization",
    ],
    work: [
      "Business profile optimization",
      "Local service visibility improvements",
      "Business description optimization",
      "Google Business Profile monitoring",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "Learn With Element",
    location: "Coral Springs, Florida, USA",
    industry: "Education",
    icon: GraduationCap,
    color: "#818cf8",
    featured: false,
    measured: true,
    result: "47",
    resultLabel: "Recorded GBP interactions",
    description:
      "I implemented local SEO and business profile optimization for an educational services business.",
    categories: ["Local SEO"],
    tags: [
      "GBP",
      "Education SEO",
      "Local Discovery",
    ],
    work: [
      "Google Business Profile optimization",
      "Educational service visibility analysis",
      "Business description optimization",
      "Local performance monitoring",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "Octopus Contractors",
    location: "Virginia, USA",
    industry: "Contractor Services",
    icon: Building2,
    color: "#fb923c",
    featured: false,
    measured: true,
    result: "17",
    resultLabel: "Recorded GBP website clicks",
    description:
      "I worked on Google Business Profile optimization and local search discovery for contractor services.",
    categories: ["Local SEO"],
    tags: [
      "GBP",
      "Contractor SEO",
      "Maps SEO",
    ],
    work: [
      "Business profile optimization",
      "Local contractor search analysis",
      "Local business visibility improvements",
      "GBP performance monitoring",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "Cleveland Psychiatry Associates",
    location: "United States",
    industry: "Mental Healthcare",
    icon: HeartPulse,
    color: "#34d399",
    featured: false,
    measured: false,
    result: "Authority Building",
    resultLabel:
      "Off-page SEO and backlink development",
    description:
      "I contributed to off-page SEO activities and competitor backlink research for a psychiatry and mental healthcare business.",
    categories: ["Off-Page SEO"],
    tags: [
      "Link Building",
      "Directories",
      "Backlink Research",
    ],
    work: [
      "Competitor backlink analysis",
      "Relevant business listings",
      "Directory submissions",
      "Web 2.0 activities",
      "Niche backlink opportunities",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "The Medicators",
    location: "Healthcare Project",
    industry: "Healthcare",
    icon: Link2,
    color: "#60a5fa",
    featured: false,
    measured: false,
    result: "Backlink Development",
    resultLabel:
      "Off-page SEO and competitor research",
    description:
      "I worked on off-page SEO and backlink opportunities to support the website's search visibility.",
    categories: ["Off-Page SEO"],
    tags: [
      "Backlinks",
      "Competitor Analysis",
      "Business Listings",
    ],
    work: [
      "Competitor backlink research",
      "Profile link development",
      "Business listings",
      "Directory submissions",
      "Web 2.0 activities",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "Serenity Choice Health",
    location: "Healthcare Project",
    industry: "Healthcare",
    icon: HeartPulse,
    color: "#2dd4bf",
    featured: false,
    measured: false,
    result: "Content & Authority",
    resultLabel:
      "On-page and off-page optimization",
    description:
      "I contributed to content optimization, metadata improvements, page structure and off-page SEO activities.",
    categories: [
      "On-Page SEO",
      "Off-Page SEO",
      "Content SEO",
    ],
    tags: [
      "Content SEO",
      "Metadata",
      "Page Structure",
    ],
    work: [
      "Website content optimization",
      "Meta title and description improvements",
      "Page structure optimization",
      "Off-page SEO activities",
    ],
    outcomes: [],
    caseStudy: false,
  },
  {
    name: "RankmdPro",
    location: "Website SEO Project",
    industry: "Digital Marketing",
    icon: Search,
    color: "#a78bfa",
    featured: false,
    measured: false,
    result: "On-Page Optimization",
    resultLabel:
      "Keyword targeting and website relevance",
    description:
      "I worked on keyword research, metadata, heading structures and internal linking to improve search relevance.",
    categories: [
      "On-Page SEO",
      "Content SEO",
    ],
    tags: [
      "Keyword Research",
      "Metadata",
      "Internal Linking",
    ],
    work: [
      "Keyword research",
      "Meta title and description optimization",
      "Heading structure improvements",
      "Internal linking optimization",
    ],
    outcomes: [],
    caseStudy: false,
  },
];

type Gallery = {
  project: string;
  images: {
    src: string;
    caption: string;
  }[];
  index: number;
};

export default function LatestProjects() {
  const [activeFilter, setActiveFilter] =
    useState("All Projects");

  const [expandedProjects, setExpandedProjects] =
    useState<string[]>([]);

  const [showAll, setShowAll] =
    useState(false);

  const [gallery, setGallery] =
    useState<Gallery | null>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement | null>(null);

  const filteredProjects = projects.filter(
    (project) =>
      activeFilter === "All Projects" ||
      project.categories.includes(activeFilter)
  );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  const totalScreenshots = Object.values(
    projectImages
  ).reduce(
    (total, images) => total + images.length,
    0
  );

  const toggleProject = (name: string) => {
    setExpandedProjects((previous) =>
      previous.includes(name)
        ? previous.filter(
            (item) => item !== name
          )
        : [...previous, name]
    );
  };

  const openGallery = (
    project: string,
    index: number,
    button: HTMLButtonElement
  ) => {
    triggerRef.current = button;

    setGallery({
      project,
      images: projectImages[project],
      index,
    });
  };

  const changeImage = (direction: number) => {
    setGallery((previous) => {
      if (!previous) return null;

      return {
        ...previous,
        index:
          (previous.index +
            direction +
            previous.images.length) %
          previous.images.length,
      };
    });
  };

  const isGalleryOpen = gallery !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isGalleryOpen) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKey = (
      event: KeyboardEvent
    ) => {
      if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
      ) {
        event.preventDefault();

        const direction =
          event.key === "ArrowLeft" ? -1 : 1;

        setGallery((previous) => {
          if (!previous) return null;

          return {
            ...previous,
            index:
              (previous.index +
                direction +
                previous.images.length) %
              previous.images.length,
          };
        });
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKey
      );

      if (dialog.open) {
        dialog.close();
      }

      triggerRef.current?.focus();
    };
  }, [isGalleryOpen]);

  return (
    <section
      id="latest-projects"
      className="relative isolate overflow-hidden bg-[#050505] py-20 lg:py-28"
    >
      <BackgroundGlow />

      <Container>
        <div className="relative z-10">

          {/* SECTION HEADER */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="section-label">
              Professional Project Portfolio
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">

              Real Businesses.

              <span className="gradient-text block">
                Expertise in Action.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">

              Explore my hands-on SEO experience
              across diverse industries, combining
              technical expertise, organic search
              strategies, local SEO, authority
              building and AI search optimization.

            </p>

          </div>

          {/* PROJECT SUMMARY */}

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-2 sm:gap-4">

            {[
              {
                value: projects.length,
                label: "Client Projects",
                icon: Layers,
              },
              {
                value: "2",
                label: "Markets",
                icon: Globe,
              },
              {
                value: totalScreenshots,
                label: "Project Screenshots",
                icon: BarChart3,
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-[#0c1019] p-3 text-center sm:p-6"
                >

                  <Icon
                    size={22}
                    className="mx-auto text-blue-400"
                  />

                  <p className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                    {item.value}
                  </p>

                  <p className="mt-2 text-[10px] leading-5 text-gray-400 sm:text-sm">
                    {item.label}
                  </p>

                </div>
              );
            })}

          </div>

          {/* FILTERS */}

          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0c1019] p-4 sm:p-6">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-2">

                <Layers
                  size={18}
                  className="text-blue-400"
                />

                <h3 className="text-sm font-semibold text-white">
                  Explore by SEO Expertise
                </h3>

              </div>

              <p
                aria-live="polite"
                className="text-xs text-gray-400"
              >
                {filteredProjects.length} projects
              </p>

            </div>

            <div
              role="group"
              aria-label="Filter SEO projects"
              className="flex flex-wrap gap-2"
            >

              {filters.map((filter) => {

                const count =
                  filter === "All Projects"
                    ? projects.length
                    : projects.filter(
                        (project) =>
                          project.categories.includes(
                            filter
                          )
                      ).length;

                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={
                      activeFilter === filter
                    }
                    onClick={() => {
                      setActiveFilter(filter);
                      setShowAll(false);
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-3 text-xs font-medium transition-all duration-300 sm:px-4 sm:text-sm ${
                      activeFilter === filter
                        ? "border-blue-500/40 bg-blue-600 text-white shadow-lg shadow-blue-500/10"
                        : "border-white/10 bg-white/[0.025] text-gray-400 hover:border-blue-500/30 hover:text-white"
                    }`}
                  >

                    {filter}

                    <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px]">
                      {count}
                    </span>

                  </button>
                );
              })}

            </div>

          </div>

          {/* PROJECT GRID */}

          <div className="mt-7 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">

            {visibleProjects.map((project) => {

              const Icon = project.icon;

              const images =
                projectImages[project.name] || [];

              const isExpanded =
                expandedProjects.includes(
                  project.name
                );

              return (

                <article
                  key={project.name}
                  className="group relative min-w-0 overflow-hidden rounded-[24px] border border-white/10 bg-[#0c1019] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_15px_50px_rgba(37,99,235,0.07)]"
                >

                  {/* TOP ACCENT */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px"
                    style={{
                      background:
                        `linear-gradient(90deg, transparent, ${project.color}80, transparent)`,
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-[0.06] blur-3xl"
                    style={{
                      backgroundColor:
                        project.color,
                    }}
                  />

                  <div className="relative p-5 sm:p-6">

                    {/* PROJECT IDENTITY */}

                    <div className="flex items-center justify-between gap-3">

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10"
                        style={{
                          color: project.color,
                          backgroundColor:
                            `${project.color}15`,
                        }}
                      >

                        <Icon size={25} />

                      </div>

                      {project.featured && (
                        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[10px] font-medium text-blue-300">

                          Featured Project

                        </span>
                      )}

                    </div>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-400">

                      {project.industry}

                    </p>

                    <h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">

                      {project.name}

                    </h3>

                    <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-gray-400">

                      <MapPin
                        size={14}
                        className="mt-0.5 shrink-0"
                      />

                      {project.location}

                    </div>

                    {/* PROJECT RESULT */}

                    <div
                      className={`mt-6 rounded-xl border p-4 ${
                        project.measured
                          ? "border-emerald-500/15 bg-emerald-500/[0.045]"
                          : "border-blue-500/15 bg-blue-500/[0.045]"
                      }`}
                    >

                      <p className="text-[10px] font-medium uppercase tracking-widest text-gray-400">

                        {project.measured
                          ? "Recorded Performance"
                          : "Project Focus"}

                      </p>

                      <p
                        className={`mt-2 text-xl font-bold leading-snug sm:text-2xl ${
                          project.measured
                            ? "text-emerald-400"
                            : "text-blue-300"
                        }`}
                      >

                        {project.result}

                      </p>

                      <p className="mt-2 text-xs leading-5 text-gray-400">

                        {project.resultLabel}

                      </p>

                    </div>

                    {/* DESCRIPTION */}

                    <p className="mt-5 text-sm leading-7 text-gray-400">

                      {project.description}

                    </p>

                    {/* SKILL TAGS */}

                    <div className="mt-5 flex flex-wrap gap-2">

                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 text-[11px] text-gray-300"
                        >

                          {tag}

                        </span>
                      ))}

                    </div>

                    {/* EVIDENCE PREVIEW */}

                    {images.length > 0 && (

                      <div className="mt-6">

                        <div className="mb-3 flex items-center justify-between gap-2">

                          <p className="text-xs font-semibold text-gray-300">

                            Performance Evidence

                          </p>

                          <span className="text-[10px] text-gray-500">

                            {images.length} image
                            {images.length !== 1
                              ? "s"
                              : ""}

                          </span>

                        </div>

                        <div
                          className={`grid gap-2 ${
                            images.length === 1
                              ? "grid-cols-1"
                              : "grid-cols-2"
                          }`}
                        >

                          {images.map(
                            (image, index) => (

                              <button
                                key={image.src}
                                type="button"
                                aria-label={`Enlarge ${project.name} ${image.caption}`}
                                onClick={(event) =>
                                  openGallery(
                                    project.name,
                                    index,
                                    event.currentTarget
                                  )
                                }
                                className="group/image relative overflow-hidden rounded-xl border border-white/10 bg-black/30 text-left transition hover:border-blue-500/40"
                              >

                                <div className="relative aspect-[16/10] w-full">

                                  <Image
                                    src={image.src}
                                    alt={`${project.name} — ${image.caption}`}
                                    fill
                                    sizes="(max-width: 767px) 85vw, (max-width: 1279px) 40vw, 25vw"
                                    className="object-contain p-2 transition-transform duration-300 group-hover/image:scale-105"
                                  />

                                </div>

                                <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-black/80 text-white">

                                  <Maximize2
                                    size={13}
                                  />

                                </div>

                                <div className="border-t border-white/10 p-2.5">

                                  <p className="text-[10px] leading-4 text-gray-400">

                                    {image.caption}

                                  </p>

                                </div>

                              </button>

                            )
                          )}

                        </div>

                      </div>

                    )}

                    {/* CASE STUDY LINK */}

                    {project.caseStudy && (

                      <a
                        href="#case-study"
                        className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-sm font-medium text-blue-400 transition hover:bg-blue-500/10"
                      >

                        View Complete Case Study

                        <ArrowUpRight size={17} />

                      </a>

                    )}

                    {/* EXPANDABLE DETAILS */}

                    <div className="mt-6 border-t border-white/10 pt-4">

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          toggleProject(project.name)
                        }
                        className="flex w-full items-center justify-between gap-3 rounded-lg py-2 text-left text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                      >

                        {isExpanded
                          ? "Hide Project Details"
                          : "Explore My SEO Work"}

                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${
                            isExpanded
                              ? "rotate-180"
                              : ""
                          }`}
                        />

                      </button>

                      {isExpanded && (

                        <div className="mt-4 space-y-5">

                          <div>

                            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300">

                              My Responsibilities

                            </h4>

                            <ul className="mt-3 space-y-3">

                              {project.work.map(
                                (work) => (

                                  <li
                                    key={work}
                                    className="flex items-start gap-2 text-xs leading-6 text-gray-400"
                                  >

                                    <CheckCircle2
                                      size={15}
                                      className="mt-1 shrink-0 text-blue-400"
                                    />

                                    {work}

                                  </li>

                                )
                              )}

                            </ul>

                          </div>

                          {project.outcomes.length >
                            0 && (

                            <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/[0.035] p-4">

                              <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">

                                Project Highlights

                              </h4>

                              <ul className="mt-3 space-y-3">

                                {project.outcomes.map(
                                  (outcome) => (

                                    <li
                                      key={outcome}
                                      className="flex items-start gap-2 text-xs leading-6 text-gray-300"
                                    >

                                      <CheckCircle2
                                        size={14}
                                        className="mt-1 shrink-0 text-emerald-400"
                                      />

                                      {outcome}

                                    </li>

                                  )
                                )}

                              </ul>

                            </div>

                          )}

                        </div>

                      )}

                    </div>

                  </div>

                </article>

              );
            })}

          </div>

          {/* SHOW MORE PROJECTS */}

          {filteredProjects.length > 6 && (

            <div className="mt-10 text-center">

              <p className="mb-4 text-xs text-gray-500">

                Showing {visibleProjects.length} of{" "}
                {filteredProjects.length} projects

              </p>

              <button
                type="button"
                aria-expanded={showAll}
                onClick={() =>
                  setShowAll((previous) => !previous)
                }
                className="inline-flex items-center gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 px-7 py-4 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
              >

                {showAll
                  ? "Show Fewer Projects"
                  : `View All ${filteredProjects.length} Projects`}

                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    showAll ? "rotate-180" : ""
                  }`}
                />

              </button>

            </div>

          )}

          {/* PERFORMANCE DISCLAIMER */}

          <p className="mx-auto mt-9 max-w-3xl text-center text-xs leading-6 text-gray-500">

            Performance metrics reflect recorded
            reporting periods. Project descriptions
            represent my individual contributions.
            *AI search positions are documented
            observations for selected prompts and
            may vary over time. Project focus
            descriptions are not numerical
            performance claims.

          </p>

          {/* CONTACT CTA */}

          <div className="relative mt-14 overflow-hidden rounded-[28px] border border-blue-500/15 bg-gradient-to-br from-blue-500/[0.08] via-[#0c1019] to-purple-500/[0.07] p-7 sm:p-10">

            <div className="flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left">

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">

                  Let's Build Organic Growth

                </p>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">

                  Looking for an SEO Specialist?

                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">

                  I bring practical SEO experience,
                  technical knowledge and a
                  data-driven approach to organic
                  search growth and AI visibility.

                </p>

              </div>

              <div className="flex flex-wrap justify-center gap-3">

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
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

        </div>
      </Container>

      {/* FULLSCREEN EVIDENCE VIEWER */}

      <dialog
        ref={dialogRef}
        aria-label="Project performance screenshot viewer"
        onCancel={(event) => {
          event.preventDefault();
          setGallery(null);
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            setGallery(null);
          }
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[96vw] max-w-[1400px] overflow-y-auto rounded-2xl border border-white/10 bg-[#0c1019] p-0 text-white backdrop:bg-black/90 backdrop:backdrop-blur-md"
      >

        {gallery && (

          <div>

            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-4 sm:p-6">

              <div className="min-w-0">

                <p className="text-xs text-blue-400">

                  {gallery.project}

                </p>

                <h3 className="mt-1 text-base font-semibold text-white sm:text-xl">

                  {
                    gallery.images[gallery.index]
                      .caption
                  }

                </h3>

              </div>

              <button
                type="button"
                aria-label="Close screenshot"
                onClick={() => setGallery(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-red-500/20"
              >

                <X size={22} />

              </button>

            </div>

            <div className="bg-black/30 p-3 sm:p-5">

              <div className="relative h-[55dvh] w-full sm:h-[68dvh]">

                <Image
                  src={
                    gallery.images[gallery.index]
                      .src
                  }
                  alt={`${gallery.project} — ${
                    gallery.images[gallery.index]
                      .caption
                  }`}
                  fill
                  sizes="96vw"
                  className="object-contain"
                />

              </div>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">

              <div className="flex items-center gap-3">

                <button
                  type="button"
                  aria-label="Previous screenshot"
                  disabled={
                    gallery.images.length <= 1
                  }
                  onClick={() => changeImage(-1)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-blue-500/20 disabled:opacity-30"
                >

                  <ChevronLeft size={20} />

                </button>

                <span className="text-sm text-gray-400">

                  {gallery.index + 1} /{" "}
                  {gallery.images.length}

                </span>

                <button
                  type="button"
                  aria-label="Next screenshot"
                  disabled={
                    gallery.images.length <= 1
                  }
                  onClick={() => changeImage(1)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-blue-500/20 disabled:opacity-30"
                >

                  <ChevronRight size={20} />

                </button>

              </div>

              <a
                href={
                  gallery.images[gallery.index]
                    .src
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"
              >

                Open Original Image

                <ArrowUpRight size={16} />

              </a>

            </div>

          </div>

        )}

      </dialog>

    </section>
  );
}
