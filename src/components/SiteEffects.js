"use client";

import { useEffect, useState } from "react";

export default function SiteEffects() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.classList.add("site-loading");

    const loaderTimer = window.setTimeout(() => {
      setLoading(false);
      document.body.classList.remove("site-loading");
    }, 950);

    const sections = Array.from(document.querySelectorAll(".section-reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    sections.forEach((section) => observer.observe(section));

    const links = Array.from(document.querySelectorAll('a[href^="#"]'));
    const handleSectionClick = () => {
      document.body.classList.add("section-jump");
      window.setTimeout(() => {
        document.body.classList.remove("section-jump");
      }, 850);
    };

    links.forEach((link) => link.addEventListener("click", handleSectionClick));

    return () => {
      window.clearTimeout(loaderTimer);
      observer.disconnect();
      links.forEach((link) =>
        link.removeEventListener("click", handleSectionClick)
      );
      document.body.classList.remove("site-loading", "section-jump");
    };
  }, []);

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-[100] grid place-items-center bg-[#0d0c0a] text-center text-white transition duration-700 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div>
        <div className="mx-auto h-14 w-14 rounded-full border-2 border-[#d2ae5f]/25 border-t-[#d2ae5f] animate-spin" />
        <p className="mt-6 text-2xl font-bold text-[#f0d990]">الظهير</p>
        <p className="mt-2 text-sm text-[#f7f0df]/70">
          للمحاماة والاستشارات القانونية
        </p>
      </div>
    </div>
  );
}
