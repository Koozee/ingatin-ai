import { ButtonCTA } from "@/components/ui/ButtonCTA";

const plans = [
  {
    name: "Gratis",
    price: "Rp 0",
    period: "selamanya",
    description: "Cocok untuk mencoba dan penggunaan ringan sehari-hari.",
    features: [
      "100 catatan per bulan",
      "5 kategori otomatis",
      "Reminder dasar",
      "Integrasi WhatsApp",
    ],
    cta: "Mulai Gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "Rp 49.000",
    period: "per bulan",
    description: "Ideal untuk profesional dan freelancer yang aktif.",
    features: [
      "Catatan tak terbatas",
      "Kategorisasi AI tak terbatas",
      "Reminder cerdas & kontekstual",
      "Analisis suasana hati",
      "Prioritas dukungan",
    ],
    cta: "Coba Pro Gratis 7 Hari",
    highlighted: true,
  },
  {
    name: "Tim",
    price: "Rp 149.000",
    period: "per bulan",
    description: "Untuk tim dan bisnis yang membutuhkan kolaborasi lebih.",
    features: [
      "Semua fitur Pro",
      "Hingga 10 anggota tim",
      "Dashboard analitik tim",
      "Integrasi Google Calendar",
      "Manajer akun dedikasi",
    ],
    cta: "Hubungi Kami",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section className="relative bg-[#0a0e1a] py-24 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-purple-700/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-cyan-500/8 blur-[80px] pointer-events-none" />

      <div className="container mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-cyan-400 border border-cyan-400/30 bg-cyan-400/10 rounded-full px-4 py-1.5 mb-4">
            Harga
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
            Pilih Paket yang{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
              Sesuai Kebutuhanmu
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Mulai gratis, upgrade kapan saja. Tanpa kontrak, tanpa biaya
            tersembunyi.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-cyan-500/15 to-teal-500/10 border-cyan-500/50 shadow-2xl shadow-cyan-500/20 scale-105"
                  : "bg-white/5 border-white/10 hover:border-cyan-500/30 hover:bg-white/[0.08]"
              }`}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0a0e1a] bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full px-4 py-1 whitespace-nowrap">
                  ⭐ Paling Populer
                </span>
              )}

              <div className="mb-6">
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 text-sm pb-1">
                    /{plan.period}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <span className="text-cyan-400 mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <ButtonCTA
                label={plan.cta}
                showArrow={false}
                className={`w-full justify-center text-sm py-3 ${
                  plan.highlighted
                    ? ""
                    : "from-gray-700 via-gray-600 to-gray-700 hover:from-gray-600 hover:via-gray-500 hover:to-gray-600 shadow-none hover:shadow-none"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
