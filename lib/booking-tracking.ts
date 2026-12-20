import { signal } from "@devalon.dev/credits/signals"

import type { EmbedEvent } from "@calcom/embed-react"

/**
 * Shared `bookingSuccessfulV2` handler for both Cal mount points (inline
 * embed on /book, native popup from the booking modal). Dedupes by booking
 * uid via the caller-owned ref object, and emits non-PII params only —
 * `bookingSuccessfulV2` carries no attendee email/name.
 */
export function createBookingSuccessCallback(
  firedForUid: { current: string | undefined },
) {
  return (e: EmbedEvent<"bookingSuccessfulV2">) => {
    const data = e.detail.data
    if (data.uid && firedForUid.current === data.uid) return
    firedForUid.current = data.uid

    const params: Record<string, unknown> = {
      event_type_id: data.eventTypeId,
      start_time: data.startTime,
      end_time: data.endTime,
      status: data.status,
    }
    signal.meta.emit("Schedule", params)
    signal.google.emit("booking_confirm", params)
  }
}
