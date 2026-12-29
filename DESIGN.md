# DESIGN.md

Acuan desain untuk situs pribadi dan portofolio Risha Asdiyana Rifi.
Mock: https://claude.ai/artifact/XBC2EQRs8VSksnW4DJgtj8 (halaman "Desain final")

Jika mock dan dokumen ini berbeda, dokumen ini yang berlaku.

## Arah

- **Tujuan:** rekruter, engineering manager, atau calon klien memahami siapa Risha dan apa yang sudah dikerjakan dalam satu menit.
- **Ide utama:** panel kiri berisi potret Risha selalu menemani pembaca, sementara isi bergulir di kanan.
- **Karakter:** hangat, lugas, percaya diri. Keberanian visual hanya di potret; bagian lain tenang.
- **Warna diambil dari avatar:** merah tua, merah muda pucat, hitam.
- **Inspirasi:** brittanychiang.com (panel tetap, penanda bagian, daftar kerja bertanggal) dan taniarascia.com (sapaan, garis waktu singkat, ilustrasi). Yang diambil polanya, bukan warna, teks, atau asetnya.
- **Tema:** satu tema terang. Tidak ada dark mode.
- **Bahasa situs:** Inggris.

## Token

### Warna

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `ink` | `#000000` | Panel kiri, teks utama |
| `paper` | `#ffffff` | Latar isi |
| `plum` | `#8f606a` | Latar potret, isi grafik |
| `plum-deep` | `#7d4a57` | Link di latar putih |
| `rose` | `#d98c9b` | Penanda menu aktif, hanya di latar hitam |
| `blush` | `#f7e6e1` | Latar label teknologi, sisa batang grafik |
| `blush-soft` | `#fbf1ee` | Hover baris project |
| `tag-ink` | `#5c3540` | Teks label teknologi |
| `muted` | `#475569` | Periode, perusahaan, footer |
| `on-ink` | `#cbd5e1` | Teks sekunder di latar hitam |
| `focus` | `#3b82f6` | Garis fokus keyboard saja |

Daftarkan nama ini di `tailwind.config`. Kontras teks terendah saat ini 7:1; pasangan baru minimal 4,5:1.

### Tipografi

Satu keluarga: **Schibsted Grotesk** 400, 500, 700, 800, cadangan `system-ui, sans-serif`. Muat lewat `next/font`.

| Peran | Ukuran / tinggi baris | Tebal |
| --- | --- | --- |
| H1 | `clamp(40px, 5vw, 64px)` / 1.05, spasi huruf -0.03em | 800 |
| H2 | 32px / 1.15, spasi huruf -0.02em | 800 |
| Nama di panel | 28px / 1.2 (22px di HP pada halaman dalam) | 800 |
| Judul project | 22px / 1.3 | 700 |
| Judul pekerjaan | 20px / 1.4 | 700 |
| Teks pengantar | 22px / 1.5 | 400 |
| Isi dan menu | 18px / 1.6 | 400 |
| Periode dan keterangan | 16px | 400 |
| Label teknologi | 14px / 1.4 | 500 |

Jangan memakai teks di bawah 14px. Jangan memakai huruf kapital semua untuk label.

### Jarak, radius, bayangan

- **Skala jarak:** 4, 8, 16, 20, 24, 28, 36, 40, 48, 72, 88px
- **Antar bagian:** 88px di Home, 72px di halaman lain
- **Lebar isi:** maksimal 760px; panel kiri 360px
- **Kolom periode atau label:** 172px
- **Radius:** 6px label dan batang grafik, 8px gambar, 12px baris project
- **Bayangan:** tidak ada

## Tata letak

### Layar lebar (mulai 1000px)
- Panel kiri hitam 360px setinggi halaman. Isinya potret 4:3, nama, peran, menu, kontak.
- Isi panel `position: sticky; top: 0`, hanya jika tinggi layar minimal 620px supaya kontak tidak terpotong.
- Jaket di potret menyatu dengan hitam panel. Jangan beri jarak atau garis di antaranya.

### HP dan tablet (di bawah 1000px)
- Panel pindah ke atas dan ikut bergulir. Menu menjadi satu baris yang boleh turun.
- **Home:** potret selebar layar.
- **Halaman lain:** potret kecil 72px di samping nama. Kontak pindah ke footer.
- Periode pindah ke atas judul, dan gambar ke atas teks.

Tidak boleh ada geseran horizontal mulai dari lebar 320px. Uji di 320, 375, 768, 1024, dan 1366px.

## Komponen

### Menu panel
- **Home:** About, Projects, Experience. Menggulir ke bagian terkait dan menandai bagian yang sedang dibaca (batas atas bagian melewati 40% tinggi layar).
- **Halaman lain:** Home, All projects, Komcards, Komship.
- Item aktif: tebal, `aria-current`, garis `rose` 32×4px di kiri. Di layar kecil, garis bawah `rose` 4px.
- `aria-current="true"` untuk bagian di Home, `"page"` untuk halaman.

