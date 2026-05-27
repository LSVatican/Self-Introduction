// Konfigurasi Supabase
// GANTI dengan URL dan Anon Key proyek Supabase Anda sendiri
const SUPABASE_URL = "https://ipkeeirmtuhkodvzgmdr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwa2VlaXJtdHVoa29kdnpnbWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODE2MDIsImV4cCI6MjA5NTQ1NzYwMn0.IwAuXkzCDwu7c0QItayZs-G8VwbHaWwXTAhd8PSGyKo";

const supabase = genSupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function genSupabaseClient(url, key) {
    if (url === "URL_SUPABASE_ANDA" || !url) {
        return null; 
    }
    return supabase.createClient(url, key);
}

const submitBtn = document.getElementById('submitBtn');
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');

// Callback saat reCAPTCHA berhasil dicentang
function correctCaptcha() {
    submitBtn.disabled = false;
    submitBtn.classList.add('active');
}

// Validasi Format Nomor HP (Harus diawali kode negara seperti +62, +1, dll)
function validatePhone(phone) {
    const phoneRegex = /^\+([1-9]{1,4})[0-9]{6,14}$/;
    return phoneRegex.test(phone);
}

// Handling Submit Formulir
document.getElementById('identityForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const phoneValue = phoneInput.value.trim();

    // Jalankan validasi nomor HP
    if (!validatePhone(phoneValue)) {
        phoneError.style.display = 'block';
        phoneInput.focus();
        return;
    } else {
        phoneError.style.display = 'none';
    }

    // Ambil semua data form
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('message').value;

    if (!supabase) {
        alert("Konfigurasi Supabase belum diisi! Silakan lengkapi URL dan Anon Key di script.js");
        return;
    }

    try {
        // Simpan ke tabel bernama 'self_introduction'
        const { data, error } = await supabase
            .from('self_introduction')
            .insert([
                { 
                    full_name: fullName, 
                    email: email, 
                    phone: phoneValue, 
                    address: address, 
                    birthdate: birthdate, 
                    gender: gender, 
                    message: message 
                }
            ]);

        if (error) throw error;

        // Tampilkan Custom Pop Up Sukses jika berhasil
        document.getElementById('popupSuccess').classList.add('show');
        document.getElementById('identityForm').reset();
        
        // Reset reCAPTCHA dan tombol submit
        grecaptcha.reset();
        submitBtn.disabled = true;
        submitBtn.classList.remove('active');

    } catch (error) {
        alert('Terjadi kesalahan saat menyimpan data: ' + error.message);
    }
});

// Fungsi Tutup Pop-Up
function closePopup() {
    document.getElementById('popupSuccess').classList.remove('show');
}
