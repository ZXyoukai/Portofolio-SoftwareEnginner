export type ContactField = "name" | "email" | "message";

export type ContactFormValues = Record<ContactField, string>;

export type ContactErrorKey =
  | "nameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "messageRequired";

export type ContactFormErrors = Partial<Record<ContactField, ContactErrorKey>>;

export interface MailCopy {
  mailSubject: string;
  name: string;
  email: string;
}

/** Field order — focus moves to the first invalid control. */
export const CONTACT_FIELDS: readonly ContactField[] = ["name", "email", "message"];

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

/** Pragmatic check: something@something.tld, no whitespace. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function contactFieldId(field: ContactField): string {
  return `contact-${field}`;
}

export function contactErrorId(field: ContactField): string {
  return `contact-${field}-error`;
}

export function contactSummaryId(): string {
  return "contact-error-summary";
}

/** Returns dictionary keys so the visible sentence follows the active locale. */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const email = values.email.trim();

  if (!values.name.trim()) errors.name = "nameRequired";
  if (!email) errors.email = "emailRequired";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "emailInvalid";
  if (!values.message.trim()) errors.message = "messageRequired";

  return errors;
}

function fillToken(template: string, token: string, value: string): string {
  return template.split(token).join(value);
}

/** `{nome}` on the PT template, `{name}` on the EN template. */
export function subjectFromTemplate(template: string, name: string): string {
  return fillToken(fillToken(template, "{nome}", name), "{name}", name);
}

export function buildMailtoHref(to: string, values: ContactFormValues, copy: MailCopy): string {
  const name = values.name.trim();
  const subject = encodeURIComponent(subjectFromTemplate(copy.mailSubject, name));
  const body = encodeURIComponent(
    `${copy.name}: ${name}\n${copy.email}: ${values.email.trim()}\n\n${values.message.trim()}`,
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

/** True when the browser accepted the mailto navigation. */
export function openMailto(href: string): boolean {
  if (typeof window === "undefined") return false;
  if (!href.startsWith("mailto:")) return false;
  try {
    window.location.assign(href);
    return true;
  } catch {
    return false;
  }
}
