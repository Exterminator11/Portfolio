import { searchPortfolio } from "../../search";

export function GET(request) {
  const params = new URL(request.url).searchParams;
  const result = searchPortfolio({
    section: params.get("section") ?? undefined,
    q: params.get("q") ?? "",
  });
  return Response.json(result, {
    status: result.error ? 400 : 200,
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
