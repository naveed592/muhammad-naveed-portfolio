import Container from "@/components/common/Container";

const testimonials = [
  {
    name: "James Robert Anderson",
    location: "United States",
    role: "Healthcare Business Owner",
    review:
      "Muhammad consistently delivered quality off-page SEO work. His backlink strategy helped strengthen our website authority, and communication throughout the project was professional and reliable.",
  },
  {
    name: "William Thomas Bennett",
    location: "Las Vegas, Nevada",
    role: "Healthcare Website",
    review:
      "He optimized our website content with a strong focus on search intent and user experience. The pages became more structured, readable, and better aligned with our SEO goals.",
  },
  {
    name: "Michael David Reynolds",
    location: "Naperville, Illinois",
    role: "Healthcare Practice",
    review:
      "Muhammad improved our content structure and on-page SEO with great attention to detail. His recommendations made the website more search-friendly while maintaining a natural reading experience.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#050505] py-28"
    >
      <Container>
        <div className="text-center">
          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            CLIENT TESTIMONIALS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            What Clients Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Feedback from businesses I've worked with on Technical SEO,
            Content Optimization and Off-Page SEO projects.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-white/[0.06]"
            >
              <div className="text-2xl text-yellow-400">
                ★★★★★
              </div>

              <p className="mt-6 leading-8 text-gray-300">
                "{item.review}"
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h3 className="text-xl font-semibold text-white">
                  {item.name}
                </h3>

                <p className="mt-1 text-gray-400">
                  {item.role}
                </p>

                <p className="mt-2 text-sm text-blue-400">
                  📍 {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}