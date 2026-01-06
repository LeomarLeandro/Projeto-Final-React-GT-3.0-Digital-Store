import ProductCard from "./ProductCard";

export type Product = {
  id: string;
  image: string;
  name: string;
  price: number;
  priceDiscount?: number;
};

type Props = {
  products: Product[];
};

export default function ProductListing({ products }: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          id={p.id}
          image={p.image}
          name={p.name}
          price={p.price}
          priceDiscount={p.priceDiscount}
        />
      ))}
    </div>
  );
}
