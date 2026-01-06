import Section from "../common/Section";

type Collection = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
};

export default function FeaturedCollections() {
  const collections: Collection[] = [
    { id: "1", title: "Novo drop supreme", subtitle: "30% OFF", image: "/collection-1.png" },
    { id: "2", title: "Coleção Adidas", subtitle: "30% OFF", image: "/collection-2.png" },
    { id: "3", title: "Novo Beats Bass", subtitle: "30% OFF", image: "/collection-3.png" },
  ];

  return (
    <Section title="Coleções em destaque" titleAlign="center" className="py-10">
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {collections.map((c) => (
          <div
            key={c.id}
            className="relative overflow-hidden rounded-md bg-light-gray-3"
          >
            <div className="p-5">
              <span className="inline-flex rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
                {c.subtitle}
              </span>
              <h3 className="mt-2 max-w-[180px] text-xl font-extrabold text-dark-gray">
                {c.title}
              </h3>

              <button className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-bold text-white">
                Comprar
              </button>
            </div>

            <img
              src={c.image}
              alt={c.title}
              className="absolute bottom-0 right-0 h-28 w-40 object-contain md:h-32 md:w-44"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
