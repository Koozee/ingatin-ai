import { TNavLink } from "./types";
import { NavLinks } from "./NavLinks";
import { ButtonNav } from "@/components/ui/ButtonNav";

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
    <nav className="absolute top-full left-0 right-0 md:hidden w-full bg-gray-900 p-6 border-t-2 border-b-2 border-gray-700 shadow-lg transition-all duration-300">
      <NavLinks
        navLinks={navLinks}
        isMobile={true}
        onItemClick={handleMobileOpen}
      />
      <div className="mt-6 pt-4 border-t border-gray-800 flex justify-center">
        <ButtonNav
          href="/login"
          label="Masuk"
          className="w-full text-center justify-center"
          onClick={handleMobileOpen}
        />
      </div>
    </nav>
  );
}
