/*************************************************
 * BKMZ — Backend Google Apps Script
 * Spreadsheet = database, Google Drive = foto.
 * Cara pakai: tempel code ini di Extensions > Apps Script
 * pada Spreadsheet BKMZ, jalankan fungsi setup() sekali,
 * lalu Deploy > Web app (Execute as: Me, Access: Anyone).
 * URL /exec hasil deploy = API yang dipakai dashboard
 * (disembunyikan; ganti lewat admin klik 5x di footer).
 *
 * Action (?action=...):
 *  listMZ                 daftar Majelis Zikir
 *  getMZ&mzId=mzmk        satu MZ + kontennya
 *  kontenMZ&mzId=mzmk     Ringkasan, Lokasi & Peta, Galeri,
 *                         Fasilitas, Kepengurusan, Wirid, Kegiatan
 *  galeri&mzId=mzmk       foto PNG/JPG + iframe 360
 *  jamaah&mzId=mzmk       grafik jamaah shalat 5 waktu
 *  itikaf                 rangkaian & persiapan itikaf
 *  afaz                   pelatihan AFAZ (judul, jadwal, lokasi)
 *************************************************/
const SHEETS = {
  MZ: ['id','nama','kota','wilayah','alamat','jamaah','jadwal','hari','lat','lng','ringkasan','petaEmbed'],
  Galeri: ['mzId','judul','tipe','url','deskripsi'],
  Fasilitas: ['mzId','nama','kapasitasPria','kapasitasWanita','keterangan'],
  Kepengurusan: ['mzId','nama','jabatan','foto'],
  WiridBersama: ['mzId','hari','jam','keterangan'],
  Kegiatan: ['mzId','judul','jadwal','lokasi','deskripsi'],
  JamaahShalat: ['mzId','tanggal','subuh','zuhur','asar','magrib','isya'],
  Itikaf: ['jam','acara','persiapan'],
  AFAZ: ['judul','jadwal','lokasi','deskripsi','modul'],
};
const DATA_MZ = [
['mzfk','MZFK Majelis Zikir Fadlul Khaliq','Depok','Jawa Barat','Jl. Anggrek, Kav. A5-A6 RT 04-05 RW.05, Kel. Sawangan, Kec. Sawangan, Kota Depok, Jawa Barat',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mzdk','MZDK Majelis Zikir Darul Khaliq','Deli Serdang','Sumatera Utara','Jl. Bandar Meriah, Tj. Selamat, Kec. Sunggal, Kabupaten Deli Serdang, Sumatera Utara 20351',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mzmk','MZMK Mukasyafatul Khaliq','Banyuwangi','Jawa Timur','Dsn. Darungan RT.01/RW.06, Tegalarum - Sempu, Banyuwangi',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-iftikarul-khaliq','MZ Iftikarul Khaliq','Maros','Sulawesi Selatan','Desa Moncong Loe, Moncongloe Lappara, Kec. Moncong Loe, Kabupaten Maros, Sulawesi Selatan 90562',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mzak',"MZAK 'Atifatul Khaliq",'Sleman','DI Yogyakarta','Candi Dukuh, Sardonoharjo, Ngaglik, Sleman Regency, Special Region of Yogyakarta 55581',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-dumai','Majelis Zikir Dumai','Dumai','Riau','Jl. Gatot Subroto No.kel, Mekar Sari, Kec. Dumai Selatan, Kota Dumai, Riau 28826',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-pontianak','Majelis Zikir Pontianak','Pontianak','Kalimantan Barat','Dalam Bugis, Kec. Pontianak Tim., Kota Pontianak, Kalimantan Barat 78243',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-nurul-khalik','Majelis Zikir Nurul Khalik','Bungo','Jambi','JL. Wijaya Kesuma RT.04 RW.02 Dusun Gapura Suci Kec. Pelapat Kab. Bungo Provinsi Jambi',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mzsk','MZSK','Tangerang Selatan','Banten','Jln Japos Raya No. 38, Pondok Aren, Tangerang Selatan',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-kelapa-gading','MZ Kelapa Gading','Jakarta Utara','DKI Jakarta','Jalan Rawa Sengon Blok F, Jakarta Utara',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-palmerah','MZ Palmerah','Jakarta Barat','DKI Jakarta','Jl. Kemanggisan Gg. C1, Palmerah, Jakarta Barat',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-penjaringan','MZ Penjaringan','Jakarta Utara','DKI Jakarta','Jalan Luar Batang II No.3, Jakarta Utara',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-serang','MZ Serang','Serang','Banten','Griya Baladika Asri, Serang, Banten',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-bekasi','MZ Bekasi','Bekasi','Jawa Barat','Jalan Karang Indah, Bekasi',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-bogor','MZ Bogor','Bogor','Jawa Barat','Jln. Taman Cimanggu Poncol, Bogor',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-bandar-lampung','MZ Bandar Lampung','Bandar Lampung','Lampung','Jl. Pulau Damar, Lampung',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-bakauheni','MZ Bakauheni','Lampung Selatan','Lampung','Kp Penataan, Lampung Selatan',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-rumpin','MZ Rumpin','Bogor','Jawa Barat','Kp. Panyandungan, Bogor',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-solear','MZ Solear','Tangerang','Banten','Jalan Cisoka - Adiyasa, Tangerang',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-karawang','MZ Karawang','Karawang','Jawa Barat','Kampung Jatimulya 2, Karawang',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-suka-banjar','MZ Suka Banjar','Pesawaran','Lampung','Gedong Tataan, Lampung',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-pasar-minggu','MZ Pasar Minggu','Jakarta Selatan','DKI Jakarta','Jl. Muhamad Dahlan No.11, Jakarta Selatan',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-sembulung','Majelis Zikir Sembulung','Banyuwangi','Jawa Timur','Dusun Talunrejo RT.03/RW.04, Desa Sembulung, Kecamatan Cluring, Kabupaten Banyuwangi',0,'19.30 WIB','Kamis malam Jumat','','','',''],
['mz-bali','Majelis Zikir Bali','Bali','Bali','Bali',0,'19.30 WITA','Kamis malam Jumat','','','',''],
['mz-lombok','Majelis Zikir Lombok','Lombok','Lombok','Lombok, Nusa Tenggara Barat',0,'19.30 WITA','Kamis malam Jumat','','','',''],
];
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(nama => {
    let sh = ss.getSheetByName(nama) || ss.insertSheet(nama);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[nama]);
    sh.setFrozenRows(1);
  });
  const mz = ss.getSheetByName('MZ');
  if (mz.getLastRow() < 2) DATA_MZ.forEach(r => mz.appendRow(r));
  isiContoh(ss, 'Itikaf', [
    ['21.00','Salat Isya & tarawih berjamaah','Niat itikaf karena Allah'],
    ['22.30','Kajian singkat & zikir bersama','Al-Quran & buku doa/zikir'],
    ['23.30','Istirahat / tilawah pribadi','Perlengkapan salat & sajadah'],
    ['02.30','Qiyamul lail & witir','Pakaian ganti secukupnya'],
    ['03.30','Sahur bersama','Air minum & kurma untuk sahur'],
    ['04.30','Salat Subuh & zikir pagi','Catatan muhasabah dan target ibadah'],
  ]);
  isiContoh(ss, 'AFAZ', [
    ['AFAZ Dasar','Sabtu, 19.30 WIB','Majelis Zikir Mukasyafatul Khaliq (MZMK)','Pondasi akidah, ibadah, dan 7 NDY untuk jamaah baru.','Mengenal BKMZ & 7 NDY; Tata cara wudu dan salat; Zikir pagi dan petang; Adab majelis ilmu'],
    ['AFAZ Tahsin','Ahad, 16.00 WIB','Majelis Zikir Fadlul Khaliq (MZFK)','Memperbaiki bacaan Al-Quran dari dasar sampai lancar.','Makhraj huruf hijaiyah; Hukum nun sukun & tanwin; Mad dan waqaf; Tilawah surat pilihan'],
    ['AFAZ Kader','Jumat, 20.00 WIB','Majelis Zikir Sembulung','Menyiapkan penggerak dan pelayan jamaah di Majelis Zikir.','Kepemimpinan & ketaatan; Mengelola majelis zikir; Melayani dan memudahkan jamaah; Komunikasi & diskusi'],
  ]);
  isiContoh(ss, 'Galeri', [
    ['mzmk','Tampak depan','foto','https://drive.google.com/file/d/GANTI_ID_FOTO_PNG_ATAU_JPG/view','Ganti dengan link foto PNG/JPG di Google Drive (bagikan: siapa saja yang memiliki link).'],
    ['mzmk','Tur 360 ruang kajian','360','https://www.google.com/maps/embed?pb=GANTI_DENGAN_EMBED_360','Tipe 360: isi URL embed, atau tempel kode <iframe ...> utuh.'],
  ]);
  isiContoh(ss, 'JamaahShalat', [['mzmk','',0,0,0,0,0]]);
  isiContoh(ss, 'Fasilitas', [['mzmk','Ruang kajian',0,0,''],['mzmk','Tempat wudhu & kamar mandi','','',''],['mzmk','Dapur','','',''],['mzmk','Parkiran','','',''],['mzmk','Taman','','','']]);
  isiContoh(ss, 'WiridBersama', [['mzmk','Kamis malam Jumat','Ba\'da Isya','Catatan Isya: bisa ditunda mulai 20.00 WIB atau sesuai Kemenag.']]);
  isiContoh(ss, 'Kegiatan', [['mzmk','Wirid Bersama','Kamis malam Jumat','Majelis Zikir Mukasyafatul Khaliq (MZMK)','']]);
  isiContoh(ss, 'Kepengurusan', [['mzmk','','Ketua','https://drive.google.com/file/d/GANTI_ID_FOTO_PNG/view']]);
}
function isiContoh(ss, nama, rows) {
  const sh = ss.getSheetByName(nama);
  if (sh.getLastRow() < 2) rows.forEach(r => sh.appendRow(r));
}
function baca(nama) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nama);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getValues(), head = v[0];
  return v.slice(1).filter(r => r.join('').trim() !== '').map(r => {
    const o = {}; head.forEach((h, i) => o[String(h).trim()] = r[i]); return o;
  });
}
const saring = (rows, mzId) => mzId ? rows.filter(r => String(r.mzId) === mzId) : rows;
function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  const p = (e && e.parameter) || {}, action = p.action || 'listMZ', mzId = p.mzId || '';
  try {
    if (action === 'listMZ') return jsonOut({ ok: true, data: baca('MZ') });
    if (action === 'itikaf') return jsonOut({ ok: true, data: baca('Itikaf') });
    if (action === 'afaz') return jsonOut({ ok: true, data: baca('AFAZ') });
    if (action === 'galeri') return jsonOut({ ok: true, data: saring(baca('Galeri'), mzId) });
    if (action === 'jamaah') return jsonOut({ ok: true, data: saring(baca('JamaahShalat'), mzId).slice(-1) });
    if (action === 'getMZ' || action === 'kontenMZ') {
      const mz = baca('MZ').find(r => String(r.id) === mzId) || null;
      return jsonOut({ ok: !!mz, data: {
        ringkasan: mz,
        lokasiPeta: mz ? { alamat: mz.alamat, lat: mz.lat, lng: mz.lng, petaEmbed: mz.petaEmbed } : null,
        galeri: saring(baca('Galeri'), mzId),
        fasilitas: saring(baca('Fasilitas'), mzId),
        kepengurusan: saring(baca('Kepengurusan'), mzId),
        wiridBersama: saring(baca('WiridBersama'), mzId),
        kegiatan: saring(baca('Kegiatan'), mzId),
        jamaahShalat: saring(baca('JamaahShalat'), mzId).slice(-1),
      }});
    }
    return jsonOut({ ok: false, pesan: 'Action tidak dikenal: ' + action });
  } catch (err) { return jsonOut({ ok: false, pesan: String(err) }); }
}
