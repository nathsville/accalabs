/** Next's internal URL can use 0.0.0.0 behind a local/proxy listener. */
export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  const host = request.headers.get("host");
  if (host) url.host = host;
  // Vercel terminates TLS before forwarding to the function.
  const protocol = request.headers.get("x-forwarded-proto");
  if (protocol === "https" || protocol === "http") url.protocol = `${protocol}:`;
  return url.origin;
}
