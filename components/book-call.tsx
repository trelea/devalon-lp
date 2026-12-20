"use client"

import * as React from "react"

import Cal, { getCalApi } from "@calcom/embed-react"

import { createBookingSuccessCallback } from "@/lib/booking-tracking"
import { calLink } from "@/lib/site"

/**
 * Cal.com inline embed for `devalon/30min`, used on the /book page via
 * `BookCallLazy` (the modal surface uses Cal's native popup instead — see
 * `book-call-modal.tsx`). Never renders on homepage load, so the
 * iframe/script cost stays off LCP.
 *
 * `namespace` isolates the two mount points: Cal queues instructions per
 * namespace, and re-registering `ui`/`on` on remount is harmless with the
 * `off` cleanup below.
 *
 * Locale: @calcom/embed-core has no locale config — the booking iframe
 * localizes from the visitor's browser language, the same signal the site
 * proxy (`proxy.ts`) uses for its own locale detection.
 */
export function BookingEmbed({
  namespace,
}: {
  namespace: "booking-modal" | "booking-page"
}) {
  const firedForUid = React.useRef<string | undefined>(undefined)

  React.useEffect(() => {
    let cancelled = false
    let calApi: Awaited<ReturnType<typeof getCalApi>> | undefined

    const onBooked = createBookingSuccessCallback(firedForUid)

    async function setup() {
      calApi = await getCalApi({ namespace })
      if (cancelled) return

      calApi("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        theme: "light",
        styles: { branding: { brandColor: "#4e6cb8" } },
      })
      calApi("on", { action: "bookingSuccessfulV2", callback: onBooked })
    }

    void setup()

    return () => {
      cancelled = true
      // Cal's action manager is static per namespace — without `off`, closing
      // and reopening the modal would stack duplicate booking callbacks.
      calApi?.("off", { action: "bookingSuccessfulV2", callback: onBooked })
    }
  }, [namespace])

  return (
    <Cal
      namespace={namespace}
      calLink={calLink}
      style={{ width: "100%", height: "auto", minHeight: "100%" }}
      config={{ layout: "month_view", theme: "light" }}
    />
  )
}
