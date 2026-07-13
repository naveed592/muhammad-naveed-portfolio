const stats = [
  {
    number: "2000+",
    title: "Backlinks Built",
    color: "from-blue-500 to-cyan-400",
  },
  {
    number: "30+",
    title: "Keywords Ranked",
    color: "from-violet-500 to-purple-400",
  },
  {
    number: "5+",
    title: "US SEO Projects",
    color: "from-green-500 to-emerald-400",
  },
  {
    number: "AI",
    title: "AI Overview Visibility",
    color: "from-orange-500 to-yellow-400",
  },
];

export default function Results() {
  return (
    <section className="bg-[#050505] py-24">

      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">

        <div className="text-center">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            TRUSTED RESULTS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Numbers That Build Trust
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-400">
            Every number below represents real SEO work,
            measurable improvements, and proven execution across
            healthcare and local business campaigns.
          </p>

        </div>



        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (

            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40"
            >

              <div
                className={`inline-flex rounded-xl bg-gradient-to-r ${item.color} px-4 py-2 text-4xl font-bold text-white`}
              >
                {item.number}
              </div>

              <h3 className="mt-7 text-xl font-semibold text-white">
                {item.title}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}