import RequestPanel from "@/app/components/sections/Request/RequestPanel";
import type { RequestProps } from "@/app/types/sections";

const TITLE_ID = "request-title";

export default function Request({ request }: Readonly<RequestProps>) {
  return (
    <section id="request" aria-labelledby={TITLE_ID} className="overflow-x-clip border-y border-border bg-bg-card">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:py-20 lg:px-8 lg:py-[6.25rem]">
        <RequestPanel request={request} titleId={TITLE_ID} />
      </div>
    </section>
  );
}
