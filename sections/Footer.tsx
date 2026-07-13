import Container from "@/components/common/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-2xl font-bold text-white">
              Muhammad Naveed
            </h2>

            <p className="mt-2 text-gray-400">
              SEO Specialist • Technical SEO • Local SEO • AI SEO
            </p>
          </div>

          <div className="flex gap-6">

            <a
              href="https://www.linkedin.com/in/hafiz-muhammad-naveed-410291384"
              target="_blank"
              className="text-gray-400 transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/naveed592"
              target="_blank"
              className="text-gray-400 transition hover:text-white"
            >
              GitHub
            </a>

            <a
              href="mailto:hafizmuhammadnaveed06@gmail.com"
              className="text-gray-400 transition hover:text-white"
            >
              Email
            </a>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Muhammad Naveed. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}