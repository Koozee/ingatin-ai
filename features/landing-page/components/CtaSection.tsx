import { ButtonCTA, SectionHeader, SectionWrapper } from "../ui";

export function CtaSection() {
    return (
        <SectionWrapper
            id="cta"
            bg="forest"
            containerClassName="grid grid-cols-1 lg:grid-cols-12 lg:items-end lg:gap-12 xl:gap-16"
        >
            <SectionHeader
                dataAnim="cta-left"
                tone="dark"
                size="display"
                className="lg:col-span-7"
                eyebrow="KURANGI YANG MESTI DIINGAT"
                title={
                    <>
                        Kepalamu buat{" "}
                        <br className="md:hidden" />
                        ide.
                        <br />
                        Bukan buat{" "}
                        <br className="md:hidden" />
                        nyimpen semua.
                    </>
                }
            />

            <div
                data-anim="cta-right"
                className="mt-6 flex flex-col lg:col-span-5 lg:mt-0 lg:pb-1"
            >
                <p className="text-base leading-[1.55] text-[#FFFDF8]/90 lg:text-[17px]">
                    Kirim satu pesan dulu. Biar yang kecil-kecil nggak kelewat lagi.
                </p>

                <div className="mt-8 w-full md:max-w-sm lg:max-w-none">
                    <ButtonCTA
                        href="/register"
                        label="Mulai di WhatsApp"
                        variant="accent"
                    />
                </div>

                <p className="mt-4 text-[13px] leading-[1.5] text-[#FFFDF8]/85 lg:text-sm">
                    Mulai dari chat yang biasa kamu kirim.
                </p>
            </div>
        </SectionWrapper>
    );
}
