// DataNusa — seluruh angka di bawah ini angka resmi yang sudah diverifikasi
// dari publikasi Badan Pusat Statistik (BPS) dan Bank Indonesia.
// Setiap indikator mencantumkan tahun dan sumbernya di halaman yang menampilkannya.
//
// Verifikasi (diperiksa 28 Nov 2026):
// - Penduduk 2024: 281,6 juta jiwa — BPS, proyeksi pertengahan tahun (SP2024: 281.603.800)
// - PDB 2024: Rp22.139,0 triliun (ADHB); per kapita Rp78,6 jt / US$4.960,3
//   — BPS, BRS No. 17/02/Th. XXVIII, 5 Februari 2025
// - Pertumbuhan ekonomi 2024: 5,03% (2023: 5,05%) — BPS, BRS yang sama
// - Inflasi 2024: 1,57% yoy Desember (terendah sejak 1958); IHK 106,80
//   — BPS, BRS No. 01/01/Th. XXVIII, 2 Januari 2025; Bank Indonesia
// - TPT Agustus 2024: 4,91% (7,47 juta pengangguran; angkatan kerja 152,11 juta)
//   — BPS, Booklet Sakernas Agustus 2024
// - Kemiskinan Maret 2024: 9,03% (25,22 juta jiwa) — BPS, Profil Kemiskinan Maret 2024
// - Deret pertumbuhan 2015–2024 dan inflasi 2015–2024: BPS / Bank Indonesia
// - Provinsi 2024: BPS, Infografik Jumlah Penduduk menurut Provinsi 2024
// - Kepadatan provinsi di Jawa 2024: BPS (dirangkum dari tabel kepadatan provinsi)
// - 55,93% penduduk tinggal di Pulau Jawa — BPS 2024

export const SOURCES = {
  bps: "Badan Pusat Statistik (BPS)",
  brsPdb: "BPS, BRS No. 17/02/Th. XXVIII, 5 Feb 2025",
  brsIhk: "BPS, BRS No. 01/01/Th. XXVIII, 2 Jan 2025",
  sakernas: "BPS, Booklet Sakernas Agustus 2024",
  kemiskinan: "BPS, Profil Kemiskinan di Indonesia Maret 2024",
  penduduk: "BPS, Jumlah Penduduk menurut Provinsi 2024",
  bi: "Bank Indonesia, Tabel Target Inflasi",
};

// Indikator utama — kartu di Beranda.
export const INDICATORS = [
  {
    id: "penduduk",
    label: "Jumlah Penduduk",
    value: 281.6,
    unit: "juta jiwa",
    display: "281,6",
    change: "+1,04% per tahun",
    year: "2024",
    source: SOURCES.penduduk,
    note: "Negara berpenduduk terbanyak ke-4 di dunia.",
    route: "#/penduduk",
  },
  {
    id: "pdb",
    label: "PDB (harga berlaku)",
    value: 22139.0,
    unit: "triliun rupiah",
    display: "Rp22.139",
    change: "Rp20.892 T pada 2023",
    year: "2024",
    source: SOURCES.brsPdb,
    note: "PDB per kapita Rp78,6 juta (US$4.960,3).",
    route: "#/ekonomi",
  },
  {
    id: "tumbuh",
    label: "Pertumbuhan Ekonomi",
    value: 5.03,
    unit: "persen (c-to-c)",
    display: "5,03%",
    change: "2023: 5,05%",
    year: "2024",
    source: SOURCES.brsPdb,
    note: "Triwulan IV-2024 tumbuh 5,02% (y-on-y).",
    route: "#/ekonomi",
  },
  {
    id: "inflasi",
    label: "Inflasi (y-on-y)",
    value: 1.57,
    unit: "persen",
    display: "1,57%",
    change: "Des 2023: 2,61%",
    year: "Des 2024",
    source: SOURCES.brsIhk,
    note: "Inflasi tahun kalender terendah sejak 1958.",
    route: "#/ekonomi",
  },
  {
    id: "tpt",
    label: "Tingkat Pengangguran Terbuka",
    value: 4.91,
    unit: "persen",
    display: "4,91%",
    change: "Agu 2023: 5,32%",
    year: "Agu 2024",
    source: SOURCES.sakernas,
    note: "7,47 juta pengangguran dari 152,11 juta angkatan kerja.",
    route: "#/penduduk",
  },
  {
    id: "miskin",
    label: "Tingkat Kemiskinan",
    value: 9.03,
    unit: "persen",
    display: "9,03%",
    change: "Mar 2023: 9,36%",
    year: "Mar 2024",
    source: SOURCES.kemiskinan,
    note: "25,22 juta jiwa penduduk miskin.",
    route: "#/penduduk",
  },
];

