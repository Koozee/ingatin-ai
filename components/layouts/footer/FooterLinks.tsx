import Link from "next/link";
import { TFooterLink } from "./types";

interface FooterLinksProps {
  heading: string;
  links: TFooterLink[];
}

export function FooterLinks({ heading, links }: FooterLinksProps) {
  return (
    <div>
      <p className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
        {heading}
      </p>
      <ul className="flex flex-col gap-3">
        {links.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-gray-500 text-sm hover:text-cyan-400 transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
