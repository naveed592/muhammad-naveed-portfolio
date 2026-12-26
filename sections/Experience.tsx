import Container from "@/components/common/Container";

const experiences = [
  { company: "Pinetrix", role: "SEO Executive", period: "July 2026 – December 2026", description: "I developed SEO, Local SEO, AEO and GEO strategies for US and Pakistani businesses. I grew website impressions from 115 to nearly 10,000 in about 45 days, earned 453 AI-search appearances, optimized 8 business profiles and worked across 50 AI discovery prompts." },
  {
    company: "Noboxidea",
    role: "SEO Intern",
    period: "Jan 2026 - July 2026",
    description:
      "Worked on Technical SEO, On-Page SEO, Off-Page SEO, Local SEO and Healthcare SEO projects for US clients.",
  },
  {
    company: "ViseTech",
    role: "SEO Intern",
    period: "Oct 2025 - Dec 2025",
    description:
      "Worked as an SEO intern for 3 months, gaining practical experience in Off-Page SEO and basic On-Page SEO, including link building, keyword research, content optimization, and search engine visibility improvements.",
  },
  {
    company: "Xeven Solutions",
    role: "SEO intern",
    period: "Jul 2025 - Sep 2025",
    description:
      "Completed a 3-month SEO internship remotely where I gained practical experience in Off-Page SEO and basic On-Page SEO, including link building, keyword research, content optimization",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[#050505] py-32">
      <Container>

        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            EXPERIENCE
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Professional Experience
          </h2>

        </div>

        <div className="mx-auto mt-20 max-w-4xl space-y-8">

          {experiences.map((item) => (
            <div
              key={item.company}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-blue-500/40"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    {item.company}
                  </h3>

                  <p className="mt-2 text-blue-400">
                    {item.role}
                  </p>

                </div>

                <span className="text-gray-400">
                  {item.period}
                </span>

              </div>

              <p className="mt-6 leading-8 text-gray-400">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}