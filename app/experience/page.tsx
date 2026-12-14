import ExperienceClient from "@/components/ExperienceClient";
import { getPortfolio } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Experience & Research" };

export default async function ExperiencePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const { experience, papers, openToWork } = getPortfolio();
  const { tab } = await searchParams;
  const rawTab = Array.isArray(tab) ? tab[0] : tab;
  const initialTab = rawTab === "papers" ? "papers" : "work";
  return (
    <ExperienceClient
      key={initialTab}
      experience={experience}
      papers={papers}
      openToWork={openToWork}
      initialTab={initialTab}
    />
  );
}
