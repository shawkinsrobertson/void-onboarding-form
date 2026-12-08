import { EmailTemplate } from "../onboarding/email-template";
import { Resend } from "resend";
import type { Route } from "./+types/api.send";
import type { OnboardingDetails } from "../onboarding/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOnboardingDetails(value: unknown): value is OnboardingDetails {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.birthDate === "string" &&
    typeof value.continent === "string" &&
    typeof value.country === "string" &&
    typeof value.birthTime === "string" &&
    typeof value.parentOne === "string" &&
    typeof value.parentTwo === "string"
  );
}

export async function action({ request }: Route.ActionArgs) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (
    !isRecord(body) ||
    typeof body.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) ||
    !isOnboardingDetails(body.details) ||
    typeof body.mapPng !== "string"
  ) {
    return Response.json({ error: "Email, onboarding details, and map PNG are required." }, { status: 400 });
  }

  const pngMatch = /^data:image\/png;base64,([A-Za-z0-9+/]+={0,2})$/.exec(body.mapPng);
  if (!pngMatch) {
    return Response.json({ error: "Map image must be a PNG data URL." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json(
      { error: "RESEND_API_KEY and RESEND_FROM_EMAIL must be configured on the server." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to: body.email,
    subject: "Your next beginning",
    react: EmailTemplate({ details: body.details, map: "cid:birth-map" }),
    attachments: [
      {
        content: Buffer.from(pngMatch[1], "base64"),
        filename: "birth-map.png",
        contentType: "image/png",
        contentId: "birth-map",
      },
    ],
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 502 });
  }

  return Response.json({ id: data.id });
}