import Image from "next/image";
import FeatureCards from "@/components/FeatureCards";

const points = ["سرية في التعامل", "وضوح في الاستشارة", "متابعة دقيقة للملفات"];

export default function About() {
  return (
    <section
      id="about"
      className="section-reveal relative isolate min-h-screen overflow-visible bg-[#11100e] px-4 pb-20 text-white sm:px-8 sm:pb-24"
      aria-label="من نحن"
    >
      <Image
        src="/about-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#11100e]/82" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(210,174,95,0.16),transparent_42%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <FeatureCards />

        <div className="mx-auto max-w-3xl pt-16 text-center sm:pt-20">
          <p className="mx-auto w-fit border-r-2 border-[#d2ae5f] pr-3 text-sm font-semibold text-[#f0d990]">
            من نحن
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            شركة الظهير للمحاماة والاستشارات القانونية
          </h2>
          <p className="mt-6 text-base leading-8 text-[#f7f0df]/78 sm:text-lg sm:leading-9">
            نعمل على تقديم استشارات قانونية واضحة ومتابعة دقيقة للملفات، مع
            فهم عميق لاحتياجات الأفراد والشركات. هدفنا أن تكون كل خطوة قانونية
            مدروسة، مفهومة، ومحاطة بالثقة.
          </p>

          <div className="mt-8 grid gap-3">
            {points.map((point) => (
              <div
                key={point}
                className="flex items-center justify-center gap-3 text-sm font-semibold text-[#f7f0df]"
              >
                <span className="h-2 w-2 rounded-full bg-[#d2ae5f]" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
