// Konfigurasi Supabase
// Ganti dengan kredensial proyek Supabase kamu sendiri
const SUPABASE_URL = "https://ipkeeirmtuhkodvzgmdr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwa2VlaXJtdHVoa29kdnpnbWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODE2MDIsImV4cCI6MjA5NTQ1NzYwMn0.IwAuXkzCDwu7c0QItayZs-G8VwbHaWwXTAhd8PSGyKo";

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('identityForm');
const submitBtn = document.getElementById('submitBtn');
const phoneInput = document.getElementById('phone');
const successPopup = document.getElementById('successPopup');

// Fungsi pemicu saat Google reCAPTCHA sukses diisi
function verifyCaptcha() {
    submitBtn.disabled = false; // Menyalakan tombol submit
}

// Fungsi jika reCAPTCHA kedaluwarsa
function expiredCaptcha() {
    submitBtn.disabled = true; // Mematikan kembali tombol submit
}

// Penanganan pengiriman data formulir
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Validasi Kode Negara Nomor HP (Regex memastikan diawali '+' diikuti kode negara & angka)
    const phoneRegex = /^\+[1-9]\d{1,14}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
        alert("Nomor HP tidak valid! Harus diawali dengan kode negara (contoh: +6281xxx)");
        return;
    }

    // 2. Ambil data dari elemen form
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = phoneInput.value;
    const address = document.getElementById('address').value;
    const birthDate = document.getElementById('birthDate').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('message').value;

    submitBtn.innerText = "Mengirim...";
    submitBtn.disabled = true;

    try {
        // 3. Masukkan data ke tabel Supabase bernama 'self_introduction'
        const { data, error } = await supabase
            .from('self_introduction')
            .insert([
                { 
                    full_name: fullName, 
                    email: email, 
                    phone: phone, 
                    address: address, 
                    birth_date: birthDate, 
                    gender: gender, 
                    message: message 
                }
            ]);

        if (error) throw error;

        // Munculkan custom pop up sukses jika berhasil
        successPopup.classList.add('active');
        form.reset();
        grecaptcha.reset(); // Reset widget reCAPTCHA

    } catch (error) {
        console.error("Error saving data:", error.message);
        alert("Gagal menyimpan data: " + error.message);
    } finally {
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim Data';
    }
});

// Fungsi menutup kustom pop up
function closePopup() {
    successPopup.classList.remove('active');
}
