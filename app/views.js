// views.js — halaman-halaman DataNusa. Setiap halaman dirender dari data.js,
// jadi angka di kartu, grafik, dan tabel selalu konsisten satu sama lain.

import { INDICATORS, GROWTH, INFLATION, POPULATION, PROVINCES, FACTS, SOURCES, YEAR_NOTES, formatId } from "./data.js";
import { barChart, lineChart, shareBar } from "./charts.js";

function sourceLine(source) {
  return `<p class="source">Sumber: ${source}</p>`;
}

function card(ind) {
  return `<article class="card">
    <a class="card-link" href="${ind.route}" aria-label="Lihat ${ind.label}">
      <span class="card-label">${ind.label}</span>
      <span class="card-value">${ind.display}<span class="card-unit"> ${ind.unit}</span></span>
      <span class="card-change">${ind.change}</span>
      <span class="card-note">${ind.note}</span>
      <span class="card-meta">${ind.year} · ${ind.source}</span>
    </a>
  </article>`;
}

// ---------- BERANDA ----------
export function renderOverview(root) {
  const top5 = [...PROVINCES].slice(0, 5);
  root.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Indonesia</p>
    <h1>Indonesia dalam angka, <span>jelas dan terverifikasi.</span></h1>
    <p class="lede">Enam indikator utama, deret sepuluh tahun, dan sepuluh provinsi
    terpadat — semuanya dari publikasi resmi Badan Pusat Statistik (BPS)
    dan Bank Indonesia, dengan tahun dan sumber tercantum di setiap angka.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/ekonomi">Lihat Ekonomi 2024</a>
      <a class="btn" href="#/daerah">Tabel Provinsi</a>
    </div>
  </section>
  <section aria-labelledby="indikator">
    <h2 id="indikator">Indikator utama 2024</h2>
    <div class="cards">${INDICATORS.map(card).join("")}</div>
  </section>
  <section class="split" aria-labelledby="tren">
    <div>
      <h2 id="tren">Pertumbuhan ekonomi 2015–2024</h2>
      <p class="muted">PDB tumbuh 5,03% pada 2024 setelah 5,05% pada 2023. Kontraksi
      −2,07% pada 2020 adalah dampak pandemi COVID-19; pemulihan 2022
      mencapai 5,31%.</p>
      <div class="chart-box" data-chart="growth-mini"></div>
      ${sourceLine(SOURCES.brsPdb)}
      <p><a class="textlink" href="#/grafik">Buka semua grafik →</a></p>
    </div>
    <div>
      <h2>Provinsi terpadat</h2>
      <ol class="toplist">
        ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span>
          <span class="prov-name">${p.name}</span>
          <span class="prov-pop">${formatId(p.pop)} jt</span>
          <span class="prov-share">${formatId(p.share, 1)}%</span></li>`).join("")}
      </ol>
      <p class="muted">Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, Jawa Tengah —
      menampung 46,2% penduduk Indonesia.</p>
      <p><a class="textlink" href="#/daerah">Lihat 10 provinsi →</a></p>
    </div>
  </section>
  <section class="facts" aria-labelledby="fakta">
    <h2 id="fakta">Sekilas Indonesia</h2>
    <dl class="factgrid">
      <div><dt>Pulau</dt><dd>${FACTS.islands}</dd></div>
      <div><dt>Luas daratan</dt><dd>${FACTS.landArea}</dd></div>
      <div><dt>Provinsi</dt><dd>${FACTS.provinces}</dd></div>
      <div><dt>Penduduk di Pulau Jawa</dt><dd>${formatId(FACTS.javaShare)}%</dd></div>
      <div><dt>Sektor terbesar PDB</dt><dd>${FACTS.topSector} (${formatId(FACTS.topSectorShare)}%)</dd></div>
      <div><dt>IPM 2023</dt><dd>${formatId(FACTS.ipm2023)}</dd></div>
    </dl>
    ${sourceLine(SOURCES.bps)}
  </section>`;
  root.querySelector('[data-chart="growth-mini"]').appendChild(
    barChart(GROWTH, {
      height: 260,
      label: "Pertumbuhan ekonomi Indonesia 2015–2024",
      valueLabel: (v) => `${formatId(v)}%`,
      yFormat: (v) => `${formatId(v, 0)}%`,
    }),
  );
}

