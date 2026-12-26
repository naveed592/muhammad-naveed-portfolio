
import Container from "@/components/common/Container";

const projectImages: Record<
  string,
  { src: string; caption: string }[]
> = {
  "Escape With Colors": [
    { src: "/escape-gbp.png", caption: "GBP Performance" },
    { src: "/escape-ai-1.png", caption: "ChatGPT Visibility" },
    { src: "/escape-ai-2.png", caption: "ChatGPT Recommendation" },
  ],
  "Pinetrix": [
    { src: "/pinetrix-ai-1.png", caption: "Google AI Overview" },
    { src: "/pinetrix-ai-2.png", caption: "Google AI Search Visibility" },
  ],
  "Triple H Paving": [
    { src: "/triple-h-ai-1.png", caption: "ChatGPT Recommendation 1" },
    { src: "/triple-h-ai-2.png", caption: "ChatGPT Recommendation 2" },
  ],
  "Three Crosses Roofing & Restoration": [
    { src: "/three-crosses-ai-1.png", caption: "ChatGPT Recommendation 1" },
    { src: "/three-crosses-ai-2.png", caption: "ChatGPT Recommendation 2" },
  ],
  "Flo-Lina Pavement Solutions": [
    { src: "/flo-lina-gbp.png", caption: "GBP Performance" },
  ],
  "HeavenPro Cleaning": [
    { src: "/heavenpro-gbp.jpeg", caption: "GBP Website Clicks" },
  ],
  "Learn With Element": [
    { src: "/learn-element-gbp.jpeg", caption: "GBP Interactions" },
  ],
  "Octopus Contractors": [
    { src: "/octopus-gbp.png", caption: "GBP Website Clicks" },
  ],
};

const projects = [
  {
    name: "Escape With Colors",
    location: "Coral Springs, Florida, USA",
    category: "Local SEO & AI Search",
    result: "547 GBP Interactions",
    description:
      "I developed a Local SEO and AI search optimization strategy targeting 25 customer discovery prompts across ChatGPT, Gemini and Perplexity. The business appeared as a leading recommendation in documented ChatGPT responses.",
    tags: ["Local SEO", "AEO", "GEO", "GBP"],
  },
  {
    name: "Pinetrix",
    location: "Pakistan",
    category: "Website SEO & AI Search",
    result: "115 to Nearly 10K Impressions",
    description:
      "I grew website search impressions from 115 to nearly 10,000 in approximately 45 days, achieved 453 AI-search appearances and improved visibility for 45+ GoHighLevel commercial keywords.",
    tags: ["Technical SEO", "AEO", "Content SEO"],
  },
  {
    name: "Triple H Paving",
    location: "Pennsylvania, USA",
    category: "Local SEO & GEO",
    result: "Top 3 in Observed ChatGPT Results",
    description:
      "I implemented Google Business Profile optimization, local citations and AI search strategies targeting 8 paving-related discovery prompts.",
    tags: ["GBP", "Local SEO", "ChatGPT"],
  },
  {
    name: "Three Crosses Roofing & Restoration",
    location: "Sherman, Texas, USA",
    category: "Local SEO & AI Search",
    result: "Top 2 in Observed ChatGPT Results",
    description:
      "I worked on local search visibility and AI search optimization targeting 17 roofing-related discovery prompts, including veteran-owned roofing services.",
    tags: ["Local SEO", "AEO", "GEO"],
  },
  {
    name: "Flo-Lina Pavement Solutions",
    location: "Largo, Florida, USA",
    category: "Google Business Profile",
    result: "25 GBP Interactions",
    description:
      "I worked on Google Business Profile optimization and local search visibility for pavement services.",
    tags: ["GBP", "Local SEO"],
  },
  {
    name: "HeavenPro Cleaning",
    location: "Virginia, USA",
    category: "Google Business Profile",
    result: "37 Website Clicks",
    description:
      "I optimized the business profile to strengthen local discovery and website visibility.",
    tags: ["GBP", "Local SEO"],
  },
  {
    name: "Learn With Element",
    location: "Coral Springs, Florida, USA",
    category: "Google Business Profile",
    result: "47 GBP Interactions",
    description:
      "I implemented local SEO and business profile optimization for an educational services business.",
    tags: ["GBP", "Local SEO"],
  },
  {
    name: "Octopus Contractors",
    location: "Virginia, USA",
    category: "Google Business Profile",
    result: "17 Website Clicks",
    description:
      "I worked on Google Business Profile optimization and local search discovery for contractor services.",
    tags: ["GBP", "Local SEO"],
  },
];

export default function LatestProjects() {
  return (
    <section
      id="latest-projects"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            SELECTED CLIENT PROJECTS
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Real Projects.
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Measurable Results.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            My hands-on SEO experience across US and Pakistani
            businesses, combining Local SEO, Technical SEO and
            AI Search Optimization to improve digital visibility.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-blue-400">
                  {project.category}
                </span>

                <span className="text-xs text-gray-400">
                  {project.location}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-white">
                {project.name}
              </h3>

              <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Project Highlight
                </p>
                <p className="mt-2 text-xl font-bold text-green-400">
                  {project.result}
                </p>
              </div>

              <p className="mt-5 flex-1 leading-7 text-gray-400">
                {project.description}
              </p>
 
{projectImages[project.name]?.length > 0 && (
  <div className="mt-6">
    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">
      Performance Evidence
    </h4>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {projectImages[project.name].map((image) => (
        <a
          key={image.src}
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="group/image block overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all hover:border-blue-500/60"
        >
          <div className="flex h-40 items-center justify-center overflow-hidden bg-black/30 p-2">
            <img
              src={image.src}
              alt={`${project.name} - ${image.caption}`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover/image:scale-105"
            />
          </div>

          <div className="p-3">
            <p className="text-xs font-medium text-gray-300">
              {image.caption}
            </p>
            <p className="mt-1 text-xs text-blue-400">
              View Full Screenshot ↗
            </p>
          </div>
        </a>
      ))}
    </div>
  </div>
)}

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-gray-500">
          Performance metrics reflect recorded reporting periods.
          AI search recommendations are documented observations
          and may vary over time.
        </p>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-500"
          >
            Discuss an SEO Opportunity
          </a>
        </div>
      </Container>
    </section>
  );
}
