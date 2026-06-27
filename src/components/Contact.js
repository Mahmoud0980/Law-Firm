const phoneNumber = "0934464005";
const mapUrl = "https://www.google.com/maps?q=36.1975337,37.0912319&z=17&hl=en";
const mapEmbedUrl =
  "https://maps.google.com/maps?q=36.1975337,37.0912319&z=17&output=embed";
const instagramUrl =
  "https://www.instagram.com/al_dzahier_law_firm?utm_source=qr&igsh=MXc0aXo0MzNxbzZxbA==";
const facebookUrl = "https://www.facebook.com/profile.php?id=61591266331593";

const contactItems = [
  {
    title: "الهاتف",
    value: phoneNumber,
    href: `tel:${phoneNumber}`,
    icon: "phone",
  },
  {
    title: "موقع المكتب",
    value: "فتح الموقع على خرائط Google",
    href: mapUrl,
    icon: "map",
  },
  {
    title: "انستغرام",
    value: "@al_dzahier_law_firm",
    href: instagramUrl,
    icon: "instagram",
  },
  {
    title: "فيسبوك",
    value: "صفحة شركة الظهير",
    href: facebookUrl,
    icon: "facebook",
  },
];

function Icon({ name }) {
  const common = {
    className: "h-5 w-5",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M22 16.92v2.12a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.48 19.48 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.3 2 2 0 0 1 4.11 1h2.13a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L7.5 8.36a16 16 0 0 0 6.14 6.14l.91-.91a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z" />
      </svg>
    );
  }

  if (name === "map") {
    return (
      <svg {...common}>
        <path d="M12 21s7-4.9 7-11a7 7 0 0 0-14 0c0 6.1 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect height="16" rx="4" width="16" x="4" y="4" />
        <circle cx="12" cy="12" r="3.2" />
        <path d="M17.2 6.8h.01" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M14 9h2V6h-2.3C11.1 6 10 7.6 10 9.7V12H8v3h2v6h3v-6h2.3l.7-3h-3V9.7c0-.5.3-.7 1-.7Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-reveal relative flex min-h-screen items-center bg-white px-4 py-20 text-[#171512] sm:px-8 sm:py-24"
      aria-label="معلومات التواصل"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">
        <div>
          <p className="w-fit border-r-2 border-[#9b772e] pr-3 text-sm font-semibold text-[#9b772e]">
            معلومات التواصل
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            تواصل معنا لحجز استشارة قانونية
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#625947]">
            يمكنكم التواصل مباشرة عبر الهاتف أو زيارة صفحاتنا الرسمية. نحرص على
            استقبال الاستفسارات بسرية ووضوح ومتابعة كل طلب بالاهتمام اللازم.
          </p>

          <div className="mt-8 grid gap-4">
            {contactItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            className="group flex items-center gap-3 rounded-lg bg-white px-4 py-4 shadow-[0_16px_42px_rgba(29,22,10,0.1)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(29,22,10,0.16)] focus:outline-none focus:ring-2 focus:ring-[#c7a151] sm:gap-4 sm:px-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#11100e] text-[#f0d990] transition group-hover:bg-[#d2ae5f] group-hover:text-[#11100e]">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#9b772e]">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-base font-semibold text-[#171512]">
                    <span className="break-words">{item.value}</span>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-lg bg-[#11100e] shadow-[0_30px_80px_rgba(17,16,14,0.28)]">
          <iframe
            className="h-[320px] w-full border-0 sm:h-[500px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapEmbedUrl}
            title="موقع شركة الظهير على الخريطة"
          />
          <div className="flex flex-col gap-4 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#f0d990]">
                موقع المكتب
              </p>
              <p className="mt-1 text-base font-semibold">
                الظهير للمحاماة والاستشارات القانونية
              </p>
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#d2ae5f] px-5 text-sm font-semibold text-[#15110a] transition hover:bg-[#e3c272] focus:outline-none focus:ring-2 focus:ring-[#f0d990]"
            >
              فتح الخريطة
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
