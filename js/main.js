/* Halaman tetap bisa dibaca tanpa file ini. JavaScript hanya menambah:
   1. Tautan WhatsApp   2. Menu HP   3. Rak koleksi   4. Gambar besar */

// 1. TAUTAN WHATSAPP -------------------------------------------------
// Pakai kode negara tanpa tanda + dan tanpa 0 di depan, misalnya 62812xxxxxxxx.
const NOMOR_WA = "6280000000000";

document.querySelectorAll("[data-wa]").forEach((tautan) => {
  tautan.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(tautan.dataset.wa)}`;
  tautan.target = "_blank";
  tautan.rel = "noopener";
});

// 2. MENU HP ---------------------------------------------------------
const tombolMenu = document.querySelector(".tombol-menu");
const menu = document.querySelector("#menu");

function aturMenu(buka) {
  menu.classList.toggle("terbuka", buka);
  tombolMenu.setAttribute("aria-expanded", buka);
  tombolMenu.textContent = buka ? "Tutup" : "Menu";
}

tombolMenu.addEventListener("click", () => {
  aturMenu(!menu.classList.contains("terbuka"));
});

menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) aturMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("terbuka")) {
    aturMenu(false);
    tombolMenu.focus();
  }
});

// 3. RAK KOLEKSI -----------------------------------------------------
const rak = document.querySelector(".rak");
const geser = document.querySelector(".geser");
const [kiri, kanan] = geser.querySelectorAll("button");

function perbaruiGeser() {
  const sisa = rak.scrollWidth - rak.clientWidth;
  geser.hidden = sisa < 2;
  kiri.disabled = rak.scrollLeft < 2;
  kanan.disabled = rak.scrollLeft > sisa - 2;
}

geser.addEventListener("click", (e) => {
  const arah = Number(e.target.dataset.geser);
  if (!arah) return;
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rak.scrollBy({ left: arah * rak.clientWidth * 0.8, behavior: diam ? "auto" : "smooth" });
});

rak.addEventListener("scroll", perbaruiGeser, { passive: true });
window.addEventListener("resize", perbaruiGeser);
perbaruiGeser();

// 4. GAMBAR BESAR ----------------------------------------------------
const jendela = document.querySelector(".lihat");
const gambarBesar = jendela.querySelector("img");
const judul = jendela.querySelector("p");
const daftar = [...document.querySelectorAll(".petak a")];
let urutan = 0;

function tampilkan(i) {
  urutan = (i + daftar.length) % daftar.length; // dari yang terakhir kembali ke awal
  const tautan = daftar[urutan];
  gambarBesar.src = tautan.href;
  gambarBesar.alt = tautan.querySelector("img").alt;
  judul.textContent = tautan.dataset.judul;
}

daftar.forEach((tautan, i) => {
  tautan.addEventListener("click", (e) => {
    e.preventDefault();
    tampilkan(i);
    jendela.showModal();
  });
});

jendela.addEventListener("click", (e) => {
  const arah = Number(e.target.dataset.arah);
  if (arah) tampilkan(urutan + arah);
  // Klik tombol Tutup, atau klik area gelap di luar jendela
  if (e.target === jendela || "tutup" in e.target.dataset) jendela.close();
});

jendela.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") tampilkan(urutan - 1);
  if (e.key === "ArrowRight") tampilkan(urutan + 1);
});
