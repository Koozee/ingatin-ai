import { featuresData } from "../features-data";
import {
    FeatureCard,
    FeaturePreviewContent,
    SectionHeader,
    SectionWrapper,
} from "../ui";

const bentoSpanById: Record<string, string> = {
    categories: "lg:col-span-3",
    recurring: "lg:col-span-3",
    overview: "lg:col-span-2",
    snooze: "lg:col-span-2",
    voice: "md:col-span-2 lg:col-span-2",
};

export function FeaturesSection() {
    return (
        <SectionWrapper
            id="features"
            bg="cream"
            containerClassName="flex flex-col"
        >
            <SectionHeader
                dataAnim="feat-header"
                eyebrow="03 / KECIL BANTUANNYA, LEGA RASANYA"
                title={
                    <>
                        Bukan cuma{" "}
                        <br className="md:hidden" />
                        menyimpan.
                        <br />
                        Ikut bantu{" "}
                        <br className="md:hidden" />
                        mengingat.
                    </>
                }
            />

            <div className="mt-9 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
                {featuresData.map((item) => (
                    <FeatureCard
                        key={item.id}
                        eyebrow={item.eyebrow}
                        titleLines={item.titleLines}
                        description={item.description}
                        variant={item.variant}
                        dataAnim="feat-card"
                        className={bentoSpanById[item.id] ?? ""}
                    >
                        <FeaturePreviewContent preview={item.preview} />
                    </FeatureCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
