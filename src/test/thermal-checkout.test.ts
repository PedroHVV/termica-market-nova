import { describe, it, expect, vi, afterEach } from "vitest";
import handler from "@/lib/legacy/criar-preferencia.cjs";
import webhook from "@/lib/legacy/webhook.cjs";
import rules from "@/lib/legacy/produtos.cjs";
function response() {
  const result: { code: number; body: unknown } = { code: 200, body: null };
  const res = {
    status(code: number) {
      result.code = code;
      return res;
    },
    json(data: unknown) {
      result.body = data;
    },
    end() {},
  };
  return { res, result };
}
const customer = {
  nome: "Cliente Teste",
  email: "teste@example.com",
  telefone: "62999999999",
  cep: "74413125",
  rua: "Rua de teste",
  numero: "10",
  bairro: "Cidade Jardim",
  cidade: "Goiânia",
  uf: "GO",
};
const request = (body: Record<string, unknown>) => ({
  method: "POST",
  headers: { host: "www.termicamarket.com.br", origin: "https://evil.example" },
  query: {},
  body,
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
describe("Preserved Mercado Pago checkout", () => {
  it("rejects six units when supplied stock is five", async () => {
    vi.stubEnv("MP_ACCESS_TOKEN", "test-only");
    const { res, result } = response();
    await handler(request({ itens: [{ id: "prod-001", quantidade: 6 }], cliente: customer }), res);
    expect(result.code).toBe(400);
    expect(rules.PRODUTOS.find((p) => p.id === "prod-001")?.estoque).toBe(5);
  });
  it("rejects missing customer fields", async () => {
    vi.stubEnv("MP_ACCESS_TOKEN", "test-only");
    const { res, result } = response();
    await handler(request({ itens: [{ id: "prod-001", quantidade: 1 }], cliente: {} }), res);
    expect(result.code).toBe(400);
  });
  it("uses server prices and allowed return URLs, not browser values", async () => {
    vi.stubEnv("MP_ACCESS_TOKEN", "test-only");
    let payload: Record<string, unknown> = {};
    const mock = vi.fn(async (input: unknown, init?: RequestInit) => {
      if (String(input).includes("viacep")) return Response.json({ localidade: "Goiânia" });
      payload = JSON.parse(String(init?.body));
      expect(new Headers(init?.headers).get("X-Idempotency-Key")).toMatch(/^TMARKET-/);
      return Response.json({ init_point: "https://www.mercadopago.com.br/test-only" });
    });
    vi.stubGlobal("fetch", mock);
    const { res, result } = response();
    await handler(
      request({ itens: [{ id: "prod-001", quantidade: 1, preco: 0.01 }], cliente: customer }),
      res,
    );
    expect(result.code).toBe(200);
    expect(payload["items"]).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: "prod-001", unit_price: 109.9 })]),
    );
    expect(payload["back_urls"]).toEqual(
      expect.objectContaining({ success: "https://www.termicamarket.com.br/sucesso.html" }),
    );
  });
  it("does not fetch a webhook ID containing a path", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { res, result } = response();
    await webhook(
      { method: "POST", headers: {}, query: { type: "payment", id: "../users" }, body: {} },
      res,
    );
    expect(result.code).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("preserves local R$12.99 and the R$199 regional threshold", () => {
    expect(
      rules.calcularFretePedido([{ id: "prod-001", quantidade: 1 }], 109.9, "74413125", "Goiânia")
        .valor,
    ).toBe(12.99);
    expect(
      rules.calcularFretePedido([{ id: "prod-001", quantidade: 2 }], 219.8, "74413125", "Goiânia")
        .valor,
    ).toBe(0);
    expect(
      rules.calcularFretePedido([{ id: "prod-001", quantidade: 2 }], 219.8, "50000000", "Recife")
        .valor,
    ).toBeGreaterThan(0);
  });
});
describe("Preserved order emails", () => {
  it("sends store and buyer emails only after a provider-approved payment", async () => {
    vi.stubEnv("MP_ACCESS_TOKEN", "test-only");
    vi.stubEnv("RESEND_API_KEY", "test-only");
    vi.stubEnv("EMAIL_PEDIDOS", "store@example.com");
    vi.stubEnv("EMAIL_REMETENTE", "Térmica Market <orders@example.com>");
    const emailKeys: string[] = [];
    const mock = vi.fn(async (input: unknown, init?: RequestInit) => {
      if (String(input).includes("mercadopago"))
        return Response.json({
          id: 123,
          status: "approved",
          currency_id: "BRL",
          transaction_amount: 122.89,
          external_reference: "TMARKET-TEST",
          metadata: { nome: "Cliente Teste", email: "buyer@example.com", frete: "12.99" },
          additional_info: {
            items: [{ id: "prod-001", title: "Kit café", quantity: 1, unit_price: 109.9 }],
          },
        });
      emailKeys.push(new Headers(init?.headers).get("Idempotency-Key") ?? "");
      return Response.json({ id: "test-email" });
    });
    vi.stubGlobal("fetch", mock);
    const { res, result } = response();
    await webhook(
      { method: "POST", headers: {}, query: { type: "payment", id: "123" }, body: {} },
      res,
    );
    expect(result.code).toBe(200);
    expect(emailKeys).toEqual(["loja-123", "cliente-123"]);
  });
  it("does not send emails for a pending payment", async () => {
    vi.stubEnv("MP_ACCESS_TOKEN", "test-only");
    const mock = vi.fn(async () => Response.json({ id: 123, status: "pending" }));
    vi.stubGlobal("fetch", mock);
    const { res } = response();
    await webhook(
      { method: "POST", headers: {}, query: { type: "payment", id: "123" }, body: {} },
      res,
    );
    expect(mock).toHaveBeenCalledTimes(1);
  });
});
