"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { BookCallLazy } from "@/components/book-call-lazy"

/**
 * "Book a call" dialog: dimmed/blurred backdrop + centered white panel.
 * The panel gives Cal far more vertical room than its native popup (570px
 * desktop / 744px mobile) without going full-bleed solid white, so the
 * calendar + time slots fit comfortably on every device.
 *
 * Mounted once in the locale layout; opens whenever any `<a href="#book">`
 * is clicked. On `/book` the overlay stays out of the way — clicks fall
 * through to the page's own inline embed (the `#book` section there).
 */
export function BookCallModal() {
  const t = useTranslations("Booking")
  const [open, setOpen] = React.useState(false)
  const triggerRef = React.useRef<HTMLElement | null>(null)
  const closeRef = React.useRef<HTMLButtonElement | null>(null)
  const panelRef = React.useRef<HTMLDivElement | null>(null)

  // --- open on #book click ---
  React.useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return
      if (/\/(?:book)\/?$/.test(window.location.pathname)) return
      const target = event.target as Element | null
      const anchor = target?.closest?.('a[href$="#book"]')
      if (!anchor) return
      event.preventDefault()
      triggerRef.current = anchor as HTMLElement
      setOpen(true)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  // --- body scroll lock while open ---
  React.useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  // --- focus + Escape handling ---
  React.useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  // --- restore focus to the trigger on close ---
  const wasOpen = React.useRef(false)
  React.useEffect(() => {
    if (open) {
      wasOpen.current = true
      return
    }
    if (wasOpen.current) {
      triggerRef.current?.focus?.()
      wasOpen.current = false
    }
  }, [open])

  // --- close when clicking the backdrop (not the panel) ---
  function onBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-dialog-title"
      onClick={onBackdropClick}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <h1 id="book-call-dialog-title" className="sr-only">
        {t("title")}
      </h1>
      <div
        ref={panelRef}
        className="relative mt-[4vh] flex h-[calc(100dvh-8vh)] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-border sm:mt-[6vh] sm:h-[calc(100dvh-12vh)] sm:rounded-3xl"
      >
        {/* Slim top bar — only the close control */}
        <div className="flex h-12 shrink-0 items-center justify-end border-b border-border/60 px-4">
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t("close")}
            className="flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <XIcon className="size-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
        {/* Cal fills the rest of the panel */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white">
          <BookCallLazy namespace="booking-modal" />
        </div>
      </div>
    </div>
  )
}
