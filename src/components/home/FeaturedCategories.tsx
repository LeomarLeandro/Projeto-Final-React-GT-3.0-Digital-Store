import Section from "../common/Section";

type Cat = { id: string; label: string; emoji: string };

export default function FeaturedCategories() {
  const cats: Cat[] = [
    { id: "1", label: "Camisetas", emoji: "👕" },
    { id: "2", label: "Calças", emoji: "👖" },
    { id: "3", label: "Bonés", emoji: "🧢" },
    { id: "4", label: "Headphones", emoji: "🎧" },
    { id: "5", label: "Tênis", emoji: "👟" },
  ];

  return (
    <Section title="Coleções em destaque" titleAlign="center" className="py-6">
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {cats.map((c) => (
          <button
            key={c.id}
            className="group flex flex-col items-center gap-2"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-light-gray-3 text-2xl group-hover:outline group-hover:outline-2 group-hover:outline-primary">
              {c.emoji}
            </div>
            <span className="text-xs font-semibold text-dark-gray-3">
              {c.label}
            </span>
          </button>
        ))}
      </div>
    </Section>
  );
}
