// main.js — router hash DataNusa. Rute: #/ (Beranda), #/penduduk,
// #/ekonomi, #/daerah, #/grafik. Rute tak dikenal kembali ke Beranda.

import { renderOverview, renderPenduduk, renderEkonomi, renderDaerah, renderGrafik } from "./views.js";

const ROUTES = {
  "": renderOverview,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  daerah: renderDaerah,
  grafik: renderGrafik,
};

const view = document.getElementById("view");
const links = [...document.querySelectorAll(".nav a")];

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[hash] ? hash : "";
}

function render() {
  const route = currentRoute();
  view.innerHTML = "";
  ROUTES[route](view);
  links.forEach((a) => a.classList.toggle("active", a.dataset.route === route));
  document.title =
    route === ""
      ? "DataNusa — Statistik Indonesia"
      : `DataNusa — ${links.find((a) => a.dataset.route === route).textContent} · Statistik Indonesia`;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
