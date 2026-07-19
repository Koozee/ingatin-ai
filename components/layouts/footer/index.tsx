import { navLink } from "@/components/layouts/navbar/nav-data";
import { FooterBrand } from "@/components/layouts/footer/FooterBrand";
import { FooterLinks } from "@/components/layouts/footer/FooterLinks";
import { FooterBottom } from "@/components/layouts/footer/FooterBottom";
import { supportLinks } from "@/components/layouts/footer/footer-data";
import { TFooterLink } from "@/components/layouts/footer/types";

// Adapt navLink shape to TFooterLink for reuse in FooterLinks
const navFooterLinks: TFooterLink[] = navLink.map((item) => ({
  label: item.title,
  href: item.path,
}));

export default function Footer() {
  return (
    <footer className="bg-[#050810] border-t border-white/10 pt-16 pb-8 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <FooterBrand />
          <FooterLinks heading="Menu" links={navFooterLinks} />
          <FooterLinks heading="Dukungan" links={supportLinks} />
        </div>
        <FooterBottom />
      </div>
    </footer>
  );
}

