export async function runLegacy(request: Request, kind: "checkout" | "webhook" | "status") {
  const loaded =
    kind === "status"
      ? await import("@/lib/legacy/payment-status.cjs")
      : kind === "checkout"
        ? await import("@/lib/legacy/criar-preferencia.cjs")
        : await import("@/lib/legacy/webhook.cjs");
  let statusCode = 200;
  let body: unknown = undefined;
  const response = {
    status(code: number) {
      statusCode = code;
      return response;
    },
    json(data: unknown) {
      body = data;
    },
    end() {},
  };
  let data: Record<string, unknown> = {};
  if (request.method === "POST") {
    try {
      data = await request.json();
    } catch {
      return Response.json({ erro: "Pedido inválido." }, { status: 400 });
    }
  }
  await loaded.default(
    {
      method: request.method,
      headers: Object.fromEntries(request.headers),
      body: data,
      query: Object.fromEntries(new URL(request.url).searchParams),
    },
    response,
  );
  return body === undefined
    ? new Response(null, { status: statusCode })
    : Response.json(body, { status: statusCode });
}
