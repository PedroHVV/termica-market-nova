import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/criar-preferencia")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { runLegacy } = await import("@/lib/legacy-adapter");
        return runLegacy(request, "checkout");
      },
    },
  },
});
