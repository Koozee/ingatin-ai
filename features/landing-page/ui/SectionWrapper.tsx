import type {
    ISectionWrapperProps,
    SectionBgVariant,
    SectionPaddingVariant,
} from "./types";

const bgClasses: Record<SectionBgVariant, string> = {
    cream: "bg-[#F6F1E7]",
    ivory: "bg-[#FFFDF8]",
    sage: "bg-[#E8EDE2]",
    forest: "bg-[#1F6F4A]",
};

const paddingClasses: Record<SectionPaddingVariant, string> = {
    default: "px-6 py-[60px] md:px-10 md:py-20 lg:px-12 lg:py-28",
    hero: "flex items-center px-6 py-12 md:px-10 md:py-20 lg:min-h-[calc(100vh-75px)] lg:px-12 lg:py-24",
};

/** Shared responsive section container enforcing unified landing-page grid and spacing. */
export function SectionWrapper({
    id,
    bg = "cream",
    padding = "default",
    className = "",
    containerClassName = "",
    children,
}: ISectionWrapperProps) {
    return (
        <section
            id={id}
            className={`relative w-full ${bgClasses[bg]} ${paddingClasses[padding]} ${className}`.trim()}
        >
            <div
                className={`mx-auto w-full max-w-md md:max-w-3xl lg:max-w-6xl ${containerClassName}`.trim()}
            >
                {children}
            </div>
        </section>
    );
}
