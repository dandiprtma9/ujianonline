// ===============================
// CBT PREMIUM
// Evaluasi Pembelajaran
// script.js
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const kelas = document.getElementById("kelas").value.trim();
        const sekolah = document.getElementById("sekolah").value.trim();

        if (nama === "") {
            alert("Nama lengkap belum diisi.");
            document.getElementById("nama").focus();
            return;
        }

        if (kelas === "") {
            alert("Kelas belum diisi.");
            document.getElementById("kelas").focus();
            return;
        }

        if (sekolah === "") {
            alert("Asal sekolah belum diisi.");
            document.getElementById("sekolah").focus();
            return;
        }

        // Simpan ke localStorage
        localStorage.setItem("nama", nama);
        localStorage.setItem("kelas", kelas);
        localStorage.setItem("sekolah", sekolah);

        // Membuat data jawaban kosong
        const jawaban = {};

        for (let i = 1; i <= 30; i++) {
            jawaban[i] = "";
        }

        localStorage.setItem("jawaban", JSON.stringify(jawaban));

        // Reset nilai
        localStorage.setItem("benar", 0);
        localStorage.setItem("salah", 0);
        localStorage.setItem("nilai", 0);

        // Masuk ke halaman soal
        window.location.href = "soal.html";

    });

});