### Link
Selalu bergaris bawah. Di latar putih memakai `plum-deep` tebal. Hover menebalkan garis menjadi 3px. Tanpa panah hiasan.

### Baris project
Gambar 176px, judul, perusahaan dan periode, satu atau dua kalimat, label teknologi. Seluruh baris bisa diklik lewat satu link di judul. Hover memberi latar `blush-soft`.

- Hanya project yang punya halaman detail yang memakai baris ini.
- Project lain masuk daftar bertanggal tanpa gambar dan tanpa link.
- Judul panjang boleh turun baris; jangan dipotong dengan elipsis.
- Tanpa gambar yang layak, pakai diagram sederhana. Jangan memakai gambar stok.

### Baris bertanggal
Periode di kiri, isi di kanan. Dipakai untuk garis waktu, pengalaman, dan project lain. Tulis "2022 to now", bukan tanda hubung.

### Label teknologi
Latar `blush`, teks `tag-ink`. Bukan tombol, jadi tanpa hover. Skill di Home ditulis sebagai teks biasa.

### Grafik perbandingan
- **Komship:** dua batang dengan skala yang sama, 10,000 dan 100,000.
- Angka selalu ditulis sebagai teks. Hanya untuk angka yang ada di CV.

### State

| Elemen | Hover | Active | Focus |
| --- | --- | --- | --- |
| Link | Garis bawah 3px | Sama | Garis luar 3px `focus`, jarak 3px |
| Menu | Garis bawah | Sama | Sama |
| Baris project | Latar `blush-soft` | Sama | Garis luar di seluruh baris |

## Halaman

**Home:** sapaan dan garis waktu tiga baris, dua project, pengalaman, skill dan pendidikan.

**Projects:** dua project utama (Komcards, Komship), lalu lima pekerjaan lain.

**Detail:** judul dan ringkasan, gambar dan fakta, satu grafik jika ada datanya, daftar pekerjaan, link ke project berikutnya. Komcards juga memuat alur pembayaran.

## Gerak

Gerak hanya sebagai jawaban atas tindakan pengunjung: gulir halus dari menu dan garis penanda. Tanpa animasi masuk atau berulang. Matikan semuanya pada `prefers-reduced-motion`.

## Aksesibilitas

- Satu `h1` per halaman, tanpa tingkat heading yang dilompati.
- Setiap halaman punya `header`, `nav`, `main`, dan `footer`.
- Gambar bermakna punya `alt`; gambar di baris project memakai `alt=""` karena judulnya sudah menjelaskan.
- Area sentuh minimal 44px, kecuali link di tengah kalimat.
- Fokus keyboard selalu terlihat, juga di latar hitam.

## Teks dan data

- Sumber fakta: CV Desember 2026. Jangan menambah angka, klien, atau hasil yang tidak ada di sana.
- Pengecualian: Fayon ERP berasal dari situs lama, bukan CV.
- Pekerjaan di eDOT hanya muncul di Experience sebagai pengerjaan fitur. Jangan menyebutnya integrasi SAP atau menjadikannya project.
- Nama Nabati, Xendit, dan Pivot tidak ditampilkan sampai ada izin. Tulis "a new payment provider".
- Hindari klaim mutlak. Tulis "prevent duplicate transactions", bukan "never pays twice".
- Jangan memakai em dash.
- Jangan menampilkan screenshot berisi data asli klien.

## Aset

- `public/avatar.svg`: gambar ulang vektor dari avatar asli 288×288px, tajam di semua ukuran. Latarnya sama dengan `plum`.
- `public/og/*.png`: gambar pratinjau link, 1200×630px, satu per halaman (nama file project = slug). Teksnya menyatu di gambar, jadi buat ulang jika nama, peran, atau judul berubah.
- Ilustrasi Komcards dan Komship: potongan dari gambar yang sudah ada di project.

## Jangan dipakai

Gradien, glow, blur kaca, ikon hiasan, emoji di antarmuka, kartu berbayang, persentase kemampuan skill.

## Belum diputuskan

- [ ] Urutan alur pembayaran Komcards (API, Redis, RabbitMQ, consumer) perlu dikonfirmasi Risha.
- [ ] Izin menampilkan nama Nabati, Xendit, dan Pivot.
- [ ] Fayon ERP tetap tampil atau tidak.
- [ ] Email, LinkedIn, dan GitHub yang benar.
- [ ] Link Download CV ditambahkan di panel, dekat kontak, setelah PDF versi publik tersedia.
- [ ] Project pribadi (trading platform, MindShield) tampil atau tidak.
