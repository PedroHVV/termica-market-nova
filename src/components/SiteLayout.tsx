import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import { endereco, redes, SITE_EMPRESA, TELEFONE_LINK } from "@/lib/empresa";
import logo from "@/assets/empresa/logo-tendas-e-cia.svg.asset.json";

export const desenhoProprio = whatsappLink(
  "Olá! Tenho um desenho em mente e queria fazer uma peça em chapa cortada a laser.",
);

const nav = [
  { hash: "modelos", t: "Modelos" },
  { hash: "empresa", t: "A empresa" },
  { hash: "eventos", t: "Eventos" },
  { hash: "clientes", t: "Clientes" },
  { hash: "localizacao", t: "Localização" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-brand-stripe h-1.5" />
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <Link to="/" className="flex shrink-0 items-center font-display font-extrabold">
          <img src={logo.url} alt="Tendas e Companhia" width={151} height={68} className="h-auto w-32 sm:w-[151px]" />
          <span className="ml-3 hidden border-l border-border pl-3 text-sm font-semibold text-muted-foreground sm:inline lg:hidden xl:inline">
            Corte a laser
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-muted-foreground lg:flex">
          {nav.map((n) => (
            <Link key={n.hash} to="/" hash={n.hash} className="transition-colors hover:text-foreground">
              {n.t}
            </Link>
          ))}
        </nav>
        <a
          href={desenhoProprio}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="hidden sm:inline">{WHATSAPP_DISPLAY}</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </header>

      <main>{children}</main>

      <a
        href={desenhoProprio}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-panel transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-block">
              <img src={logo.url} alt="Tendas e Companhia" width={151} height={68} className="h-auto w-[151px]" />
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Tendas, galpões, pisos e tablados há mais de 20 anos. Agora também peças em chapa
              cortada a laser.
            </p>
          </div>
          <div className="text-sm">
            <div className="font-display font-bold">Navegação</div>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {nav.map((n) => (
                <li key={n.hash}>
                  <Link to="/" hash={n.hash} className="hover:text-foreground">
                    {n.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-display font-bold">Contato</div>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>
                <a href={TELEFONE_LINK} className="hover:text-foreground">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={desenhoProprio} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE_EMPRESA} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                  tendasecia.com.br
                </a>
              </li>
              {redes.map((r) => (
                <li key={r.nome}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    {r.nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-display font-bold">Endereço</div>
            <address className="mt-3 not-italic text-muted-foreground">
              {endereco.linha1}
              <br />
              {endereco.linha2}
              <br />
              {endereco.cep}
            </address>
          </div>
        </div>
        <div className="border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
          Tendas e Companhia · Universo das Tendas LTDA · Goiânia, GO
        </div>
      </footer>
    </div>
  );
}
