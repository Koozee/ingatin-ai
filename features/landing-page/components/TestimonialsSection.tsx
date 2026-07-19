const testimonials = [
  {
    name: "Rina Septiani",
    role: "Freelancer Desainer",
    avatar: "RS",
    rating: 5,
    quote:
      "Ingatin AI mengubah cara saya mengatur deadline klien. Cukup chat di WhatsApp, semua tercatat dan diingatkan tepat waktu. Luar biasa!",
  },
  {
    name: "Budi Hartanto",
    role: "Manajer Proyek",
    avatar: "BH",
    rating: 5,
    quote:
      "Saya pakai ini untuk me-manage 3 tim sekaligus. AI-nya benar-benar mengerti konteks setiap pesan dan mengkategorikannya dengan akurat.",
  },
  {
    name: "Siti Rahayu",
    role: "Ibu Rumah Tangga",
    avatar: "SR",
    rating: 5,
    quote:
      "Daftar belanja, agenda anak-anak, pengingat bayar tagihan — semua lewat WhatsApp biasa. Simpel tapi keren banget!",
  },
  {
    name: "Ahmad Fauzi",
    role: "Startup Founder",
    avatar: "AF",
    rating: 5,
    quote:
      "Fitur kategorisasi otomatisnya sangat membantu. Saya tidak perlu lagi khawatir ada tugas penting yang terlewat di tengah ribuan pesan.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative bg-[#070b16] py-24 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-cyan-500/8 blur-[120px] pointer-events-none" />

      <div className="container mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-cyan-400 border border-cyan-400/30 bg-cyan-400/10 rounded-full px-4 py-1.5 mb-4">
            Testimoni
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
            Dipercaya{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
              Ribuan Pengguna
            </span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Bergabunglah dengan komunitas yang sudah merasakan manfaat Ingatin
            AI setiap harinya.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-500/30 hover:bg-white/[0.08] transition-all duration-300 group"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-6 text-5xl text-cyan-500/20 font-serif leading-none select-none">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-t border-white/10">
          {[
            { value: "10.000+", label: "Pengguna Aktif" },
            { value: "98%", label: "Kepuasan Pengguna" },
            { value: "2 Juta+", label: "Catatan Terkelola" },
            { value: "4.9★", label: "Rating Rata-rata" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
