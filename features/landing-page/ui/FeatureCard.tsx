import { Fragment } from "react";
import type { FeatureCardVariant, IFeatureCardProps } from "./types";

const variantStyles: Record<
    FeatureCardVariant,
    {
        container: string;
        eyebrow: string;
        title: string;
        description: string;
    }
> = {
    ivory: {
        container: "border border-[#E3DCCB] bg-[#FFFDF8]",
        eyebrow: "text-[#1F6F4A]",
        title: "text-[#1B2A22]",
        description: "text-[#536057]",
    },
    forest: {
        container: "bg-[#1F6F4A]",
        eyebrow: "text-[#C8DDD0]",
        title: "text-[#FFFDF8]",
        description: "text-[#D8E7DD]",
    },
    sage: {
        container: "bg-[#E8EDE2]",
        eyebrow: "text-[#1F6F4A]",
        title: "text-[#1B2A22]",
        description: "text-[#536057]",
    },
};

export function FeatureCard({
    eyebrow,
    titleLines,
    description,
    variant = "ivory",
    className = "",
    dataAnim,
    children,
}: IFeatureCardProps) {
    const styles = variantStyles[variant];

    return (
        <article
            data-anim={dataAnim}
            className={`flex h-full flex-col rounded-[20px] px-6 py-7 md:p-7 lg:p-8 ${styles.container} ${className}`.trim()}
        >
            <p className={`text-[11px] font-bold uppercase tracking-[0.12em] ${styles.eyebrow}`}>
                {eyebrow}
            </p>

            <h3
                className={`mt-4 font-serif text-[26px] font-normal leading-[1.2] tracking-[-0.015em] ${styles.title}`}
            >
                {titleLines.map((line, index) => (
                    <Fragment key={line}>
                        {index > 0 && <br />}
                        {line}
                    </Fragment>
                ))}
            </h3>

            <p className={`mt-3.5 text-[15px] leading-[1.55] ${styles.description}`}>
                {description}
            </p>

            {children && <div className="mt-auto pt-6">{children}</div>}
        </article>
    );
}
