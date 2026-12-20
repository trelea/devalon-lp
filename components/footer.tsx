import Image from "next/image"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import {
  Blocks,
  CalendarDays,
  CircleHelp,
  FolderGit2,
  Laptop,
  Mail,
  MessageSquareQuote,
  Phone,
  Users,
} from "lucide-react"
import { siFacebook, siInstagram, siX } from "simple-icons"

import { NeonHalfCircle } from "@/components/ui/neon-half-circle"
import { NavLink } from "@/components/nav-link"
import {
  devalonFacebook,
  devalonInstagram,
  devalonLinkedIn,
  devalonX,
  siteEmail,
  sitePhoneDisplay,
} from "@/lib/site"

// LinkedIn was removed from simple-icons; inline its official mark.
const linkedin = {
  title: "LinkedIn",
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
}

const sections = [
  { key: "services", href: "#services", icon: Blocks },
  { key: "recommendations", href: "#recommendations", icon: MessageSquareQuote },
  { key: "howWeWork", href: "#how-we-work", icon: Users },
  { key: "faq", href: "#faq", icon: CircleHelp },
  { key: "projects", href: "#work", icon: FolderGit2 },
] as const

// All profiles are live. `href: null` still renders an inert badge rather than
// a fake href="#" link, so a future placeholder can be added back safely.
const socials: { label: string; href: string | null; icon: { path: string } }[] = [
  { label: "Instagram", href: devalonInstagram, icon: siInstagram },
  { label: "Facebook", href: devalonFacebook, icon: siFacebook },
  { label: "X", href: devalonX, icon: siX },
  { label: "LinkedIn", href: devalonLinkedIn, icon: linkedin },
]

export default async function Footer({
  locale: localeProp,
}: {
  locale?: string;
}) {
  const locale = localeProp ?? (await getLocale());
  const t = await getTranslations({ locale, namespace: "Footer" });
  return (
    <footer className="dark relative isolate overflow-hidden border-t border-border bg-background bg-[linear-gradient(to_right,oklch(0.16_0.012_258),oklch(0.185_0.045_262))] text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_80%_0%,rgba(113,150,224,0.10),transparent)]"
      />
      <NeonHalfCircle />
      <div className="mx-auto w-full max-w-7xl px-6 pt-14 pb-8 sm:px-8 xl:max-w-[88rem]">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row">
          <div>
            <NavLink
              href="#top"
              className="inline-flex items-center"
              aria-label="Devalon home"
            >
              <Image
                src="/devalon-logos/light-txt.svg"
                alt="Devalon"
                width={220}
                height={66}
                className="h-14 w-auto sm:h-16"
              />
            </NavLink>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
              {t("tagline")}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {socials.map((social) =>
                social.href ? (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="size-4 fill-current"
                    >
                      <path d={social.icon.path} />
                    </svg>
                  </Link>
                ) : (
                  <span
                    key={social.label}
                    title={`${social.label} — ${t("comingSoon")}`}
                    aria-label={`${social.label} (${t("comingSoon")})`}
                    className="flex size-9 cursor-default items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground/50"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="size-4 fill-current"
                    >
                      <path d={social.icon.path} />
                    </svg>
                  </span>
                ),
              )}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-foreground">
              {t("explore")}
            </h4>
            <ul className="mt-3 space-y-2">
              {sections.map((section) => (
                <li key={section.href}>
                  <NavLink
                    href={section.href}
                    className="flex items-center gap-2.5 text-base text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <section.icon
                      className="size-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    {t(`links.${section.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-foreground">
              {t("getInTouch")}
            </h4>
            <a
              href="#book"
              className="mt-3 flex items-center gap-2.5 text-base text-muted-foreground transition-colors hover:text-foreground"
            >
              <CalendarDays className="size-4" strokeWidth={1.75} aria-hidden />
              {t("bookCall")}
            </a>
            <Link
              href={`mailto:${siteEmail}`}
              className="mt-3 flex items-center gap-2.5 text-base text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-4" strokeWidth={1.75} aria-hidden />
              {siteEmail}
            </Link>
            <Link
              href="tel:+37367500054"
              className="mt-2 flex items-center gap-2.5 text-base text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="size-4" strokeWidth={1.75} aria-hidden />
              {sitePhoneDisplay}
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-base text-muted-foreground sm:flex-row sm:items-center">
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
          <p className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5">
              {t("builtBy")}
              <Image
                src="/devalon-logos/light-txt.svg"
                alt="Devalon"
                width={150}
                height={45}
                className="h-7 w-auto"
              />
              <Laptop
                className="size-3.5 text-[oklch(0.55_0.11_262)]"
                strokeWidth={2.5}
                aria-hidden
              />
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
