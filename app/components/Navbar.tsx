"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);

  const navbarLinks = links.map((link) => {
    const isActive = pathName === link.href;
    return (
      <Link
        key={link.name}
        href={link.href}
        onClick={() => setOpen(false)}
        aria-current={isActive ? "page" : undefined}
        className={`block rounded-lg px-3 py-2 whitespace-nowrap ${
          isActive
            ? "text-[#ff8a00] font-bold"
            : "text-white hover:text-[#ff8a00]"
        }`}
      >
        {link.name}
      </Link>
    );
  });

  return (
    <nav className="royal fixed inset-x-0 top-0 z-50 rounded-b-2xl px-4 shadow-md md:mx-8 md:rounded-2xl md:px-8">
      <div className="flex h-16 items-center justify-between gap-3 md:h-20">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-2 text-white"
        >
          <div className="relative h-12 w-12 shrink-0 lg:h-16 lg:w-16">
            <Image
              fill
              src="/logo.png"
              alt="Inspired Hub logo"
              sizes="64px"
              className="object-contain"
            />
          </div>
          <span className="truncate text-lg font-bold md:text-xl">
            Inspired Hub
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">{navbarLinks}</div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="shrink-0 p-2 text-white md:hidden"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile links */}
      {open && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-1 border-t border-white/20 py-3 md:hidden"
        >
          {navbarLinks}
        </div>
      )}
    </nav>
  );
}
