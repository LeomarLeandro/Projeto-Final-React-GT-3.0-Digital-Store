import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Drawer from "../components/common/Drawer";
import FiltersSidebar from "../components/products/FiltersSidebar";
import ProductListing from "../components/product/ProductListing";

import { PRODUCTS } from "../data/products";
import type { Product } from "../types/product";

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filterText = (searchParams.get("filter") ?? "").trim();
  const sort = (searchParams.get("sort") ?? "menor") as "menor" | "maior";

  function setSort(value: "menor" | "maior") {
    const next = new URLSearchParams(searchParams);
    next.set("sort", value);
    setSearchParams(next, { replace: true });
  }

  const filteredProducts: Product[] = useMemo(() => {
    const base = PRODUCTS;

    // filtro por texto: nome e referência
    const byText = filterText
      ? base.filter((p) => {
          const hay = `${p.name} ${p.reference ?? ""}`.toLowerCase();
          return hay.includes(filterText.toLowerCase());
        })
      : base;

    // ordenação por preço final (desconto se existir)
    const sorted = [...byText].sort((a, b) => {
      const priceA = a.priceDiscount ?? a.price;
      const priceB = b.priceDiscount ?? b.price;
      return sort === "menor" ? priceA - priceB : priceB - priceA;
    });

    return sorted;
  }, [filterText, sort]);

  return (
    <div className="bg-light-gray-3/40">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row">
          {/* Desktop sidebar */}
          <div className="hidden md:block shrink-0">
            <div className="w-[308px] rounded-md bg-white shadow-card">
              <FiltersSidebar />
            </div>
          </div>

          {/* Conteúdo */}
          <section className="min-w-0 flex-1">
            {/* Top bar */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Mobile: botão Filtrar */}
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold text-white md:hidden"
                >
                  Filtrar <span aria-hidden>☰</span>
                </button>

                <h2 className="text-base font-bold text-dark-gray-2 md:text-base">
                  {filteredProducts.length} produtos encontrados
                </h2>
              </div>

              {/* Ordenar por */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-dark-gray-2">
                  Ordenar por:
                </span>

                <select
                  className="h-[52px] w-full rounded-md border border-light-gray-2 bg-white px-4 text-sm text-dark-gray-2 outline-none focus:border-primary md:w-[308px]"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as "menor" | "maior")}
                >
                  <option value="menor">Menor preço</option>
                  <option value="maior">Maior preço</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            <div className="mt-6">
              <ProductListing products={filteredProducts} />
            </div>
          </section>
        </div>
      </div>

      {/* Mobile filters drawer */}
      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} title="">
        <div className="px-0">
          <div className="px-5 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-dark-gray-2">Filtrar por</h3>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Fechar filtros"
                className="text-dark-gray-2"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 h-px w-full bg-light-gray-2" />
          </div>

          <div className="px-5 pb-8 pt-6">
            <FiltersSidebar />
          </div>
        </div>
      </Drawer>
    </div>
  );
}