// ---------- PENDUDUK ----------
export function renderPenduduk(root) {
  root.innerHTML = `
  <section>
    <p class="eyebrow">Kependudukan</p>
    <h1>Penduduk Indonesia</h1>
    <p class="lede">281,6 juta jiwa pada pertengahan 2024 — bertambah 2,9 juta jiwa
    dari 278,7 juta pada 2023. Laju tumbuh melambat perlahan: 1,13% (2022),
    1,06% (2023), 1,04% (2024).</p>
  </section>
  <section aria-labelledby="tren-penduduk">
    <h2 id="tren-penduduk">Tren jumlah penduduk 2020–2024</h2>
    <div class="chart-box" data-chart="pop-line"></div>
    ${sourceLine(SOURCES.penduduk)}
  </section>
  <section aria-labelledby="tabel-penduduk">
    <h2 id="tabel-penduduk">Jumlah penduduk per tahun</h2>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Tahun</th><th>Jumlah (juta jiwa)</th><th>Laju tumbuh</th></tr></thead>
      <tbody>
        ${POPULATION.map((p) => `<tr><td>${p.year}</td><td>${formatId(p.value)}</td><td>${formatId(p.growth)}%</td></tr>`).join("")}
      </tbody>
    </table></div>
    ${sourceLine("BPS, proyeksi pertengahan tahun hasil Sensus Penduduk 2020")}
  </section>
  <section class="split" aria-labelledby="kepadatan">
    <div>
      <h2 id="kepadatan">Kepadatan di Pulau Jawa</h2>
      <p class="muted">55,93% penduduk tinggal di Pulau Jawa. DKI Jakarta adalah provinsi
      terpadat di Indonesia.</p>
      <div class="table-wrap"><table class="data">
        <thead><tr><th>Provinsi</th><th>Kepadatan (jiwa/km²)</th></tr></thead>
        <tbody>
          ${[...PROVINCES].filter((p) => p.density).sort((a, b) => b.density - a.density).map((p) =>
            `<tr><td>${p.name}</td><td>${p.density.toLocaleString("id-ID")}</td></tr>`).join("")}
        </tbody>
      </table></div>
      ${sourceLine(SOURCES.penduduk)}
    </div>
    <div>
      <h2>Tenaga kerja</h2>
      <dl class="factgrid">
        <div><dt>Angkatan kerja</dt><dd>${formatId(FACTS.workforce)} jt</dd></div>
        <div><dt>Pengangguran</dt><dd>${formatId(FACTS.unemployed)} jt</dd></div>
        <div><dt>TPT</dt><dd>4,91%</dd></div>
        <div><dt>Penduduk miskin</dt><dd>${formatId(FACTS.poorPeople)} jt (9,03%)</dd></div>
      </dl>
      <p class="muted">TPT Agustus 2024 turun 0,41 poin dari Agustus 2023 (5,32%).
      Kemiskinan Maret 2024 turun dari 9,36% pada Maret 2023.</p>
      ${sourceLine(`${SOURCES.sakernas} · ${SOURCES.kemiskinan}`)}
    </div>
  </section>`;
  root.querySelector('[data-chart="pop-line"]').appendChild(
    lineChart(POPULATION, {
      height: 300,
      label: "Jumlah penduduk Indonesia 2020–2024",
      valueLabel: (v) => `${formatId(v)} jt`,
      yFormat: (v) => `${formatId(v, 0)}`,
    }),
  );
}

