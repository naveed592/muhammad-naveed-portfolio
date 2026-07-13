import Image from "next/image";
import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";

export default function CaseStudy() {
  return (
    <section

      id="case-study"
  className="relative overflow-hidden bg-[#050505] py-32"
>
  <BackgroundGlow />

      <Container>
        {/* Heading */}

        <div className="max-w-3xl">
          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            Featured SEO Case Study
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white leading-tight">
            Sahara West
            <br />
            Urgent Care
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Real SEO results achieved through Technical SEO, Local SEO,
            Content Strategy, AI Optimization and Google Search Console
            improvements.
          </p>
        </div>

        {/* Stats */}

        <div className="mt-14 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-gray-400">Backlinks Built</p>
            <h3 className="mt-3 text-4xl font-bold text-white">
              2000+
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-gray-400">Keywords Ranked</p>
            <h3 className="mt-3 text-4xl font-bold text-white">
              30+
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-gray-400">US Projects</p>
            <h3 className="mt-3 text-4xl font-bold text-white">
              5+
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-gray-400">AI Visibility</p>
            <h3 className="mt-3 text-4xl font-bold text-green-400">
              YES
            </h3>
          </div>

        </div>

        {/* First Screenshot */}

        <div className="mt-20">

          <div className="mb-8">

            <h3 className="text-3xl font-bold text-white">
              Google Search Console Performance
            </h3>

            <p className="mt-3 text-gray-400">
              Organic traffic performance over the last 3 months.
            </p>

          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-5">

            <Image
              src="/images/case-study/sahara-west/performance(last 3 months)-1.png"
              alt="Google Search Console Performance"
              width={1600}
              height={900}
              className="w-full rounded-2xl"
            />

          </div>

        </div>
        {/* Comparison */}

<div className="mt-28 grid gap-12 lg:grid-cols-2">

  <div>

    <h3 className="text-3xl font-bold text-white">
      Last 3 Months vs Previous Period
    </h3>

    <p className="mt-3 text-gray-400">
      Google Search Console comparison showing consistent growth.
    </p>

    <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-5">

      <Image
        src="/images/case-study/sahara-west/comparison(last 3 months to previous period_.png"
        alt="Comparison"
        width={1600}
        height={900}
        className="w-full rounded-2xl"
      />

    </div>

  </div>



  <div>

    <h3 className="text-3xl font-bold text-white">
      Last 28 Days Comparison
    </h3>

    <p className="mt-3 text-gray-400">
      Recent growth compared with previous 28 days.
    </p>

    <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-5">

      <Image
        src="/images/case-study/sahara-west/comparison(last 28 days to previous).png"
        alt="Comparison 28 Days"
        width={1600}
        height={900}
        className="w-full rounded-2xl"
      />

    </div>

  </div>

</div>



{/* Keyword Rankings */}

<div className="mt-32">

  <h3 className="text-4xl font-bold text-white">
    Keyword Rankings
  </h3>

  <p className="mt-4 text-gray-400">
    Competitive healthcare keywords ranking on Google.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-2">

    {[1,2,3,4,5].map((item)=>(
      <div
        key={item}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4"
      >

        <Image
          src={`/images/case-study/sahara-west/keyword ranking-${item}.png`}
          alt={`Keyword ${item}`}
          width={1400}
          height={900}
          className="w-full rounded-xl"
        />

      </div>
    ))}

  </div>

</div>



{/* AI Overview */}

<div className="mt-32">

  <h3 className="text-4xl font-bold text-white">
    AI Overview Visibility
  </h3>

  <p className="mt-4 text-gray-400">
    Website appearing in Google's AI Overviews for healthcare searches.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    {[1,2,3,4,5].map((item)=>(
      <div
        key={item}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4"
      >

        <Image
          src={`/images/case-study/sahara-west/AI-overview(faq)-${item}.png`}
          alt={`AI Overview ${item}`}
          width={1200}
          height={800}
          className="w-full rounded-xl"
        />

      </div>
    ))}

  </div>

</div>
{/* Top Queries */}

<div className="mt-32">

  <h3 className="text-4xl font-bold text-white">
    Top Performing Queries
  </h3>

  <p className="mt-4 max-w-2xl text-lg text-gray-400">
    Search queries generating qualified traffic from Google Search.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-2">

    {[1,2,3,4].map((item)=>(
      <div
        key={item}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4"
      >
        <Image
          src={`/images/case-study/sahara-west/top queries-${item}.png`}
          alt={`Top Query ${item}`}
          width={1500}
          height={900}
          className="w-full rounded-xl transition duration-500 hover:scale-[1.02]"
        />
      </div>
    ))}

  </div>

</div>



{/* Top Pages */}

<div className="mt-32">

  <h3 className="text-4xl font-bold text-white">
    Top Ranking Pages
  </h3>

  <p className="mt-4 max-w-2xl text-lg text-gray-400">
    Landing pages driving the highest organic traffic.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    {[1,2,3,4,5,6,7,8,9,10].map((item)=>(
      <div
        key={item}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4"
      >
        <Image
          src={`/images/case-study/sahara-west/top pages-${item}.png`}
          alt={`Top Page ${item}`}
          width={1500}
          height={900}
          className="w-full rounded-xl transition duration-500 hover:scale-[1.02]"
        />
      </div>
    ))}

  </div>

</div>



{/* Core Web Vitals */}

<div className="mt-32 grid gap-8 lg:grid-cols-2">

  <div className="rounded-3xl border border-white/10 bg-[#111] p-5">

    <h3 className="mb-6 text-2xl font-bold text-white">
      Core Web Vitals (Desktop)
    </h3>

    <Image
      src="/images/case-study/sahara-west/core web vitals(desktop).png"
      alt="Desktop Core Web Vitals"
      width={1600}
      height={900}
      className="w-full rounded-xl"
    />

  </div>



  <div className="rounded-3xl border border-white/10 bg-[#111] p-5">

    <h3 className="mb-6 text-2xl font-bold text-white">
      Core Web Vitals (Mobile)
    </h3>

    <Image
      src="/images/case-study/sahara-west/core web vitals(mobile).png"
      alt="Mobile Core Web Vitals"
      width={1600}
      height={900}
      className="w-full rounded-xl"
    />

  </div>

</div>



{/* ChatGPT */}

<div className="mt-32">

  <h3 className="text-4xl font-bold text-white">
    ChatGPT Recommendation
  </h3>

  <p className="mt-4 text-lg text-gray-400">
    Website recommended inside AI-powered search experiences.
  </p>

  <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-5">

    <Image
      src="/images/case-study/sahara-west/GEO-2.png"
      alt="ChatGPT"
      width={1800}
      height={1000}
      className="w-full rounded-2xl"
    />

  </div>

</div>



{/* Achievement */}

<div className="mt-32 rounded-[36px] border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-12 text-center">

  <h2 className="text-5xl font-bold text-white">
    Proven SEO Results
  </h2>

  <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-gray-300">
    Real performance data from Google Search Console,
    AI Overviews, ChatGPT visibility, Core Web Vitals,
    keyword rankings and organic growth.
  </p>

  <div className="mt-10">

    <Image
      src="/images/case-study/sahara-west/achievement-GSC.png"
      alt="Achievement"
      width={1700}
      height={900}
      className="mx-auto rounded-3xl border border-white/10"
    />

  </div>

</div>
      </Container>

    </section>
  );
}