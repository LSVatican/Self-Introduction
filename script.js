// Konfigurasi Supabase
const SUPABASE_URL = "https://github.com/dausxd/Self-Introduction.git"; 
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwa2VlaXJtdHVoa29kdnpnbWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODE2MDIsImV4cCI6MjA5NTQ1NzYwMn0.IwAuXkzCDwu7c0QItayZs-G8VwbHaWwXTAhd8PSGyKo";
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM Elements
const form = document.getElementById('identityForm');
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');
const captchaCode = document.getElementById('captchaCode');
const captchaInput = document.getElementById('captchaInput');
const refreshCaptcha = document.getElementById('refreshCaptcha');
const submitBtn = document.getElementById('submitBtn');
const successPopup = document.getElementById('successPopup');
const closePopupBtn = document.getElementById('closePopupBtn');

let generatedCaptcha = "";

// 1. Generate Custom Captcha
function generateCaptchaFunc() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    generatedCaptcha = result;
    captchaCode.innerText = generatedCaptcha;
    validateForm(); // Cek ulang form setelah captcha berubah
}

// 2. Validasi Nomor HP (Mesti ada kode negara ex: +62, +1, dll)
function validatePhone(phone) {
    // Regex mengecek tanda + diikuti kode negara dan nomor (min 7 digit total)
    const phoneRegex = /^\+([1-9]{1,4})[0-9]{6,14}$/;
    return phoneRegex.test(phone);
}

// 3. Validasi Seluruh Form Real-time untuk Aktivasi Tombol Submit
function validateForm() {
    const isPhoneValid = validatePhone(phoneInput.value);
    const isCaptchaValid = captchaInput.value.trim().toUpperCase() === generatedCaptcha;
    const isFormFilled = form.checkValidity(); // check status required html5

    if (!isPhoneValid && phoneInput.value.length > 0) {
        phoneError.style.display = "block";
    } else {
        phoneError.style.display = "none";
    }

    // Tombol menyala HANYA JIKA seluruh input valid & captcha sukses dimasukkan
    if (isPhoneValid && isCaptchaValid && isFormFilled) {
        submitBtn.removeAttribute('disabled');
    } else {
        submitBtn.setAttribute('disabled', 'true');
    }
}

// Event Listeners untuk Validasi Real-time
form.addEventListener('input', validateForm);
captchaInput.addEventListener('input', validateForm);
refreshCaptcha.addEventListener('click', generateCaptchaFunc);

// 4. Handle Submit Form ke Supabase
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.innerText = "Mengirim...";
    submitBtn.setAttribute('disabled', 'true');

    const dataInput = {
        nama_lengkap: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        nomor_hp: phoneInput.value,
        alamat: document.getElementById('address').value,
        tanggal_lahir: document.getElementById('birthDate').value,
        jenis_kelamin: document.getElementById('gender').value,
        pesan: document.getElementById('message').value
    };

    try {
        // Mengirim data ke tabel bernama 'self_introduction'
        const { error } = await supabase
            .from('self_introduction')
            .insert([dataInput]);

        if (error) throw error;

        // Tampilkan Custom Pop-up Berhasil
        successPopup.classList.add('active');
        form.reset();
        generateCaptchaFunc();

    } catch (err) {
        alert("Gagal menyimpan data: " + err.message);
    } finally {
        submitBtn.innerText = "Submit Data";
    }
});

// Tutup Pop-up
closePopupBtn.addEventListener('click', () => {
    successPopup.classList.remove('active');
});

// Jalankan captcha saat pertama kali load
window.onload = generateCaptchaFunc;
