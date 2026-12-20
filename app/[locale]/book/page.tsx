import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import Navbar from "@/components/navbar";
import { BookCallLazy } from "@/components/book-call-lazy";
import { routing } from "@/i18n/routing";

// Canonical shareable booking page (Instagram/Facebook/LinkedIn bios point
// here; the proxy locale-redirects bare /book). Deliberately noindex — it
// duplicates the modal CTA and should not compete with the homepage in search.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Booking" });
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: true },
    alternates: {
      canonical: `/${locale}/book`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}/book`]),
      ),
    },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Booking" });

  return (
    <>
      <Navbar />
      <main className="w-full flex-1 pt-[72px]">
        <section id="book" className="mx-auto w-full max-w-[72rem] sm:px-6">
          <h1 className="sr-only">{t("title")}</h1>
          <div className="min-h-[calc(100dvh-72px)] overflow-y-auto bg-white">
            <BookCallLazy namespace="booking-page" />
          </div>
        </section>
      </main>
    </>
  );
}
