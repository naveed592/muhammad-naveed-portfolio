import Container from "@/components/common/Container";

const skills = [
  {
    title: "Technical SEO",
    desc: "Website Audits, Core Web Vitals, Crawlability, Indexing, Schema, Sitemap & Robots.",
  },
  {
    title: "On-Page SEO",
    desc: "Keyword Research, Content Optimization, Internal Linking, Entity SEO & Topical Authority.",
  },
  {
    title: "Local SEO",
    desc: "Google Business Profile, Local Citations, NAP Consistency & Maps Ranking.",
  },
  {
    title: "Off-Page SEO",
    desc: "Guest Posting, HARO, Digital PR, Cloud Stacks & High Authority Link Building.",
  },
  {
    title: "AI SEO",
    desc: "Google AI Overviews, GEO, AEO, ChatGPT Visibility & LLM Optimization.",
  },
  {
    title: "SEO Tools",
    desc: "Google Search Console, GA4, Ahrefs, SEMrush, Screaming Frog & Google Keyword Planner.",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-black py-32">
      <Container>

        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            SKILLS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            SEO Expertise
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            End-to-end SEO services that help businesses improve rankings,
            traffic and conversions.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {skills.map((skill) => (

            <div
              key={skill.title}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40"
            >

              <h3 className="text-2xl font-bold text-white">
                {skill.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                {skill.desc}
              </p>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}