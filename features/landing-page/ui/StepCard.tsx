import { SimpleChat } from "./SimpleChat";
import { IStepCardProps } from "./types";

export function StepCard({
    stepNumber,
    title,
    message,
    time,
    sender,
    caption,
    dataAnim,
}: IStepCardProps) {
    return (
        <div
            data-anim={dataAnim}
            className="grid grid-cols-[36px_1fr] items-start gap-x-4 lg:flex lg:h-full lg:flex-col lg:gap-0"
        >
            <span className="font-serif text-[22px] font-normal leading-[1.25] text-[#1F6F4A] tabular-nums lg:text-[24px]">
                {stepNumber}
            </span>

            <div className="flex flex-col lg:mt-3 lg:flex-1">
                <h3 className="font-serif text-[22px] font-normal leading-[1.25] text-[#1B2A22] lg:text-[24px]">
                    {title}
                </h3>
                <div className="mt-3 lg:mt-4 lg:flex-1">
                    <SimpleChat
                        message={message}
                        time={time}
                        sender={sender}
                        variant="step"
                    />
                </div>
                <p className="mt-3 text-[13px] leading-[1.5] text-[#536057] lg:text-sm">
                    {caption}
                </p>
            </div>
        </div>
    );
}
