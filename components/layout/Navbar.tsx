"use client";

const links = [
  { name: "Results", href: "#case-study" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Tools", href: "#tools" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-6 flex h-20 w-[92%] max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-8 backdrop-blur-2xl">

        {/* Logo */}

        <a href="#" className="group flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition duration-300 group-hover:scale-105">
            MN
          </div>

          <div>

            <h2 className="text-lg font-bold text-white">
              Muhammad Naveed
            </h2>

            <p className="text-xs text-gray-400">
              SEO Specialist
            </p>

          </div>

        </a>

        {/* Navigation */}

        <nav className="hidden items-center gap-8 lg:flex">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-sm font-medium text-gray-300 transition duration-300 hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full"
            >
              {item.name}
            </a>
          ))}

        </nav>

        {/* CTA */}

        <a
          href="#contact"
          className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30"
        >
          Hire Me
        </a>

      </div>
    </header>
  );
}