// ---------- EKONOMI ----------
export function renderEkonomi(root) {
  const years = GROWTH.map((g) => g.year);
  root.innerHTML = `
  <section>
    <p class="eyebrow">Perekonomian</p>
    <h1>Ekonomi Indonesia 2024</h1>
    <p class="lede">PDB atas dasar harga berlaku Rp22.139,0 triliun — naik dari
    Rp20.892,4 triliun pada 2023. PDB per kapita Rp78,6 juta
    (US$4.960,3). Ekonomi tumbuh 5,03%.</p>
  </section>
  <section aria-labelledby="pdb">
    <h2 id="pdb">PDB dan PDB per kapita</h2>
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Uraian</th><th>2023</th><th>2024</th></tr></thead>
      <tbody>
        <tr><td>PDB atas dasar harga berlaku</td><td>Rp20.892,4 T</td><td>Rp22.139,0 T</td></tr>
        <tr><td>PDB per kapita</td><td>—</td><td>Rp78,6 jt (US$4.960,3)</td></tr>
        <tr><td>Pertumbuhan ekonomi (c-to-c)</td><td>5,05%</td><td>5,03%</td></tr>
        <tr><td>Pertumbuhan Triwulan IV (y-on-y)</td><td>—</td><td>5,02%</td></tr>
      </tbody>
    </table></div>
    ${sourceLine(SOURCES.brsPdb)}
    <p class="muted">Lapangan usaha terbesar: industri pengolahan (18,98% PDB).
    Pertumbuhan tertinggi: jasa lainnya (9,80%). Konsumsi rumah tangga
    tetap menjadi penopang utama dari sisi pengeluaran.</p>
  </section>
  <section aria-labelledby="grafik-tumbuh">
    <h2 id="grafik-tumbuh">Pertumbuhan ekonomi 2015–2024</h2>
    <div class="chart-box" data-chart="growth-bar"></div>
    ${sourceLine(SOURCES.brsPdb)}
  </section>
  <section aria-labelledby="grafik-inflasi">
    <h2 id="grafik-inflasi">Inflasi tahunan 2015–2024</h2>
    <div class="chart-box" data-chart="inflation-line"></div>
    ${sourceLine(`${SOURCES.brsIhk} · ${SOURCES.bi}`)}
    <p class="muted">Inflasi 2024 sebesar 1,57% adalah yang terendah sejak BPS pertama
    kali menghitung inflasi pada 1958. Inflasi inti Desember 2024: 2,26%;
    IHK Desember 2024: 106,80. Sasaran inflasi Bank Indonesia 2024:
    2,5±1%.</p>
  </section>
  <section aria-labelledby="per-tahun">
    <h2 id="per-tahun">Lihat per tahun</h2>
    <p class="muted">Pilih tahun untuk melihat pertumbuhan dan inflasi tahun itu.</p>
    <label class="field">Tahun
      <select id="year-select">
        ${years.map((y) => `<option value="${y}"${y === 2024 ? " selected" : ""}>${y}</option>`).join("")}
      </select>
    </label>
    <div class="year-detail" id="year-detail"></div>
  </section>`;

  root.querySelector('[data-chart="growth-bar"]').appendChild(
    barChart(GROWTH, {
      height: 300,
      label: "Pertumbuhan ekonomi Indonesia 2015–2024",
      valueLabel: (v) => `${formatId(v)}%`,
      yFormat: (v) => `${formatId(v, 0)}%`,
    }),
  );
  root.querySelector('[data-chart="inflation-line"]').appendChild(
    lineChart(INFLATION, {
      height: 300,
      label: "Inflasi tahunan Indonesia 2015–2024",
      valueLabel: (v) => `${formatId(v)}%`,
      yFormat: (v) => `${formatId(v, 0)}%`,
    }),
  );

  const detail = root.querySelector("#year-detail");
  const select = root.querySelector("#year-select");
  const showYear = () => {
    const y = Number(select.value);
    const g = GROWTH.find((d) => d.year === y);
    const f = INFLATION.find((d) => d.year === y);
    detail.innerHTML = `<dl class="factgrid">
      <div><dt>Pertumbuhan ekonomi ${y}</dt><dd>${formatId(g.value)}%</dd></div>
      <div><dt>Inflasi ${y}</dt><dd>${formatId(f.value)}%</dd></div>
    </dl>
    <p class="muted">${YEAR_NOTES[y]}</p>
    ${sourceLine(`${SOURCES.brsPdb} · ${SOURCES.bi}`)}`;
  };
  select.addEventListener("change", showYear);
  showYear();
}

