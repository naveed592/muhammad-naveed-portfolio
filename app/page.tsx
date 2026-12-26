import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero";
import CaseStudy from "@/sections/CaseStudy";
import Experience from "@/sections/Experience";
import Footer from "@/sections/Footer";

const projects = [
["Escape With Colors","Coral Springs, Florida","547 GBP interactions · 25 discovery prompts","I developed a local and AI search strategy targeting five customer segments across ChatGPT, Gemini and Perplexity. Documented ChatGPT responses featured the business as a leading recommendation."],
["Pinetrix","Pakistan","115 to nearly 10,000 impressions in about 45 days","I implemented keyword targeting, content and technical SEO, earning 453 AI-search appearances and visibility for 45+ GoHighLevel commercial keywords."],
["Triple H Paving","Pennsylvania, USA","8 targeted AI discovery prompts","I optimized the business profile, citations and local search visibility. Documented ChatGPT responses included the business among the top three listed recommendations."],
["Three Crosses Roofing & Restoration","Sherman, Texas","17 targeted AI discovery prompts","I worked on GBP and AI discovery for roofing, drone inspection and emergency repair queries. Documented ChatGPT responses included the business among the top two listed recommendations."],
["Flo-Lina Pavement Solutions","Largo, Florida","25 GBP interactions","I worked on local search and business profile optimization."],
["HeavenPro Cleaning","Virginia, USA","37 website clicks","I worked on Google Business Profile optimization and local discovery."],
["Learn With Element","Coral Springs, Florida","47 GBP interactions","I worked on local SEO and business profile optimization."],
["Octopus Contractors","Virginia, USA","17 website clicks","I worked on local search visibility and business profile optimization."]
];
const skills = [["Technical SEO","Indexing, canonicalization, redirects, schema, XML sitemaps, Core Web Vitals"],["Content & strategy","Search intent, keyword research, internal linking, E-E-A-T, content pruning"],["Local & AI search","Google Business Profile, citations, Maps, AEO, GEO, query fan-out"],["Analytics & tools","Search Console, GA4, Ahrefs, SEMrush, Screaming Frog, Rank Math"]];
export default function Home() {
return <><Navbar/><main><Hero/>
<section id="case-study" className="bg-[#080b12] px-5 py-24 text-white"><div className="mx-auto max-w-6xl">
<p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Selected work · US & Pakistan</p><h2 className="mt-4 text-4xl font-bold md:text-5xl">Real projects. Measurable visibility.</h2><p className="mt-4 max-w-3xl text-gray-400">My individual contributions across local SEO, technical SEO and AI-powered discovery. AI recommendations are documented observations, not guaranteed permanent rankings.</p>
<div className="mt-10 grid gap-5 md:grid-cols-2">{projects.map(([name,location,metric,description])=><article key={name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"><p className="text-sm text-gray-400">{location}</p><h3 className="mt-2 text-2xl font-bold">{name}</h3><p className="mt-5 text-lg font-semibold text-emerald-300">{metric}</p><p className="mt-4 leading-7 text-gray-300">{description}</p></article>)}</div>
<details className="mt-8 rounded-2xl border border-white/10 p-6"><summary className="cursor-pointer font-semibold">Additional client experience</summary><p className="mt-4 leading-8 text-gray-300">Circle International · 365 Baseball & Softball · MetaBacheck · Sahara West Urgent Care · Cleveland Psychiatry Associates · The Medicators · Serenity Choice Health · RankmdPro</p></details></div></section>
<section id="skills" className="bg-[#050505] px-5 py-24 text-white"><div className="mx-auto max-w-6xl"><h2 className="text-4xl font-bold">What I bring to your team</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{skills.map(([name,desc])=><article key={name} className="rounded-2xl border border-white/10 p-6"><h3 className="text-xl font-semibold text-blue-300">{name}</h3><p className="mt-3 leading-7 text-gray-300">{desc}</p></article>)}</div></div></section>
<Experience/><section id="about" className="bg-[#080b12] px-5 py-20 text-white"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">About me</h2><p className="mt-5 max-w-3xl leading-8 text-gray-300">I am an SEO specialist based in Lahore with hands-on experience across healthcare, home services, sports, entertainment and digital marketing. BS Computer Science, Superior University (2022–2026), CGPA 3.32.</p></div></section>
<details className="bg-[#050505] px-5 py-10 text-white"><summary className="mx-auto max-w-6xl cursor-pointer text-xl font-semibold">View detailed healthcare SEO evidence</summary><CaseStudy/></details>
<section id="contact" className="bg-[#080b12] px-5 py-24 text-white"><div className="mx-auto max-w-6xl"><h2 className="text-4xl font-bold">Looking for an SEO specialist?</h2><p className="mt-4 text-gray-300">Open to SEO Specialist, SEO Executive and Local SEO opportunities.</p><div className="mt-8 flex flex-wrap gap-4"><a className="rounded-xl bg-blue-600 px-6 py-4 font-semibold" href="mailto:hafizmuhammadnaveed06@gmail.com">Email me</a><a className="rounded-xl border border-white/20 px-6 py-4" href="https://www.linkedin.com/in/hafiz-muhammad-naveed-410291384">LinkedIn</a><a className="rounded-xl border border-white/20 px-6 py-4" href="tel:+923094669054">Call me</a></div></div></section></main><Footer/></>;
}
