import type { Route } from "./+types/api.names";

export async function action({ request }: Route.ActionArgs) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("countryCode" in body) ||
    typeof body.countryCode !== "string" ||
    !/^[a-z]{2}$/i.test(body.countryCode)
  ) {
    return Response.json(
      { error: "Provide a two-letter countryCode." },
      { status: 400 },
    );
  }

  const apiKey = process.env.NAME_PARSER_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "NAME_PARSER_API_KEY is not set on the server." },
      { status: 500 },
    );
  }

  const url = new URL("https://api.parser.name/");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("endpoint", "generate");
  url.searchParams.set("country_code", body.countryCode.toUpperCase());
  url.searchParams.set("results", "8");

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    return Response.json(
      { error: "Could not connect to the name API." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    return Response.json(
      { error: `Name API returned status ${response.status}.` },
      { status: 502 },
    );
  }

  try {
    return Response.json(await response.json());
  } catch {
    return Response.json(
      { error: "Name API returned an invalid JSON response." },
      { status: 502 },
    );
  }
}
