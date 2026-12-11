import { formatContact, normalizeEmailEnv, validateContact } from "../../../lib/contact.mjs";
import { requestOrigin } from "../../../lib/request-origin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const reply = (body: object, status = 200) => Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
  const origin = request.headers.get("origin");
  if (origin && origin !== requestOrigin(request)) {
    return reply({ ok: false, error: "Request not allowed." }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ ok: false, error: "JSON required." }, 415);
  }
  // Read with a limit instead of trusting a caller-controlled Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return reply({ ok: false, error: "Invalid request." }, 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 20000) {
      await reader.cancel();
      return reply({ ok: false, error: "Message too large." }, 413);
    }
    chunks.push(value);
  }
  let data: unknown;
  try {
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply({ ok: false, error: "Invalid request." }, 400);
  }
  const validated = validateContact(data);
  if (!validated.ok) return reply({ ok: false, error: validated.error }, 400);
  if (validated.spam) return reply({ ok: true });

  const key = process.env.RESEND_API_KEY?.trim();
  const from = normalizeEmailEnv(process.env.CONTACT_FROM);
  const to = normalizeEmailEnv(process.env.CONTACT_TO);
  if (!key || !from || !to) {
    return reply({ ok: false, error: "Email delivery is not configured correctly yet. No message was sent. Please contact triputraaditya04@gmail.com directly." }, 503);
  }
  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: validated.fields.email,
        subject: `accalabs: Project enquiry from ${validated.fields.name}`,
        text: formatContact(validated.fields),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      console.error("Contact delivery failed", upstream.status, detail.slice(0, 500));
      return reply({ ok: false, error: "Your message could not be sent. Please try again later.", code: `resend_${upstream.status}` }, 502);
    }
    return reply({ ok: true });
  } catch (error) {
    console.error("Contact delivery request failed", error instanceof Error ? error.message : error);
    return reply({ ok: false, error: "Your message could not be sent. Please try again later." }, 502);
  }
}
