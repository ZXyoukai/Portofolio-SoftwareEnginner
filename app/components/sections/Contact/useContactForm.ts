"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { EMAIL } from "@/app/lib/constants";
import {
  CONTACT_FIELDS,
  EMPTY_CONTACT_FORM,
  buildMailtoHref,
  contactFieldId,
  openMailto,
  validateContactForm,
  type ContactField,
  type ContactFormErrors,
  type ContactFormValues,
  type MailCopy,
} from "@/app/components/sections/Contact/validation";

export type ContactStatus = "idle" | "sent" | "failed";

function isContactField(name: string): name is ContactField {
  return CONTACT_FIELDS.some((field) => field === name);
}

export function useContactForm(copy: MailCopy) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<ContactStatus>("idle");
  const focusField = useRef<ContactField | null>(null);

  useEffect(() => {
    const field = focusField.current;
    if (!field) return;
    focusField.current = null;
    document.getElementById(contactFieldId(field))?.focus();
  }, [errors]);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    if (!isContactField(name)) return;
    const next = { ...values, [name]: value };
    setValues(next);
    setStatus("idle");
    if (submitted) setErrors(validateContactForm(next));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstInvalid = CONTACT_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField.current = firstInvalid;
      setStatus("idle");
      return;
    }

    const href = buildMailtoHref(EMAIL, values, copy);
    setStatus(openMailto(href) ? "sent" : "failed");
  }

  return { values, errors, status, handleChange, handleSubmit };
}
