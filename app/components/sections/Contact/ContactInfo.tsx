import CopyEmail from "@/app/components/sections/Contact/CopyEmail";
import type { ContactLabels } from "@/app/components/sections/Contact/contactLabels";
import Button from "@/app/components/ui/Button";
import { EMAIL, GITHUB_PROFILE_URL, LINKEDIN_URL, PHONES } from "@/app/lib/constants";
import type { Dictionary } from "@/app/types/dictionary";

interface ContactInfoProps {
  contact: Dictionary["contact"];
  common: Dictionary["common"];
  labels: ContactLabels;
}

export default function ContactInfo({
  contact,
  common,
  labels,
}: Readonly<ContactInfoProps>) {
  const profiles = [
    { href: GITHUB_PROFILE_URL, label: labels.github },
    { href: LINKEDIN_URL, label: labels.linkedin },
  ];
  const at = EMAIL.indexOf("@");
  const emailBefore = at < 0 ? EMAIL : EMAIL.slice(0, at + 1);
  const emailAfter = at < 0 ? "" : EMAIL.slice(at + 1);

  return (
    <div className="flex min-w-0 flex-col gap-9">
      <div>
        <h3 className="text-sm font-medium text-fg-muted">{contact.emailLabel}</h3>
        <a
          href={`mailto:${EMAIL}`}
          className="trace-link mt-1 block max-w-full py-2 font-display text-xl leading-snug lg:text-2xl"
        >
          {emailBefore}
          {emailAfter ? <wbr /> : null}
          {emailAfter}
        </a>
        <div className="mt-3">
          <CopyEmail label={labels.copyEmail} copiedLabel={labels.copied} />
        </div>
      </div>
      <div>
        <h3 id="contact-phone-label" className="text-sm font-medium text-fg-muted">
          {contact.phoneLabel}
        </h3>
        <ul aria-labelledby="contact-phone-label" className="mt-1 flex flex-col">
          {PHONES.map((phone) => (
            <li key={phone.tel}>
              <a
                href={`tel:${phone.tel}`}
                className="trace-link inline-flex min-h-11 items-center tabular-nums"
              >
                {phone.display}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p>{contact.location}</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <Button
                href={profile.href}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.label} (${common.opensInNewTab})`}
              >
                {profile.label}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
