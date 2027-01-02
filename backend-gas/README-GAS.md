# Backend GAS BKMZ

1. Buat Spreadsheet baru, buka **Extensions > Apps Script**, hapus isi editor, tempel seluruh `Code.gs`.
2. Jalankan fungsi **setup** sekali (izinkan akses). Semua sheet + data 25 MZ + contoh Itikaf/AFAZ/Galeri otomatis dibuat.
3. **Deploy > New deployment > Web app**: Execute as **Me**, Who has access **Anyone**. Salin URL `/exec`.
4. URL itu tidak ditampilkan di web. Untuk menggantinya: klik 5x teks **BKMZ** di footer, masuk sandi admin, tempel URL baru.

## Sheet yang diatur dari Spreadsheet
- **MZ**: Ringkasan + Lokasi & Peta tiap MZ (alamat, lat, lng, petaEmbed, ringkasan).
- **Galeri**: kolom `tipe` = `foto` untuk PNG/JPG (link Google Drive) atau `360` untuk URL embed / kode iframe 360.
- **Fasilitas, Kepengurusan** (foto PNG dari Drive), **WiridBersama, Kegiatan**: per `mzId`.
- **JamaahShalat**: subuh, zuhur, asar, magrib, isya -> grafik jumlah jamaah 5 waktu (pengganti Kas & Infaq).
- **Itikaf**: jam, acara, persiapan.
- **AFAZ**: judul, jadwal, lokasi (mis. Majelis Zikir Mukasyafatul Khaliq (MZMK)), deskripsi, modul dipisah `;`.

Foto Drive: bagikan file sebagai "Siapa saja yang memiliki link".
