# Planning Portofolio: Sitti Nurhalimah

UI/UX Designer dan AI/ML Researcher · React · Status: Tahap 1 (mockup dan layout)

## 1. Konsep: satu orang, dua lensa

Tantangan utamanya adalah menampilkan dua profesi tanpa terasa seperti dua situs terpisah. Solusinya, satu halaman dengan **Lens Switch** (`Semua / Design / Research`).

| | Lensa Design | Lensa Research |
|---|---|---|
| Warna aksen | Pink `#FF5C8A` | Biru `#2F5BFF` |
| Visual hero | Pita 3D pink "UI/UX DESIGNER" mengelilingi foto | Pita 3D biru "AI/ML RESEARCHER" mengelilingi foto |
| Isi yang ditonjolkan | Studi kasus, prototipe | Publikasi, eksperimen, model |

Warna aksen selalu berarti disiplin, tidak pernah sekadar hiasan. Pengunjung bisa mengenali jenis sebuah karya dari warnanya.

## 2. Referensi dan hasil bedah

Angka di bawah diukur dari halaman live pada lebar desktop.

### Framer

| Template | Hasil pengukuran | Yang diadaptasi |
|---|---|---|
| [Miles](https://noahmiles.framer.website/) | Hero `sticky`, grid karya 2 kolom dengan gap 5px, info karya `sticky` di dalam kartu | Hero tertimpa konten saat scroll; judul karya tetap terlihat |
| [Elian Reyn](https://elianreyn.framer.website/) | Nav 72px berisi jam lokal dan status; section berpadding 128px 32px; grid 3 kolom gap 24px; radius 6-8px | Status bar di nav; kartu karya dengan label, judul, tahun |
| [Yuya](https://yuya.framer.website/) | Nama 174px, weight 600, tracking -15.66px (-0.09em); foto bulat; bio di kanan bawah | Komposisi nama dua baris, foto, dan bio |
| [Varen](https://varen.framer.website/) | Nav pil; hero dengan bingkai seleksi, handle, kursor berlabel, latar grid | Bingkai seleksi sebagai visual lensa Design |
| [Slab](https://slabtemplate.framer.website/) | Filter teks 22px: aktif `#111`, nonaktif `#A0A09C`; gap 8px | Gaya teks untuk filter karya |

**Hero:** pola [Lasso](https://likely-light-521021.framer.app/) karya Dari Studio, yaitu pita 3D dua putaran mengelilingi foto, bisa di-drag, miring mengikuti kursor, dan flip saat diklik. Ditulis ulang sendiri. Pita ini menggantikan bingkai seleksi dan titik embedding pada rancangan awal.

**Experience:** pola [Modern Timeline](https://moderntimeline.framer.website/), yaitu panggung sticky, kartu aktif melebar, kartu lain menjadi strip, dan penggaris waktu. Ditulis ulang sendiri tanpa mengambil alih scroll mouse. Isinya dari CV di `src/data/content.ts`.

### 21st.dev

| Komponen | Hasil bedah | Dipakai untuk |
|---|---|---|
| [Navbar 1](https://21st.dev/@preetsuthar17/components/navbar-1) | Pil radius penuh, padding 12px 24px, transisi 150ms | `Navbar` |
| [Text Reveal Mask](https://21st.dev/@soralabs/components/text-reveal-mask) | Geser dari 110%, jeda 0.1 detik per baris | `HeroName`, judul section |
| [Signal Text](https://builtbykern-signal-text.framer.website/) | Pita stabilo menyapu per huruf (16 ms), kata kunci tetap ditandai, hover mengulang per kata | `Statement` |
| [Project Card](https://21st.dev/@ravikatiyar162/components/project-card) | Radius 16px, zoom gambar 700ms `cubic-bezier(.4,0,.2,1)` | `ProjectCard` |
| [Animated Project Cards](https://21st.dev/@isaiahbjork/components/animated-project-cards) | Kartu yang bisa dibuka, isi muncul bertahap | `PublicationRow` |
| [Animated Bento](https://21st.dev/@emiralbayrak038/components/animated-bento-features) | Susunan 3 + 2, radius 28px, masuk 0.7-0.8 detik `cubic-bezier(.2,.7,.2,1)`; ada diagram aliran data | `SkillsBento` |
| [Timeline](https://21st.dev/@preetsuthar17/components/timeline) | Status `completed / active / pending`, denyut 2 detik | `ExperienceTimeline` |
| [Wordmark Footer](https://21st.dev/@vilqor/components/wordmark-footer) | Nama raksasa memudar ke latar; template asal berlisensi MIT | `Footer` |

**Batas riset**
- Kode sumber penuh komponen 21st.dev memerlukan akun. Hasil di atas berasal dari preview live dan kode demo publik.
- Elian Reyn dan Varen adalah template berbayar. Kita hanya mengambil polanya, lalu menulis semua komponen sendiri. Kode, gambar, dan teksnya tidak disalin.
- Tampilan mobile referensi belum diperiksa. Layout mobile di bawah adalah rancangan sendiri.

## 3. Design system awal

| Token | Nilai |
|---|---|
| Latar / permukaan | `#F4F6F3` / `#FFFFFF` |
| Teks / teks sekunder | `#16201C` / `#5B6762` |
| Garis | `#D9DFDA` |
| Aksen Design / Research | `#FF5C8A` / `#2F5BFF` |
| Font judul | Bricolage Grotesque, 600-700 |
| Font isi | Instrument Sans, 400-500 |
| Ukuran nama | `clamp(3rem, 13vw, 12rem)`, tracking -0.05em |
| Ukuran judul section / isi | `clamp(2.25rem, 5vw, 4.5rem)` / 17px |
| Grid | 12 kolom, gap 24px, tepi 32px; mobile 4 kolom, tepi 20px |
| Jarak section | 128px; mobile 80px |
| Radius | 8px gambar, 20px bento, penuh untuk tombol |
| Motion | 0.7 detik `cubic-bezier(.2,.7,.2,1)`; hover 150-300ms |

Pink tidak dipakai untuk teks kecil di latar terang karena kontrasnya kurang. Semua animasi dimatikan saat `prefers-reduced-motion` aktif.

## 4. Layout halaman utama

```text
┌──────────────────────────────────────────────────────────┐
│ S.N.     ● Terbuka untuk proyek     Karya Riset Tentang  │ 1 Navbar
├──────────────────────────────────────────────────────────┤
│                                        ┌────────┐        │
│   SITTI                            ════│  foto  │════    │ 2 Hero
│   NURHALIMAH                     ══════╪════════╪══════  │   pita 3D
│   Bio singkat.                     ════╪════════╪════    │
│   [All|Design|Research]                └────────┘        │
├──────────────────────────────────────────────────────────┤
│  Pernyataan besar yang disapu pita stabilo per huruf     │ 3 Statement
├──────────────────────────────────────────────────────────┤
│ Karya pilihan                     Semua  Design  Research│
│ ┌───────────────────────────┐ ┌────────────────────────┐ │ 4 Karya
│ │ studi kasus 1 (7 kolom)   │ │ studi kasus 2 (5)      │ │
│ └───────────────────────────┘ └────────────────────────┘ │
│ ┌────────────────────┐ ┌───────────────────────────────┐ │
│ │ studi kasus 3 (5)  │ │ studi kasus 4 (7)             │ │
│ └────────────────────┘ └───────────────────────────────┘ │
├──────────────────────────────────────────────────────────┤
│ Riset         2026  Judul paper          Venue        +  │ 5 Publikasi
│ (sticky)      2025  Judul paper          Venue        +  │   buka = abstrak,
│               2025  Judul paper          Venue        +  │   PDF, kode, BibTeX
├──────────────────────────────────────────────────────────┤
│ [ UI design ] [ UX research ] [ Prototyping ]            │ 6 Keahlian
│ [ Machine learning      ] [ Alur data ke model ke UI   ] │
├──────────────────────────────────────────────────────────┤
│ Tentang: foto + cerita    │ Timeline kerja, studi, riset │ 7 Tentang
├──────────────────────────────────────────────────────────┤
│ Ajakan kontak, email dengan tombol salin, tautan sosial  │ 8 Footer
│ NURHALIMAH (raksasa, memudar)                           │
└──────────────────────────────────────────────────────────┘
```

**Mobile:** semua kartu menjadi satu kolom, nav menjadi menu layar penuh, judul Riset tidak sticky, dan titik embedding dikurangi agar ringan.

**Halaman detail karya** (`/karya/:slug`): gambar utama, ringkasan (peran, durasi, alat), masalah, proses, hasil, karya berikutnya. Proyek riset memakai urutan pertanyaan, data, metode, hasil, keterbatasan.

## 5. Komponen

| Kelompok | Komponen |
|---|---|
| Layout | `Navbar`, `MobileMenu`, `Section`, `Footer` |
| Dasar | `Button`, `Tag`, `CopyEmail`, `MaskReveal` |
| Hero | `PortraitRibbon`, `LensSwitch` |
| Konten | `Statement`, `ProjectCard`, `ProjectGrid`, `PublicationRow`, `SkillsBento`, `ExperienceTimeline` |

Data berada di `src/data/` (`profile`, `projects`, `publications`, `experience`), sehingga isi bisa diganti tanpa menyentuh komponen.

## 6. Teknologi

Vite, React, TypeScript, Tailwind CSS, Motion, dan React Router. `PortraitRibbon` memakai WebGL2 langsung, tanpa Three.js.

## 7. Tahapan

1. **Mockup dan layout:** setup proyek, token, dan seluruh halaman utama dengan konten contoh, responsif, tanpa animasi kompleks. Berhenti untuk ditinjau.
2. **Komponen dan interaksi:** Lens Switch, hero, filter, publikasi, motion.
3. **Halaman detail karya:** satu templat desain dan satu templat riset.
4. **Konten asli:** teks, foto, proyek, publikasi.
5. **Pemeriksaan akhir:** aksesibilitas, performa, SEO, mobile, lalu deploy.

Selama konten asli belum ada, semua proyek, publikasi, dan angka diberi tanda "Sample" supaya tidak terbaca sebagai pencapaian sungguhan.

## 8. Yang perlu disiapkan

- Ejaan nama sudah dipastikan: "Sitti Nurhalimah"
- Foto, bio singkat, email, dan tautan (LinkedIn, GitHub, Google Scholar, Behance atau Dribbble)
- 3-4 proyek UI/UX dan daftar riset atau publikasi
- Bahasa situs sudah dipastikan: Inggris
