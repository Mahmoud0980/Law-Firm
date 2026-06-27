import Image from "next/image";

const cards = [
  {
    title: "متابعة وتمثيل بثقة",
    text: "نرافق الموكلين في الإجراءات والمراجعات مع التزام كامل بالسرية.",
    image: "/about-consultation.jpg",
  },
  {
    title: "استشارات قانونية دقيقة",
    text: "نحلل الموقف القانوني بوضوح ونقترح خطوات عملية تناسب كل حالة.",
    image: "/about-gavel.jpg",
  },
];

export default function FeatureCards() {
  return (
    <div className="relative z-20 -mt-8 w-full sm:-mt-10 lg:-mt-12">
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 lg:gap-7">
        {cards.map((card) => (
          <article
            key={card.title}
            className="group overflow-hidden rounded-lg bg-[#090806] shadow-[0_28px_70px_rgba(0,0,0,0.58)]"
          >
            <div className="relative h-44 overflow-hidden sm:h-60 lg:h-64">
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(min-width: 640px) 420px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/5" />
            </div>

            <div className="relative z-10 -mt-24 px-5 pb-6 text-center sm:-mt-28 sm:px-6 sm:pb-7">
              <h3 className="text-lg font-bold text-[#f0d990] sm:text-xl lg:text-2xl">
                {card.title}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#f7f0df]/86 sm:mt-4 sm:text-base sm:leading-8">
                {card.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
