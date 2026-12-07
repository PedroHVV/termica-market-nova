import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  MessageCircle,
  Snowflake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThermalCart } from "@/components/ThermalCart";
import { contactLink } from "@/lib/termica";

export function ThermalStore({ children }: { children: ReactNode }) {
  const cart = useThermalCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  return (
    <div className="thermal-store min-h-screen bg-background text-foreground">
      <div className="announcement">
        <Truck size={14} />
        <span>
          Frete grátis a partir de <strong>R$ 199</strong>
          <span className="hidden sm:inline"> para Centro-Oeste, Sudeste e Sul</span>
        </span>
        <span className="hidden md:inline announcement-right">
          Da nossa loja para a sua rotina.
        </span>
      </div>
      <header className="store-header">
        <div className="store-container header-main">
          <Link to="/" className="store-logo" aria-label="Térmica Market início">
            <Snowflake />
            <span>
              térmica<span className="text-primary">market</span>
              <small>PARA TODOS OS SEUS MOMENTOS</small>
            </span>
          </Link>
          <form
            className="store-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/produtos", search: { q: search } });
            }}
          >
            <Search size={18} />
            <input
              aria-label="Buscar produtos"
              placeholder="O que vai acompanhar você hoje?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" variant="ghost" size="icon" aria-label="Pesquisar">
              <ArrowUpRight />
            </Button>
          </form>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" className="hidden lg:inline-flex">
              <a href={contactLink()} target="_blank" rel="noreferrer">
                <MessageCircle />
                Precisa de ajuda?
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="cart-header"
              aria-label={`Abrir carrinho, ${cart.count} itens`}
            >
              <Link to="/carrinho">
                <ShoppingBag />
                <span>{cart.count}</span>
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={menu ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        <nav
          className={`store-container store-nav ${menu ? "mobile-open" : ""}`}
          aria-label="Navegação principal"
        >
          <Link to="/produtos">Todos os produtos</Link>
          <Link to="/produtos" search={{ categoria: "garrafas" }}>
            Garrafas térmicas
          </Link>
          <Link to="/produtos" search={{ categoria: "copos" }}>
            Copos térmicos
          </Link>
          <Link to="/produtos" search={{ categoria: "cafe" }}>
            Hora do café
          </Link>
          <a
            href={contactLink(
              "Olá! Quero personalizar uma garrafa ou copo com gravação a laser (+R$ 15).",
            )}
            target="_blank"
            rel="noreferrer"
            className="personal-nav"
          >
            Personalize o seu <span>+ R$ 15</span>
          </a>
          <Link to="/sobre" className="ml-auto">
            Nossa história <ArrowUpRight size={14} />
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="store-footer">
        <div className="store-container footer-grid">
          <div>
            <Link to="/" className="store-logo">
              <Snowflake />
              <span>
                térmica<span className="text-primary">market</span>
              </span>
            </Link>
            <p>
              Praticidade, cor e companhia.
              <br />
              Para todos os seus momentos.
            </p>
            <span className="text-sm text-muted-foreground">
              Goiânia, GO · Enviamos para todo o Brasil
            </span>
          </div>
          <div>
            <h3>A loja</h3>
            <Link to="/sobre">Sobre a Térmica Market</Link>
            <Link to="/produtos">Nossas garrafas e copos</Link>
            <Link to="/faq">Perguntas frequentes</Link>
          </div>
          <div>
            <h3>Compre com tranquilidade</h3>
            <Link to="/entregas">Entregas e frete</Link>
            <Link to="/entregas">Trocas e devoluções</Link>
            <Link to="/privacidade">Política de privacidade</Link>
            <Link to="/termos">Termos de uso</Link>
            <Link to="/carrinho">Meu carrinho</Link>
          </div>
          <div>
            <h3>Vamos conversar?</h3>
            <a href={contactLink()} target="_blank" rel="noreferrer">
              WhatsApp: (12) 93632-8681 <ArrowUpRight size={14} />
            </a>
            <a href="mailto:termicasmarket@gmail.com">termicasmarket@gmail.com</a>
            <div className="payment-label">
              <ShieldCheck size={17} /> Pix e cartão · Mercado Pago
            </div>
          </div>
        </div>
        <div className="store-container footer-bottom">
          <span>© 2026 Térmica Market. Todos os direitos reservados.</span>
          <span>Feito para acompanhar você.</span>
        </div>
      </footer>
      <Button asChild size="icon" className="floating-contact" aria-label="Conversar pelo WhatsApp">
        <a href={contactLink()} target="_blank" rel="noreferrer">
          <MessageCircle />
        </a>
      </Button>
    </div>
  );
}
export function StoreHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="store-container page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
export function TrustBand() {
  return (
    <div className="trust-band store-container">
      <div>
        <Truck />
        <span>
          <strong>Envio para todo o Brasil</strong>
          <small>Seu próximo companheiro chega até você</small>
        </span>
      </div>
      <div>
        <ShieldCheck />
        <span>
          <strong>Pagamento seguro</strong>
          <small>Pix e cartão pelo Mercado Pago</small>
        </span>
      </div>
      <div>
        <MessageCircle />
        <span>
          <strong>Atendimento de verdade</strong>
          <small>Fale com a gente pelo WhatsApp</small>
        </span>
      </div>
    </div>
  );
}
