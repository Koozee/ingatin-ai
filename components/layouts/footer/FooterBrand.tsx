import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "./footer-data";

export function FooterBrand() {
  return (
    <div className="flex flex-col gap-4">
      <Link href="/">
        <Image
          src="/img/logo.webp"
          alt="Ingatin AI Logo"
          width={120}
          height={40}
        />
      </Link>
      <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
        Asisten catatan cerdas berbasis AI yang terintegrasi langsung dengan
        WhatsApp-mu. Sederhana, personal, dan selalu siap.
      </p>
      {/* Social links */}
      <div className="flex gap-3 mt-2">
        {socialLinks.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            aria-label={s.label}
            className="w-9 h-9 rounded-full text-white bg-white/5 border border-white/10 flex items-center justify-center text-sm hover:bg-cyan-500/20 hover:border-cyan-500/40 transition-all duration-200"
          >
            {s.icon}
          </Link>
        ))}
      </div>
    </div>
  );
}
