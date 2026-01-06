import FilterGroup from "./FilterGroup";

type Props = {
  showClose?: boolean;
  onClose?: () => void;
};

export default function FiltersSidebar({ showClose = false, onClose }: Props) {
  return (
    <aside className="w-full bg-white p-6 md:w-[240px]">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-dark-gray-2">Filtrar por</h3>

        {showClose ? (
          <button type="button" aria-label="Fechar filtros" onClick={onClose}>
            ✕
          </button>
        ) : null}
      </div>

      <div className="my-4 h-px w-full bg-light-gray-2" />

      <div className="space-y-8">
        <FilterGroup
          title="Marca"
          inputType="checkbox"
          name="brand"
          options={[
            { text: "Adidas", value: "adidas" },
            { text: "Calenciaga", value: "calenciaga" },
            { text: "K-Swiss", value: "kswiss" },
            { text: "Nike", value: "nike" },
            { text: "Puma", value: "puma" },
          ]}
        />

        <FilterGroup
          title="Categoria"
          inputType="checkbox"
          name="category"
          options={[
            { text: "Esporte e lazer", value: "esporte" },
            { text: "Casual", value: "casual" },
            { text: "Utilitário", value: "utilitario" },
            { text: "Corrida", value: "corrida" },
          ]}
        />

        <FilterGroup
          title="Gênero"
          inputType="radio"
          name="gender"
          options={[
            { text: "Masculino", value: "masculino" },
            { text: "Feminino", value: "feminino" },
            { text: "Unissex", value: "unissex" },
          ]}
        />

        <FilterGroup
          title="Estado"
          inputType="radio"
          name="state"
          options={[
            { text: "Novo", value: "novo" },
            { text: "Usado", value: "usado" },
          ]}
        />
      </div>
    </aside>
  );
}
