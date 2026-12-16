import type {
    ISectionHeaderProps,
    SectionHeaderSize,
    SectionHeaderTone,
} from "./types";

const toneClasses: Record<
    SectionHeaderTone,
    { eyebrow: string; title: string; description: string }
> = {
    light: {
        eyebrow: "text-[#1F6F4A]",
        title: "text-[#1B2A22]",
        description: "text-[#536057]",
    },
    dark: {
        eyebrow: "text-[#FFFDF8]",
        title: "text-[#FFFDF8]",
        description: "text-[#FFFDF8]/90",
    },
};

const titleSizeClasses: Record<SectionHeaderSize, string> = {
    default: "text-[36px] leading-[1.15] md:text-[42px] lg:text-[48px]",
    display:
        "text-[40px] leading-[1.15] md:text-[48px] lg:text-[56px] lg:leading-[1.1]",
};

/** Editorial section header with eyebrow, Fraunces serif title, and optional description/slot. */
export function SectionHeader({
    eyebrow,
    title,
    description,
    tone = "light",
    size = "default",
    className = "",
    titleClassName = "",
    descriptionClassName = "",
    dataAnim,
    children,
}: ISectionHeaderProps) {
    const colors = toneClasses[tone];

    return (
        <div
            data-anim={dataAnim}
            className={`flex flex-col ${className}`.trim()}
        >
            <p
                className={`text-[11px] font-bold uppercase tracking-[0.12em] md:text-xs ${colors.eyebrow}`}
            >
                {eyebrow}
            </p>

            <h2
                className={`mt-5 font-serif font-normal tracking-[-0.02em] ${titleSizeClasses[size]} ${colors.title} ${titleClassName}`.trim()}
            >
                {title}
            </h2>

            {description && (
                <p
                    className={`mt-5 text-base leading-[1.55] lg:text-[17px] ${colors.description} ${descriptionClassName}`.trim()}
                >
                    {description}
                </p>
            )}

            {children}
        </div>
    );
}
