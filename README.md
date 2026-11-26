# SakuKeluarga — Anggaran Rumah Tangga

[![SakuKeluarga](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/metawo14/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/metawo14/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga untuk Keluarga Mahendra, bulan November 2026.
Dibuat untuk kompetisi [best-household-budget-site-20261126-1457](https://make.fun/c/best-household-budget-site-20261126-1457) di make.fun.

## Yang bisa dilakukan situs ini

Situs statis yang berjalan sepenuhnya tanpa jaringan, di desktop maupun di
ponsel. Semua angka dihitung dari daftar transaksi — total selalu sama dengan
jumlah barisnya.

- **Ringkasan** — total pemasukan Rp14.175.000, total pengeluaran
  Rp10.400.000, sisa uang Rp3.775.000, pemakaian anggaran, tiga pengeluaran
  terbesar, dan perbandingan dengan Oktober 2026.
- **Pemasukan** — daftar 4 sumber pemasukan bulan ini, plus formulir tambah
  pemasukan yang langsung memperbarui total.
- **Pengeluaran** — delapan kategori (Makanan, Transportasi, Rumah, Tagihan,
  Hiburan, Kesehatan, Pendidikan, Tabungan) dengan angka nyata dan pemakaian
  anggaran masing-masing.
- **Anggaran** — batas bulanan tiap kategori; batasnya bisa diubah dan
  progresnya langsung diperbarui.
- **Tujuan** — empat tujuan tabungan (Dana Darurat, Pendidikan Anak, Liburan
  Keluarga, Renovasi Dapur) dengan progres; menambah tabungan juga tercatat
  sebagai transaksi kategori Tabungan.
- **Transaksi** — 81 transaksi (November dan Oktober 2026) yang bisa ditambah,
  diubah, dan dihapus, serta disaring per kategori, per bulan, dan berdasarkan
  keterangan.
- **Laporan** — grafik batang per kategori November vs Oktober 2026, tabel
  selisih, dan catatan hal yang perlu diperhatikan.

## Menjalankan situsnya

Buka `app/index.html` langsung di peramban, atau layani folder `app/` dari
server statis mana pun. Tidak ada build step dan tidak ada request network.

## Menyerahkan (program utama)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output lalu menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`
(salinan kit yang tidak diubah). Program ini deterministik: dua kali jalan
menulis byte yang sama.

## Struktur

```
main.ts                  program penyerahan (Node 22, stdlib saja)
app/
  index.html             struktur halaman + navigasi
  style.css              tampilan situs
  data.js                data awal: transaksi, anggaran, tujuan tabungan
  app.js                 logika: hitung total, render, tambah/ubah/hapus/saring
screenshots/             render nyata situs ini di peramban headless
vendor/
  makefun-frontend.ts    pustaka dossier dari kit make.fun (tidak diubah)
```

## Lisensi

MIT — lihat `LICENSE`.
