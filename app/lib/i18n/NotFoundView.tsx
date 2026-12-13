import Link from "next/link";
import PageHead from "@/app/components/ui/PageHead";
import Sona from "@/app/components/ui/Sona";

export interface NotFoundViewProps {
  codeLabel: string;
  title: string;
  body: string;
  ctaHome: string;
  ctaWork: string;
  ctaContact: string;
  homeHref: string;
  workHref: string;
  contactHref: string;
  alternateHref?: string;
  alternateLabel?: string;
}

const linkClass = "trace-link inline-flex min-h-11 items-center";

export default function NotFoundView({
  codeLabel,
  title,
  body,
  ctaHome,
  ctaWork,
  ctaContact,
  homeHref,
  workHref,
  contactHref,
  alternateHref,
  alternateLabel,
}: Readonly<NotFoundViewProps>) {
  return (
    <PageHead as="main">
      <Sona id="luanda" animated="load" className="h-auto w-40 text-signal" />
      <p className="mt-8 text-kicker text-signal">{codeLabel}</p>
      <h1 className="mt-3 break-words font-display text-title text-fg-base">{title}</h1>
      <p className="measure mt-6 text-lg text-fg-muted">{body}</p>
      <ul className="mt-8 flex flex-col gap-3">
        <li>
          <Link className={linkClass} href={homeHref}>
            {ctaHome}
          </Link>
        </li>
        <li>
          <Link className={linkClass} href={workHref}>
            {ctaWork}
          </Link>
        </li>
        <li>
          <Link className={linkClass} href={contactHref}>
            {ctaContact}
          </Link>
        </li>
        {alternateHref && alternateLabel ? (
          <li>
            <Link className={linkClass} href={alternateHref}>
              {alternateLabel}
            </Link>
          </li>
        ) : null}
      </ul>
    </PageHead>
  );
}
