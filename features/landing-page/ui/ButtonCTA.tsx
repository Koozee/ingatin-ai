import { ICTANavProps } from "./types";
import Link from "next/link";

const variantClasses = {
    primary:
        "w-full h-max inline-block border py-3 px-4 text-center font-bold text-white bg-orange-500 rounded-2xl cursor-pointer transition-all duration-300 ease-in-out hover:bg-transparent hover:text-black",
    secondary:
        "w-full h-max inline-block py-3 px-4 text-center font-medium text-green-800 bg-transparent cursor-pointer transition-all duration-300 ease-in-out hover:text-green-900 hover:underline active:scale-[0.98]",
    accent:
        "flex h-[62px] w-full items-center justify-center rounded-xl bg-[#D9622B] px-5 text-center text-[17px] font-bold text-[#1B2A22] cursor-pointer transition-all duration-200 hover:bg-[#C85622] active:scale-[0.99]",
};

export function ButtonCTA({
    href = "#",
    label = "Cobain Dulu Yuk",
    variant = "primary",
    className = "",
}: ICTANavProps) {
    return (
        <Link
            href={href}
            className={`${variantClasses[variant]} ${className}`.trim()}
        >
            {label}
        </Link>
    );
}
