/* Halaman tetap lengkap tanpa file ini. JavaScript hanya mengatur:
   1. Menu di HP   2. Jendela foto besar */

// 1. MENU DI HP ------------------------------------------------------
const tombolMenu = document.querySelector(".tombol-menu");
const menu = document.querySelector("#menu");

function aturMenu(buka) {
  menu.classList.toggle("terbuka", buka);
  tombolMenu.setAttribute("aria-expanded", buka);
  tombolMenu.textContent = buka ? "Close" : "Menu";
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

// 2. JENDELA FOTO BESAR ----------------------------------------------
const jendela = document.querySelector(".lihat");
const fotoBesar = jendela.querySelector("img");
let daftar = []; // foto-foto di galeri yang sedang dibuka
let urutan = 0;

function tampilkan(i) {
  urutan = (i + daftar.length) % daftar.length; // dari yang terakhir kembali ke awal
  fotoBesar.src = daftar[urutan].href;
  fotoBesar.alt = daftar[urutan].querySelector("img").alt;
}

document.querySelectorAll(".galeri").forEach((galeri) => {
  const tautan = [...galeri.querySelectorAll("a")];
  tautan.forEach((a, i) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      daftar = tautan;
      tampilkan(i);
      jendela.showModal();
    });
  });
});

jendela.addEventListener("click", (e) => {
  const arah = Number(e.target.dataset.arah);
  if (arah) tampilkan(urutan + arah);
  // Klik tombol Close, atau klik area gelap di luar foto
  if (e.target === jendela || "tutup" in e.target.dataset) jendela.close();
});

jendela.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") tampilkan(urutan - 1);
  if (e.key === "ArrowRight") tampilkan(urutan + 1);
});
