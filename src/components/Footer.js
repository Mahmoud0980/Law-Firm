import Image from "next/image";

const phoneNumber = "0934464005";
const mapUrl = "https://www.google.com/maps?q=36.1975337,37.0912319&z=17&hl=en";
const instagramUrl =
  "https://www.instagram.com/al_dzahier_law_firm?utm_source=qr&igsh=MXc0aXo0MzNxbzZxbA==";
const facebookUrl = "https://www.facebook.com/profile.php?id=61591266331593";

function SocialIcon({ type }) {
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

  if (type === "instagram") {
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

export default function Footer() {
  return (
    <footer className="section-reveal relative overflow-hidden bg-[#10100f] px-5 py-14 text-[#f7f0df] sm:px-8">
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 translate-x-16 translate-y-16 rounded-full border border-dashed border-[#f0d990]/18" />
      <div className="pointer-events-none absolute left-10 top-14 h-40 w-40 rounded-full border border-dashed border-[#f0d990]/12" />
      <div className="pointer-events-none absolute bottom-7 left-7 opacity-[0.08]">
        <Image
          src="/dzahier-logo-seal.png"
          alt=""
          width={170}
          height={170}
          className="rounded-full"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-sm font-bold text-[#f0d990]">العنوان</h3>
          <div className="mt-5 space-y-3 text-sm leading-7 text-[#f7f0df]/72">
            <p>شركة الظهير للمحاماة والاستشارات القانونية</p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block transition hover:text-[#f0d990]"
            >
              عرض موقع المكتب على الخريطة
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#f0d990]">التواصل</h3>
          <div className="mt-5 space-y-3 text-sm leading-7 text-[#f7f0df]/72">
            <p>
              الهاتف:{" "}
              <a
                href={`tel:${phoneNumber}`}
                className="transition hover:text-[#f0d990]"
              >
                {phoneNumber}
              </a>
            </p>
            <p>الاستفسارات القانونية والاستشارات الأولية</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#f0d990]">تابعنا</h3>
          <div className="mt-5 flex items-center gap-4">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="فيسبوك"
              className="grid h-10 w-10 place-items-center rounded-md bg-white/5 text-[#f7f0df] transition hover:bg-[#d2ae5f] hover:text-[#11100e] focus:outline-none focus:ring-2 focus:ring-[#f0d990]"
            >
              <SocialIcon type="facebook" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="انستغرام"
              className="grid h-10 w-10 place-items-center rounded-md bg-white/5 text-[#f7f0df] transition hover:bg-[#d2ae5f] hover:text-[#11100e] focus:outline-none focus:ring-2 focus:ring-[#f0d990]"
            >
              <SocialIcon type="instagram" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#f7f0df]/55 sm:flex-row sm:items-center sm:justify-between">
        <p>جميع الحقوق محفوظة لشركة ISS Group © {new Date().getFullYear()}</p>
        <a href="#home" className="transition hover:text-[#f0d990]">
          العودة إلى الأعلى
        </a>
      </div>
    </footer>
  );
}
