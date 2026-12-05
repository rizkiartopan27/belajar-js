let teman = ["Budi", "Sari", "Andi"];
let angka = [10, 20, 30, 40, 50];

console.log(teman[0]);      // Budi
console.log(teman[2]);      // Andi
console.log(teman.length);  // 3

teman.push("Dewi");

for (let i = 0; i < teman.length; i++) {
  console.log("Halo, " + teman[i]);
}

for (let i = 0; i < angka.length; i++) {
  console.log (angka[i] * 2 );
}
