import { Navigate, useParams } from "react-router-dom";
import Section from "../components/common/Section";
import ProductListing from "../components/product/ProductListing";
import Gallery from "../components/product/Gallery";
import BuyBox from "../components/product/BuyBox";
import ProductOptions from "../components/product/ProductOptions";
import { PRODUCTS } from "../data/products";

export default function ProductViewPage() {
  const { id } = useParams();

  const product = PRODUCTS.find((p) => p.id === id);

  // Se o id não existir, redireciona (ou você pode criar uma página 404)
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  // Recomendações: pega produtos diferentes do atual
  const recommended = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 8);

  return (
    <div className="bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-10">
        <div className="grid gap-10 md:grid-cols-2">
          <Gallery images={product.images ?? [product.image]} />

          <BuyBox
            name={product.name}
            reference={product.reference}
            stars={product.stars}
            rating={product.rating}
            price={product.price}
            priceDiscount={product.priceDiscount}
            description={product.description}
          >
            <ProductOptions
              title="Tamanho"
              type="text"
              shape="square"
              options={[
                { label: "39", value: "39" },
                { label: "40", value: "40" },
                { label: "41", value: "41" },
                { label: "42", value: "42" },
                { label: "43", value: "43" },
              ]}
            />

            <ProductOptions
              title="Cor"
              type="color"
              shape="circle"
              options={[
                { label: "Rosa", value: "#C92071" },
                { label: "Azul", value: "#6FEEFF" },
                { label: "Preto", value: "#1F1F1F" },
                { label: "Cinza", value: "#CCCCCC" },
              ]}
            />
          </BuyBox>
        </div>
      </div>

      <Section
        title="Produtos recomendados"
        link={{ text: "Ver todos", href: "/products" }}
        className="py-10"
      >
        <ProductListing products={recommended} />
      </Section>
    </div>
  );
}
