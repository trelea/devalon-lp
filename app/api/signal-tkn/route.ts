import { createDevalonSignalJwt } from "@devalon.dev/credits/signals";

import { META_PIXEL_ID } from "@/lib/signals";
import { siteUrl } from "@/lib/site";

const ALLOWED_ORIGIN = process.env.DEVALON_SIGNAL_ORIGIN ?? siteUrl;

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  if (origin) return origin === ALLOWED_ORIGIN;
  if (referer) {
    try {
      return new URL(referer).origin === ALLOWED_ORIGIN;
    } catch {
      return false;
    }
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
