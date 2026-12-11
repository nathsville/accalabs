const MAX_FIELD = 200;
const MAX_MESSAGE = 5000;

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
