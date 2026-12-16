import { stepsData } from "../features-data";
import { SectionHeader, SectionWrapper, StepCard } from "../ui";

export function HowItWorksSection() {
    return (
        <SectionWrapper
            id="how-it-works"
            bg="cream"
            containerClassName="flex flex-col"
        >
            <SectionHeader
                dataAnim="hiw-header"
                className="max-w-xl"
                eyebrow="02 / NGGAK PAKE RIBET"
                title={
                    <>
                        Cukup ngobrol.
                        <br />
                        Sisanya, biar kami.
                    </>
                }
                description="Nggak perlu belajar format baru. Ketik seperti lagi chat teman sendiri."
            />

            <div className="mt-10 grid grid-cols-1 gap-9 md:mt-12 lg:mt-14 lg:grid-cols-3 lg:gap-8">
                {stepsData.map((step) => (
                    <StepCard key={step.stepNumber} {...step} dataAnim="hiw-step" />
                ))}
            </div>
        </SectionWrapper>
    );
}
