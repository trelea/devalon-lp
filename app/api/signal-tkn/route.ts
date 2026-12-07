import { createDevalonSignalJwt } from "@devalon.dev/credits/signals";

import { META_PIXEL_ID } from "@/lib/signals";
import { siteUrl } from "@/lib/site";

const ALLOWED_ORIGIN = process.env.DEVALON_SIGNAL_ORIGIN ?? siteUrl;

const PRIVATE_IPV4 = [/^127\./, /^10\./, /^172\.(1[6-9]|2\d|3[01])\./, /^192\.168\./];

function isDevOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (host === "localhost" || host.endsWith(".localhost")) return true;
    if (host === "[::1]") return true;
    return PRIVATE_IPV4.some((pattern) => pattern.test(host));
  } catch {
    return false;
  }
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  const requestOrigin = origin
    ? origin
    : referer
      ? (() => {
          try {
            return new URL(referer).origin;
          } catch {
            return undefined;
          }
        })()
      : undefined;

  if (requestOrigin) {
    if (requestOrigin === ALLOWED_ORIGIN) return true;
    // In development, allow local/private origins so the token can be minted
    // from a dev server (e.g. http://192.168.1.7:3000) without weakening the
    // production origin check.
    if (process.env.NODE_ENV !== "production" && isDevOrigin(requestOrigin)) {
      return true;
    }
    return false;
  }

  // Allow same-origin server-side fetches with no origin/referer in local tooling.
  return process.env.NODE_ENV !== "production";
}

export async function GET(request: Request) {
  if (!isAllowedOrigin(request)) {
    return new Response("Forbidden", { status: 403 });
  }

  const secret = process.env.DEVALON_SIGNING_SECRET;

  if (!secret) {
    // Fail closed: never mint a token without required server configuration.
    return new Response("Signing service is not configured", { status: 500 });
  }

  try {
    const jwt = await createDevalonSignalJwt({
      secret,
      pixel_id: META_PIXEL_ID,
      origin: ALLOWED_ORIGIN,
    });

    return new Response(jwt, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch {
    // Keep the failure generic — never expose secret or token material.
    return new Response("Could not mint token", { status: 500 });
  }
}
