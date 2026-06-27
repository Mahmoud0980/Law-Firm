import Image from "next/image";

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "التواصل", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#11100e]/92 text-white shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between md:h-20">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#171512] shadow-[0_0_0_1px_rgba(240,217,144,0.18)] md:h-12 md:w-12">
              <Image
                src="/dzahier-logo-seal.png"
                alt="شعار الظهير"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-sm font-semibold text-[#f0d990] sm:text-base">
                الظهير
              </span>
              <span className="mt-1 hidden text-xs text-[#f7f0df]/70 sm:block">
                للمحاماة والاستشارات القانونية
              </span>
            </span>
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-semibold text-[#f7f0df]/82 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-[#f0d990] focus:outline-none focus:text-[#f0d990]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-[#d2ae5f] px-4 text-xs font-semibold text-[#15110a] transition hover:-translate-y-0.5 hover:bg-[#e3c272] focus:outline-none focus:ring-2 focus:ring-[#f0d990] focus:ring-offset-2 focus:ring-offset-[#11100e] sm:px-5 sm:text-sm md:h-11"
          >
            تواصل معنا
          </a>
        </div>

        <nav
          aria-label="التنقل الرئيسي للجوال"
          className="grid grid-cols-3 border-t border-white/10 pb-3 pt-2 text-center text-xs font-semibold text-[#f7f0df]/78 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2 transition hover:bg-white/5 hover:text-[#f0d990] focus:outline-none focus:text-[#f0d990]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
