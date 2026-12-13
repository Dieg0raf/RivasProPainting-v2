import Link from "next/link";
import { isActivePath, navItems } from "./utils";

export default function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main" className="ml-[38px] mr-auto hidden gap-8 lg:flex">
      {navItems.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`nav-link ${active ? "is-active" : ""}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
