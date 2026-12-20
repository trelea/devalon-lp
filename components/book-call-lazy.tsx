"use client"

import dynamic from "next/dynamic"
import { useTranslations } from "next-intl"

// `ssr: false` + lazy chunk: the Cal embed script/iframe (and its JS) load
// only when this renders — modal open or /book page — never on site load.
// Per Next.js docs, `ssr: false` is only valid inside a Client Component.
const BookingEmbedLazy = dynamic(
  () => import("@/components/book-call").then((mod) => mod.BookingEmbed),
  {
    ssr: false,
    loading: () => <BookingLoading />,
  },
)

function BookingLoading() {
  const t = useTranslations("Booking")
  return (
    <div className="flex h-full min-h-80 items-center justify-center px-6 text-center text-base text-muted-foreground">
      {t("loading")}
    </div>
  )
}

export function BookCallLazy({
  namespace,
}: {
  namespace: "booking-modal" | "booking-page"
}) {
  return <BookingEmbedLazy namespace={namespace} />
}
