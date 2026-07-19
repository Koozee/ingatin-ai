"use client";
import Image from "next/image";
import Link from "next/link";
import { BsList, BsX } from "react-icons/bs";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { navLink } from "./nav-data";
import { useState } from "react";
import { ButtonNav } from "@/components/ui/ButtonNav";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleMobileOpen = () => {
    setMobileOpen(!mobileOpen);
  };
  return (
    <header className="px-10 py-3 border-b-2 border-gray-700 bg-gray-900 sticky top-0 z-50">
      <div className="w-full container mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          <Image
            src="/img/logo.webp"
            alt="Logo"
            width={150}
            height={150}
            loading="eager"
            priority={true}
          />
        </Link>

        {/* Desktop Navigation & Actions */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks navLinks={navLink} isMobile={false} />
          <ButtonNav href="/login" label="Masuk" variant="primary" />
        </div>

        {/* Hamburger Menu Button (Mobile) */}
        <button
          onClick={handleMobileOpen}
          className="cursor-pointer md:hidden p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileOpen ? (
            <BsX className="text-2xl" color="#ffffff" />
          ) : (
            <BsList className="text-2xl" color="#ffffff" />
          )}
        </button>
      </div>

      {/* Mobile Drawer/Menu */}
      <MobileMenu
        mobileOpen={mobileOpen}
        handleMobileOpen={handleMobileOpen}
        navLinks={navLink}
      />
    </header>
  );
}
