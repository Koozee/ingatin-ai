import { BsArrowRight } from "react-icons/bs";
import { IButtonCTAProps } from "./types";

export function ButtonCTA({
    label = "Coba Sekarang",
    showArrow = true,
    className = "",
    ...props
}: IButtonCTAProps) {
    return (
        <button
            {...props}
            className={`group relative inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full font-semibold text-white tracking-wide transition-all duration-300 ease-out bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-teal-500/40 hover:scale-105 active:scale-95 border border-white/20 cursor-pointer ${className}`}
        >
            <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <span className="relative z-10 text-base">{label}</span>
            {showArrow && (
                <BsArrowRight className="relative z-10 text-lg transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            )}
        </button>
    );
}
