/* Pengganti server @app/sdk untuk GitHub Pages. Bentuk data sama persis
   dengan yang dipakai App.tsx. Al-Quran: EQuran.id v2 (fetch langsung).
   Jadwal: Aladhan metode 20 = Kemenag RI; bila gagal App.tsx otomatis
   memakai hitungJadwalLokal() di perangkat. */
export const GAS_URL = "https://script.google.com/macros/s/AKfycbyYI4Pyf6_KKrsHFlDuw52njoXQRlbQPQxJTZQQZFce0Cr5LZGgJiwD4hAFVcn14FwhRw/exec";
async function ambilJson(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
async function gas(params: Record<string, string>) {
  const j = await ambilJson(GAS_URL + "?" + new URLSearchParams(params));
  if (!j.ok) throw new Error(j.error || "GAS error");
  return j.data;
}
export const api = {
  listMzGas: () => gas({ action: "listMZ" }),
  listMZ: () => gas({ action: "listMZ" }),
  getMzGas: ({ mzId }: { mzId: string }) => gas({ action: "getMZ", mzId }),
  getMZ: ({ mzId }: { mzId: string }) => gas({ action: "getMZ", mzId }),
  async listSurat() {
    const j = await ambilJson("https://equran.id/api/v2/surat");
    return (j.data as any[]).map((s) => ({ no: s.nomor, nama: s.namaLatin, arab: s.nama, arti: s.arti, ayat: s.jumlahAyat, turun: s.tempatTurun }));
  },
  async getSurat({ nomor }: { nomor: number }) {
    const j = await ambilJson(`https://equran.id/api/v2/surat/${nomor}`);
    const d = j.data;
    return {
      audioFull: (d.audioFull ?? {}) as Record<string, string>,
      ayat: (d.ayat as any[]).map((a) => ({ arab: a.teksArab, latin: a.teksLatin, arti: a.teksIndonesia })),
    };
  },
  async getJadwalLokasi({ latitude, longitude }: { latitude: number; longitude: number }) {
    const t = Math.floor(Date.now() / 1000);
    const j = await ambilJson(`https://api.aladhan.com/v1/timings/${t}?latitude=${latitude}&longitude=${longitude}&method=20`);
    const m = j.data.timings as Record<string, string>;
    const jam = (v: string) => (v || "").slice(0, 5);
    const tambah = (v: string, menit: number) => {
      const [h, mn] = jam(v).split(":").map(Number);
      const total = h * 60 + mn + menit;
      return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
    };
    return {
      timezone: j.data.meta?.timezone ?? "",
      jadwal: [
        { nama: "Imsak", jam: jam(m.Imsak) }, { nama: "Subuh", jam: jam(m.Fajr) },
        { nama: "Terbit", jam: jam(m.Sunrise) }, { nama: "Duha", jam: tambah(m.Sunrise, 28) },
        { nama: "Zuhur", jam: jam(m.Dhuhr) }, { nama: "Asar", jam: jam(m.Asr) },
        { nama: "Magrib", jam: jam(m.Maghrib) }, { nama: "Isya", jam: jam(m.Isha) },
      ],
    };
  },
};
