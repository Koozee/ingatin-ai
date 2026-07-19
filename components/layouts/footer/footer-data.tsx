import { TFooterLink, TFooterSocialLink } from "./types";
import { BsInstagram, BsLinkedin } from "react-icons/bs";

export const socialLinks: TFooterSocialLink[] = [
  { label: "Instagram", href: "#", icon: <BsInstagram size={24} /> },
  { label: "LinkedIn", href: "#", icon: <BsLinkedin size={24} /> },
];

export const supportLinks: TFooterLink[] = [
  { label: "Pusat Bantuan", href: "#" },
  { label: "Kebijakan Privasi", href: "#" },
  { label: "Syarat & Ketentuan", href: "#" },
  { label: "Hubungi Kami", href: "#" },
];
