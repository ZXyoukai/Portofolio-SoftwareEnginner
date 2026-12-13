import { cn } from "@/app/lib/utils";

export interface PageHeadProps {
  children: React.ReactNode;
  /** `main` when the page has nothing below it. */
  as?: "header" | "main";
  className?: string;
}

/** Shared editorial header, under the fixed navigation. */
export default function PageHead({ children, as: Tag = "header", className }: Readonly<PageHeadProps>) {
  return (
    <Tag id={Tag === "main" ? "main-content" : undefined} className="border-b border-border">
      <div
        className={cn(
          "mx-auto w-full max-w-page px-5 pt-[calc(var(--bar)+2rem)] pb-14 lg:px-8 lg:pt-[calc(var(--bar)+4rem)] lg:pb-[4.5rem]",
          className,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
