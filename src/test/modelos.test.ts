import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { panelDesigns, panelHoles } from "@/components/LaserPanel";
import { modelos } from "@/lib/modelos";
import { routeTree } from "@/routeTree.gen";

describe("Catálogo de modelos", () => {
  it("gives every model its own page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const m of modelos) {
      expect(router.matchRoutes(`/modelos/${m.slug}`).at(-1)?.routeId).toBe("/modelos/$modelo");
    }
  });

  it("has several options per model, each with its own drawing", () => {
    const usados = new Set<string>();
    for (const m of modelos) {
      expect(m.opcoes.length).toBeGreaterThan(1);
      for (const o of m.opcoes) {
        expect(panelDesigns).toContain(o.design);
        expect(usados.has(o.design)).toBe(false);
        usados.add(o.design);
        expect(panelHoles(o.design).length).toBeGreaterThan(10);
      }
    }
  });
});
