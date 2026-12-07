declare module "*.cjs" {
  const legacy: {
    (
      request: {
        method: string;
        headers: Record<string, string>;
        body: Record<string, unknown>;
        query: Record<string, string>;
      },
      response: {
        status: (code: number) => unknown;
        json: (data: unknown) => void;
        end: () => void;
      },
    ): Promise<void>;
    PRODUTOS: { id: string; estoque: number; pesoEnvio: number; preco: number; nome: string }[];
    calcularFretePedido: (
      items: { id: string; quantidade: number }[],
      subtotal: number,
      cep: string,
      city: string,
    ) => { valor: number | null; gratis: boolean; regiao: string; regiaoNome: string };
  };
  export default legacy;
}
