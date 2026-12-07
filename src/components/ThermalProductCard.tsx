import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, groups, money, swatchClass } from "@/lib/termica";
export function ThermalProductCard({ groupId }: { groupId: string }) {
  const variants = products.filter((p) => p.grupo === groupId);
  const [selected, setSelected] = useState(0);
  const product = variants[selected];
  const group = groups.find((g) => g.id === groupId);
  if (!product || !group) return null;
  return (
    <article className="product-card">
      <Link
        to="/produto/$produto"
        params={{ produto: group.slug }}
        search={{ cor: product.id }}
        className="product-photo"
      >
        <img src={product.imagens[0]} alt={product.nome} loading="lazy" />
        <span className="capacity-label">{product.tamanho}</span>
        <span className="photo-arrow">
          <ArrowUpRight size={19} />
        </span>
      </Link>
      <div className="product-info">
        <p className="product-category">
          {group.category === "cafe"
            ? "HORA DO CAFÉ"
            : group.category === "copos"
              ? "BONS MOMENTOS"
              : "SEU DIA A DIA"}
        </p>
        <Link to="/produto/$produto" params={{ produto: group.slug }} search={{ cor: product.id }}>
          <h3>{group.name}</h3>
        </Link>
        <div className="flex items-center justify-between gap-2">
          <div className="color-swatches">
            {variants.map((p, i) => (
              <Button
                key={p.id}
                variant="ghost"
                size="icon"
                title={p.cor}
                aria-label={`Cor ${p.cor}`}
                aria-pressed={i === selected}
                className={`swatch-button ${i === selected ? "selected" : ""}`}
                onClick={() => setSelected(i)}
              >
                <span className={`swatch ${swatchClass(p.cor)}`} />
              </Button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">{product.cor}</span>
        </div>
        <div className="product-price">
          <strong>{money(product.preco)}</strong>
          <span>Pix ou cartão</span>
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link
            to="/produto/$produto"
            params={{ produto: group.slug }}
            search={{ cor: product.id }}
          >
            Conhecer o produto <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </article>
  );
}