// Pertumbuhan ekonomi tahunan, % (BPS).
export const GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Inflasi tahunan Desember y-on-y, % (BPS / Bank Indonesia).
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Jumlah penduduk, juta jiwa, pertengahan tahun (BPS).
export const POPULATION = [
  { year: 2020, value: 270.2, growth: 1.25 },
  { year: 2021, value: 272.68, growth: 0.92 },
  { year: 2022, value: 275.77, growth: 1.13 },
  { year: 2023, value: 278.7, growth: 1.06 },
  { year: 2024, value: 281.6, growth: 1.04 },
];

// Sepuluh provinsi berpenduduk terbanyak, 2024 (BPS).
// pangsa = penduduk / 281,6 juta; kepadatan hanya dicantumkan bila terverifikasi.
export const PROVINCES = [
  { name: "Jawa Barat", island: "Jawa", pop: 50.35, share: 17.9, density: 1359 },
  { name: "Jawa Timur", island: "Jawa", pop: 41.81, share: 14.8, density: 870 },
  { name: "Jawa Tengah", island: "Jawa", pop: 37.89, share: 13.5, density: 1104 },
  { name: "Sumatera Utara", island: "Sumatera", pop: 15.59, share: 5.5, density: null },
  { name: "Banten", island: "Jawa", pop: 12.43, share: 4.4, density: 1329 },
  { name: "DKI Jakarta", island: "Jawa", pop: 10.68, share: 3.8, density: 16165 },
  { name: "Sulawesi Selatan", island: "Sulawesi", pop: 9.46, share: 3.4, density: null },
  { name: "Lampung", island: "Sumatera", pop: 9.42, share: 3.3, density: null },
  { name: "Sumatera Selatan", island: "Sumatera", pop: 8.84, share: 3.1, density: null },
  { name: "Riau", island: "Sumatera", pop: 6.73, share: 2.4, density: null },
];

// Fakta penunjang (semua dari BPS 2024).
export const FACTS = {
  islands: "17.380 pulau",
  landArea: "1.890.180 km²",
  provinces: 38,
  javaShare: 55.93,
  topSector: "Industri pengolahan",
  topSectorShare: 18.98,
  fastestSector: "Jasa lainnya",
  fastestSectorGrowth: 9.8,
  ihk: 106.8,
  coreInflation: 2.26,
  gdpPerCapitaUsd: 4960.3,
  workforce: 152.11,
  unemployed: 7.47,
  poorPeople: 25.22,
  ipm2023: 73.55,
};

// Detail per tahun untuk pemilih tahun di halaman Ekonomi:
// pertumbuhan + inflasi + catatan singkat tahun itu.
export const YEAR_NOTES = {
  2015: "Pertumbuhan di bawah 5% di tengah pelemahan harga komoditas global.",
  2016: "Pertumbuhan kembali di atas 5%; inflasi 3,02% dalam sasaran.",
  2017: "Pertumbuhan stabil 5,07%; inflasi 3,61% masih dalam sasaran 4±1%.",
  2018: "Pertumbuhan tertinggi pra-pandemi, 5,17%; inflasi 3,13%.",
  2019: "Pertumbuhan 5,02%; inflasi 2,72%, terendah dalam lima tahun itu.",
  2020: "Kontraksi −2,07% akibat pandemi COVID-19; inflasi 1,68%.",
  2021: "Pemulihan 3,70%; inflasi 1,87% di tengah harga yang masih lemah.",
  2022: "Rebound 5,31% seiring pembukaan aktivitas; inflasi melonjak 5,51%.",
  2023: "Pertumbuhan 5,05%; inflasi kembali ke 2,61% dalam sasaran.",
  2024: "Pertumbuhan 5,03%; inflasi 1,57%, terendah sejak 1958.",
};

export function formatId(n, decimals = 2) {
  return n.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
