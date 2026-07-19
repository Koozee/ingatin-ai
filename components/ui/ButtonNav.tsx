import Link from "next/link";
import { IButtonNavProps } from "./types";

export function ButtonNav({
  href,
  label,
  children,
  variant = "primary",
  className = "",
  onClick,
  ...props
}: IButtonNavProps) {
  const content = children || label || "Tombol";

  const baseStyles =
    "inline-flex items-center justify-center px-6 py-2.5 rounded-full font-medium text-sm tracking-wide transition-all duration-200 ease-out cursor-pointer focus:outline-none";

  const variantStyles = {
    primary:
      "text-white bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30 border border-cyan-400/20 hover:scale-[1.02] active:scale-[0.98]",
    secondary:
      "text-gray-200 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 hover:text-white",
    outline:
      "text-cyan-400 border border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300",
    ghost:
      "text-gray-300 hover:text-white hover:bg-white/5",
  };

  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses} {...props}>
      {content}
    </button>
  );
}