// ---------- DAERAH ----------
export function renderDaerah(root) {
  root.innerHTML = `
  <section>
    <p class="eyebrow">Daerah</p>
    <h1>Provinsi terpadat 2024</h1>
    <p class="lede">Sepuluh provinsi terpadat menampung 72,1% penduduk Indonesia.
    Klik judul kolom untuk mengurutkan, ketik untuk mencari, atau saring
    menurut pulau.</p>
  </section>
  <section aria-labelledby="tabel-provinsi">
    <h2 id="tabel-provinsi">Jumlah penduduk menurut provinsi</h2>
    <div class="controls">
      <label class="field grow">Cari provinsi
        <input id="prov-search" type="search" placeholder="mis. Jawa, Sumatera…" autocomplete="off">
      </label>
      <div class="chip-row" role="group" aria-label="Saring menurut pulau">
        <button class="chip active" data-island="Semua">Semua pulau</button>
        <button class="chip" data-island="Jawa">Jawa</button>
        <button class="chip" data-island="Sumatera">Sumatera</button>
        <button class="chip" data-island="Sulawesi">Sulawesi</button>
      </div>
    </div>
    <div class="table-wrap"><table class="data" id="prov-table">
      <thead><tr>
        <th><button class="sort" data-key="rank">#</button></th>
        <th><button class="sort" data-key="name">Provinsi</button></th>
        <th><button class="sort" data-key="island">Pulau</button></th>
        <th><button class="sort" data-key="pop">Penduduk (juta jiwa)</button></th>
        <th><button class="sort" data-key="share">Pangsa</button></th>
        <th>Kepadatan (jiwa/km²)</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    <p class="muted" id="prov-count"></p>
    ${sourceLine(SOURCES.penduduk)}
    <p class="muted">Kepadatan dicantumkan bila terverifikasi dari tabel BPS 2024;
    tanda — berarti belum terverifikasi untuk tabel ini.</p>
  </section>`;

  const body = root.querySelector("#prov-body");
  const count = root.querySelector("#prov-count");
  const search = root.querySelector("#prov-search");
  const chips = [...root.querySelectorAll(".chip")];
  let sortKey = "rank";
  let sortDir = 1;
  let island = "Semua";

  const paint = () => {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES.map((p, i) => ({ ...p, rank: i + 1 }))
      .filter((p) => (island === "Semua" || p.island === island))
      .filter((p) => !q || p.name.toLowerCase().includes(q));
    rows.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === "number") return (va - vb) * sortDir;
      return String(va).localeCompare(String(vb), "id") * sortDir;
    });
    body.innerHTML = rows.map((p) => `<tr>
      <td>${p.rank}</td>
      <td>${p.name}</td>
      <td>${p.island}</td>
      <td>${formatId(p.pop)}</td>
      <td><span class="share-cell">${shareBar(p.share)}${formatId(p.share, 1)}%</span></td>
      <td>${p.density ? p.density.toLocaleString("id-ID") : "—"}</td>
    </tr>`).join("") || `<tr><td colspan="6">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>`;
    count.textContent = `${rows.length} dari 10 provinsi ditampilkan.`;
    root.querySelectorAll(".sort").forEach((b) => {
      b.classList.toggle("sorted", b.dataset.key === sortKey);
      b.textContent = b.textContent.replace(/ [▲▼]$/, "") + (b.dataset.key === sortKey ? (sortDir === 1 ? " ▲" : " ▼") : "");
    });
  };
  root.querySelectorAll(".sort").forEach((b) => b.addEventListener("click", () => {
    if (sortKey === b.dataset.key) sortDir *= -1;
    else { sortKey = b.dataset.key; sortDir = 1; }
    paint();
  }));
  chips.forEach((c) => c.addEventListener("click", () => {
    island = c.dataset.island;
    chips.forEach((x) => x.classList.toggle("active", x === c));
    paint();
  }));
  search.addEventListener("input", paint);
  paint();
}

