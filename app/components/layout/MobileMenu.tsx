import type { RefObject } from "react";
import NavLink from "@/app/components/layout/NavLink";
import type { NavItem } from "@/app/components/layout/navItems";

interface CvLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  id: string;
  label: string;
  items: readonly NavItem[];
  panelRef: RefObject<HTMLDivElement | null>;
  location: string;
  cv: CvLink | null;
  onNavigate: () => void;
}

export default function MobileMenu({
  id,
  label,
  items,
  panelRef,
  location,
  cv,
  onNavigate,
}: Readonly<MobileMenuProps>) {
  return (
    <div
      id={id}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="max-h-[min(24rem,calc(100svh-8rem))] overflow-y-auto border-t border-border bg-bg-base md:hidden"
    >
      <p className="px-5 pt-5 text-telemetry text-fg-muted">{location}</p>
      <ul className="flex flex-col px-2 py-3">
        {items.map((item) => (
          <li key={item.id}>
            <NavLink
              href={item.href}
              label={item.label}
              current={item.current}
              variant="mobile"
              onNavigate={onNavigate}
            />
          </li>
        ))}
      </ul>
      {cv ? (
        <a
          href={cv.href}
          download="cv.pdf"
          onClick={onNavigate}
          className="trace-link mx-5 mb-4 inline-flex min-h-11 items-center text-sm"
        >
          {cv.label}
        </a>
      ) : null}
    </div>
  );
}
