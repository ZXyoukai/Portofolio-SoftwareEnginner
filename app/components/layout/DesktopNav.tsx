import NavLink from "@/app/components/layout/NavLink";
import type { NavItem } from "@/app/components/layout/navItems";

interface DesktopNavProps {
  items: readonly NavItem[];
}

export default function DesktopNav({ items }: Readonly<DesktopNavProps>) {
  return (
    <ul className="hidden shrink-0 items-center gap-x-5 md:flex lg:gap-x-[1.875rem]">
      {items.map((item) => (
        <li key={item.id}>
          <NavLink href={item.href} label={item.label} current={item.current} variant="desktop" />
        </li>
      ))}
    </ul>
  );
}
