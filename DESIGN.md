# Design Direction: Portofolio Rhasya (SMK Muhammadiyah 1 Taman)

Reading this as: Portofolio pribadi siswa SMK Muhammadiyah 1 Taman (jurusan Teknik Komputer & Jaringan) untuk guru, penguji praktik, dan calon rekan kolaborasi, dengan gaya editorial-teknis yang bersih dan terstruktur, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Identitas & Karakter
- **Pemilik**: Rhasya, Siswa Teknik Komputer & Jaringan (TKJ), SMK Muhammadiyah 1 Taman.
- **Karakter**: Rapi, terstruktur, terpercaya, dan dekat dengan dunia teknik jaringan serta pengembangan web dasar. Tidak berlebihan dengan efek dekoratif, fokus pada keterbacaan dan bukti karya.
- **Motif Identitas**: Penomoran bagian teknis (`01`, `02`, `03`) dan garis aksen emas tipis di titik fokus utama, mengingatkan pada dokumentasi teknis TKJ dan identitas SMK Muhammadiyah 1 Taman.

## Palet Warna (Maks. 2 Warna Inti + 1 Aksen + Netral)
Identitas visual **SMK Muhammadiyah 1 Taman** memakai hijau zamrud Muhammadiyah sebagai warna utama dan emas matahari sebagai aksen tunggal:

### Mode Terang (Default)
- `--bg`: `#F7F9F8` (permukaan utama hangat-bersih)
- `--bg-alt`: `#FFFFFF` (kartu dan area konten terangkat)
- `--text`: `#0F172A` (teks utama kontras tinggi)
- `--muted`: `#475569` (teks pendukung)
- `--primary`: `#046A38` (hijau zamrud SMK Muhammadiyah 1 Taman)
- `--primary-text`: `#FFFFFF` (teks di atas tombol utama)
- `--accent`: `#D97706` (emas aksen tunggal, dipakai hemat pada penanda fokus)
- `--border`: `#DCE5E0` (garis pemisah halus)

### Mode Gelap (`body.dark`)
- `--bg`: `#0B1310`
- `--bg-alt`: `#13201B`
- `--text`: `#F1F5F9`
- `--muted`: `#94A3B8`
- `--primary`: `#34D399`
- `--primary-text`: `#042F1E`
- `--accent`: `#FBBF24`
- `--border`: `#22362D`

## Tipografi
- **Judul / Display**: `Plus Jakarta Sans` (tegas, modern, proporsional untuk portofolio pendidikan & teknologi Indonesia).
- **Teks Isi**: `Inter` (netral dan sangat terbaca di ukuran kecil maupun layar ponsel).
- **Label Teknis**: `JetBrains Mono` (hanya untuk penomoran bagian `01`/`02`/`03` dan tag keahlian teknis, ukuran kecil).

## Dial & Aturan Komposisi
- **ENERGY 2 (Balanced)**: Hero asimetris dengan foto profil terbingkai rapi, satu tombol aksi utama (`Lihat Karya`), dan ringkasan identitas sekolah yang jelas.
- **RHYTHM 2 (Consistent with purposeful breaks)**:
  - Hero: tata letak 2 kolom asimetris (teks dominan + foto).
  - Tentang & Keahlian: tata letak split (narasi profil & info sekolah di kiri, daftar keahlian terkelompok di kanan, bukan deretan pil seragam).
  - Proyek: 1 proyek unggulan membentang penuh (featured card) di atas 2 kartu pendamping, bukan 3 kartu identik.
  - Kontak: blok ajakan ringkas dengan daftar tautan yang memiliki target sentuh nyaman (`>= 44px`).
- **MOTION 2 (Purposeful transitions)**: Transisi hover/focus yang halus dan reveal ringan saat scroll, seluruhnya berhenti di bawah `prefers-reduced-motion: reduce`.
