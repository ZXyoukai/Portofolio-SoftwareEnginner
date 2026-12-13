import { projectPath } from "@/app/lib/i18n/hrefs";
import type { CaseStudy, SkillGroupData } from "@/app/types/content";
import type { Locale } from "@/app/types/locale";

export interface SkillEvidence {
  skill: string;
  href: string | null;
  studyTitle: string | null;
}

const LINKED_GROUPS = new Set<SkillGroupData["id"]>(["work", "curriculum"]);
const PREFERRED_STUDY: Readonly<Record<string, string | undefined>> = {
  TypeScript: "kenda-app",
};

/**
 * The preferred study, or the first archive study whose stack contains the skill.
 * Declared and site skills stay plain: the group note is the evidence level.
 */
export function skillEvidence(
  skill: string,
  groupId: SkillGroupData["id"],
  studies: readonly CaseStudy[],
  lang: Locale,
): SkillEvidence {
  if (!LINKED_GROUPS.has(groupId)) {
    return { skill, href: null, studyTitle: null };
  }

  const preferredId = PREFERRED_STUDY[skill];
  const match =
    studies.find((study) => study.id === preferredId && study.stack.includes(skill)) ??
    studies.find((study) => study.stack.includes(skill));
  if (!match) {
    return { skill, href: null, studyTitle: null };
  }

  return { skill, href: projectPath(lang, match.id), studyTitle: match.title[lang] };
}

export function evidenceForGroup(
  group: SkillGroupData,
  studies: readonly CaseStudy[],
  lang: Locale,
): readonly SkillEvidence[] {
  return group.skills.map((skill) => skillEvidence(skill, group.id, studies, lang));
}

export interface SkillCluster {
  id: string;
  title: string | null;
  href: string | null;
  chips: readonly SkillEvidence[];
}

interface MutableCluster {
  id: string;
  title: string;
  href: string;
  chips: SkillEvidence[];
}

function slugFromHref(href: string): string {
  const slug = href.split("/").pop();
  return slug && slug.length > 0 ? slug : "case";
}

/**
 * Groups linked skills under the case they open, in first-seen order.
 * Skills with no public case stay in one trailing cluster, still in source order.
 */
export function clusterEvidence(chips: readonly SkillEvidence[]): readonly SkillCluster[] {
  const linked: MutableCluster[] = [];
  const plain: SkillEvidence[] = [];

  for (const chip of chips) {
    if (chip.href === null || chip.studyTitle === null) {
      plain.push(chip);
      continue;
    }
    const href = chip.href;
    const title = chip.studyTitle;
    const existing = linked.find((item) => item.href === href);
    if (existing) {
      existing.chips.push(chip);
      continue;
    }
    linked.push({
      id: slugFromHref(href),
      title,
      href,
      chips: [chip],
    });
  }

  const clusters: SkillCluster[] = linked.map((item) => ({
    id: item.id,
    title: item.title,
    href: item.href,
    chips: item.chips,
  }));

  if (plain.length > 0) {
    clusters.push({ id: "plain", title: null, href: null, chips: plain });
  }

  return clusters;
}
