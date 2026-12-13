"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";
import { PHONE_DISPLAY, PHONE_HREF } from "./utils";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the phone menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Escape closes the menu, and the page behind it stops scrolling.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e3e7ed] bg-white text-primary-blue">
      <div className="mx-auto flex h-[73px] max-w-[1480px] items-center justify-between gap-3 px-[18px] lg:h-[90px] lg:gap-[26px] lg:px-[42px]">
        <Link href="/" aria-label="Rivas Pro Painting Inc. home" className="shrink-0">
          <Image
            src="/images/portfolio/logo.jpg"
            alt="Rivas Pro Painting Inc."
            width={1000}
            height={779}
            priority
            className="h-auto w-[69px] lg:w-[82px]"
            sizes="82px"
          />
        </Link>

        <DesktopNav pathname={pathname} />

        <a
          href={PHONE_HREF}
          className="ml-auto font-bold tracking-[-0.35px] hover:underline hover:underline-offset-4 lg:ml-0"
        >
          {PHONE_DISPLAY}
        </a>

        <Link href="/quote" className="btn-quote hidden lg:inline-block">
          Get a free quote
        </Link>

        <button
          type="button"
          className="rounded px-2 py-2 font-semibold hover:underline hover:underline-offset-4 lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isMenuOpen && (
        <MobileMenu pathname={pathname} onNavigate={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
};

export default Header;
