import Link from "next/link";
import type { TFooterLink } from "./types";

interface FooterBottomProps {
  links: TFooterLink[];
}

export function FooterBottom({ links }: FooterBottomProps) {
  return (
    <div className="mt-9 border-t border-[#E3DCCB] pt-9 md:mt-12 md:flex md:items-center md:justify-between md:pt-8">
      <p className="text-[13px] leading-[1.5] text-[#536057]">
        © 2026 Ingatin.ai. Satu per satu, jadi beres.
      </p>

      <nav
        aria-label="Footer navigation"
        className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 md:mt-0"
      >
        {links.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-[13px] font-normal text-[#1B2A22] transition-colors hover:text-[#1F6F4A]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
