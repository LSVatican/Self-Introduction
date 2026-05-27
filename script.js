// Konfigurasi Supabase (Ganti dengan kredensial projek milikmu)
const SUPABASE_URL = "https://ipkeeirmtuhkodvzgmdr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlwa2VlaXJtdHVoa29kdnpnbWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODE2MDIsImV4cCI6MjA5NTQ1NzYwMn0.IwAuXkzCDwu7c0QItayZs-G8VwbHaWwXTAhd8PSGyKo";

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('identityForm');
const submitBtn = document.getElementById('submitBtn');
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');
const popupOverlay = document.getElementById('popupOverlay');

let isCaptchaVerified = false;

// Callback fungsi saat reCAPTCHA sukses diisi
window.correctCaptcha = function(response) {
    if(response.length !== 0) {
        isCaptchaVerified = true;
        validateForm();
    }
};

// Validasi Format Nomor HP menggunakan Regex (Wajib kode negara di depan, misal +62)
function validatePhone(phone) {
    const phoneRegex = /^\+([1-9]{1,4})[0-9]{6,14}$/;
    return phoneRegex.test(phone);
}

// Pantau input HP untuk validasi realtime
phoneInput.addEventListener('input', () => {
    if (validatePhone(phoneInput.value)) {
        phoneError.style.display = 'none';
    } else {
        phoneError.style.display = 'block';
    }
    validateForm();
});

// Cek kecocokan semua form sebelum mengaktifkan tombol submit
function validateForm() {
    const isPhoneValid = validatePhone(phoneInput.value);
    if (form.checkValidity() && isCaptchaVerified && isPhoneValid) {
        submitBtn.removeAttribute('disabled');
    } else {
        submitBtn.setAttribute('disabled', 'true');
    }
}

// Event saat Formulir di-Submit
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Mengambil data formulir
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = phoneInput.value;
    const address = document.getElementById('address').value;
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('message').value;

    submitBtn.innerText = "Mengirim...";
    submitBtn.setAttribute('disabled', 'true');

    // Kirim data ke Table Supabase bernama "self_introductions"
    const { data, error } = await supabase
        .from('self_introductions')
        .insert([
            { 
                full_name: fullName, 
                email: email, 
                phone: phone, 
                address: address, 
                birthdate: birthdate, 
                gender: gender, 
                message: message 
            }
        ]);

    if (error) {
        alert("Gagal menyimpan data: " + error.message);
        submitBtn.innerText = "Submit Data";
        submitBtn.removeAttribute('disabled');
    } else {
        // Tampilkan custom pop up sukses
        popupOverlay.classList.add('active');
        form.reset();
        grecaptcha.reset();
        isCaptchaVerified = false;
        submitBtn.innerText = "Submit Data";
        submitBtn.setAttribute('disabled', 'true');
    }
});

// Fungsi Tutup Pop Up
window.closePopup = function() {
    popupOverlay.classList.remove('active');
}
