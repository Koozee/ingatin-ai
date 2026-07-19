import { ButtonCTA } from "@/components/ui/ButtonCTA";

export function CtaSection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Produktif Lebih Cerdas,{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-teal-400">
              Mulai Hari Ini.
            </span>
          </h2>

          {/* Body */}
          <p className="text-gray-900 text-lg max-w-xl leading-relaxed">
            Ribuan orang sudah mempercayakan manajemen catatan dan pengingat
            mereka kepada Ingatin AI. Giliran kamu!
          </p>

          <div className="">
            <ButtonCTA label="Integrasikan WhatsApp Sekarang" />
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-4 text-gray-900 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400">✓</span> Gratis 7 hari pertama
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400">✓</span> Tanpa kartu kredit
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400">✓</span> Batalkan kapan saja
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
