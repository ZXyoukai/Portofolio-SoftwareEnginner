import type { ChangeEvent } from "react";
import { cn } from "@/app/lib/utils";
import {
  contactErrorId,
  contactFieldId,
  type ContactField,
} from "@/app/components/sections/Contact/validation";

interface FormFieldProps {
  field: ContactField;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
}

export default function FormField({
  field,
  label,
  placeholder,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  multiline = false,
}: Readonly<FormFieldProps>) {
  const id = contactFieldId(field);
  const errorId = contactErrorId(field);
  const invalid = Boolean(error);
  const describedBy = invalid ? errorId : undefined;
  const controlClass = cn("field-line", multiline && "min-h-40 resize-y");

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-fg-base">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={field}
          required
          rows={5}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={controlClass}
        />
      ) : (
        <input
          id={id}
          name={field}
          type={type}
          required
          autoComplete={autoComplete}
          inputMode={type === "email" ? "email" : undefined}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={controlClass}
        />
      )}
      {invalid ? (
        <p id={errorId} className="text-sm text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}
