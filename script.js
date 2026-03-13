// Menampilkan tanggal saat ini di console (opsional) [cite: 195]
console.log(Date());

// Mendapatkan tanggal dan menampilkannya di elemen ID "tanggal" [cite: 197, 198]
let tanggal = new Date();
document.getElementById("tanggal").innerHTML = tanggal;

// Fungsi untuk menampilkan alert tombol [cite: 199, 201]
function tampil() {
    alert("Halo! Anda baru saja mengklik tombol.");
}

// Fungsi untuk menampilkan alert perkenalan [cite: 203, 204]
function show() {
    alert("Halo, nama saya Beller, salam kenal!");
}