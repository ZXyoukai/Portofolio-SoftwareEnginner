"use client";

import Button from "@/app/components/ui/Button";
import PageHead from "@/app/components/ui/PageHead";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
  unstable_retry: () => void;
}

export default function RouteError({ unstable_retry }: Readonly<RouteErrorProps>) {
  const { t } = useLanguage();
  return (
    <PageHead as="main">
      <h1 className="font-display text-title text-fg-base">{t.error.title}</h1>
      <p className="mt-6 measure text-lg text-fg-muted">{t.error.body}</p>
      <Button variant="primary" size="lg" className="mt-8" onClick={unstable_retry}>
        {t.error.retry}
      </Button>
    </PageHead>
  );
}
