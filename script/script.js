// ==========================================
// 1. FITUR COUNTDOWN TIMER
// ==========================================
const targetDate = new Date("Aug 8, 2026 10:00:00").getTime();

const countdownFunction = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Hitung Hari, Jam, Menit, Detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan hasil di HTML
    document.getElementById("countdown").innerHTML = `${days} Hari ${hours} Jam ${minutes} Menit ${seconds} Detik`;

    // Jika waktu hitung mundur habis
    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "ACARA SEDANG BERLANGSUNG!";
    }
}, 1000);

// ==========================================
// FITUR RSVP & DAFTAR HADIR (Tersusun ke Bawah)
// ==========================================

// Fungsi untuk mengambil data dan menyusunnya di bawah form
function tampilkanDaftarHadir() {
    const listElemen = document.getElementById('daftarHadirList');
    listElemen.innerHTML = ""; // Bersihkan daftar lama sebelum menyusun ulang

    // Ambil data dari penyimpanan browser (localStorage)
    const dataTamu = JSON.parse(localStorage.getItem('reuniTamu')) || [];

    // Susun data tamu ke bawah
    dataTamu.forEach(tamu => {
        const li = document.createElement('li');
        
        // Atur warna label status (Hadir/Tidak Hadir)
        const badgeClass = tamu.status === 'Hadir' ? 'badge-hadir' : 'badge-tidakhadir';
        
        li.innerHTML = `
            <div class="tamu-info">
                <strong>${tamu.nama}</strong> 
                <span class="tamu-angkatan">Angkatan ${tamu.angkatan}</span>
            </div>
            <span class="${badgeClass}">${tamu.status}</span>
        `;
        
        // Menggunakan prepend agar yang terbaru berada di susunan paling atas
        listElemen.prepend(li);
    });
}

// Jalankan fungsi ini saat halaman pertama kali dibuka agar data lama tetap tersusun
tampilkanDaftarHadir();

// Logika ketika tombol "Kirim Konfirmasi" diklik
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload
    
    const nama = document.getElementById('nama').value;
    const angkatan = document.getElementById('angkatan').value;
    const status = document.getElementById('status').value;

    // Ambil data lama, lalu tambah data baru
    const dataTamu = JSON.parse(localStorage.getItem('reuniTamu')) || [];
    dataTamu.push({ nama, angkatan, status });

    // Simpan kembali ke penyimpanan browser
    localStorage.setItem('reuniTamu', JSON.stringify(dataTamu));

    // Perbarui susunan daftar di bawah form secara otomatis
    tampilkanDaftarHadir();
    
    // Reset form agar inputan kosong kembali
    this.reset();
});

// ==========================================
// 3. FITUR KONTROL AUDIO (PLAY / PAUSE)
// ==========================================
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerHTML = "⏸️ Pause Music";
        musicBtn.style.backgroundColor = "#34d399";
        musicBtn.style.color = "white";
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = "🎵 Play Music";
        musicBtn.style.backgroundColor = "white";
        musicBtn.style.color = "#1e293b";
    }
});