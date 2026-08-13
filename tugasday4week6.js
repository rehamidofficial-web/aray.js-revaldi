//soal 1
const stokKoperasi = [
  "Buku Tulis",
  "Pulpen",
  "Sabun Mandi",
  "Sikat Gigi",
  "sabun cuci",
  "sikat cuci",
  "pewangi pakaian",
  "handuk",
];
console.log("Inisialisasi Stok");
console.log("Stok Awal:", stokKoperasi);
console.log("");

//soal 2
stokKoperasi.push("Minyak Goreng", "Kopi Saset");
stokKoperasi.unshift("Mie Instan Promo");

console.log("Restock Barang Baru");
console.log("Stok setelah restock:", stokKoperasi);
console.log("");

// soal 3
let barangTerjual = stokKoperasi.shift();
console.log(" Barang Terjual & Rusak");
console.log("Barang terjual habis (dihapus):", barangTerjual);

let barangRusak = stokKoperasi.pop();
console.log("Barang rusak (dihapus):", barangRusak);

console.log("Stok setelah barang terjual & rusak ditarik:", stokKoperasi);
console.log("");

stokKoperasi.splice(3, 1, "Sikat Gigi Premium");

// soal 4
console.log("Koreksi Kesalahan Input");
console.log("Stok setelah koreksi:", stokKoperasi);
console.log("");

stokKoperasi.splice(2, 0, "Keripik kecubung");

//soal 5
console.log("Sisipan Barang Konsinyasi");
console.log("Stok setelah barang konsinyasi disisipkan:", stokKoperasi);
console.log("");

// soal 6
console.log("Fitur Pencarian");

let adaSabun = stokKoperasi.includes("Sabun Mandi");
if (adaSabun) {
  console.log("Pencarian 'Sabun Mandi': Tersedia");
} else {
  console.log("Pencarian 'Sabun Mandi': Tidak tersedia");
}

let posisiPulpen = stokKoperasi.indexOf("Pulpen");
if (posisiPulpen !== -1) {
  console.log(`Barang 'Pulpen' ditemukan pada rak indeks ke-${posisiPulpen}`);
} else {
  console.log("Barang tidak ditemukan di rak");
}
console.log("");

let laporanMingguan = stokKoperasi.slice(0, 3);

// soal 7
console.log("Laporan Mingguan");
console.log("3 Barang Teratas (Laporan):", laporanMingguan);
console.log("Stok Asli (Tidak Berubah):", stokKoperasi);
console.log("");

// soal 8
console.log("Seluruh Stok Akhir Koperasi");
for (let i = 0; i < stokKoperasi.length; i++) {
  console.log(`${i + 1}. ${stokKoperasi[i]}`);
}
console.log("");

//#tugas tantangan
//  Nama Method : join()
//  Fungsi      : Menggabungkan seluruh elemen array menjadi sebuah string teks dengan pemisah tertentu.
//  Sifat       : Non-mutating (tidak mengubah array asli, melainkan mengembalikan nilai berupa string baru).

let teksEtalase = stokKoperasi.join(" | ");

console.log("=== Fitur Tambahan: Teks Cetak Etalase (Method join) ===");
console.log("Daftar Etalase Hari Ini:");
console.log(teksEtalase);
