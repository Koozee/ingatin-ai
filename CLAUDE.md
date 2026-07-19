# CLAUDE.md — Ingatkan AI (Frontend)

Dokumen ini adalah panduan arsitektur & konvensi untuk siapa pun (manusia atau AI agent) yang mengembangkan kode di repo ini. **Wajib dibaca sebelum menambah file atau folder baru.**

---

## 1. Ringkasan Project

**Ingatkan AI** adalah aplikasi pengingat (reminder) yang terintegrasi dengan WhatsApp + AI. Frontend ini adalah dashboard web tempat user login, verifikasi nomor WA, melihat & mengelola catatan/pengingat yang dibuat lewat bot WhatsApp.

**Tech Stack:**
- **Framework:** Next.js (App Router)
- **Bahasa:** TypeScript
- **State Management:** Redux Toolkit (RTK)
- **Data Fetching / Server State:** TanStack Query (React Query)
- **Styling:** Tailwind CSS
- **Package manager:** sesuai lockfile yang ada di root (cek sebelum menambah dependency dengan tool lain)

---

## 2. Prinsip Arsitektur: Feature-Based Architecture (Colocation)

Aturan inti: **kode dikelompokkan berdasarkan fitur/domain bisnis, bukan berdasarkan tipe file.**

Artinya:
- ❌ JANGAN taruh semua komponen di satu folder `components/` besar tanpa pengelompokan.
- ✅ Kode yang berubah bersama, harus berada di folder yang sama (colocation).
- Folder generik (`components/`, `hooks/`, `lib/`, `utils/`, `services/`, `types/`) hanya untuk kode yang **benar-benar dipakai lintas fitur** (shared/reusable). Jika sebuah komponen/hook hanya dipakai oleh satu fitur, dia **harus** ada di dalam folder fitur tersebut, bukan di folder global.

---

## 3. Struktur Folder & Tanggung Jawabnya

```
ingatan-ai/
├── app/                        # Next.js App Router — HANYA routing, layout, page composition
│   ├── (auth)/                 # Route group: login, register, verifikasi WA
│   ├── (dashboard)/            # Route group: halaman utama setelah login
│   ├── api/                    # Route handlers (BFF) jika diperlukan
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Base Tailwind layer + CSS variables global
│   └── StoreProvider.tsx       # Wrapper Provider Redux (client component)
│
├── components/                 # Shared UI — dipakai LINTAS fitur
│   ├── layouts/                 # Shell layout (Navbar, Sidebar, DashboardShell, dll)
│   └── ui/                     # Primitive/reusable UI (Button, Input, Modal, ButtonCTA, dll)
│
├── features/                   # >>> INTI dari colocation architecture <<<
│   ├── auth/
│   ├── landing-page/
│   │   ├── components/         # Komponen KHUSUS landing page (HeroSection, dll)
│   │   └── index.tsx           # Entry/composition point fitur ini, di-import oleh app/page.tsx
│   └── todo/                   # Fitur pengelolaan catatan/pengingat
│
├── hooks/                      # Shared hooks lintas fitur (mis. useDebounce, useMediaQuery)
├── lib/                        # Konfigurasi & instance pihak ketiga (redux store config, query client, dll)
├── services/                   # API layer lintas fitur (axios/fetch instance, TanStack Query hooks generik)
├── styles/                     # Tambahan style non-Tailwind jika ada (jarang dipakai)
├── types/                      # Shared TypeScript types/interfaces lintas fitur
├── utils/                      # Pure helper functions lintas fitur (formatDate, cn(), dll)
├── public/img/                 # Aset statis (logo, ilustrasi, ikon custom)
└── .env.example
```

### Struktur standar di dalam satu folder `features/<nama-fitur>/`

```
features/todo/
├── components/       # Komponen UI khusus fitur ini
├── hooks/            # Hooks khusus fitur ini (mis. useTodoFilter)
├── services/         # API call khusus fitur ini (TanStack Query hooks: useTodos, useCreateTodo)
├── store/            # RTK slice khusus fitur ini (todoSlice.ts), jika fitur butuh global state
├── types.ts          # Types khusus fitur ini
├── utils.ts          # Helper khusus fitur ini
└── index.tsx          # Entry point — di-export ke app/(dashboard)/... untuk dirender
```

> Tidak semua sub-folder di atas wajib ada di setiap fitur. Buat sub-folder **hanya saat dibutuhkan** (jangan bikin folder kosong untuk "jaga-jaga").

---

## 4. Aturan Keputusan: "Kode Baru Ini Taruh di Mana?"

Gunakan urutan pengecekan ini setiap kali membuat file baru:

