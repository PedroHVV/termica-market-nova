import { createFileRoute } from "@tanstack/react-router";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { thermalHead } from "@/lib/thermal-head";
import { content } from "@/lib/termos-content";
export const Route = createFileRoute("/termos")({
  head: () =>
    thermalHead(
      "Termos de uso",
      "Termos de uso da Térmica Market: informações sobre compras, atendimento e proteção de dados.",
    ),
  component: Page,
});
function Page() {
  return (
    <ThermalStore>
      <StoreHeading eyebrow="TÉRMICA MARKET" title="Termos de uso" />
      <section
        className="store-container policy-section"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </ThermalStore>
  );
}
