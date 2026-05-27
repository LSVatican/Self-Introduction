// GANTI DENGAN KREDENSIAL PROYEK SUPABASE ANDA
const SUPABASE_URL = "https://ipkeeirmtuhkodvzgmdr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwa2VlaXJtdHVoa29kdnpnbWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODE2MDIsImV4cCI6MjA5NTQ1NzYwMn0.IwAuXkzCDwu7c0QItayZs-G8VwbHaWwXTAhd8PSGyKo";

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM Elements
const form = document.getElementById('identityForm');
const btnSubmit = document.getElementById('btnSubmit');
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');

const confirmOverlay = document.getElementById('confirmOverlay');
const successOverlay = document.getElementById('successOverlay');

const btnCancel = document.getElementById('btnCancel');
const btnConfirmSend = document.getElementById('btnConfirmSend');
const btnCloseSuccess = document.getElementById('btnCloseSuccess');

// Validasi Nomor HP Terformat Kode Negara (Contoh: +62 atau +1 dst)
function validatePhone(phone) {
    const regex = /^\+([0-9]{1,4})[0-9]{6,14}$/;
    return regex.test(phone);
}

// Trigger Pop-up Konfirmasi
btnSubmit.addEventListener('click', () => {
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    if (!validatePhone(phoneInput.value)) {
        phoneError.style.display = 'block';
        phoneInput.focus();
        return;
    } else {
        phoneError.style.display = 'none';
    }

    // Tampilkan pop-up konfirmasi kustom
    confirmOverlay.classList.add('active');
});

// Batal Kirim
btnCancel.addEventListener('click', () => {
    confirmOverlay.classList.remove('active');
});

// Konfirmasi Kirim -> Proses Simpan ke Supabase
btnConfirmSend.addEventListener('click', async () => {
    confirmOverlay.classList.remove('active');
    
    const genderSelected = document.querySelector('input[name="gender"]:checked').value;

    const formData = {
        full_name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: phoneInput.value,
        address: document.getElementById('address').value,
        birth_date: document.getElementById('birthDate').value,
        gender: genderSelected,
        message: document.getElementById('message').value
    };

    try {
        // Otomatis menyimpan ke tabel 'self_introduction'
        const { data, error } = await supabase
            .from('self_introduction')
            .insert([formData]);

        if (error) throw error;

        // Tampilkan pop-up sukses kustom
        successOverlay.classList.add('active');
        form.reset();

    } catch (err) {
        alert("Gagal menyimpan data: " + err.message);
    }
});

// Tutup Pop-up Sukses
btnCloseSuccess.addEventListener('click', () => {
    successOverlay.classList.remove('active');
});
