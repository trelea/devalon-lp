"use client";

import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Building,
  Building2,
  Hammer,
  Heart,
  Home,
  Sparkles,
  Sun,
  TrendingUp,
  Truck,
  Wind,
  type LucideIcon,
} from "lucide-react";

import { AuroraText } from "@/components/ui/aurora-text";
import { useTranslations } from "next-intl";
import { LayoutGrid, type LayoutGridCard } from "@/components/ui/layout-grid";

const AURORA_COLORS = ["#3B4354", "#4e6cb8", "#7196E0", "#5b7fd4"];

export type ProjectWithSrc = {
  num: string;
  slug: string;
  client: string;
  name: string;
  href?: string;
  body: string;
  challenge?: string;
  solution?: string;
  highlights?: string[];
  metrics?: { value: string; label: string }[];
  src: string;
  gallery?: string[];
  shotLabels?: string[];
};

const ICON_MAP: Record<string, LucideIcon> = {
  "2marketing": Sparkles,
  wynne: Home,
  megawind: Sun,
  dialogimobil: Building2,
  premierinvest: Building,
  dialoginvest: TrendingUp,
  etatruck: Truck,
  redcore: Hammer,
  palazzo: Heart,
  ventprime: Wind,
  "ventprime-ai-consultant": Bot,
};

// Homepage bento cards are plain links to the server-rendered case study
// pages — no modal. Full text lives only on /work/[slug].
function toProjectLayoutCard(
  project: ProjectWithSrc,
  className: string | undefined,
  t: ReturnType<typeof useTranslations>,
): LayoutGridCard {
  const Icon = ICON_MAP[project.slug] ?? Briefcase;
  return {
    id: project.slug,
    className,
    thumbnail: project.src,
    alt: project.name,
    hrefInternal: `/work/${project.slug}`,
    content: null,
    overlay: (
      <>
        <Icon className="size-10 text-white sm:size-12" strokeWidth={2} />
        <p className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
          {project.name}
        </p>
        <p className="mt-1 text-xs font-medium tracking-wide text-white/70 uppercase">
          {project.client}
        </p>
        <p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white/85">
          {t("readCaseStudy")}
          <ArrowUpRight className="size-4" aria-hidden />
        </p>
      </>
    ),
  };
}

export function ProjectsGrid({ projects }: { projects: ProjectWithSrc[] }) {
  const t = useTranslations("Projects");
  // Featured projects get tall (≈square) cards on lg via row-span-2; the
  // works order is sequenced so dense 2-col packing fills every cell, with
  // etatruck as the full-width closing card. Spans are lg-only — mobile
  // stays a single-column stack in the same order.
  const featured = new Set([
    "ventprime-ai-consultant",
    "2marketing",
    "wynne",
    "palazzo",
  ]);
  const cards: LayoutGridCard[] = projects.map((p) =>
    toProjectLayoutCard(
      p,
      p.slug === "etatruck"
        ? "lg:col-span-2"
        : featured.has(p.slug)
          ? "lg:row-span-2"
          : undefined,
      t,
    ),
  );

  return (
    <section
      id="work"
      className="relative flex w-full max-w-full scroll-mt-[60px] flex-col items-center justify-center overflow-x-clip bg-background py-16 sm:py-20 md:scroll-mt-[72px]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 sm:gap-10 sm:px-5 xl:max-w-[88rem]">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-bold leading-[1.1] tracking-tight text-foreground text-balance sm:text-4xl">
          {t("titlePrefix")}{" "}
          <AuroraText colors={AURORA_COLORS} speed={1}>
            {t("titleHighlight")}
          </AuroraText>
        </h2>

        <div className="w-full">
          <LayoutGrid
            variant="split"
            enableExpand={false}
            mobileScrollTarget={false}
            cards={cards}
            className="lg:grid-flow-dense lg:auto-rows-[35dvh]"
          />
        </div>
      </div>
    </section>
  );
}
