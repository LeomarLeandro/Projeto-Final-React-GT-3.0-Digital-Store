import { Link } from "react-router-dom";

export default function SpecialBanner() {
  return (
    <section className="py-12">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="relative overflow-hidden rounded-2xl bg-secondary/25 p-6 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <p className="text-sm font-bold text-primary">Oferta especial</p>
              <h3 className="mt-2 text-2xl font-extrabold text-dark-gray md:text-3xl">
                Air Jordan edição de colecionador
              </h3>
              <p className="mt-3 max-w-[520px] text-sm leading-relaxed text-dark-gray-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-bold text-white"
              >
                Ver ofertas
              </Link>
            </div>

            <div className="order-1 flex items-center justify-center md:order-2">
              <img
                src="/product-thumb-5.png"
                alt="Air Jordan"
                className="w-full max-w-[420px] object-contain"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
