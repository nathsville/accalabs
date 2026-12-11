const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

// Environment values are often pasted with quotes, a display name or stray
// whitespace. Send a bare address so Resend receives a predictable `from`.
export function normalizeEmailEnv(value) {
  if (typeof value !== "string") return "";
  const text = value.trim().replace(/^["']+|["']+$/g, "").trim();
  const bracketed = text.match(/<([^<>]+)>/);
  const direct = (bracketed?.[1] ?? text).trim();
  if (EMAIL.test(direct)) return direct;
  return text.match(/[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+/)?.[0] ?? "";
}

export function validateContact(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "Invalid request." };
  }
  const fields = {};
  for (const name of ["name", "email", "company", "type", "budget", "when", "message", "website"]) {
    if (input[name] != null && typeof input[name] !== "string") {
      return { ok: false, error: "Invalid request." };
    }
    fields[name] = (input[name] || "").trim();
    if (fields[name].length > (name === "message" ? MAX_MESSAGE : MAX_FIELD)) {
      return { ok: false, error: "Your message is too long." };
    }
  }
  if (!fields.name || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(fields.email) || /[\r\n]/.test(fields.email + fields.name)) {
    return { ok: false, error: "Please enter your name and a valid email address." };
  }
  return { ok: true, fields, spam: Boolean(fields.website) };
}

export function formatContact(fields) {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Company: ${fields.company || "—"}`,
    `Project: ${fields.type || "—"}`,
    `Budget: ${fields.budget || "—"}`,
    `Deadline: ${fields.when || "—"}`,
    "",
    fields.message || "No additional message.",
  ].join("\n");
}
