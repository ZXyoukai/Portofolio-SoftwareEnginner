import ContactForm from "@/app/components/sections/Contact/ContactForm";
import ContactInfo from "@/app/components/sections/Contact/ContactInfo";
import { contactLabels } from "@/app/components/sections/Contact/contactLabels";
import Sona from "@/app/components/ui/Sona";
import type { ContactProps } from "@/app/types/sections";

export default function Contact({ lang, contact, common }: Readonly<ContactProps>) {
  const labels = contactLabels(lang);

  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-x-clip border-t border-border bg-bg-card">
      <div className="mx-auto w-full max-w-page px-5 py-16 lg:px-8 lg:py-[5.25rem]">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-16">
          <div className="min-w-0">
            <h2 id="contact-title" className="max-w-[14em] font-display text-project text-balance">
              {contact.headline}
            </h2>
            <p className="measure mt-5 text-lg text-pretty text-fg-muted">{contact.subtitle}</p>
            <p className="measure mt-3 text-pretty">{labels.availability}</p>
          </div>
          <Sona id="luanda" className="h-auto w-52 shrink-0 text-signal md:w-64 lg:w-80" />
        </div>
        <div className="mt-12 grid min-w-0 items-start gap-12 border-t border-border pt-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <ContactInfo contact={contact} common={common} labels={labels} />
          <div className="min-w-0">
            <ContactForm contact={contact} />
            <p className="mt-6 text-sm text-pretty text-fg-muted">{contact.direct}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
