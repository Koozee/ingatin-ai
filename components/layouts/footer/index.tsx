import { FooterBottom } from "./FooterBottom";
import { FooterBrand } from "./FooterBrand";
import { footerLinks } from "./footer-data";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F6F1E7] px-6 pt-12 pb-8 md:px-10 md:pt-16 md:pb-10 lg:px-12 lg:pt-20 lg:pb-12">
      <div className="mx-auto flex w-full max-w-md flex-col md:max-w-3xl lg:max-w-6xl">
        <FooterBrand />
        <FooterBottom links={footerLinks} />
      </div>
    </footer>
  );
}
