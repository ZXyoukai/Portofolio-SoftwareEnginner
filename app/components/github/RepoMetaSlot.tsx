import { Suspense } from "react";

import RepoMeta from "@/app/components/github/RepoMeta";
import { getRepoStats } from "@/app/lib/github/fetch";
import type { RepoMetaSlotProps } from "@/app/types/sections";

interface RepoMetaLoaderProps {
  githubUrl: string;
  lang: RepoMetaSlotProps["lang"];
  labels: RepoMetaSlotProps["labels"];
}

async function RepoMetaLoader({
  githubUrl,
  lang,
  labels,
}: Readonly<RepoMetaLoaderProps>) {
  const stats = await getRepoStats(githubUrl);
  if (!stats) return null;
  return <RepoMeta stats={stats} lang={lang} labels={labels} />;
}

/**
 * Streams language, update date and stars for one GitHub URL.
 * The fetch sits under Suspense, so the page shell is not held for the API.
 * No URL, or a failed read, renders nothing — never zero stars and never an error sentence.
 */
export default function RepoMetaSlot({
  githubUrl,
  lang,
  labels,
}: Readonly<RepoMetaSlotProps>) {
  if (!githubUrl) return null;

  return (
    <Suspense fallback={null}>
      <RepoMetaLoader githubUrl={githubUrl} lang={lang} labels={labels} />
    </Suspense>
  );
}
