import { Link } from "react-router-dom";

type Props = {
  id: string;
  image: string;
  name: string;
  price: number;
  priceDiscount?: number;
};

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function ProductCard({
  id,
  image,
  name,
  price,
  priceDiscount,
}: Props) {
  const hasDiscount = typeof priceDiscount === "number";

  return (
    <Link
      to={`/product/${id}`}
      className="block rounded-md bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center justify-center rounded-t-md bg-light-gray-3 p-4">
        <img
          src={image}
          alt={name}
          className="h-[160px] w-[160px] object-contain md:h-[190px] md:w-[190px]"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <p className="line-clamp-2 text-sm text-dark-gray-2">{name}</p>

        <div className="mt-2 flex flex-col">
          {hasDiscount ? (
            <span className="text-xs text-light-gray line-through">
              {formatBRL(price)}
            </span>
          ) : null}

          <span className="text-base font-bold text-dark-gray">
            {formatBRL(hasDiscount ? priceDiscount! : price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
