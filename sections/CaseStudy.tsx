
"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";

import {
  HeartPulse,
  TrendingUp,
  Search,
  Sparkles,
  Target,
  BarChart3,
  FileText,
  Gauge,
  MessageSquare,
  Award,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Link2,
  Layers,
} from "lucide-react";

const basePath =
  "/images/case-study/sahara-west";

type Evidence = {
  src: string;
  title: string;
  description: string;
};

const categories = [
  {
    id: "overview",
    name: "Overview",
    icon: BarChart3,
    description:
      "Google Search Console performance and historical period comparisons.",
    images: [
      {
        src: `${basePath}/performance(last 3 months)-1.png`,
        title: "Google Search Console Performance",
        description:
          "Organic search performance across a three-month reporting period.",
      },
      {
        src: `${basePath}/comparison(last 3 months to previous period_.png`,
        title: "Three-Month Performance Comparison",
        description:
          "Search performance compared with the previous reporting period.",
      },
      {
        src: `${basePath}/comparison(last 28 days to previous).png`,
        title: "28-Day Performance Comparison",
        description:
          "Recent organic search performance compared with the previous 28 days.",
      },
    ],
  },
  {
    id: "keywords",
    name: "Keywords",
    icon: Search,
    description:
      "Documented keyword ranking evidence for healthcare-related searches.",
    images: [1, 2, 3, 4, 5].map((item) => ({
      src: `${basePath}/keyword ranking-${item}.png`,
      title: `Keyword Ranking — ${item}`,
      description:
        "Recorded Google keyword ranking evidence.",
    })),
  },
  {
    id: "ai-overview",
    name: "AI Overview",
    icon: Sparkles,
    description:
      "Documented visibility in Google AI Overviews for selected healthcare searches.",
    images: [1, 2, 3, 4, 5].map((item) => ({
      src: `${basePath}/AI-overview(faq)-${item}.png`,
      title: `Google AI Overview — ${item}`,
      description:
        "Observed AI Overview visibility for a selected search query.",
    })),
  },
  {
    id: "queries",
    name: "Top Queries",
    icon: Target,
    description:
      "Google Search Console query-level performance evidence.",
    images: [1, 2, 3, 4].map((item) => ({
      src: `${basePath}/top queries-${item}.png`,
      title: `Top Performing Queries — ${item}`,
      description:
        "Search queries and their recorded organic search performance.",
    })),
  },
  {
    id: "pages",
    name: "Top Pages",
    icon: FileText,
    description:
      "Landing page performance and organic search visibility.",
    images: [
      1, 2, 3, 4, 5,
      6, 7, 8, 9, 10,
    ].map((item) => ({
      src: `${basePath}/top pages-${item}.png`,
      title: `Top Performing Pages — ${item}`,
      description:
        "Recorded landing page performance in Google Search Console.",
    })),
  },
  {
    id: "cwv",
    name: "Core Web Vitals",
    icon: Gauge,
    description:
      "Technical performance evidence across desktop and mobile devices.",
    images: [
      {
        src: `${basePath}/core web vitals(desktop).png`,
        title: "Desktop Core Web Vitals",
        description:
          "Recorded desktop website performance.",
      },
      {
        src: `${basePath}/core web vitals(mobile).png`,
        title: "Mobile Core Web Vitals",
        description:
          "Recorded mobile website performance.",
      },
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    icon: MessageSquare,
    description:
      "Documented recommendation in an AI-powered search response.",
    images: [
      {
        src: `${basePath}/GEO-2.png`,
        title: "ChatGPT Recommendation",
        description:
          "Observed website recommendation for a selected prompt.",
      },
    ],
  },
  {
    id: "achievement",
    name: "Achievement",
    icon: Award,
    description:
      "Google Search Console achievement evidence.",
    images: [
      {
        src: `${basePath}/achievement-GSC.png`,
        title: "Google Search Console Achievement",
        description:
          "Recorded search performance milestone.",
      },
    ],
  },
];

const strategy = [
  {
    number: "01",
    title: "SEO Analysis",
    description:
      "Review search performance, keyword opportunities, website structure and technical SEO issues.",
    icon: Search,
    color: "#60a5fa",
  },
  {
    number: "02",
    title: "On-Page Optimization",
    description:
      "Optimize metadata, heading structures, page relevance and internal linking.",
    icon: Layers,
    color: "#a78bfa",
  },
  {
    number: "03",
    title: "Authority Building",
    description:
      "Support off-page SEO through relevant backlink opportunities and authority-building activities.",
    icon: Link2,
    color: "#34d399",
  },
  {
    number: "04",
    title: "Performance Monitoring",
    description:
      "Review Google Search Console data, keyword visibility, technical performance and recorded AI search appearances.",
    icon: TrendingUp,
    color: "#22d3ee",
  },
];

const totalEvidence = categories.reduce(
  (total, category) =>
    total + category.images.length,
  0
);

export default function CaseStudy() {
  const [activeCategory, setActiveCategory] =
    useState("overview");

  const [selectedImage, setSelectedImage] =
    useState<number | null>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement | null>(null);

  const currentCategory =
    categories.find(
      (category) =>
        category.id === activeCategory
    ) || categories[0];

  const evidence: Evidence[] =
    currentCategory.images;

  const currentImage =
    selectedImage !== null
      ? evidence[selectedImage]
      : null;

  const openImage = (
    index: number,
    button: HTMLButtonElement
  ) => {
    triggerRef.current = button;
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const previousImage = () => {
    setSelectedImage((previous) =>
      previous === null
        ? null
        : (previous - 1 + evidence.length) %
          evidence.length
    );
  };

  const nextImage = () => {
    setSelectedImage((previous) =>
      previous === null
        ? null
        : (previous + 1) % evidence.length
    );
  };

  const isImageOpen = selectedImage !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isImageOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }

      const originalOverflow =
        document.body.style.overflow;

      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow =
          originalOverflow;

        if (dialog.open) {
          dialog.close();
        }

        triggerRef.current?.focus();
      };
    }
  }, [isImageOpen]);

  useEffect(() => {
    if (!isImageOpen) return;

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setSelectedImage((previous) =>
          previous === null
            ? null
            : (previous - 1 + evidence.length) %
              evidence.length
        );
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setSelectedImage((previous) =>
          previous === null
            ? null
            : (previous + 1) % evidence.length
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [isImageOpen, evidence.length]);

  return (
    <section
      id="case-study"
      className="relative isolate overflow-hidden bg-[#050505] py-20 lg:py-28"
    >

      <BackgroundGlow />

      <Container>

        <div className="relative z-10">

          {/* SECTION INTRODUCTION */}

          <div className="mx-auto max-w-3xl text-center">

            <span className="section-label">
              Featured SEO Case Study
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">

              Strategy Meets

              <span className="gradient-text block">
                Real Search Performance.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">

              Explore documented SEO performance,
              technical insights, keyword visibility
              and AI search evidence from a real
              healthcare project.

            </p>

          </div>

          {/* FEATURED CLIENT */}

          <div className="relative mt-12 overflow-hidden rounded-[30px] border border-white/10 bg-[#0c1019] p-6 sm:p-9 lg:p-12">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-[120px]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">

              <div>

                <div className="flex flex-wrap items-center gap-3">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">

                    <HeartPulse size={28} />

                  </div>

                  <div>

                    <p className="text-xs font-semibold tracking-widest text-blue-400">
                      CASE STUDY — 01
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Healthcare SEO Project
                    </p>

                  </div>

                </div>

                <h3 className="mt-7 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">

                  Sahara West

                  <span className="block text-gray-300">
                    Urgent Care
                  </span>

                </h3>

                <div className="mt-5 flex flex-wrap gap-2">

                  {[
                    "Healthcare",
                    "United States",
                    "On-Page SEO",
                    "Technical SEO",
                    "Off-Page SEO",
                  ].map((tag) => (

                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-gray-300"
                    >

                      {tag}

                    </span>

                  ))}

                </div>

                <p className="mt-6 text-sm leading-8 text-gray-400 sm:text-base">

                  My work included on-page optimization,
                  metadata improvements, heading structure,
                  internal linking, basic technical audits,
                  Google Search Console monitoring and
                  backlink-related activities.

                </p>

                <p className="mt-4 text-sm leading-7 text-gray-400">

                  This case study presents historical
                  project evidence covering organic search,
                  keyword rankings, website performance
                  and AI-powered search visibility.

                </p>

                <a
                  href="#case-study-evidence"
                  className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
                >

                  Explore Performance Evidence

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />

                </a>

              </div>

              {/* PROJECT EVIDENCE METRICS */}

              <div className="grid grid-cols-2 gap-3 sm:gap-4">

                {[
                  {
                    title: "Performance Screenshots",
                    value: totalEvidence.toString(),
                    icon: FileText,
                    color: "#60a5fa",
                  },
                  {
                    title: "Evidence Categories",
                    value: categories.length.toString(),
                    icon: Layers,
                    color: "#a78bfa",
                  },
                  {
                    title: "Search Performance",
                    value: "Google",
                    icon: Globe,
                    color: "#34d399",
                  },
                  {
                    title: "AI Search Visibility",
                    value: "AI",
                    icon: Sparkles,
                    color: "#22d3ee",
                  },
                ].map((metric) => {

                  const Icon = metric.icon;

                  return (

                    <div
                      key={metric.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 sm:p-6"
                    >

                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          color: metric.color,
                          backgroundColor:
                            `${metric.color}15`,
                        }}
                      >

                        <Icon size={20} />

                      </div>

                      <p className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-4xl">

                        {metric.value}

                      </p>

                      <p className="mt-2 text-xs leading-5 text-gray-400 sm:text-sm">

                        {metric.title}

                      </p>

                    </div>

                  );

                })}

              </div>

            </div>

          </div>

          {/* SEO STRATEGY */}

          <div className="mt-16">

            <div className="max-w-2xl">

              <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">

                STRATEGY & IMPLEMENTATION

              </p>

              <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">

                My SEO Approach

              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">

                The core SEO activities behind
                the project and its performance
                monitoring.

              </p>

            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {strategy.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.number}
                    className="premium-card p-6"
                  >

                    <div className="flex items-center justify-between">

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl"
                        style={{
                          color: item.color,
                          backgroundColor:
                            `${item.color}15`,
                        }}
                      >

                        <Icon size={23} />

                      </div>

                      <span className="text-3xl font-bold text-white/10">

                        {item.number}

                      </span>

                    </div>

                    <h4 className="mt-6 text-lg font-semibold text-white">

                      {item.title}

                    </h4>

                    <p className="mt-3 text-sm leading-7 text-gray-400">

                      {item.description}

                    </p>

                  </div>

                );

              })}

            </div>

          </div>

          {/* INTERACTIVE EVIDENCE DASHBOARD */}

          <div
            id="case-study-evidence"
            className="mt-16 overflow-hidden rounded-[28px] border border-white/10 bg-[#0c1019]"
          >

            {/* DASHBOARD HEADER */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5 sm:p-8">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">

                  <BarChart3 size={25} />

                </div>

                <div>

                  <p className="text-[10px] font-semibold tracking-widest text-gray-500">

                    PROJECT ANALYTICS

                  </p>

                  <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">

                    Performance Evidence

                  </h3>

                </div>

              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">

                <CheckCircle2 size={14} />

                Documented Screenshots

              </span>

            </div>

            {/* CATEGORY FILTERS */}

            <div
              role="group"
              aria-label="Performance evidence categories"
              className="flex flex-wrap gap-2 border-b border-white/10 bg-black/10 p-4 sm:p-6"
            >

              {categories.map((category) => {

                const Icon = category.icon;

                const isActive =
                  activeCategory === category.id;

                return (

                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(
                        category.id
                      );
                      setSelectedImage(null);
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-3 text-xs font-medium transition-all duration-300 sm:px-4 sm:text-sm ${
                      isActive
                        ? "border-blue-500/40 bg-blue-600 text-white shadow-lg shadow-blue-500/10"
                        : "border-white/[0.08] bg-white/[0.025] text-gray-400 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-300"
                    }`}
                  >

                    <Icon size={15} />

                    {category.name}

                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-gray-500"
                      }`}
                    >

                      {category.images.length}

                    </span>

                  </button>

                );

              })}

            </div>

            {/* ACTIVE CATEGORY */}

            <div className="p-4 sm:p-8">

              <div
                aria-live="polite"
                className="mb-7 flex flex-wrap items-start justify-between gap-4"
              >

                <div>

                  <h4 className="text-2xl font-bold text-white">

                    {currentCategory.name}

                  </h4>

                  <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-400">

                    {currentCategory.description}

                  </p>

                </div>

                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-400">

                  {evidence.length} Screenshot
                  {evidence.length !== 1
                    ? "s"
                    : ""}

                </span>

              </div>

              {/* SCREENSHOT GALLERY */}

              <div
                className={`grid gap-5 ${
                  evidence.length === 1
                    ? "mx-auto max-w-5xl grid-cols-1"
                    : "grid-cols-1 lg:grid-cols-2"
                }`}
              >

                {evidence.map((item, index) => (

                  <article
                    key={item.src}
                    className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#080b12] transition-all duration-300 hover:border-blue-500/30"
                  >

                    <button
                      type="button"
                      aria-label={`Enlarge ${item.title}`}
                      onClick={(event) =>
                        openImage(
                          index,
                          event.currentTarget
                        )
                      }
                      className="relative block w-full overflow-hidden bg-[#10141d] p-3 sm:p-4"
                    >

                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-black/20">

                        <Image
                          src={item.src}
                          alt={`Sahara West Urgent Care — ${item.title}`}
                          fill
                          sizes="(max-width: 1023px) 90vw, 45vw"
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                        />

                      </div>

                      <div className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/80 text-white transition group-hover:bg-blue-600">

                        <Maximize2 size={16} />

                      </div>

                    </button>

                    <div className="border-t border-white/[0.07] p-5">

                      <div className="flex items-start justify-between gap-3">

                        <h5 className="text-sm font-semibold text-white sm:text-base">

                          {item.title}

                        </h5>

                        <span className="shrink-0 text-xs text-gray-500">

                          {String(index + 1).padStart(
                            2,
                            "0"
                          )}

                        </span>

                      </div>

                      <p className="mt-2 text-xs leading-6 text-gray-400">

                        {item.description}

                      </p>

                    </div>

                  </article>

                ))}

              </div>

              <p className="mt-7 text-xs leading-6 text-gray-500">

                Screenshots represent historical
                performance at the time of capture.
                Search rankings and AI recommendations
                may change over time.

              </p>

            </div>

          </div>

          {/* CAREER-WIDE ACHIEVEMENTS */}

          <div className="mt-12 rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/[0.07] via-[#0c1019] to-purple-500/[0.07] p-6 sm:p-9">

            <div className="text-center">

              <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">

                BEYOND THIS CASE STUDY

              </p>

              <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">

                Career-Wide SEO Experience

              </h3>

              <p className="mt-3 text-sm text-gray-400">

                Achievements across my broader
                professional SEO work.

              </p>

            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">

              {[
                {
                  value: "2,000+",
                  label: "Backlinks Built",
                },
                {
                  value: "45+",
                  label: "GoHighLevel Keywords",
                },
                {
                  value: "5+",
                  label: "US Projects",
                },
                {
                  value: "453",
                  label: "AI Search Appearances",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5 text-center"
                >

                  <p className="text-2xl font-bold text-blue-400 sm:text-3xl">

                    {item.value}

                  </p>

                  <p className="mt-2 text-xs leading-5 text-gray-400">

                    {item.label}

                  </p>

                </div>

              ))}

            </div>

            <p className="mt-5 text-center text-xs leading-6 text-gray-500">

              These are broader career and project
              metrics, not results attributed solely
              to Sahara West Urgent Care.

            </p>

          </div>

          {/* NEXT PROJECT CTA */}

          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:p-8">

            <div>

              <h3 className="text-xl font-semibold text-white">

                Explore More SEO Projects

              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">

                Local SEO, technical optimization,
                organic growth and AI search visibility
                across multiple industries.

              </p>

            </div>

            <a
              href="#latest-projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >

              View Client Projects

              <ArrowUpRight size={17} />

            </a>

          </div>

        </div>

      </Container>

      {/* FULLSCREEN SCREENSHOT VIEWER */}

      <dialog
        ref={dialogRef}
        aria-label="SEO performance screenshot viewer"
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            closeImage();
          }
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[96vw] max-w-[1500px] overflow-y-auto rounded-2xl border border-white/10 bg-[#0c1019] p-0 text-white backdrop:bg-black/90 backdrop:backdrop-blur-md"
      >

        {currentImage && (

          <div>

            {/* VIEWER HEADER */}

            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-4 sm:p-5">

              <div className="min-w-0">

                <p className="text-xs text-blue-400">

                  {currentCategory.name}

                </p>

                <h3 className="mt-1 text-sm font-semibold text-white sm:text-lg">

                  {currentImage.title}

                </h3>

              </div>

              <button
                type="button"
                aria-label="Close screenshot viewer"
                onClick={closeImage}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-red-500/20"
              >

                <X size={22} />

              </button>

            </div>

            {/* LARGE IMAGE */}

            <div className="relative bg-black/30 p-2 sm:p-5">

              <div className="relative h-[55dvh] w-full sm:h-[68dvh]">

                <Image
                  src={currentImage.src}
                  alt={`Sahara West Urgent Care — ${currentImage.title}`}
                  fill
                  sizes="96vw"
                  className="object-contain"
                />

              </div>

            </div>

            {/* VIEWER CONTROLS */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  aria-label="Previous screenshot"
                  disabled={evidence.length <= 1}
                  onClick={previousImage}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-blue-500/20 disabled:opacity-30"
                >

                  <ChevronLeft size={21} />

                </button>

                <span className="px-2 text-xs text-gray-400 sm:text-sm">

                  {(selectedImage ?? 0) + 1}
                  {" / "}
                  {evidence.length}

                </span>

                <button
                  type="button"
                  aria-label="Next screenshot"
                  disabled={evidence.length <= 1}
                  onClick={nextImage}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition hover:bg-blue-500/20 disabled:opacity-30"
                >

                  <ChevronRight size={21} />

                </button>

              </div>

              <a
                href={currentImage.src}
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
