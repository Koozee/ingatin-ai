import { faqData } from "../features-data";
import { FaqAccordion, SectionHeader, SectionWrapper } from "../ui";

export function FaqSection() {
    return (
        <SectionWrapper
            id="faq"
            bg="cream"
            containerClassName="grid grid-cols-1 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16"
        >
            <SectionHeader
                dataAnim="faq-header"
                className="lg:col-span-5"
                eyebrow="05 / MASIH KEPINGIN TAHU?"
                title={
                    <>
                        Tanya dulu
                        <br />
                        juga boleh.
                    </>
                }
                description="Biar enak mulai, kenalan dulu sama cara Ingatin bekerja."
                descriptionClassName="max-w-[310px] lg:max-w-sm"
            />

            <div className="mt-9 lg:col-span-7 lg:mt-0">
                <FaqAccordion items={faqData} />
            </div>
        </SectionWrapper>
    );
}
