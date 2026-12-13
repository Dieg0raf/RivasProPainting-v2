import Link from "next/link";
import { isActivePath, navItems, PHONE_DISPLAY, PHONE_HREF } from "./utils";

interface MobileMenuProps {
  pathname: string;
  onNavigate: () => void;
}

export default function MobileMenu({ pathname, onNavigate }: MobileMenuProps) {
  const items = [...navItems, { href: "/quote", label: "Request a quote" }];

  return (
    <div
      id="mobile-menu"
      className="fixed inset-x-0 bottom-0 top-[73px] overflow-y-auto bg-white px-[18px] pb-10 pt-[25px] lg:hidden"
    >
      <nav aria-label="Main">
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block border-b border-[#ccd3dc] py-[22px] text-[26px] font-semibold ${
                active ? "text-primary-red" : ""
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <p className="mb-[22px] mt-[14px] leading-normal">
        Based in the East Bay, serving the entire Bay Area
        <br />
        Mon–Fri, 8 am–5 pm
        <br />
        Se habla español
      </p>
      <a href={PHONE_HREF} className="font-bold">
        {PHONE_DISPLAY}
      </a>
    </div>
  );
}