// ---------- GRAFIK ----------
export function renderGrafik(root) {
  root.innerHTML = `
  <section>
    <p class="eyebrow">Grafik</p>
    <h1>Grafik deret waktu</h1>
    <p class="lede">Tiga deret utama 2015–2024 (penduduk 2020–2024). Pilih metrik
    untuk mengganti grafik besar; tabel di bawahnya selalu menampilkan
    angka yang sama dengan grafik.</p>
  </section>
  <section aria-labelledby="grafik-utama">
    <h2 id="grafik-utama">Grafik utama</h2>
    <div class="chip-row" role="group" aria-label="Pilih metrik">
      <button class="chip active" data-metric="growth">Pertumbuhan ekonomi</button>
      <button class="chip" data-metric="inflation">Inflasi</button>
      <button class="chip" data-metric="population">Jumlah penduduk</button>
    </div>
    <div class="chart-box" id="main-chart"></div>
    <p class="muted" id="chart-note"></p>
    <div class="table-wrap"><table class="data" id="metric-table">
      <thead><tr><th>Tahun</th><th>Nilai</th></tr></thead>
      <tbody id="metric-body"></tbody>
    </table></div>
    <p id="metric-source"></p>
  </section>
  <section aria-labelledby="grafik-lain">
    <h2 id="grafik-lain">Ketiga deret, berdampingan</h2>
    <div class="chart-grid">
      <figure><figcaption>Pertumbuhan ekonomi (% per tahun)</figcaption>
        <div data-chart="g1"></div>${sourceLine(SOURCES.brsPdb)}</figure>
      <figure><figcaption>Inflasi tahunan (% y-on-y)</figcaption>
        <div data-chart="g2"></div>${sourceLine(SOURCES.bi)}</figure>
      <figure><figcaption>Jumlah penduduk (juta jiwa)</figcaption>
        <div data-chart="g3"></div>${sourceLine(SOURCES.penduduk)}</figure>
    </div>
  </section>`;

  const METRICS = {
    growth: {
      label: "Pertumbuhan ekonomi Indonesia 2015–2024",
      points: GROWTH,
      unit: "%",
      note: "PDB tumbuh 5,03% pada 2024; kontraksi −2,07% pada 2020.",
      source: SOURCES.brsPdb,
      chart: (pts) => barChart(pts, { height: 320, label: "Pertumbuhan ekonomi Indonesia 2015–2024", valueLabel: (v) => `${formatId(v)}%`, yFormat: (v) => `${formatId(v, 0)}%` }),
    },
    inflation: {
      label: "Inflasi tahunan Indonesia 2015–2024",
      points: INFLATION,
      unit: "%",
      note: "Inflasi 2024 sebesar 1,57% adalah yang terendah sejak 1958.",
      source: `${SOURCES.brsIhk} · ${SOURCES.bi}`,
      chart: (pts) => lineChart(pts, { height: 320, label: "Inflasi tahunan Indonesia 2015–2024", valueLabel: (v) => `${formatId(v)}%`, yFormat: (v) => `${formatId(v, 0)}%` }),
    },
    population: {
      label: "Jumlah penduduk Indonesia 2020–2024",
      points: POPULATION,
      unit: "juta jiwa",
      note: "Penduduk bertambah 11,4 juta jiwa dalam lima tahun.",
      source: SOURCES.penduduk,
      chart: (pts) => lineChart(pts, { height: 320, label: "Jumlah penduduk Indonesia 2020–2024", valueLabel: (v) => `${formatId(v)} jt`, yFormat: (v) => `${formatId(v, 0)}` }),
    },
  };

  const box = root.querySelector("#main-chart");
  const note = root.querySelector("#chart-note");
  const tbody = root.querySelector("#metric-body");
  const src = root.querySelector("#metric-source");
  const chips = [...root.querySelectorAll("[data-metric]")];
  const show = (key) => {
    const m = METRICS[key];
    box.replaceChildren(m.chart(m.points));
    note.textContent = m.note;
    tbody.innerHTML = m.points.map((p) => `<tr><td>${p.year}</td><td>${formatId(p.value)} ${m.unit}</td></tr>`).join("");
    src.innerHTML = `<p class="source">Sumber: ${m.source}</p>`;
    chips.forEach((c) => c.classList.toggle("active", c.dataset.metric === key));
  };
  chips.forEach((c) => c.addEventListener("click", () => show(c.dataset.metric)));
  show("growth");

  root.querySelector('[data-chart="g1"]').appendChild(
    barChart(GROWTH, { height: 220, label: "Pertumbuhan ekonomi", valueLabel: (v) => `${formatId(v)}%`, yFormat: (v) => `${formatId(v, 0)}%` }));
  root.querySelector('[data-chart="g2"]').appendChild(
    lineChart(INFLATION, { height: 220, label: "Inflasi tahunan", valueLabel: (v) => `${formatId(v)}%`, yFormat: (v) => `${formatId(v, 0)}%` }));
  root.querySelector('[data-chart="g3"]').appendChild(
    lineChart(POPULATION, { height: 220, label: "Jumlah penduduk", valueLabel: (v) => `${formatId(v)} jt`, yFormat: (v) => `${formatId(v, 0)}` }));
}
