<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Laser-cut panel visuals are generated SVG (`src/components/LaserPanel.tsx`) with a seeded RNG, never `Math.random`. Why: server and browser must render identical holes.
- The panel catalogue (models and their options) lives in `src/lib/modelos.ts`; each option points to a generator id in `LaserPanel.tsx`, and `/modelos/$modelo` renders any model from it. Why: adding a design or model is a data change, not a new page.
- Company facts live in `src/lib/empresa.ts`, and downloaded media uses asset pointers under `src/assets/`. Exported source archives include local media copies. Why: Lovable previews use CDN assets while the Vercel delivery remains self-contained.
- Use Nitro's Vercel preset outside the Lovable sandbox; its managed preview target is preserved automatically. Why: the same TanStack Start source must support both hosts.

- The thermal storefront uses `src/lib/termica.ts` for the publicly verified catalogue and a scoped `.thermal-store` theme; legacy panel pages remain separate. Why: this draft redesign must not mix two brands or overwrite previous catalogue behavior.
- Preserve the original Vercel Mercado Pago and Resend handlers under `api/`, with CJS mirror adapters under `/api/public/` for Lovable preview. Why: the same redesign must retain existing Vercel endpoints and providers without copying private credentials.
- The thermal cart reuses the original browser cart key and limits per-order quantities from the supplied catalogue; it is not an order database. Why: preserve current carts and avoid implying automatic stock decrement or persisted order management.
