let daftarProduk = [
  { nama: "Hijab Pashimina", harga: 45000 },
  { nama: "Hijab Segi Empat", harga: 35000 },
  { nama: "Hijab Instan/Bergo", harga: 40000 },
  { nama: "Hijab Khimar/Syar'i", harga: 60000 },
  { nama: "Hijab Sport", harga: 50000 }
];

daftarProduk.forEach(function (item) {
  console.log(item.nama + " - Rp" + item.harga);
});