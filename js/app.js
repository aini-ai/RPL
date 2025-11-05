/**
 * File ini berisi logika aplikasi untuk:
 * 1. Menangani input form di index.html
 * 2. Menampilkan data di lihat-data.html
 */

// =================================================================
// FUNGSI UNTUK MENAMPILKAN NOTIFIKASI
// =================================================================
/**
 * Menampilkan pesan alert di halaman.
 * @param {string} message - Pesan yang akan ditampilkan.
 * @param {string} type - Tipe alert (e.g., 'success', 'danger').
 */
function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    if (alertContainer) {
        const alert = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        alertContainer.innerHTML = alert;
    }
}


// =================================================================
// LOGIKA UNTUK HALAMAN index.html (Form Input)
// =================================================================
const formInputNilai = document.getElementById('form-input-nilai');

// Cek apakah form ada di halaman ini
if (formInputNilai) {
    // Tambahkan event listener ke form
    formInputNilai.addEventListener('submit', async (e) => {
        e.preventDefault(); // Mencegah form submit default

        // 1. Ambil data dari form
        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const matkul = document.getElementById('matkul').value;
        const nilai = document.getElementById('nilai').value;

        const data = { nama, nim, matkul, nilai: parseFloat(nilai) };

        // 2. Panggil fungsi validasiInput() [Instruksi B.1]
        if (validasiInput(data)) {
            try {
                // 3. Jika valid, panggil simpanData() [Instruksi B.2]
                await simpanData(data);
                
                // Beri notifikasi berhasil [Instruksi Activity Diagram]
                showAlert('Data berhasil disimpan!', 'success');
                formInputNilai.reset(); // Kosongkan form
            } catch (error) {
                // Tampilkan error jika gagal simpan [Instruksi Activity Diagram]
                console.error("Error adding document: ", error);
                showAlert('Gagal menyimpan data. Coba lagi.', 'danger');
            }
        } else {
            // 4. Jika validasi gagal, tampilkan pesan
            showAlert('Validasi gagal. Pastikan semua field terisi dan nilai antara 0-100.', 'danger');
        }
    });
}

/**
 * [B.1] Fungsi validasiInput()
 * Memeriksa apakah data yang diinput sudah lengkap dan sesuai format.
 * @param {object} data - Objek data dari form.
 * @returns {boolean} - True jika valid, false jika tidak.
 */
function validasiInput(data) {
    // Komentar: Memeriksa apakah ada field yang kosong
    if (!data.nama || !data.nim || !data.matkul || data.nilai === null || isNaN(data.nilai)) {
        return false;
    }
    
    // Komentar: Memeriksa apakah nilai valid (0-100)
    if (data.nilai < 0 || data.nilai > 100) {
        return false;
    }
    
    return true; // Semua valid
}

/**
 * [B.2] Fungsi simpanData()
 * Menyimpan data ke database (Firestore).
 * @param {object} data - Objek data yang akan disimpan.
 */
async function simpanData(data) {
    // Komentar: Fungsi ini menyimpan data ke koleksi 'nilai' di Firestore
    try {
        await db.collection(COLLECTION_NAME).add(data);
        console.log("Document successfully written!");
    } catch (error) {
        console.error("Error writing document: ", error);
        throw error; // Lempar error agar bisa ditangkap oleh caller
    }
}


// =================================================================
// LOGIKA UNTUK HALAMAN lihat-data.html (Tabel Data)
// =================================================================
const dataTableBody = document.getElementById('data-table-body');

// Cek apakah tabel ada di halaman ini
if (dataTableBody) {
    // Panggil loadData() saat halaman dimuat
    document.addEventListener('DOMContentLoaded', loadData);
}

/**
 * [B.3] Fungsi loadData()
 * Mengambil dan menampilkan data dari database ke halaman web.
 */
async function loadData() {
    // Komentar: Fungsi ini mengambil data dari Firestore untuk ditampilkan di tabel
    const tableBody = document.getElementById('data-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="5" class="text-center">Memuat data...</td></tr>';

    try {
        // Mengambil kembali data [Instruksi C.Database Layer]
        const querySnapshot = await db.collection(COLLECTION_NAME).get();
        
        if (querySnapshot.empty) {
            tableBody.innerHTML = '<tr><td colspan="5" class="text-center">Belum ada data.</td></tr>';
            return;
        }

        let html = '';
        let index = 1;

        // Loop data dan buat baris tabel
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            html += `
                <tr>
                    <td>${index++}</td>
                    <td>${data.nama}</td>
                    <td>${data.nim}</td>
                    <td>${data.matkul}</td>
                    <td>${data.nilai}</td>
                </tr>
            `;
        });

        tableBody.innerHTML = html; // Tampilkan data ke tabel
        
    } catch (error) {
        console.error("Error getting documents: ", error);
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center">Gagal memuat data.</td></tr>';
    }
}