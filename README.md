# Térmica Market — nova apresentação

Loja em português com fotografias reais, cinco modelos e 22 variações, busca, filtros por categoria e tamanho, páginas de produto, carrinho, consulta de CEP e pagamento pelo Mercado Pago. Os preços atuais são os preços normais após o término da Black November de 2026.

## Vercel

Mantenha o projeto Vercel existente e suas variáveis. A atualização não requer Shopify.

- Node.js 22; Framework Preset: **Other**.
- Instalação: `bun install --frozen-lockfile`.
- Build: `bun run build`.
- Saída: não force `dist`; Nitro gera o formato de saída Vercel.
- As variáveis originais são `MP_ACCESS_TOKEN`, `RESEND_API_KEY`, `EMAIL_PEDIDOS` e, para confirmação ao comprador, `EMAIL_REMETENTE` com domínio verificado no Resend.
- Nunca coloque os valores dessas variáveis no GitHub. Preserve os valores já cadastrados na Vercel.

Os endpoints originais `/api/criar-preferencia` e `/api/webhook` foram preservados. As funções mantêm Mercado Pago direto, cálculo de preços e frete no servidor e os avisos Resend com idempotência. Adaptadores TanStack mantêm as mesmas URLs no aplicativo e `/api/public/` no preview Lovable. Não foi feita cobrança ou envio de e-mail real durante a implementação.

O estoque do site original é um limite por pedido, não uma baixa automática após venda. Essa limitação foi mantida. A gravação a laser permanece um pedido via WhatsApp; o checkout original não cobrava a gravação automaticamente.

## Verificação antes da publicação

1. Aprove o visual e revise os produtos no preview.
2. Publique uma versão de teste na Vercel mantendo as variáveis existentes.
3. Faça uma compra de teste autorizada e confira o retorno do Mercado Pago e os avisos de e-mail. Nenhuma compra real foi realizada pelo assistente.
4. Confirme o domínio e os retornos `/sucesso.html`, `/falha.html` e `/pendente.html`.

O retorno do pagamento não exibe aprovação apenas por um parâmetro de URL; a consulta confere o status diretamente no Mercado Pago. A loja em produção permanece inalterada até você publicar.

## Conteúdo e desenvolvimento

- `src/lib/termica.ts`: catálogo para a apresentação.
- `src/lib/legacy/produtos.cjs`: regras originais de preço, estoque por pedido e frete.
- `src/lib/legacy/`: adaptação dos serviços originais.
- `src/assets/termica/`: referências das fotografias no Lovable; para exportação autônoma, converter em cópias locais.
- `src/components/ThermalCart.tsx`: carrinho que reutiliza a chave original do navegador.
- `src/routes/`: coleção, produto, carrinho, informações, políticas e pagamento.

Desenvolvimento: `bun run dev`. Testes: `bun run test`.

Os arquivos do catálogo de painéis anterior continuam separados para preservar o histórico do projeto, mas não aparecem na navegação da Térmica Market.
