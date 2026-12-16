import {
  ICardProps,
  IFaqItem,
  IFeatureItem,
  IListReminderProps,
  IPrivacyPoint,
  IStepCardProps,
} from "./ui/types";

export const heroResultCards: ICardProps[] = [
  {
    title: "Pekerjaan",
    description: "Rapat Klien",
    time: "Besok 14.00",
  },
  {
    title: "Pribadi",
    description: "Beli Kopi",
    time: "Tanpa Pengingat",
  },
];

export const beforeAfterReminders: IListReminderProps[] = [
  {
    description: "Kirim Proposal",
    info: "Pekerjaan",
    typeortime: "Jumat 09.00",
  },
  {
    description: "Bayar Listrik",
    info: "Pribadi",
    typeortime: "Tiap Tanggal 20",
  },
  {
    description: "Kerja dari Cafe",
    info: "Pekerjaan",
    typeortime: "Catatan",
  },
  {
    description: "Beli Kopi",
    info: "Pribadi",
    typeortime: "Hari Ini 15.00",
  },
];

export const stepsData: IStepCardProps[] = [
  {
    stepNumber: "01",
    title: "Kirim yang lagi kepikiran.",
    message: "besok jam 2 siang rapat sama klien ya",
    time: "09.41",
    sender: "Kamu",
    caption: "Boleh singkat, boleh berantakan.",
  },
  {
    stepNumber: "02",
    title: "Kami rapikan dan pisahkan.",
    message:
      "Siap. Rapat klien masuk Pekerjaan. Aku ingetin besok pukul 14.00, ya.",
    time: "09.42",
    sender: "Ingatin.ai",
    caption: "Judul, kategori, dan waktu jadi jelas.",
  },
  {
    stepNumber: "03",
    title: "Diingetin pas waktunya.",
    message: "Sudah pukul 14.00. Waktunya rapat klien. Semoga lancar!",
    time: "14.00",
    sender: "Ingatin.ai",
    caption: "Pengingat datang ke WhatsApp kamu.",
  },
];

export const featuresData: IFeatureItem[] = [
  {
    id: "categories",
    variant: "ivory",
    eyebrow: "01 / CATATAN PUNYA RUMAH",
    titleLines: ["Nyampur di chat.", "Rapi di tempatnya."],
    description:
      "Urusan kerja, ide iseng, sampai belanjaan. Otomatis dipisah tanpa kamu kasih label satu-satu.",
    preview: {
      type: "categories",
      tags: ["Pekerjaan", "Pribadi", "Ide"],
      itemTitle: "Proposal klien",
      itemCategory: "Pekerjaan",
    },
  },
  {
    id: "recurring",
    variant: "forest",
    eyebrow: "02 / SEKALI BILANG, RUTIN INGAT",
    titleLines: ["Yang rutin,", "nggak perlu", "diulang."],
    description: "Atur sekali untuk kebiasaan harian, mingguan, atau bulanan.",
    preview: {
      type: "recurring",
      quote: '"ingetin bayar kos tiap tanggal 1 jam 9 pagi"',
      schedule: "Tiap bulan · 09.00",
    },
  },
  {
    id: "overview",
    variant: "ivory",
    eyebrow: "03 / LIHAT GAMBAR BESARNYA",
    titleLines: ["Semua catatan,", "satu pandangan."],
    description: "Cari dan cek catatan dari layar yang lebih lega.",
    preview: {
      type: "overview",
      heading: "Catatan kamu",
      primaryRow: { title: "Rapat klien", time: "Besok 14.00" },
      secondaryRow: { title: "Beli kopi", category: "Pribadi" },
    },
  },
  {
    id: "snooze",
    variant: "sage",
    eyebrow: "04 / BOLEH NANTI DULU",
    titleLines: ["Lagi nanggung?", "Balas aja."],
    description: "Tunda pengingat tanpa buka menu ke mana-mana.",
    preview: {
      type: "snooze",
      replyPrompt: "“tunda 30 menit ya”",
      confirmation: "Siap, nanti diingetin lagi.",
    },
  },
  {
    id: "voice",
    variant: "ivory",
    eyebrow: "05 / NGGAK SEMPAT NGETIK?",
    titleLines: ["Omongin dulu.", "Rapiin nanti."],
    description: "Kirim pesan suara. Ide yang lewat tetap ketangkap.",
    preview: {
      type: "voice",
      label: "Pesan suara",
      duration: "00:12",
      transcript: '"ide buat konten minggu depan..."',
    },
  },
];

export const privacyPointsData: IPrivacyPoint[] = [
  {
    id: "choose-what-to-share",
    title: "Kamu yang pilih apa yang dibagi.",
    description:
      "Ingatin bekerja dari pesan yang kamu kirim ke asistennya. Bukan dari semua obrolan pribadimu di WhatsApp.",
  },
  {
    id: "keep-or-delete",
    title: "Simpan yang perlu. Hapus yang sudah lewat.",
    description:
      "Catatan itu milikmu. Kamu bisa meninjau dan menghapusnya saat sudah nggak dibutuhkan.",
  },
];

export const faqData: IFaqItem[] = [
  {
    id: "format-tertentu",
    question: "Harus ngetik pakai format tertentu?",
    answer:
      "Nggak. Tulis aja seperti biasa, misalnya “ingetin besok jam 2 siang rapat sama klien”. Kalau waktunya belum jelas, Ingatin bakal bantu pastiin dulu.",
  },
  {
    id: "banyak-hal",
    question: "Kalau satu chat isinya banyak hal?",
    answer:
      "Nggak masalah. Kamu bisa kirim beberapa hal sekaligus dalam satu pesan—Ingatin otomatis memisahkan dan merapikannya jadi catatan serta pengingat terpisah sesuai kategori dan waktunya.",
  },
  {
    id: "pengingat-berulang",
    question: "Bisa ngingetin yang berulang?",
    answer:
      "Bisa. Cukup bilang sekali untuk jadwal harian, mingguan, atau bulanan—misalnya “ingetin bayar kos tiap tanggal 1 jam 9 pagi”—nanti Ingatin yang rutin ngingetin tanpa perlu diatur ulang.",
  },
  {
    id: "belum-sempat",
    question: "Kalau aku belum sempat pas diingetin?",
    answer:
      "Tinggal balas chat pengingatnya, misalnya “tunda 30 menit ya” atau “besok pagi aja”. Ingatin langsung menggeser waktunya tanpa kamu perlu buka menu ke mana-mana.",
  },
  {
    id: "aplikasi-lain",
    question: "Perlu pasang aplikasi lain?",
    answer:
      "Nggak perlu. Semua catatan dan pengingat jalan langsung lewat WhatsApp yang sudah biasa kamu pakai sehari-hari.",
  },
];
