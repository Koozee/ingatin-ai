import { BsArrowDown } from "react-icons/bs";
import { heroResultCards } from "../features-data";
import { ButtonCTA, Card, SectionWrapper, SimpleChat } from "../ui";

export function HeroSection() {
    return (
        <SectionWrapper
            id="hero"
            bg="cream"
            padding="hero"
            containerClassName="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16"
        >
            {/* Left Column: Copy & Actions */}
            <div className="flex flex-col gap-6 lg:col-span-6">
                <span
                    data-anim="hero-item"
                    className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-green-800"
                >
                    Satu Chat, Banyak Yang Beres
                </span>

                <h1
                    data-anim="hero-item"
                    className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-[52px] lg:leading-[1.1]"
                >
                    Catat seperti biasa.{" "}
                    <span className="text-green-800">Biar kami yang merapikan.</span>
                </h1>

                <p
                    data-anim="hero-item"
                    className="text-base leading-relaxed text-gray-600 md:max-w-xl lg:text-lg"
                >
                    Kirim pesan apa adanya ke WhatsApp. Ingatin.ai mengubahnya jadi catatan rapi dan pengingat tepat waktu.
                </p>

                <div
                    data-anim="hero-item"
                    className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
                >
                    <ButtonCTA variant="primary" href="/register" className="sm:w-auto sm:px-7" />
                    <ButtonCTA
                        label="Lihat Cara Kerjanya"
                        variant="secondary"
                        href="#how-it-works"
                        className="sm:w-auto sm:px-6"
                    />
                </div>
            </div>

            {/* Right Column: Chat Demo Card */}
            <div className="lg:col-span-6">
                <div
                    data-anim="hero-card"
                    className="flex flex-col gap-5 rounded-2xl border border-[#E3DCCB]/50 bg-white px-5 py-6 shadow-sm md:p-7 lg:p-8"
                >
                    <h2 className="text-lg font-bold text-green-800">Obrolanmu, Lebih Teratur</h2>
                    <hr className="border-[#E3DCCB]" />

                    <div data-anim="hero-chat" className="flex flex-col items-end">
                        <SimpleChat
                            message="ingetin besok jam 2 siang rapat sama klien, terus jgn lupa beli kopi."
                            time="09.41"
                        />
                    </div>

                    <div
                        data-anim="hero-arrow"
                        className="flex items-center gap-2 text-sm font-medium text-green-800"
                    >
                        <span data-anim="hero-arrow-icon" className="inline-flex">
                            <BsArrowDown className="text-base" />
                        </span>
                        <span>Dirapikan jadi dua catatan</span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {heroResultCards.map((card) => (
                            <Card key={card.title} {...card} dataAnim="hero-result" />
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
