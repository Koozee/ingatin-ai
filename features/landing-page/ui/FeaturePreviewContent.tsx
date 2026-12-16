import type { FeaturePreview } from "./types";

/** Renders the interactive/visual preview widget inside a feature bento card. */
export function FeaturePreviewContent({ preview }: { preview: FeaturePreview }) {
    switch (preview.type) {
        case "categories":
            return (
                <div>
                    <div className="flex flex-col gap-2">
                        {preview.tags.map((tag) => (
                            <span
                                key={tag}
                                className="w-[126px] rounded-md bg-[#E8EDE2] px-3 py-1.5 text-xs font-medium text-[#1F6F4A]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E3DCCB] pt-4">
                        <span className="text-sm text-[#1B2A22]">
                            {preview.itemTitle}
                        </span>
                        <span className="text-xs font-medium text-[#1F6F4A]">
                            {preview.itemCategory}
                        </span>
                    </div>
                </div>
            );

        case "recurring":
            return (
                <div className="rounded-[14px] bg-[#FFFDF8] px-5 py-5">
                    <p className="text-sm leading-[1.55] text-[#1B2A22]">
                        {preview.quote}
                    </p>
                    <div className="my-4 border-t border-[#E3DCCB]" />
                    <p className="font-mono text-xs text-[#1F6F4A]">
                        {preview.schedule}
                    </p>
                </div>
            );

        case "overview":
            return (
                <div className="rounded-[14px] border border-[#E3DCCB] bg-[#F6F1E7] px-5 py-4">
                    <p className="text-[13px] font-semibold text-[#1B2A22]">
                        {preview.heading}
                    </p>
                    <div className="my-3 border-t border-[#E3DCCB]" />
                    <div className="flex items-center justify-between font-mono text-xs text-[#1F6F4A]">
                        <span>{preview.primaryRow.title}</span>
                        <span aria-hidden="true">·</span>
                        <span>{preview.primaryRow.time}</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-3 text-xs text-[#536057]">
                        <span>{preview.secondaryRow.title}</span>
                        <span aria-hidden="true">·</span>
                        <span>{preview.secondaryRow.category}</span>
                    </div>
                </div>
            );

        case "snooze":
            return (
                <div>
                    <div className="w-full rounded-[12px] bg-[#FFFDF8] px-4 py-3.5">
                        <p className="font-serif text-[15px] italic text-[#1F6F4A]">
                            {preview.replyPrompt}
                        </p>
                    </div>
                    <p className="mt-3 text-xs text-[#1F6F4A]">
                        {preview.confirmation}
                    </p>
                </div>
            );

        case "voice":
            return (
                <div className="rounded-[14px] bg-[#F6F1E7] px-5 py-4">
                    <p className="font-mono text-xs text-[#1F6F4A]">
                        {preview.label} · {preview.duration}
                    </p>
                    <p className="mt-3 text-sm leading-[1.55] text-[#536057]">
                        {preview.transcript}
                    </p>
                </div>
            );
    }
}
