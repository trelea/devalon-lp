"use client";

import { set_signal_jwt_provider } from "@devalon.dev/credits/signals";

let registered = false;

function registerDevalonJwtProvider() {
  if (registered) return;
  registered = true;

  set_signal_jwt_provider(async () => {
    const response = await fetch("/api/signal-tkn", {
      cache: "no-store",
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("token mint failed");
    }

    return response.text();
  });
}

export function DevalonJwtProvider() {
  registerDevalonJwtProvider();
  return null;
}
