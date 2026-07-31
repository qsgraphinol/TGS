import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";

/**
 * Inquiry intake endpoint. Validates the payload and currently logs it
 * server-side — swap the body of the try block for a real integration
 * (CRM, ticketing system, or transactional email) when one is available.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // TODO: replace with a real integration (CRM / email / ticketing).
  console.info("[contact-inquiry]", parsed.data);

  return NextResponse.json({ ok: true });
}
