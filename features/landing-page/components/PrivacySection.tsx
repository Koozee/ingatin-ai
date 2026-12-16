import Link from "next/link";
import { Fragment } from "react";
import { privacyPointsData } from "../features-data";
import { SectionHeader, SectionWrapper } from "../ui";

export function PrivacySection() {
    return (
        <SectionWrapper
            id="privacy"
            bg="sage"
            containerClassName="grid grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16"
        >
            <SectionHeader
                dataAnim="privacy-header"
                className="lg:col-span-5"
                eyebrow="04 / RUANG PRIBADIMU"
                title={
                    <>
                        Catatanmu tetap
                        <br />
                        urusanmu.
                    </>
                }
            >
                <p className="mt-6 font-serif text-[18px] font-normal italic leading-[1.35] text-[#1F6F4A] lg:text-[20px]">
                    Asisten yang membantu,
                    <br />
                    bukan ikut campur.
                </p>
            </SectionHeader>

            <div className="mt-9 flex flex-col lg:col-span-7 lg:mt-0 lg:pt-8">
                <div className="flex flex-col">
                    {privacyPointsData.map((point, index) => (
                        <Fragment key={point.id}>
                            {index > 0 && (
                                <hr
                                    data-anim="privacy-divider"
                                    className="my-7 border-0 border-t border-[#E3DCCB] lg:my-9"
                                />
                            )}
                            <div data-anim="privacy-item" className="flex flex-col">
                                <h3 className="font-serif text-[20px] font-normal leading-[1.3] text-[#1B2A22] lg:text-[24px]">
                                    {point.title}
                                </h3>
                                <p className="mt-5 text-base leading-[1.55] text-[#536057] lg:text-[17px]">
                                    {point.description}
                                </p>
                            </div>
                        </Fragment>
                    ))}
                </div>

                <div data-anim="privacy-item" className="mt-9 lg:mt-10">
                    <Link
                        href="#"
                        className="inline-flex items-center gap-1 border-b border-[#1F6F4A] pb-0.5 text-sm font-semibold text-[#1F6F4A] transition-opacity hover:opacity-80"
                    >
                        <span>Baca kebijakan privasi</span>
                        <span aria-hidden="true">↗</span>
                    </Link>
                </div>
            </div>
        </SectionWrapper>
    );
}
