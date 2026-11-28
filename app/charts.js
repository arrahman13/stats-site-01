// charts.js — pembuat grafik SVG dari data (tanpa pustaka, tanpa gambar).
// Semua grafik digambar dari angka di data.js, jadi yang tampil di grafik
// selalu sama dengan yang tertulis di tabel.

const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}

function niceMax(values) {
  const m = Math.max(...values);
  if (m <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(m)));
  return Math.ceil(m / step) * step;
}

// Grafik batang: points = [{year, value}], valueLabel = fn(v) -> teks label.
export function barChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 46;
  const padR = 14;
  const padT = 26;
  const padB = 34;
  const color = opts.color || "#0b5cad";
  const negColor = opts.negColor || "#c2410c";
  const zeroLine = opts.zeroLine !== false;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", opts.label || "Grafik batang");
  svg.classList.add("chart");

  const values = points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = niceMax(values);
  const lo = min < 0 ? Math.floor(min) : 0;
  const plotH = h - padT - padB;
  const plotW = w - padL - padR;
  const y = (v) => padT + ((max - v) / (max - lo)) * plotH;
  const y0 = y(0);

  // Garis grid + label sumbu Y.
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = lo + ((max - lo) * i) / ticks;
    const yy = y(v);
    el("line", { x1: padL, y1: yy, x2: w - padR, y2: yy, class: "grid" }, svg);
    const t = el("text", { x: padL - 8, y: yy + 4, class: "axis", "text-anchor": "end" }, svg);
    t.textContent = opts.yFormat ? opts.yFormat(v) : String(Math.round(v * 100) / 100);
  }
  if (zeroLine && lo < 0) {
    el("line", { x1: padL, y1: y0, x2: w - padR, y2: y0, class: "zero" }, svg);
  }

  const slot = plotW / points.length;
  const bw = Math.min(46, slot * 0.62);
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(p.value, 0));
    const bottom = y(Math.min(p.value, 0));
    el("rect", {
      x: cx - bw / 2,
      y: top,
      width: bw,
      height: Math.max(1, bottom - top),
      rx: 3,
      fill: p.value < 0 ? negColor : color,
      class: "bar",
    }, svg);
    const lab = el("text", { x: cx, y: (p.value < 0 ? bottom + 15 : top - 7), class: "bar-label", "text-anchor": "middle" }, svg);
    lab.textContent = opts.valueLabel ? opts.valueLabel(p.value) : String(p.value);
    const yr = el("text", { x: cx, y: h - 12, class: "axis", "text-anchor": "middle" }, svg);
    yr.textContent = String(p.year);
  });
  return svg;
}

// Grafik garis: points = [{year, value}]; titik + label nilai di setiap titik.
export function lineChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 52;
  const padR = 20;
  const padT = 26;
  const padB = 34;
  const color = opts.color || "#0b5cad";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", opts.label || "Grafik garis");
  svg.classList.add("chart");

  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = Math.floor((min - span * 0.15) * 10) / 10;
  const hi = Math.ceil((max + span * 0.15) * 10) / 10;
  const plotH = h - padT - padB;
  const plotW = w - padL - padR;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;

  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = lo + ((hi - lo) * i) / ticks;
    const yy = y(v);
    el("line", { x1: padL, y1: yy, x2: w - padR, y2: yy, class: "grid" }, svg);
    const t = el("text", { x: padL - 8, y: yy + 4, class: "axis", "text-anchor": "end" }, svg);
    t.textContent = opts.yFormat ? opts.yFormat(v) : String(Math.round(v * 100) / 100);
  }

  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  el("path", { d, fill: "none", stroke: color, "stroke-width": 2.5, "stroke-linejoin": "round", class: "line" }, svg);
  points.forEach((p, i) => {
    el("circle", { cx: x(i), cy: y(p.value), r: 4.5, fill: "#fff", stroke: color, "stroke-width": 2.5, class: "dot" }, svg);
    const lab = el("text", { x: x(i), y: y(p.value) - 10, class: "bar-label", "text-anchor": "middle" }, svg);
    lab.textContent = opts.valueLabel ? opts.valueLabel(p.value) : String(p.value);
    const yr = el("text", { x: x(i), y: h - 12, class: "axis", "text-anchor": "middle" }, svg);
    yr.textContent = String(p.year);
  });
  return svg;
}

// Bilah horizontal untuk pangsa provinsi (0–20%). Mengembalikan potongan
// HTML (dipakai di dalam innerHTML tabel), bukan elemen DOM.
export function shareBar(share, color = "#0b5cad") {
  const width = ((share / 20) * 100).toFixed(1);
  return `<span class="sharebar"><span class="sharebar-fill" style="width:${width}%;background:${color}"></span></span>`;
}
