import { ICardProps } from "@/components/ui/types";

export const featuresData: ICardProps[] = [
    {
        title: "Kategori Otomatis",
        description: "Tak perlu lagi memilah! AI kami secara otomatis mengategorikan catatan, ingatan, dan daftar tugasmu berdasarkan konteks dan relevansi.",
        icon: "/img/icon/icon-kategorisasi-otomatis.svg",
    },
    {
        title: "Reminder Cerdas",
        description: "Dapatkan pengingat berdasarkan pola aktivitasmu, lokasi, atau acara mendatang tanpa perlu diatur manual.",
        icon: "/img/icon/icon-pengingat-kontekstual.svg",
    },
    {
        title: "Personalisasi Cerdas",
        description: "Sesuaikan fitur, tampilan, dan notifikasi sesuai preferensi unikmu untuk pengalaman yang benar-benar personal.",
        icon: "/img/icon/icon-personalisasi-cerdas.svg",
    },
];

export const stepsWorks: ICardProps[] = [
  {
    icon: "/img/icon/icon-whatsapp.svg",
    title: "Hubungkan WhatsApp",
    description:
      "Scan QR code atau masukkin kode unik ke Whatsapp kami. Ingatin AI langsung terhubung ke WhatsApp-mu tanpa aplikasi tambahan.",
  },
  {
    icon: "/img/icon/icon-ketik-dan-kirim.svg",
    title: "Ketik atau Kirim Pesan",
    description:
      "Kirim catatan, pengingat, atau daftar belanja seperti biasa lewat chat. AI kami otomatis memahami konteksnya.",
  },
  {
    icon: "/img/icon/icon-ai-menganalisis.svg",
    title: "AI Memproses & Mengategorikan",
    description:
      "Setiap pesan dianalisis, dikategorikan, dan disimpan secara cerdas oleh AI sesuai topik dan prioritasnya.",
  },
  {
    icon: "/img/icon/icon-tersimpan-rapi.svg",
    title: "Terima Reminder Tepat Waktu",
    description:
      "Ingatin AI mengirim pengingat otomatis ke WhatsApp-mu persis saat kamu membutuhkannya.",
  },
];