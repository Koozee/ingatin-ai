import Link from "next/link";
import { TNavLink } from "./types";

interface NavLinksProps {
  navLinks: TNavLink[];
  isMobile?: boolean;
  onItemClick?: () => void;
}

export function NavLinks({
  navLinks,
  isMobile = false,
  onItemClick,
}: NavLinksProps) {
  return (
    <ul
      className={
        isMobile
          ? "flex flex-col divide-y divide-[#E3DCCB]"
          : "flex items-center gap-7 lg:gap-9"
      }
    >
      {navLinks.map((item) => (
        <li key={item.id}>
          <Link
            href={item.path}
            onClick={onItemClick}
            className={
              isMobile
                ? "block py-3.5 text-base font-medium text-[#1B2A22] transition-colors hover:text-[#1F6F4A]"
                : "text-sm font-medium text-[#536057] transition-colors hover:text-[#1B2A22]"
            }
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
