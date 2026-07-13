import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";

const tools = [
  "Google Search Console",
  "Google Analytics 4",
  "Google Business Profile",
  "SEMrush",
  "Ahrefs",
  "Screaming Frog",
  "Google Tag Manager",
  "WordPress"
];

export default function Tools() {
  return (
    <section id="tools" className="py-32 bg-black">
       

  <BackgroundGlow />
      <Container>

        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            TOOLS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Tools I Use
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Professional SEO tools used to audit, optimize and grow websites.
          </p>

        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {tools.map((tool) => (
            <div
              key={tool}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/5"
            >
              <h3 className="text-lg font-semibold text-white">
                {tool}
              </h3>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}