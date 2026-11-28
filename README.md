# DataNusa — Statistik Indonesia

[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arrahman13/stats-site-01/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arrahman13/stats-site-01/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Portal statistik Indonesia yang berjalan sepenuhnya dari berkas statis,
tanpa satu pun permintaan jaringan. Dibuat untuk
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
di make.fun.

## Isinya

- **Beranda** — enam indikator utama 2024 (penduduk 281,6 juta jiwa; PDB
  Rp22.139 triliun; pertumbuhan 5,03%; inflasi 1,57%; TPT 4,91%;
  kemiskinan 9,03%), grafik pertumbuhan, dan lima provinsi terpadat.
- **Penduduk** — tren 2020–2024, tabel laju tumbuh, kepadatan provinsi di
  Pulau Jawa, dan ringkasan tenaga kerja.
- **Ekonomi** — PDB dan PDB per kapita, grafik pertumbuhan 2015–2024,
  grafik inflasi 2015–2024, dan pemilih tahun untuk melihat detail per tahun.
- **Daerah** — tabel 10 provinsi terpadat yang bisa diurutkan (klik judul
  kolom), dicari, dan disaring menurut pulau.
- **Grafik** — tiga deret waktu dengan pengalih metrik dan tabel angka yang
  sama persis dengan grafiknya.

Semua angka berasal dari publikasi resmi **Badan Pusat Statistik (BPS)**
dan **Bank Indonesia**, dengan tahun dan sumber tercantum di setiap
indikator, grafik, dan tabel. Semua grafik digambar sebagai SVG dari data
situs sendiri — tanpa gambar stok dan tanpa pustaka dari jaringan.

## Cara menjalankan

Sajikan `app/` dengan server statis apa saja, lalu buka `index.html`:

```sh
cd app && python3 -m http.server 8080
```

Situs responsif: tata letak menyesuaikan dari desktop sampai lebar ponsel.

## Struktur

- `main.ts` — program penyerahan (Node 22): menyalin `app/` dan
  `screenshots/` ke `/output` dan menulis `dossier.json`.
- `app/index.html` — kerangka situs dan navigasi.
- `app/style.css` — seluruh gaya (font sistem, tanpa unduhan).
- `app/data.js` — semua angka terverifikasi beserta sumbernya.
- `app/charts.js` — pembuat grafik batang dan garis SVG.
- `app/views.js` — perender lima halaman dan semua kontrolnya.
- `app/main.js` — router hash.
- `vendor/makefun-frontend.ts` — pustaka dossier make.fun (tidak diubah).
- `screenshots/` — empat tangkapan layar asli dari situs ini.
