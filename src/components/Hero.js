import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="section-reveal relative isolate flex h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 text-center text-white sm:px-8"
      aria-label="الصفحة الرئيسية"
    >
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#080706]/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(210,174,95,0.18),transparent_42%)]" />

      <div className="relative z-10 mx-auto max-w-3xl pt-28 md:pt-20">
        <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
          الظهير
        </h1>
        <p className="mt-5 text-base leading-8 text-[#f4ead2]/88 sm:text-lg lg:text-xl lg:leading-9">
          للمحاماة والاستشارات القانونية، نرافقكم بخبرة ووضوح في كل خطوة
          قانونية، ونضع السرية والدقة أساساً لكل استشارة.
        </p>
      </div>
    </section>
  );
}
