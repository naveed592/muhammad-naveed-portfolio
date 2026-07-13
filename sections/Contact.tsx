import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/common/BackgroundGlow";
import FadeUp from "@/components/common/FadeUp";

export default function Contact() {
  return (
    <section id="contact" className="bg-black py-32">
       

  <BackgroundGlow />
      <Container>
<FadeUp>
        <div className="mx-auto max-w-5xl rounded-[36px] border border-white/10 bg-white/[0.04] p-12">

          <div className="text-center">

            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              CONTACT
            </span>

            <h2 className="mt-6 text-5xl font-bold text-white">
              Let's Work Together
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
              Looking for an SEO Specialist? Let's discuss your project.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">

            {/* Email */}
            <div className="rounded-3xl border border-white/10 bg-black/40 p-8">

              <div className="text-4xl">📧</div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Email
              </h3>

              <a
                href="mailto:hafizmuhammadnaveed06@gmail.com"
                className="mt-3 block break-all text-gray-400 hover:text-white"
              >
                hafizmuhammadnaveed06@gmail.com
              </a>

            </div>

            {/* WhatsApp */}

            <div className="rounded-3xl border border-white/10 bg-black/40 p-8">

              <div className="text-4xl">📱</div>

              <h3 className="mt-5 text-xl font-bold text-white">
                WhatsApp
              </h3>

              <a
                href="https://wa.me/923094669054"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-gray-400 hover:text-white"
              >
                +92 309 4669054
              </a>

            </div>

            {/* LinkedIn */}

            <div className="rounded-3xl border border-white/10 bg-black/40 p-8">

              <div className="text-4xl">💼</div>

              <h3 className="mt-5 text-xl font-bold text-white">
                LinkedIn
              </h3>

              <a
                href="https://www.linkedin.com/in/hafiz-muhammad-naveed-410291384"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block break-all text-gray-400 hover:text-white"
              >
                linkedin.com/in/hafiz-muhammad-naveed-410291384
              </a>

            </div>

            {/* GitHub */}

            <div className="rounded-3xl border border-white/10 bg-black/40 p-8">

              <div className="text-4xl">💻</div>

              <h3 className="mt-5 text-xl font-bold text-white">
                GitHub
              </h3>

              <a
                href="https://github.com/naveed592"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-gray-400 hover:text-white"
              >
                github.com/naveed592
              </a>

            </div>

          </div>

          {/* Bottom CTA */}

          <div className="mt-16 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-10 text-center">

            <div className="text-5xl">📍</div>

            <h3 className="mt-5 text-3xl font-bold text-white">
              Lahore, Pakistan
            </h3>

            <p className="mt-4 text-gray-300">
              Available for Freelance, Remote & Full-Time SEO Projects.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <a
                href="mailto:hafizmuhammadnaveed06@gmail.com"
                className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                Hire Me
              </a>

              <a
                href="https://wa.me/923094669054"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                WhatsApp
              </a>
              <a
  href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
  target="_blank"
  className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-8 py-4 font-semibold text-blue-400 transition hover:bg-blue-500/20"
>
  Download Resume
</a>

            </div>

          </div>

        </div>
</FadeUp>
      </Container>
    </section>
  );
}