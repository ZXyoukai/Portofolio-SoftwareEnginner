import Link from "next/link";
import Badge from "@/app/components/ui/Badge";
import type { SkillEvidence } from "@/app/components/sections/Skills/skillEvidence";

interface SkillChipProps {
  evidence: SkillEvidence;
}

/** An underlined skill leads to the project that proves it. */
export default function SkillChip({ evidence }: Readonly<SkillChipProps>) {
  if (!evidence.href) return <Badge className="min-h-11">{evidence.skill}</Badge>;

  return (
    <Link
      href={evidence.href}
      prefetch={false}
      className="group inline-flex max-w-full rounded-full"
    >
      <Badge className="min-h-11 border-border-strong underline decoration-signal decoration-1 underline-offset-4 transition-colors duration-color ease-standard group-hover:border-signal group-hover:text-signal">
        {evidence.skill}
        {evidence.studyTitle ? <span className="sr-only">, {evidence.studyTitle}</span> : null}
      </Badge>
    </Link>
  );
}
