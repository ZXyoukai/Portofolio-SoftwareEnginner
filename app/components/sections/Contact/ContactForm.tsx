"use client";

import FormField from "@/app/components/sections/Contact/FormField";
import { useContactForm } from "@/app/components/sections/Contact/useContactForm";
import {
  CONTACT_FIELDS,
  contactSummaryId,
  type ContactField,
} from "@/app/components/sections/Contact/validation";
import Button from "@/app/components/ui/Button";
import { EMAIL } from "@/app/lib/constants";
import type { Dictionary } from "@/app/types/dictionary";

interface ContactFormProps {
  contact: Dictionary["contact"];
}

const FORM_LABEL_ID = "contact-form-label";

export default function ContactForm({ contact }: Readonly<ContactFormProps>) {
  const form = contact.form;
  const { values, errors, status, handleChange, handleSubmit } = useContactForm({
    mailSubject: form.mailSubject,
    name: form.name,
    email: form.email,
  });

  const summaryItems = CONTACT_FIELDS.flatMap((field) => {
    const key = errors[field];
    if (!key) return [];
    return [{ field, message: form.errors[key] }];
  });

  function fieldError(field: ContactField): string | undefined {
    const item = summaryItems.find((entry) => entry.field === field);
    return item?.message;
  }

  return (
    <form
      // Without scripts the browser opens the mail app and never puts the fields in the URL.
      action={`mailto:${EMAIL}`}
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={FORM_LABEL_ID}
      className="flex min-w-0 flex-col gap-6"
    >
      <h3 id={FORM_LABEL_ID} className="font-display text-heading text-fg-base">
        {form.ariaLabel}
      </h3>

      {summaryItems.length > 0 ? (
        <div
          id={contactSummaryId()}
          role="alert"
          className="flex flex-col gap-2 border-b-2 border-signal pb-4"
        >
          <p className="text-sm font-medium text-signal">{form.summary}</p>
          <ul className="flex flex-col gap-1">
            {summaryItems.map((item) => (
              <li key={item.field} className="text-sm text-signal">
                {item.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FormField
          field="name"
          label={form.name}
          placeholder={form.namePlaceholder}
          value={values.name}
          error={fieldError("name")}
          onChange={handleChange}
          autoComplete="name"
        />
        <FormField
          field="email"
          type="email"
          label={form.email}
          placeholder={form.emailPlaceholder}
          value={values.email}
          error={fieldError("email")}
          onChange={handleChange}
          autoComplete="email"
        />
      </div>

      <FormField
        field="message"
        label={form.message}
        placeholder={form.messagePlaceholder}
        value={values.message}
        error={fieldError("message")}
        onChange={handleChange}
        multiline
      />

      <Button type="submit" size="lg" className="w-full sm:w-fit">
        {form.submit}
      </Button>

      <div role="status" aria-live="polite" className="break-words">
        {status === "sent" ? (
          <div className="flex flex-col gap-1 rounded-md bg-bg-press p-4">
            <p className="text-sm font-medium text-fg-base">{form.success}</p>
            <p className="text-sm text-fg-muted">{form.successHint}</p>
          </div>
        ) : null}
        {status === "failed" ? <p className="text-sm text-signal">{form.mailtoFailed}</p> : null}
      </div>
    </form>
  );
}
