"use client";

import { useState } from "react";
import type { IFaqAccordionProps } from "./types";

export function FaqAccordion({ items }: IFaqAccordionProps) {
    const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

    return (
        <div className="border-t border-[#E3DCCB]">
            {items.map((item) => {
                const isOpen = openId === item.id;

                return (
                    <div
                        key={item.id}
                        data-anim="faq-item"
                        className="border-b border-[#E3DCCB]"
                    >
                        <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : item.id)}
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${item.id}`}
                            className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
                        >
                            <span className="text-[17px] font-medium leading-[1.4] text-[#1B2A22] lg:text-[18px]">
                                {item.question}
                            </span>
                            <span
                                aria-hidden="true"
                                className="mr-1.5 flex h-5 w-5 shrink-0 items-center justify-center text-[#1F6F4A]"
                            >
                                <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 13 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1 6.5H12"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                    {!isOpen && (
                                        <path
                                            d="M6.5 1V12"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    )}
                                </svg>
                            </span>
                        </button>

                        <div
                            id={`faq-panel-${item.id}`}
                            role="region"
                            className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="pb-7 text-[15px] leading-[1.55] text-[#536057] lg:text-base">
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
