import type { CaseStudy } from "@/app/types/content";

function at(archive: readonly CaseStudy[], index: number): CaseStudy | undefined {
  if (index < 0 || index >= archive.length) return undefined;
  return archive[index];
}

/**
 * Featured studies point at the other two featured.
 * Everyone else points at the neighbours in archive order, without wrapping.
 */
export function relatedStudies(
  archive: readonly CaseStudy[],
  current: CaseStudy,
): readonly CaseStudy[] {
  if (current.visibility === "featured") {
    return archive.filter((study) => study.visibility === "featured" && study.id !== current.id);
  }

  const index = archive.findIndex((study) => study.id === current.id);
  const picked: CaseStudy[] = [];
  const next = at(archive, index + 1);
  const previous = at(archive, index - 1);
  if (next) picked.push(next);
  if (previous) picked.push(previous);
  if (picked.length < 2) {
    const further = at(archive, index + 2) ?? at(archive, index - 2);
    if (further && further.id !== current.id) picked.push(further);
  }
  return picked.slice(0, 2);
}
