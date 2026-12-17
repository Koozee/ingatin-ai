"use client";

import Link from "next/link";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { navLink } from "./nav-data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileOpen = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E3DCCB] bg-[#F6F1E7]/95 px-6 backdrop-blur-sm md:px-10 lg:px-12">
      <div className="mx-auto flex h-[74px] w-full max-w-md items-center justify-between md:max-w-3xl lg:max-w-6xl">
        <Link
          href="/"
          className="font-serif text-[26px] font-normal leading-none tracking-[-0.02em] text-[#1B2A22]"
        >
          Ingatin.ai
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          <NavLinks navLinks={navLink} isMobile={false} />
          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-xl bg-[#D9622B] px-4 py-2 text-sm font-bold text-[#1B2A22] transition-colors hover:bg-[#C85622]"
          >
            Mulai di WhatsApp
          </Link>
        </div>

        <button
          type="button"
          onClick={handleMobileOpen}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B2A22] transition-opacity hover:opacity-75 md:hidden"
        >
          <span>{mobileOpen ? "Tutup" : "Menu"}</span>
          {mobileOpen ? (
            <svg
              width="13"
              height="13"
              viewBox="0 0 13 13"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2L11 11M11 2L2 11"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="13"
              height="11"
              viewBox="0 0 13 11"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1.5H12M1 5.5H12M1 9.5H12"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      <MobileMenu
        mobileOpen={mobileOpen}
        handleMobileOpen={handleMobileOpen}
        navLinks={navLink}
      />
    </header>
  );
}
