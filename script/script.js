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
    const countdownEl = document.getElementById("countdown");
    if (countdownEl) {
        countdownEl.innerHTML = `${days} Hari ${hours} Jam ${minutes} Menit ${seconds} Detik`;
    }

    // Jika waktu hitung mundur habis
    if (distance < 0) {
        clearInterval(countdownFunction);
        if (countdownEl) {
            countdownEl.innerHTML = "ACARA SEDANG BERLANGSUNG!";
        }
    }
}, 1000);

// ==========================================
// 2. FITUR RSVP & DAFTAR HADIR (Koneksi Google Sheets)
// ==========================================
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw8cQG_LBFyFhl-jVjZrsfjtfgWqf-tduxq5MRQ_luq57sgTWF8LA-rZtNGl7IGyeo9YQ/exec";

// Fungsi untuk mengambil data dari Google Sheets dan menyusunnya di bawah form
async function tampilkanDaftarHadir() {
    const listElemen = document.getElementById('daftarHadirList');
    if (!listElemen) return;
    
    listElemen.innerHTML = "<li>Memuat daftar hadir...</li>"; 

    try {
        const response = await fetch(SCRIPT_URL);
        const dataTamu = await response.json();
        
        listElemen.innerHTML = ""; // Bersihkan daftar lama sebelum menyusun ulang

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
    } catch (error) {
        console.error("Gagal mengambil data dari Google Sheets:", error);
        listElemen.innerHTML = "<li>Gagal memuat daftar hadir.</li>";
    }
}

// Jalankan fungsi ini saat halaman pertama kali dibuka
document.addEventListener("DOMContentLoaded", tampilkanDaftarHadir);

// Logika ketika tombol "Kirim Konfirmasi" diklik
const rsvpForm = document.getElementById('rsvpForm');
if (rsvpForm) {
    rsvpForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // Mencegah halaman reload
        
        const nama = document.getElementById('nama').value;
        const angkatan = document.getElementById('angkatan').value;
        const status = document.getElementById('status').value;
        
        const submitBtn = this.querySelector('button[type="submit"]') || this.querySelector('.btn-submit');
        if (submitBtn) {
            submitBtn.innerText = "Mengirim...";
            submitBtn.disabled = true;
        }

        const formData = { nama, angkatan, status };

        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.status === 'success') {
                alert(`Terima kasih ${nama}! Konfirmasi kehadiran berhasil dikirim.`);
                this.reset(); // Reset form agar inputan kosong kembali
                tampilkanDaftarHadir(); // Perbarui susunan daftar secara realtime
            } else {
                throw new Error("Gagal menyimpan data.");
            }
        } catch (error) {
            alert("Terjadi kesalahan koneksi. Silakan coba kirim ulang!");
            console.error(error);
        } finally {
            if (submitBtn) {
                submitBtn.innerText = "Kirim Konfirmasi";
                submitBtn.disabled = false;
            }
        }
    });
}

// ==========================================
// 3. FITUR KONTROL AUDIO (PLAY / PAUSE)
// ==========================================
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (musicBtn && bgMusic) {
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
}
