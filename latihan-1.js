// 1. Buat variabel nama, umur, dan kampus lalu tampilkan ke console dengan format:
// Halo, nama saya [nama], umur saya [umur] tahun, kuliah di [kampus].

let nama = "Yazna";
let umur = 19;
let kampus = "Universitas Ivet Semarang";

console.log(
  `Halo, nama saya ${nama}, umur saya ${umur} tahun, kuliah di ${kampus}.`
);

// 2. Buat variabel x = 12 dan y = 4. Hitung:
// - Penjumlahan
// - Perkalian
// - Modulus

let x = 12;
let y = 4;
console.log("Penjumlahan: " + (x + y)); // 16
console.log("Perkalian: " + x * y); // 48
console.log("Modulus: " + (x % y)); // 0 (sisa di bagi 12 / 4)

// 3. Jika nilai = 75, buat perbandingan:
// Apakah nilai lebih besar dari 60?
// Apakah nilai sama dengan "75" (string)?
// Apakah nilai identik dengan "75" (string)?

let nilai = 75;

console.log(nilai > 60); // true
console.log(nilai == "75"); // true (hanya nilai yang di bandingkan)
console.log(nilai === "75"); // false (nilai & tipe di bandingkan)
