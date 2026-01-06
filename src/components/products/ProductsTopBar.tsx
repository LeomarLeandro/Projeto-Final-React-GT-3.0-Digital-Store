type Props = {
  count: number;
};

export default function ProductsTopBar({ count }: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <h2 className="text-base font-bold text-dark-gray-2">
        {count} produtos encontrados
      </h2>

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-dark-gray-2">Ordenar por:</span>
        <select
          className="h-[52px] w-full rounded-md border border-light-gray-2 bg-white px-4 text-sm text-dark-gray-2 outline-none focus:border-primary md:w-[308px]"
          defaultValue="menor"
        >
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
        </select>
      </div>
    </div>
  );
}
