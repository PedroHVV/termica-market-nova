import { createFileRoute } from "@tanstack/react-router";
import { ThermalStore, StoreHeading } from "@/components/ThermalStore";
import { thermalHead } from "@/lib/thermal-head";
import { content } from "@/lib/privacidade-content";
export const Route = createFileRoute("/privacidade")({
  head: () =>
    thermalHead(
      "Política de privacidade",
      "Política de privacidade da Térmica Market: informações sobre compras, atendimento e proteção de dados.",
    ),
  component: Page,
});
function Page() {
  return (
    <ThermalStore>
      <StoreHeading eyebrow="TÉRMICA MARKET" title="Política de privacidade" />
      <section
        className="store-container policy-section"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </ThermalStore>
  );
}
