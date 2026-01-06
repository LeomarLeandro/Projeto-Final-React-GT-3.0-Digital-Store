function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

type Props = {
  name: string;
  reference?: string;
  stars?: number;   // 0..5
  rating?: number;  // ex 4.7
  price: number;
  priceDiscount?: number;
  description?: string;
  children?: React.ReactNode;
};

function Stars({ value = 0 }: { value?: number }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          {i < full ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default function BuyBox({
  name,
  reference,
  stars = 4,
  rating = 4.7,
  price,
  priceDiscount,
  description,
  children,
}: Props) {
  const hasDiscount = typeof priceDiscount === "number";

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-dark-gray md:text-3xl">
        {name}
      </h1>

      <p className="mt-2 text-sm text-light-gray">
        {reference ? `Ref: ${reference}` : "Ref: 000000"}
      </p>

      <div className="mt-3 flex items-center gap-3 text-sm text-dark-gray-2">
        <Stars value={stars} />
        <span className="font-bold">{rating.toFixed(1)}</span>
      </div>

      {/* preços (um embaixo do outro) */}
      <div className="mt-5">
        {hasDiscount ? (
          <p className="text-sm text-light-gray line-through">
            {formatBRL(price)}
          </p>
        ) : null}

        <p className="text-3xl font-extrabold text-dark-gray">
          {formatBRL(hasDiscount ? priceDiscount! : price)}
        </p>
      </div>

      <p className="mt-5 text-sm leading-6 text-dark-gray-3">
        {description ??
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
      </p>

      <div className="mt-6 space-y-6">{children}</div>

      <button
        type="button"
        className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-md bg-warning text-sm font-extrabold text-white md:w-[220px]"
      >
        COMPRAR
      </button>
    </div>
  );
}
