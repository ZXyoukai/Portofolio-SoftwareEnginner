import GithubMark from "@/app/components/layout/GithubMark";
import LinkedinMark from "@/app/components/layout/LinkedinMark";
import { EMAIL, GITHUB_PROFILE_URL, LINKEDIN_URL, PHONES } from "@/app/lib/constants";

interface FooterSocialProps {
  title: string;
  emailLabel: string;
  phoneLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  newTab: string;
}

export default function FooterSocial({
  title,
  emailLabel,
  phoneLabel,
  linkedinLabel,
  githubLabel,
  newTab,
}: Readonly<FooterSocialProps>) {
  return (
    <div>
      <p className="font-medium text-fg-base">{title}</p>
      <ul className="mt-4 flex flex-col gap-4">
        <li>
          <p className="text-sm text-fg-muted">{emailLabel}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="trace-link mt-1 inline-flex min-h-11 items-center break-all"
          >
            {EMAIL}
          </a>
        </li>
        <li>
          <p className="text-sm text-fg-muted">{phoneLabel}</p>
          <ul className="mt-1">
            {PHONES.map((phone) => (
              <li key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  className="trace-link inline-flex min-h-11 items-center"
                >
                  {phone.display}
                </a>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-base transition-colors duration-color ease-standard hover:text-signal"
          >
            <LinkedinMark />
            {linkedinLabel}
            <span className="sr-only"> ({newTab})</span>
          </a>
        </li>
        <li>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-base transition-colors duration-color ease-standard hover:text-signal"
          >
            <GithubMark />
            {githubLabel}
            <span className="sr-only"> ({newTab})</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
