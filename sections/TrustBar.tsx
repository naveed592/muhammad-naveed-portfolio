import Container from "@/components/common/Container";

const stats = [
  {
    value: "2000+",
    label: "Backlinks Built",
  },
  {
    value: "30+",
    label: "Keywords Ranked",
  },
  {
    value: "5+",
    label: "US Projects",
  },
  {
    value: "AI",
    label: "Search Optimized",
  },
];

export default function TrustBar() {
  return (
    <section className="-mt-10 relative z-20">

      <Container>

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d]/90 backdrop-blur-xl">

          <div className="border-b border-white/10 py-6 text-center">

            <p className="text-yellow-400 text-xl">
              ★★★★★
            </p>

            <p className="mt-2 text-gray-300">
              Trusted SEO Specialist delivering measurable organic growth.
            </p>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4">

            {stats.map((item) => (

              <div
                key={item.label}
                className="border-white/10 p-8 text-center lg:border-l first:border-l-0"
              >

                <h2 className="text-4xl font-bold text-white">
                  {item.value}
                </h2>

                <p className="mt-2 text-gray-400">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}