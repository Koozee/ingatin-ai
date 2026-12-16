import { ISimpleChatProps } from "./types";

export function SimpleChat({
    message,
    time,
    sender = "Terkirim",
    variant = "default",
}: ISimpleChatProps) {
    if (variant === "step") {
        return (
            <div className="flex h-full w-full flex-col justify-between rounded-[14px] bg-[#E8EDE2] px-5 py-5">
                <p className="text-[15px] leading-[1.55] text-[#1B2A22]">{message}</p>
                <p className="mt-3.5 font-mono text-xs tracking-[0.01em] text-[#536057]">
                    {time} · {sender}
                </p>
            </div>
        );
    }

    return (
        <div className="bg-[#E8EDE2] px-4 py-3 rounded-xl rounded-tr-none max-w-[85%] self-end">
            <p className="text-sm text-gray-800 leading-relaxed">{message}</p>
            <p className="text-[11px] text-gray-500 text-right mt-1">{time} · {sender}</p>
        </div>
    );
}
