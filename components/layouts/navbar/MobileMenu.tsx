import Link from "next/link";
import { TNavLink } from "./types";
import { NavLinks } from "./NavLinks";

interface MobileMenuProps {
  mobileOpen: boolean;
  handleMobileOpen: () => void;
  navLinks: TNavLink[];
}

export function MobileMenu({
  mobileOpen,
  handleMobileOpen,
  navLinks,
}: MobileMenuProps) {
  if (!mobileOpen) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="absolute top-full right-0 left-0 w-full border-b border-[#E3DCCB] bg-[#F6F1E7] px-6 py-5 shadow-sm md:hidden"
    >
      <div className="mx-auto flex w-full max-w-md flex-col">
        <NavLinks
          navLinks={navLinks}
          isMobile={true}
          onItemClick={handleMobileOpen}
        />
        <div className="mt-4 border-t border-[#E3DCCB] pt-4">
          <Link
            href="/register"
            onClick={handleMobileOpen}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-[#D9622B] px-5 text-center text-sm font-bold text-[#1B2A22] transition-colors hover:bg-[#C85622]"
          >
            Mulai di WhatsApp
          </Link>
        </div>
      </div>
    </nav>
  );
}
