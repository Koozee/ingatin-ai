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
          ? "flex flex-col gap-4 text-center"
          : "flex items-center gap-8"
      }
    >
      {navLinks.map((item) => (
        <li
          key={item.id}
          className={isMobile ? "pb-3" : ""}
          onClick={onItemClick}
        >
          <Link
            href={item.path}
            className={
              isMobile
                ? "text-xl font-semibold text-gray-200 hover:text-amber-600 transition-colors"
                : "text-base font-medium text-gray-200 hover:text-amber-400 transition-colors"
            }
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
