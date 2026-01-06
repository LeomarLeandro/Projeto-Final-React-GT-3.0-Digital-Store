import Section from "../common/Section";
import ProductListing from "../product/ProductListing";
import { PRODUCTS } from "../../data/products";

export default function TrendingProducts() {
  return (
    <Section title="Produtos em alta" link={{ text: "Ver todos", href: "/products" }} className="py-10">
      <ProductListing products={PRODUCTS.slice(0, 8)} />
    </Section>
  );
}
