/**
 * script.js
 * =========================================================
 * Menangani logika halaman Input Data (index.html):
 *   - Validasi form
 *   - Penyimpanan data ke Local Storage
 *   - Menampilkan notifikasi toast
 *   - Redirect ke halaman tabel data setelah simpan
 *   - Hamburger menu (mobile)
 *   - Counter karakter textarea
 * =========================================================
 */

// ── Konstanta kunci Local Storage ──────────────────────────
const STORAGE_KEY = 'siplay_data_layanan';

// ── Ambil elemen DOM ───────────────────────────────────────
const formLayanan    = document.getElementById('formLayanan');
const inputNama      = document.getElementById('nama');
const inputNIM       = document.getElementById('nim');
const selectLayanan  = document.getElementById('jenisLayanan');
const textKeterangan = document.getElementById('keterangan');
const charCountEl    = document.getElementById('charCount');
const btnSimpan      = document.getElementById('btnSimpan');
const btnReset       = document.getElementById('btnReset');
const hamburgerBtn   = document.getElementById('hamburgerBtn');
const navMenu        = document.getElementById('navMenu');
const toastContainer = document.getElementById('toastContainer');

// ── Hamburger Menu (Mobile Navigation) ─────────────────────
/**
 * Toggle menu mobile saat hamburger diklik.
 * Kelas 'open' ditambahkan/dihapus dari <ul id="navMenu">.
 */
hamburgerBtn.addEventListener('click', function () {
  navMenu.classList.toggle('open');
});

// Tutup menu ketika klik di luar area navbar
document.addEventListener('click', function (e) {
  if (!e.target.closest('.navbar')) {
    navMenu.classList.remove('open');
  }
});

// ── Character Counter pada Textarea Keterangan ─────────────
/**
 * Menampilkan hitungan karakter yang sudah diketik
 * secara real-time di bawah textarea.
 */
textKeterangan.addEventListener('input', function () {
  const jumlah = textKeterangan.value.length;
  charCountEl.textContent = `${jumlah} / 500 karakter`;

  // Beri warna merah saat mendekati batas
  charCountEl.style.color = jumlah > 450 ? '#EF4444' : '#94A3B8';
});

// ── Fungsi: Validasi Form ───────────────────────────────────
/**
 * Memeriksa seluruh field form.
 * @returns {Object} { valid: boolean, pesan: string }
 */
function validasiForm() {
  const nama      = inputNama.value.trim();
  const nim       = inputNIM.value.trim();
  const layanan   = selectLayanan.value;
  const keterangan = textKeterangan.value.trim();

  // Cek field kosong
  if (!nama) {
    return { valid: false, pesan: 'Nama mahasiswa tidak boleh kosong!' };
  }
  if (!nim) {
    return { valid: false, pesan: 'NIM tidak boleh kosong!' };
  }
  if (!layanan) {
    return { valid: false, pesan: 'Silakan pilih jenis layanan terlebih dahulu.' };
  }
  if (!keterangan) {
    return { valid: false, pesan: 'Keterangan tidak boleh kosong!' };
  }

  // Validasi NIM: hanya angka, panjang 5–20 digit
  const nimRegex = /^[0-9]{5,20}$/;
  if (!nimRegex.test(nim)) {
    return { valid: false, pesan: 'NIM harus berupa angka (5–20 digit).' };
  }

  return { valid: true, pesan: '' };
}

// ── Fungsi: Simpan Data ke Local Storage ───────────────────
/**
 * Mengambil data dari form, membungkusnya menjadi objek,
 * lalu menyimpannya ke Local Storage sebagai array JSON.
 * @returns {void}
 */
function simpanData() {
  // Ambil data yang sudah ada di Local Storage (jika ada)
  const dataLama = ambilSemuaData();

  // Buat objek data baru dengan ID unik berbasis timestamp
  const dataBaru = {
    id          : Date.now(),
    nama        : inputNama.value.trim(),
    nim         : inputNIM.value.trim(),
    jenisLayanan: selectLayanan.value,
    keterangan  : textKeterangan.value.trim(),
    tanggal     : new Date().toLocaleDateString('id-ID', {
                    day  : '2-digit',
                    month: 'long',
                    year : 'numeric'
                  })
  };

  // Tambahkan data baru ke array
  dataLama.push(dataBaru);

  // Simpan kembali ke Local Storage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataLama));
}

// ── Fungsi: Ambil Semua Data dari Local Storage ─────────────
/**
 * Mengambil dan mem-parse array data dari Local Storage.
 * @returns {Array} Array objek data layanan
 */
function ambilSemuaData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// ── Fungsi: Reset Form ──────────────────────────────────────
/**
 * Mengosongkan seluruh field form dan mereset counter karakter.
 */
function resetForm() {
  formLayanan.reset();
  charCountEl.textContent  = '0 / 500 karakter';
  charCountEl.style.color  = '#94A3B8';
  inputNama.focus();
}

// ── Fungsi: Tampilkan Toast Notifikasi ──────────────────────
/**
 * Menampilkan notifikasi toast di pojok kanan atas.
 * @param {string} pesan   - Teks pesan yang ditampilkan
 * @param {string} tipe    - 'success' | 'error'
 * @param {number} durasi  - Durasi tampil dalam milidetik (default: 3000)
 */
function tampilkanToast(pesan, tipe = 'success', durasi = 3000) {
  // Buat elemen toast
  const toast = document.createElement('div');
  toast.className = `toast toast-${tipe}`;

  // Ikon berdasarkan tipe
  const ikon = tipe === 'success' ? '✅' : '❌';

  toast.innerHTML = `
    <span class="toast-icon">${ikon}</span>
    <span>${pesan}</span>
  `;

  // Tambahkan ke container
  toastContainer.appendChild(toast);

  // Hapus toast setelah durasi habis (+ waktu animasi)
  setTimeout(() => {
    toast.remove();
  }, durasi + 400);
}

// ── Event: Klik Tombol Simpan ───────────────────────────────
/**
 * Handler utama untuk menyimpan data:
 * 1. Validasi form
 * 2. Jika tidak valid → tampilkan alert + toast error
 * 3. Jika valid → simpan ke LS → toast sukses → redirect
 */
btnSimpan.addEventListener('click', function () {
  const hasil = validasiForm();

  if (!hasil.valid) {
    // Tampilkan alert bawaan browser
    alert('⚠️ ' + hasil.pesan);

    // Tampilkan toast error
    tampilkanToast(hasil.pesan, 'error');
    return; // Hentikan proses, jangan simpan
  }

  // Data valid: simpan ke Local Storage
  simpanData();

  // Tampilkan toast sukses
  tampilkanToast('Data berhasil disimpan! Mengalihkan ke tabel data...', 'success', 2200);

  // Redirect ke halaman tabel data setelah 2.3 detik
  setTimeout(function () {
    window.location.href = 'data.html';
  }, 2300);
});

// ── Event: Klik Tombol Bersihkan Form ──────────────────────
btnReset.addEventListener('click', function () {
  // Konfirmasi reset jika ada isian
  const adaIsi = inputNama.value || inputNIM.value || textKeterangan.value;
  if (adaIsi) {
    if (confirm('Apakah Anda yakin ingin membersihkan seluruh isian form?')) {
      resetForm();
      tampilkanToast('Form berhasil dibersihkan.', 'success', 1500);
    }
  } else {
    resetForm();
  }
});