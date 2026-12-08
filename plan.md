# Rencana Website Profil Sekolah

## Tujuan

Membuat website profil sekolah yang informatif, menarik, mudah digunakan di ponsel maupun desktop, dan bisa dijalankan langsung di browser. Implementasi hanya menggunakan HTML, CSS, dan JavaScript murni—tanpa framework, library, atau dependensi tambahan.

## Sasaran Pengunjung

- Calon siswa dan orang tua yang ingin mengenal sekolah.
- Siswa, alumni, dan masyarakat yang mencari informasi kegiatan sekolah.

## Struktur Halaman

Website menggunakan halaman beranda dan halaman kategori terpisah agar informasi sekolah tetap lengkap dan mudah ditemukan. Semua navigasi serta tombol diarahkan ke halaman/section lokal; tidak ada tautan aksi menuju situs lain.

1. **Beranda** — hero, identitas singkat, enam konsentrasi, dan pintasan ke semua kategori.
2. **Profil** — Selayang Pandang, sejarah, visi-misi, dan keunggulan sekolah.
3. **Konsentrasi keahlian** — direktori tiga bidang keahlian dan enam halaman detail terpisah, masing-masing dengan satu foto utama, galeri sesuai jumlah foto yang tersedia, serta informasi konsentrasi.
4. **Fasilitas** — daftar sarana belajar dan placeholder untuk foto yang belum tersedia.
5. **Tenaga Pendidik** — pimpinan, struktur organisasi, direktori 54 tenaga pendidik, tenaga kependidikan, dan catatan akurasi data.
6. **Layanan** — unit produksi, Bursa Kerja Khusus, arsip lowongan lama, diagram alur penanganan siswa, serta layanan pendukung.
7. **Kegiatan** — berita dan prestasi yang tercantum pada dokumentasi sekolah.
8. **SPMB** — informasi tahun ajaran 2027/2028 dan kontak person.
9. **Kontak** — alamat, telepon, email, media sosial, dan peta navigasi lokal.
10. **Footer bersama** — navigasi antarhalaman, identitas sekolah, dan tahun hak cipta.

## Arah Desain

- Gunakan tampilan modern, ramah, dan terpercaya dengan ruang kosong yang cukup.
- Pilih warna utama biru tua untuk kesan tepercaya, dipadukan dengan warna aksen hangat seperti kuning atau oranye. Warna dapat disesuaikan dengan identitas sekolah.
- Gunakan tipografi sans-serif yang jelas, ukuran judul bertingkat, dan teks isi yang nyaman dibaca.
- Gunakan foto hero dan logo lokal yang disediakan di `assets/`; tampilkan placeholder untuk foto lain yang belum tersedia.
- Susun konten dalam kartu sederhana dengan sudut membulat dan bayangan tipis, tanpa efek berlebihan.
- Terapkan tata letak responsif: navigasi ringkas dan konten satu kolom di layar kecil, beberapa kolom di layar lebar.

## Interaksi JavaScript

- Menu navigasi seluler dapat dibuka dan ditutup, dengan status aksesibel.
- Tautan antarhalaman dan navigasi section tetap berada di dalam situs.
- Tombol kembali ke atas ditampilkan setelah halaman digulir.
- Tahun hak cipta pada footer dapat diisi otomatis.
- Interaksi tetap berfungsi tanpa animasi; hormati preferensi `prefers-reduced-motion`.

## Rencana Berkas

- `html/index.html` — struktur semantik dan konten halaman.
- `html/profil.html`, `html/konsentrasi-keahlian.html`, `html/perhotelan.html`, `html/kuliner.html`, `html/ulw.html`, `html/pplg.html`, `html/tkjt.html`, `html/dkv.html`, `html/fasilitas.html`, `html/tenaga-pendidik.html`, `html/layanan.html`, `html/kegiatan.html`, `html/spmb.html`, dan `html/kontak.html` — konten kategori dan detail.
- `css/style.css` — warna, tipografi, tata letak, dan aturan responsif.
- `js/script.js` — perilaku menu, gulir, tombol kembali ke atas, dan tahun footer.
- `assets/hero.jpg` dan `assets/logo_wira.png` — gambar yang sudah tersedia.
- `assets/perhotelan/`, `assets/kuliner/`, `assets/ulw/`, `assets/pplg/`, `assets/tkjt/`, dan `assets/dkv/` — folder foto tiap konsentrasi. Gunakan `utama.jpg` untuk foto utama; seluruh foto lain yang tersedia ditampilkan pada galeri.
- `assets/` — foto kepala sekolah dan berita/kegiatan yang tersedia; aset untuk tenaga pendidik, fasilitas, dan prestasi dapat ditambahkan bertahap.

Semua aset dan berkas harus dimuat langsung oleh halaman. Jangan menambahkan package manager, framework, library, bundler, atau layanan backend.

## Tahapan Pengerjaan

1. Tentukan nama sekolah, identitas warna, informasi kontak, program, dan foto yang akan digunakan.
2. Susun informasi terverifikasi dari dokumentasi ke halaman kategori yang sesuai.
3. Bangun kerangka semantik setiap halaman dan navigasi lokal.
4. Terapkan sistem warna, tipografi, komponen, dan tata letak responsif di `css/style.css`.
5. Tambahkan interaksi yang diperlukan dengan JavaScript murni di `js/script.js`.
6. Periksa tampilan ponsel/desktop, navigasi dengan keyboard, tautan lokal, dan placeholder gambar.

## Kriteria Selesai

- Informasi dalam dokumentasi tersedia pada halaman kategori yang sesuai dan dapat diakses melalui navigasi lokal.
- Tampilan tetap terbaca dan rapi pada layar kecil maupun besar.
- Menu seluler dapat digunakan dengan keyboard dan menyampaikan status buka/tutup.
- Gambar informatif memiliki teks alternatif; aset yang belum tersedia ditandai dengan placeholder.
- Tidak ada dependensi selain HTML, CSS, dan JavaScript murni.
- Konten contoh atau placeholder ditandai agar mudah diganti dengan informasi sekolah yang sebenarnya.
