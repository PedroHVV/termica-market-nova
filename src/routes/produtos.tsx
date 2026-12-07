import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Search, SlidersHorizontal } from "lucide-react";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { ThermalProductCard } from "@/components/ThermalProductCard";
import { Button } from "@/components/ui/button";
import { groups, products } from "@/lib/termica";
import { thermalHead } from "@/lib/thermal-head";
const schema = z.object({
  categoria: z.string().optional(),
  q: z.string().optional(),
  tamanho: z.string().optional(),
});
export const Route = createFileRoute("/produtos")({
  validateSearch: schema,
  head: () =>
    thermalHead(
      "Nossa coleção",
      "Garrafas e copos térmicos de 400ml a 1,2L. Escolha seu modelo, cor e tamanho na Térmica Market.",
    ),
  component: Collection,
});
function Collection() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [capacity, setCapacity] = useState(search.tamanho ?? "todos");
  const [order, setOrder] = useState("default");
  const selected = groups
    .filter(
      (g) =>
        (!search.categoria || search.categoria === "todos" || g.category === search.categoria) &&
        (capacity === "todos" || g.capacity === capacity) &&
        (!search.q ||
          (
            g.name +
            " " +
            g.capacity +
            " " +
            products
              .filter((p) => p.grupo === g.id)
              .map((p) => p.cor)
              .join(" ")
          )
            .toLowerCase()
            .includes(search.q.toLowerCase())),
    )
    .sort((a, b) => {
      if (order === "default") return 0;
      const pa = products.find((p) => p.grupo === a.id)?.preco ?? 0;
      const pb = products.find((p) => p.grupo === b.id)?.preco ?? 0;
      return order === "asc" ? pa - pb : pb - pa;
    });
  return (
    <ThermalStore>
      <StoreHeading eyebrow="A SUA PRÓXIMA COMPANHIA" title="Nossa coleção">
        <p>Para o café, a rotina e tudo que vem depois.</p>
      </StoreHeading>
      <section className="store-container collection-section">
        <div className="collection-toolbar">
          <div className="filter-tabs">
            {[
              ["todos", "Todos"],
              ["garrafas", "Garrafas"],
              ["copos", "Copos"],
              ["cafe", "Café"],
            ].map(([value, label]) => (
              <Button
                key={value}
                variant={
                  (!search.categoria && value === "todos") || search.categoria === value
                    ? "default"
                    : "ghost"
                }
                onClick={() => navigate({ search: { ...search, categoria: value } })}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="select-label">
              <SlidersHorizontal size={16} />
              <select
                aria-label="Filtrar por tamanho"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
              >
                <option value="todos">Todos os tamanhos</option>
                {["400ml", "500ml", "750ml", "800ml", "1,2L"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <select
              className="sort-select"
              aria-label="Ordenar produtos"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              <option value="default">Nossa seleção</option>
              <option value="asc">Menor preço</option>
              <option value="desc">Maior preço</option>
            </select>
          </div>
        </div>
        <div className="collection-search">
          <Search size={17} />
          <input
            aria-label="Pesquisar na coleção"
            value={search.q ?? ""}
            placeholder="Busque por produto, cor ou tamanho"
            onChange={(e) => navigate({ search: { ...search, q: e.target.value }, replace: true })}
          />
          <span>{selected.length} modelos</span>
        </div>
        {selected.length ? (
          <div className="collection-grid">
            {selected.map((g) => (
              <ThermalProductCard key={g.id} groupId={g.id} />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <h2>Nenhum produto por aqui.</h2>
            <p>Tente outra cor, tamanho ou categoria.</p>
            <Button
              onClick={() => {
                setCapacity("todos");
                navigate({ search: {} });
              }}
            >
              Limpar filtros
            </Button>
          </div>
        )}
      </section>
    </ThermalStore>
  );
}
