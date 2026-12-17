import Link from "next/link";
import type { ReactNode } from "react";
import type { AuthButtonVariant } from "../types";

interface AuthButtonProps {
    children: ReactNode;
    variant?: AuthButtonVariant;
    href?: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

const variantClasses: Record<AuthButtonVariant, string> = {
    terracotta:
        "flex h-[56px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#D9622B] px-5 text-center text-[17px] font-bold text-[#1B2A22] transition-all duration-200 hover:bg-[#C85622] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60",
    forest:
        "flex h-[54px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#1F6F4A] px-5 text-center text-[15px] font-semibold text-[#FFFDF8] transition-all duration-200 hover:bg-[#185A3B] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60",
};

/** Reusable CTA button for auth forms and verification actions. */
export function AuthButton({
    children,
    variant = "terracotta",
    href,
    type = "button",
    onClick,
    disabled = false,
    className = "",
}: AuthButtonProps) {
    const classes = `${variantClasses[variant]} ${className}`.trim();

    if (href) {
        if (href.startsWith("http")) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClick}
                    className={classes}
                >
                    {children}
                </a>
            );
        }

        return (
            <Link href={href} onClick={onClick} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={classes}
        >
            {children}
        </button>
    );
}
