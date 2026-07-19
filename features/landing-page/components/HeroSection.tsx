import { ButtonCTA } from "@/components/ui/ButtonCTA";
import Image from "next/image";

export function HeroSection() {
    return (
        <article className="relative bg-gray-900 p-5 w-screen min-h-screen">
            <div className="container mx-auto w-full">
                <h4 className="text-cyan-400 mb-2 md:text-4xl">AI Powered Personalization</h4>
                <h1 className="text-white font-bold  capitalize mb-10 md:text-4xl md:w-3xl">Catatan cerdas tanpa ribet. didukung AI disesuaikan untuk anda</h1>
                <div className="md:absolute grid grid-cols-1 md:grid-cols-3 justify-center items-center gap-8 mb-5">
                    <Image className="mx-auto md:translate-x-20" src='/img/chatWA.webp'
                        width={256}
                        height={256}
                        alt={"chatWA"} />
                    <Image className="rotate-90 md:-rotate-45 mx-auto md:mx-0 md:w-[50vw] md:h" src='/img/neonWave.webp'
                        width={256}
                        height={256}
                        alt={"neonWave"} />
                    <Image className="mx-auto md:mx-0 md:w-[150vw] -translate-y-1/4" src='/img/dashboardIlustration.webp'
                        width={256}
                        height={256}
                        alt={"dashboardIlustration"} />
                </div>
                <div className="absolute right-1/2 translate-x-1/2 translate-y-1/2 bottom-0">
                    <ButtonCTA />
                </div>
            </div>
        </article>
    );
}