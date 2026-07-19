import { Card } from "@/components/ui/Card";
import { stepsWorks } from "@/features/landing-page/features-data";

export function HowItWorksSection() {
  return (
    <section className="relative bg-[#0a0e1a] py-24 px-6 overflow-hidden" id="how-it-works">
      {/* Ambient glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] rounded-full bg-teal-500/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
            Mulai dalam{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-teal-400">
              4 Langkah Mudah
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Tidak perlu setup rumit. Dalam hitungan menit, asisten AI-mu sudah
            siap bekerja.
          </p>
        </div>

        {/* Steps — menggunakan komponen Card yang sama dengan FeaturesSection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stepsWorks.map((step) => (
            <Card key={step.title} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}


