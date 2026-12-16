import { EmailTemplate } from "../onboarding/email-template";
import { Resend } from "resend";
import type { Route } from "./+types/api.send";
import type { OnboardingDetails } from "../onboarding/types";
import { continentCountries } from "../onboarding/country-codes";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day &&
    value <= new Date().toISOString().slice(0, 10)
  );
}

function normalizeOnboardingDetails(value: unknown): OnboardingDetails | null {
  if (!isRecord(value)) return null;

  const stringFields = [
    "name",
    "birthDate",
    "continent",
    "country",
    "birthTime",
    "parentOne",
    "parentTwo",
  ] as const;
  if (!stringFields.every((field) => typeof value[field] === "string")) {
    return null;
  }

  const details: OnboardingDetails = {
    name: (value.name as string).trim(),
    birthDate: (value.birthDate as string).trim(),
    continent: (value.continent as string).trim(),
    country: (value.country as string).trim(),
    birthTime: (value.birthTime as string).trim(),
    parentOne: (value.parentOne as string).trim(),
    parentTwo: (value.parentTwo as string).trim(),
  };

  if (
    details.name.length === 0 ||
    details.name.length > 100 ||
    details.parentOne.length === 0 ||
    details.parentOne.length > 100 ||
    details.parentTwo.length === 0 ||
    details.parentTwo.length > 100 ||
    details.parentOne.toLocaleLowerCase() ===
      details.parentTwo.toLocaleLowerCase()
  ) {
    return null;
  }

  if (!isValidDate(details.birthDate)) return null;
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(details.birthTime)) return null;

  const continent = continentCountries.find(
    (item) => item.continent === details.continent,
  );
  if (!continent || !continent.countries.some((item) => item.country === details.country)) {
    return null;
  }

  return details;
}

function isValidEmail(value: string): boolean {
  if (value.length > 254) return false;
  if (value.includes("..")) return false;

  const parts = value.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || /^\./.test(local) || /\.$/.test(local)) {
    return false;
  }
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)) return false;

  const labels = domain.split(".");
  return (
    labels.length >= 2 &&
    labels.every(
      (label) =>
        label.length > 0 &&
        label.length <= 63 &&
        /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label),
    )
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
    typeof body.mapPng !== "string"
  ) {
    return Response.json({ error: "Email, onboarding details, and map PNG are required." }, { status: 400 });
  }

  const email = body.email.trim();
  const details = normalizeOnboardingDetails(body.details);
  if (!isValidEmail(email) || !details) {
    return Response.json(
      { error: "Provide a valid email address and complete onboarding details." },
      { status: 400 },
    );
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
    to: email,
    subject: "Your next beginning",
    react: EmailTemplate({ details, map: "cid:birth-map" }),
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