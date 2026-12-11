type Fields = Record<"name" | "email" | "company" | "type" | "budget" | "when" | "message" | "website", string>;
export function validateContact(input: unknown): { ok: false; error: string } | { ok: true; fields: Fields; spam: boolean };
export function formatContact(fields: Fields): string;
export function normalizeEmailEnv(value: string | undefined): string;
