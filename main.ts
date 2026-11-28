// DataNusa — program penyerahan (Node 22, pustaka standar saja).
// Menyalin app/ dan screenshots/ dari samping berkas ini ke /output,
// lalu menulis /output/dossier.json — ringkasan yang dibaca juri
// (tangkapan layar, berkas dan byte muatan pertama, dan sumber situs) —
// dengan pustaka make.fun yang divendor. Biarkan vendor/makefun-frontend.ts
// apa adanya: pemeriksa mengharuskan dossier.json sama byte per byte
// dengan yang ditulis salinan pustaka miliknya sendiri.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Batas pemeriksa (reference/gate.json): hanya text_max_bytes yang
// membentuk byte dossier; sisanya menolak entri yang memang akan ditolak
// pemeriksa (lebih dari 4 tangkapan layar atau satu di atas 256 KiB;
// lebih dari 993 berkas dan direktori di app/ atau 16 MiB berkas app/:
// app/ dihitung berdampingan dengan batas 1000 entri /output sendiri,
// bersama screenshots/ dan dossier.json).
// Penilai menjalankan program ini dua kali dan kedua hasil harus sama byte
// per byte. Bangun dossier dua kali dari keadaan masukan yang sama —
// sebelum ada yang ditulis — dan pastikan identik, supaya
// ketidakdeterminisan ketahuan di sini, bukan di penilai. (Membangun
// ulang sesudah dossier.json ditulis akan membaca berkas itu juga,
// jadi perbandingan itu harus dilakukan sebelum penulisan.)
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
const again = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
// buildDossier mengembalikan Uint8Array: bandingkan byte per byte,
// bukan referensi objeknya.
if (!Buffer.from(again).equals(Buffer.from(dossier))) {
  throw new Error("dossier.json is not deterministic across builds");
}
writeFileSync(join(out, "dossier.json"), dossier);
