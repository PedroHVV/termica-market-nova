import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/payment-status")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { runLegacy } = await import("@/lib/legacy-adapter");
        return runLegacy(request, "status");
      },
    },
  },
});
