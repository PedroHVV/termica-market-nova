import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LaserPanel } from "@/components/LaserPanel";
import { SiteLayout, desenhoProprio } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getModelo, modelos } from "@/lib/modelos";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/modelos/$modelo")({
  loader: ({ params }) => {
    const m = getModelo(params.modelo);
    if (!m) throw notFound();
    return { nome: m.nome, resumo: m.resumo, total: m.opcoes.length };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Modelo não encontrado | Tendas e Companhia" }, { name: "robots", content: "noindex" }] };
    }
    const title = `Painéis modelo ${loaderData.nome} cortados a laser | Tendas e Companhia`;
    const description = `${loaderData.total} opções de desenho no modelo ${loaderData.nome}. ${loaderData.resumo}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ModeloPage,
  notFoundComponent: ModeloNaoEncontrado,
});

function ModeloNaoEncontrado() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h1 className="text-5xl font-extrabold">Modelo não encontrado</h1>
        <Link
          to="/"
          hash="modelos"
          className="mt-8 inline-flex rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground"
        >
          Ver todos os modelos
        </Link>
      </section>
    </SiteLayout>
  );
}

function ModeloPage() {
  const { modelo } = Route.useParams();
  const m = getModelo(modelo);
  if (!m) return <ModeloNaoEncontrado />;
  const outros = modelos.filter((o) => o.slug !== m.slug);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-6 md:pt-12">
        <Link to="/" hash="modelos" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
          <span aria-hidden>←</span> Todos os modelos
        </Link>
        <p className="mb-4 mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Modelo · {m.opcoes.length} opções
        </p>
        <h1 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl">{m.nome}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{m.resumo}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {m.indicado.map((i) => (
            <li key={i} className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">
              {i}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
          {m.opcoes.map((o, i) => (
            <figure key={o.design} className="flex flex-col">
              <LaserPanel
                design={o.design}
                finish={o.finish}
                label={`Painel ${m.nome}, opção ${o.nome}`}
                className="aspect-[1/2] rounded-lg transition-shadow duration-300 hover:shadow-glow"
              />
              <figcaption className="mt-5 flex flex-1 flex-col">
                <div className="font-display text-sm font-semibold text-accent">
                  {m.nome} {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-1 font-display text-2xl font-bold">{o.nome}</div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{o.desc}</p>
                <a
                  href={whatsappLink(
                    `Olá! Tenho interesse no painel cortado a laser modelo ${m.nome}, opção ${o.nome}. Pode me passar um orçamento?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Pedir orçamento
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted-foreground">
          Todas as opções podem ser feitas na medida que você precisar, em chapa natural ou pintada.
        </p>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-card">
          <div className="bg-brand-stripe h-1.5" />
          <div className="grid items-center gap-8 p-8 sm:p-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Quer mudar algum detalhe ou tem <span className="text-accent">outro desenho?</span>
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Mande uma foto, um rascunho ou só a ideia pelo WhatsApp, com a medida que você precisa.
              </p>
            </div>
            <div className="md:text-right">
              <a
                href={desenhoProprio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-lg font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Outros modelos</h2>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {outros.map((o) => {
              const capa = o.opcoes[0];
              if (!capa) return null;
              return (
                <Link key={o.slug} to="/modelos/$modelo" params={{ modelo: o.slug }} className="group block">
                  <LaserPanel
                    design={capa.design}
                    finish={capa.finish}
                    label={`Painel modelo ${o.nome}`}
                    className="aspect-[3/4] rounded-lg transition-shadow duration-300 group-hover:shadow-glow"
                  />
                  <div className="mt-3 font-display text-lg font-bold">{o.nome}</div>
                  <div className="text-sm font-semibold text-accent">
                    Ver {o.opcoes.length} opções <span aria-hidden>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
