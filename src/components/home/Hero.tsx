import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

type Slide = {
  subtitle: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
};

export default function Hero() {
  const slides: Slide[] = useMemo(
    () => [
      {
        subtitle: "Melhores ofertas personalizadas",
        title: "Queima de estoque Nike 🔥",
        description:
          "Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.",
        ctaText: "Ver Ofertas",
        ctaHref: "/products",        
        image: "/product-thumb-1.png",
      },
      {
        subtitle: "Melhores ofertas personalizadas",
        title: "Promoções imperdíveis 🔥",
        description:
          "Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.",
        ctaText: "Ver Ofertas",
        ctaHref: "/products",
        image: "/product-thumb-2.png",
      },
      {
        subtitle: "Melhores ofertas personalizadas",
        title: "Tênis novos na coleção 🔥",
        description:
          "Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.",
        ctaText: "Ver Ofertas",
        ctaHref: "/products",
        image: "/product-thumb-5.png",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const slide = slides[active];

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        {/* Altura/respiro como no Figma */}
        <div className="grid items-center gap-10 py-10 md:grid-cols-2 md:gap-6 md:py-16">
          {/* Texto */}
          <div className="max-w-[520px]">
            <p className="text-sm font-bold text-warning tracking-wide">
              {slide.subtitle}
            </p>

            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] text-dark-gray md:text-[64px]">
              {slide.title}
            </h1>

            <p className="mt-6 text-sm leading-6 text-dark-gray-3 md:text-base md:leading-7">
              {slide.description}
            </p>

            <Link
              to={slide.ctaHref}
              className="mt-8 inline-flex h-12 w-[220px] items-center justify-center rounded-md bg-primary text-sm font-bold text-white"
            >
              {slide.ctaText}
            </Link>
          </div>

          {/* Imagem */}
          <div className="relative flex items-center justify-center md:justify-end">
            {/* bolinhas decorativas (lado direito do Figma) */}
            <div className="pointer-events-none absolute right-0 top-10 hidden h-[140px] w-[140px] rounded-full border border-warning/30 md:block" />
            <div className="pointer-events-none absolute right-6 top-16 hidden h-[120px] w-[120px] rounded-full border border-warning/30 md:block" />

            {/* tênis */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full max-w-[560px] rotate-[-12deg] object-contain md:max-w-[680px]"
              loading="lazy"
            />
          </div>
        </div>

        {/* Dots (centro, com um ativo rosa) */}
        <div className="flex items-center justify-center gap-3 pb-8">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={[
                "h-3 w-3 rounded-full transition",
                idx === active ? "bg-primary" : "bg-light-gray-2",
              ].join(" ")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