1. **Apakah ini murni routing/page composition (Next.js convention: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`)?**
   → Taruh di `app/`. Isinya harus tipis — cukup import dari `features/*/index.tsx` dan compose, bukan menulis logic bisnis di sini.

2. **Apakah komponen/hook/fungsi ini hanya dipakai oleh SATU fitur?**
   → Taruh di dalam `features/<nama-fitur>/`.

3. **Apakah dipakai oleh 2+ fitur berbeda?**
   → Taruh di folder global yang sesuai (`components/ui`, `hooks/`, `utils/`, `types/`).
   → Sebelum promosikan sesuatu dari `features/` ke folder global, pastikan benar-benar generik (tidak mengandung logic spesifik satu fitur).

4. **Apakah ini komponen UI primitif tanpa logic bisnis (Button, Input, Card, Modal)?**
   → `components/ui/`.

5. **Apakah ini bagian dari shell aplikasi (Navbar, Sidebar, Footer, DashboardShell)?**
   → `components/layouts/`.

6. **Apakah ini konfigurasi instance pihak ketiga (store Redux, QueryClient, axios instance)?**
   → `lib/`.

7. **Apakah ini call API generik yang dipakai lintas fitur (mis. instance axios/fetch wrapper)?**
   → `services/` (root). Call API spesifik fitur → `features/<fitur>/services/`.

---

## 5. Konvensi State Management (Redux Toolkit)

- Store utama dikonfigurasi di `lib/store.ts` (atau `lib/redux/store.ts`), lalu diinject lewat `app/StoreProvider.tsx`.
- **Global state** (auth session, user profile, UI state lintas halaman) → slice-nya taruh di `lib/redux/slices/` atau `features/auth/store/`.
- **State yang hanya relevan untuk satu fitur** → slice-nya taruh **di dalam** `features/<fitur>/store/`, lalu register ke root reducer di `lib/store.ts`.
- **Jangan** gunakan Redux untuk server state (data dari API). Server state (list catatan, status verifikasi WA, dll) **wajib** pakai TanStack Query, bukan disimpan manual di Redux store.
- Redux hanya untuk: UI state global, auth/session state, preferensi user, state yang perlu persist antar halaman tanpa refetch.

---

## 6. Konvensi Data Fetching (TanStack Query)

- Setiap fitur yang butuh data server punya file `services/` atau `hooks/` sendiri berisi custom hooks berbasis `useQuery`/`useMutation`, contoh: `useTodos()`, `useCreateTodo()`, `useVerifyWA()`.
- Query key harus konsisten dan mengikuti pola: `['<fitur>', '<resource>', params]`, contoh: `['todo', 'list', { userId }]`.
- `QueryClient` dikonfigurasi satu kali di `lib/` dan digunakan lewat Provider di root layout.
- Jangan fetch data langsung di dalam komponen dengan `useEffect` + `fetch` manual — selalu lewat hook TanStack Query.
- Mutation yang mengubah data harus melakukan `invalidateQueries` atau optimistic update pada query key terkait.

---

## 7. Konvensi Styling (Tailwind CSS)

- Gunakan utility classes Tailwind langsung di JSX; hindari CSS Modules kecuali untuk kasus animasi kompleks yang sulit di Tailwind.
- Class Tailwind yang berulang & kompleks → ekstrak jadi komponen (`components/ui/`), bukan jadi `@apply` di CSS terpisah.
- Warna, spacing, font custom brand → didefinisikan di `tailwind.config.ts`, jangan hardcode hex value di JSX.
- Gunakan helper `cn()` (clsx/tailwind-merge) di `utils/` untuk conditional className, jangan pakai template string manual untuk logic className yang kompleks.
- `globals.css` hanya untuk: Tailwind directives (`@tailwind base/components/utilities`), CSS variable global (misal warna tema), dan reset dasar. Jangan taruh style komponen spesifik di sini.

---

## 8. Konvensi Penamaan

| Jenis | Konvensi | Contoh |
|---|---|---|
| Folder fitur | kebab-case | `landing-page`, `todo` |
| Komponen (file & fungsi) | PascalCase | `ButtonCTA.tsx`, `HeroSection.tsx` |
| Hook | camelCase, prefix `use` | `useTodos.ts`, `useDebounce.ts` |
| Redux slice | camelCase + suffix `Slice` | `todoSlice.ts`, `authSlice.ts` |
| Types/Interface | PascalCase, file `types.ts` | `Todo`, `ReminderPayload` |
| Utility function | camelCase | `formatReminderDate.ts` |
| Route group Next.js | `(nama)` sesuai App Router | `(auth)`, `(dashboard)` |

---

## 9. Aturan Khusus untuk AI Agent (Claude Code) saat Generate Kode

1. **Selalu cek folder `features/` yang sudah ada dulu** sebelum membuat komponen baru — jangan duplikasi logic yang sudah ada di fitur lain.
2. **Jangan taruh logic bisnis di `app/page.tsx` atau `app/layout.tsx`.** File di `app/` hanya boleh compose dari `features/*/index.tsx`.
3. Saat membuat fitur baru, ikuti struktur standar di Bagian 3 (buat `components/`, baru tambahkan `hooks/`, `services/`, `store/` sesuai kebutuhan aktual — jangan generate semua sub-folder sekaligus jika belum dipakai).
4. Saat state yang dibuat adalah **server state** (data dari API), gunakan TanStack Query — **jangan** simpan ke Redux store.
5. Saat menambah komponen UI baru, cek dulu apakah primitive serupa sudah ada di `components/ui/` (mis. sudah ada `ButtonCTA.tsx`) sebelum membuat varian baru dari nol.
6. Ikuti konvensi penamaan di Bagian 8 tanpa terkecuali.
7. Jangan menambahkan dependency baru tanpa menyebutkan alasannya secara eksplisit ke user terlebih dahulu.
8. Semua teks yang ditampilkan ke user (UI copy) menggunakan Bahasa Indonesia, kecuali secara eksplisit diminta lain.

---

## 10. Checklist Sebelum Membuat Pull Request / Selesai Task

- [ ] Tidak ada logic bisnis yang "bocor" ke folder `app/`
- [ ] Tidak ada duplikasi komponen antara `features/` dan `components/`
- [ ] Server state pakai TanStack Query, bukan Redux
- [ ] Tidak ada hardcoded style (warna/spacing) di luar `tailwind.config.ts`
- [ ] Penamaan file & folder sesuai konvensi Bagian 8
- [ ] Tidak ada folder kosong yang dibuat "untuk jaga-jaga"
