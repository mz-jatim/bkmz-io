import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock3, GraduationCap,
  HandHeart, Home, LocateFixed, MapPin, MoonStar, Pause, Play, Radio, Search,
  SkipBack, SkipForward, Sparkles, Tv, Users, X, Check, Minus, Plus, Landmark, ScrollText,
  Navigation, TreePine, UtensilsCrossed, Droplets, Car, User, Image as ImageIcon, Maximize2,
  Maximize, Volume2, VolumeX, Megaphone, Eye, EyeOff, MonitorPlay, Repeat,
  Sunrise, Sunset, Sun, Bell, ArrowRight, LayoutDashboard, Wallet,
  ChevronUp, Download, Smartphone, Phone, Mail, BarChart3,
} from "lucide-react";
import logoBkmz from "./assets/logo-bkmz.png";
import logoMz from "./assets/logo-mz.png";

/* API GAS disembunyikan: tidak ditampilkan di halaman. */
const _p=["aHR0cHM6Ly9zY3JpcHQuZ29v", "Z2xlLmNvbS9tYWNyb3Mvcy9B", "S2Z5Y2J5WUk0UHlmNl9LS3Jz", "SEZsRHV3NTJuam9YUVJsYlFQ", "UXhKVFpRUVpGY2UwQ3I1TFpH", "Z0ppd0Q0aEFGVmNuMTRGd2hS", "dy9leGVj"];
const gasUrl=()=>localStorage.getItem("bkmz_gas")||atob(_p.join(""));
const mapsDirectionsUrl=(p:any)=>"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(p.label);
function mountPlaceListMap(el:HTMLElement,opt:any,onErr:()=>void){
 const q=encodeURIComponent(opt.places.map((p:any)=>p.label).join(" | "));
 el.innerHTML='<iframe title="Peta Lokasi Majelis Zikir" style="width:100%;height:100%;min-height:320px;border:0" loading="lazy" src="https://www.google.com/maps?q='+q+'&output=embed"></iframe>';
 return {destroy:()=>{el.innerHTML="";}};
}
const client={
 async listSurat(){const j=await (await fetch("https://equran.id/api/v2/surat")).json();return j.data.map((s:any)=>({no:Number(s.nomor),nama:String(s.namaLatin||""),arab:String(s.nama||""),arti:String(s.arti||""),ayat:Number(s.jumlahAyat||0),turun:String(s.tempatTurun||"").toLowerCase().startsWith("mad")?"Madaniyah":"Makkiyah"}));},
 async getSurat({nomor}:{nomor:number}){const j=await (await fetch("https://equran.id/api/v2/surat/"+nomor)).json();const d=j.data||{};return {ayat:(d.ayat||[]).map((a:any)=>({arab:String(a.teksArab||""),latin:String(a.teksLatin||""),arti:String(a.teksIndonesia||"")})),audioFull:d.audioFull||{}};},
 async getJadwalLokasi(_:any):Promise<any>{throw new Error("lokal");},
 async ambilKonten(action:string,params:Record<string,string>={}){try{const q=new URLSearchParams({action,...params});const r=await fetch(gasUrl()+"?"+q);if(!r.ok)return[];const j=await r.json();const d=j.data??j.items??j;return Array.isArray(d)?d:(d?.list??[]);}catch{return[];}},
 async listMzGas(){try{const r=await fetch(gasUrl()+"?action=listMZ");if(!r.ok)return{ok:false,pesan:"Data lokal bkmz.my.id dipakai.",items:[]};
  const j=await r.json();const mentah=j.data??j.mz??j.items??j;const arr=Array.isArray(mentah)?mentah:Array.isArray(mentah?.list)?mentah.list:Object.values(mentah||{});
  const ambil=(o:any,ks:string[])=>{for(const k of ks){const v=o[k];if(v!=null&&String(v).trim())return String(v).trim();}return "";};
  const items=arr.filter((x:any)=>x&&typeof x==="object").map((o:any)=>({id:ambil(o,["id","mzId","kode"]),nama:ambil(o,["nama","name","namaMz","majelis"]),kota:ambil(o,["kota","kabupaten","city"]),wilayah:ambil(o,["wilayah","provinsi","region"]),alamat:ambil(o,["alamat","address"]),lat:ambil(o,["lat","latitude"]),lng:ambil(o,["lng","longitude"]),petaEmbed:ambil(o,["petaEmbed","peta","mapsEmbed"]),ringkasan:ambil(o,["ringkasan","deskripsi"]),jamaah:Number(ambil(o,["jamaah"]).replace(/[^0-9]/g,""))||0,jadwal:ambil(o,["jadwal","jam"]),hari:ambil(o,["hari"])})).filter((m:any)=>m.nama);
  return items.length?{ok:true,pesan:items.length+" Majelis Zikir tersinkron.",items}:{ok:false,pesan:"Data lokal bkmz.my.id dipakai.",items:[]};
 }catch{return{ok:false,pesan:"Data lokal bkmz.my.id dipakai.",items:[]};}}
};

/* ---------- lambang sementara (tanpa file logo) ---------- */
function StarMark({ size = 44, light = false }: { size?: number; light?: boolean }) {
  const c = light ? "#FFFFFF" : "#2F509C";
  const c2 = light ? "#B9CBEC" : "#5176B3";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0">
      <g fill="none" stroke={c} strokeWidth="4">
        <rect x="22" y="22" width="56" height="56" />
        <rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" />
      </g>
      <g fill={c2}>
        {[0,45,90,135,180,225,270,315].map((a) => (
          <rect key={a} x="43" y="24" width="14" height="14" transform={`rotate(${a} 50 50) rotate(45 50 31)`} />
        ))}
      </g>
      <polygon fill={c} points="50,36 54,45 63,41 59,50 68,54 59,58 63,67 54,63 50,72 46,63 37,67 41,58 32,54 41,50 37,41 46,45" transform="rotate(22.5 50 50)" />
    </svg>
  );
}

/* ---------- logo resmi ---------- */
function LogoBkmz({ size = 44, className = "" }: { size?: number; className?: string }) {
  return <img src={logoBkmz} alt="Logo BKMZ — Badan Koordinasi Majelis Zikir" width={size} height={size}
    className={`shrink-0 object-contain ${className}`} style={className ? undefined : { width: size, height: size }} />;
}
function LogoMz({ size = 44, className = "" }: { size?: number; className?: string }) {
  return <img src={logoMz} alt="Logo MZ — Majelis Zikir Yayasan Abdul Khalik Fajduani" width={size} height={size}
    className={`shrink-0 object-contain ${className}`} style={className ? undefined : { width: size, height: size }} />;
}

/* ---------- pilihan qari audio EQuran ---------- */
const QARI: Record<string, string> = {
  "01": "Abdullah Al-Juhany",
  "02": "Abdul Muhsin Al-Qasim",
  "03": "Abdurrahman as-Sudais",
  "04": "Ibrahim Al-Dossari",
  "05": "Misyari Rasyid Al-Afasi",
  "06": "Yasser Al-Dosari",
};
/* Info qari untuk kartu pilihan (kunci 01-06 = audioFull EQuran) */
const QARI_INFO: Record<string, { negara: string; inisial: string }> = {
  "01": { negara: "Saudi Arabia", inisial: "AJ" },
  "02": { negara: "Saudi Arabia", inisial: "AQ" },
  "03": { negara: "Saudi Arabia", inisial: "AS" },
  "04": { negara: "Saudi Arabia", inisial: "ID" },
  "05": { negara: "Kuwait", inisial: "MA" },
  "06": { negara: "Saudi Arabia", inisial: "YD" },
};
/* Avatar qari: monogram mengikuti tema pemutar (foto qari tidak tersedia sebagai file) */
function AvatarQari({ kode, size = 44, grad }: { kode: string; size?: number; grad?: string }) {
  return (
    <span aria-hidden="true" className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-extrabold text-white"
      style={{
        width: size, height: size, fontSize: Math.max(11, size * 0.32),
        background: grad ?? "linear-gradient(135deg,#2F509C,#1D3568 55%,#C49A3C 130%)",
        boxShadow: "inset 0 0 0 2px rgba(233,196,106,0.65)",
      }}>
      <span className="absolute inset-0 opacity-25"><StarMark size={size} light /></span>
      <span className="relative">{QARI_INFO[kode]?.inisial ?? "Q"}</span>
    </span>
  );
}
const fmtTime = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60), d = Math.floor(s % 60);
  return `${m}:${String(d).padStart(2, "0")}`;
};

/* URL audio murottal EQuran per qari — dipasang langsung agar play tidak
   menunggu API (klik tetap dianggap gestur pengguna oleh browser). */
const QARI_SLUG: Record<string, string> = {
  "01": "Abdullah-Al-Juhany",
  "02": "Abdul-Muhsin-Al-Qasim",
  "03": "Abdurrahman-as-Sudais",
  "04": "Ibrahim-Al-Dossari",
  "05": "Misyari-Rasyid-Al-Afasi",
  "06": "Yasser-Al-Dosari",
};
const audioUrlLangsung = (no: number, q: string) =>
  `https://equran.nos.wjv-1.neo.id/audio-full/${QARI_SLUG[q] ?? QARI_SLUG["05"]}/${String(no).padStart(3, "0")}.mp3`;

/* Animasi equalizer: batang naik-turun saat audio berjalan, diam saat jeda */
function EqBars({ playing, height = 18 }: { playing: boolean; height?: number }) {
  return (
    <span aria-hidden="true" className={`eq ${playing ? "playing" : ""}`} style={{ height }}>
      <span /><span /><span /><span /><span />
    </span>
  );
}

/* ---------- tema pemutar Al-Quran (default Biru BKMZ) ---------- */
type TemaPemutar = {
  id: string; nama: string; gelap: boolean; bg: string; cover: string;
  teks: string; redup: string; aksen: string; aksenTeks: string;
  playBg: string; playTeks: string; garis: string; selectBg: string; selectTeks: string;
  waveDari: [number, number, number]; waveKe: [number, number, number];
  aktifBg: string; aktifTeks: string; aktifAksen: string;
  qariBorder: string; qariBg: string; avatar: string;
  miniBg: string; miniTeks: string; miniRedup: string; swatch: string;
};
const TEMA_PEMUTAR: TemaPemutar[] = [
  {
    id: "biru", nama: "Biru BKMZ", gelap: true,
    bg: "radial-gradient(600px 300px at 18% 0%, rgba(233,196,106,0.18), transparent 60%), linear-gradient(150deg,#12264D,#1D3568 55%,#0E1E42)",
    cover: "radial-gradient(220px 220px at 30% 20%, rgba(233,196,106,0.35), transparent 65%), linear-gradient(160deg,#2F509C,#12264D)",
    teks: "#FFFFFF", redup: "#B9CBEC", aksen: "#E9C46A", aksenTeks: "#1D2A12",
    playBg: "#FFFFFF", playTeks: "#1D3568", garis: "rgba(255,255,255,0.25)",
    selectBg: "#2F509C", selectTeks: "#FFFFFF",
    waveDari: [233, 196, 106], waveKe: [127, 176, 232],
    aktifBg: "#E8EEF9", aktifTeks: "#1D3568", aktifAksen: "#2F509C",
    qariBorder: "#2F509C", qariBg: "#EEF3FB",
    avatar: "linear-gradient(135deg,#2F509C,#1D3568 55%,#C49A3C 130%)",
    miniBg: "#1D3568", miniTeks: "#FFFFFF", miniRedup: "#B9CBEC",
    swatch: "linear-gradient(135deg,#2F509C,#12264D)",
  },
  {
    id: "hijau", nama: "Hijau Zamrud", gelap: true,
    bg: "radial-gradient(600px 300px at 18% 0%, rgba(233,196,106,0.16), transparent 60%), linear-gradient(150deg,#06231F,#0A2E2A 55%,#041613)",
    cover: "radial-gradient(220px 220px at 30% 20%, rgba(233,196,106,0.35), transparent 65%), linear-gradient(160deg,#0D3A34,#06231F)",
    teks: "#FFFFFF", redup: "#BFE3DA", aksen: "#2DD4BF", aksenTeks: "#04231E",
    playBg: "#FFFFFF", playTeks: "#06231F", garis: "rgba(255,255,255,0.25)",
    selectBg: "#0F766E", selectTeks: "#FFFFFF",
    waveDari: [233, 196, 106], waveKe: [45, 212, 191],
    aktifBg: "#E7F3F1", aktifTeks: "#0B5A52", aktifAksen: "#0F766E",
    qariBorder: "#C49A3C", qariBg: "#FDF8EC",
    avatar: "linear-gradient(135deg,#0F766E,#134E4A 55%,#C49A3C 130%)",
    miniBg: "#06231F", miniTeks: "#FFFFFF", miniRedup: "#BFE3DA",
    swatch: "linear-gradient(135deg,#0F766E,#06231F)",
  },
  {
    id: "emas", nama: "Emas Klasik", gelap: true,
    bg: "radial-gradient(600px 300px at 18% 0%, rgba(233,196,106,0.28), transparent 60%), linear-gradient(150deg,#2A1A08,#3A2410 55%,#1D1206)",
    cover: "radial-gradient(220px 220px at 30% 20%, rgba(233,196,106,0.5), transparent 65%), linear-gradient(160deg,#5C3D0E,#2A1A08)",
    teks: "#FFF8EC", redup: "#D8C3A5", aksen: "#E9C46A", aksenTeks: "#241407",
    playBg: "#E9C46A", playTeks: "#241407", garis: "rgba(255,255,255,0.25)",
    selectBg: "#5C3D0E", selectTeks: "#FFFFFF",
    waveDari: [233, 196, 106], waveKe: [255, 240, 200],
    aktifBg: "#FBF3DF", aktifTeks: "#5C3D0E", aktifAksen: "#B07E1E",
    qariBorder: "#C49A3C", qariBg: "#FDF8EC",
    avatar: "linear-gradient(135deg,#B07E1E,#5C3D0E 55%,#E9C46A 130%)",
    miniBg: "#2A1A08", miniTeks: "#FFF8EC", miniRedup: "#D8C3A5",
    swatch: "linear-gradient(135deg,#C49A3C,#3A2410)",
  },
  {
    id: "ungu", nama: "Ungu Malam", gelap: true,
    bg: "radial-gradient(600px 300px at 18% 0%, rgba(233,196,106,0.14), transparent 60%), linear-gradient(150deg,#1E1033,#2E1A4D 55%,#150A26)",
    cover: "radial-gradient(220px 220px at 30% 20%, rgba(196,166,245,0.4), transparent 65%), linear-gradient(160deg,#4A2E7A,#1E1033)",
    teks: "#FFFFFF", redup: "#CDBCEC", aksen: "#C4A6F5", aksenTeks: "#241040",
    playBg: "#FFFFFF", playTeks: "#2E1A4D", garis: "rgba(255,255,255,0.25)",
    selectBg: "#4A2E7A", selectTeks: "#FFFFFF",
    waveDari: [196, 166, 245], waveKe: [233, 196, 106],
    aktifBg: "#F0EAFB", aktifTeks: "#3B2166", aktifAksen: "#6D4AB0",
    qariBorder: "#7C5CBF", qariBg: "#F5F0FC",
    avatar: "linear-gradient(135deg,#6D4AB0,#2E1A4D 55%,#C49A3C 130%)",
    miniBg: "#241040", miniTeks: "#FFFFFF", miniRedup: "#CDBCEC",
    swatch: "linear-gradient(135deg,#6D4AB0,#1E1033)",
  },
  {
    id: "putih", nama: "Putih Bersih", gelap: false,
    bg: "radial-gradient(600px 300px at 18% 0%, rgba(233,196,106,0.25), transparent 60%), linear-gradient(150deg,#FFFFFF,#EEF3FB)",
    cover: "radial-gradient(220px 220px at 30% 20%, rgba(233,196,106,0.45), transparent 65%), linear-gradient(160deg,#E8EEF9,#C9D6EE)",
    teks: "#17233B", redup: "#5B6B87", aksen: "#2F509C", aksenTeks: "#FFFFFF",
    playBg: "#2F509C", playTeks: "#FFFFFF", garis: "#C9D6EE",
    selectBg: "#FFFFFF", selectTeks: "#17233B",
    waveDari: [196, 154, 60], waveKe: [47, 80, 156],
    aktifBg: "#E8EEF9", aktifTeks: "#1D3568", aktifAksen: "#2F509C",
    qariBorder: "#2F509C", qariBg: "#EEF3FB",
    avatar: "linear-gradient(135deg,#2F509C,#1D3568 55%,#C49A3C 130%)",
    miniBg: "#FFFFFF", miniTeks: "#17233B", miniRedup: "#5B6B87",
    swatch: "linear-gradient(135deg,#FFFFFF,#C9D6EE)",
  },
];

/* Data surat diambil server aplikasi dari API EQuran (browser tidak boleh
   fetch langsung ke API luar). Bila gagal, UI memakai data cadangan lokal. */
async function ambilDetailSurat(no: number) {
  return client.getSurat({ nomor: no });
}
async function ambilDaftarSurat() {
  return client.listSurat();
}

/* Hitung jadwal shalat di perangkat dari koordinat, metode Kemenag RI
   (Subuh 20°, Isya 18°, Asar bayangan 1×, ihtiyat 2 menit). */
function hitungJadwalLokal(latitude: number, longitude: number, tz: number, tanggal: Date = new Date()) {
  const now = tanggal;
  const D2R = Math.PI / 180;
  const sinD = (x: number) => Math.sin(x * D2R);
  const cosD = (x: number) => Math.cos(x * D2R);
  const tanD = (x: number) => Math.tan(x * D2R);
  let y = now.getFullYear(), m = now.getMonth() + 1;
  const d = now.getDate();
  if (m <= 2) { y--; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  const D = jd - 2451545;
  const g = 357.529 + 0.98560028 * D;
  const q = ((280.459 + 0.98564736 * D) % 360 + 360) % 360;
  const L = q + 1.915 * sinD(g) + 0.02 * sinD(2 * g);
  const e = 23.439 - 0.00000036 * D;
  let RA = Math.atan2(cosD(e) * sinD(L), cosD(L)) / D2R / 15;
  RA = ((RA % 24) + 24) % 24;
  const decl = Math.asin(sinD(e) * sinD(L)) / D2R;
  let eqt = q / 15 - RA;
  eqt = (((eqt + 12) % 24) + 24) % 24 - 12;
  const mid = 12 - eqt;
  const ha = (angle: number) => {
    const c = (-sinD(angle) - sinD(decl) * sinD(latitude)) / (cosD(decl) * cosD(latitude));
    return Math.acos(Math.min(1, Math.max(-1, c))) / D2R / 15;
  };
  const asrAlt = Math.atan(1 / (1 + tanD(Math.abs(latitude - decl)))) / D2R;
  const adj = tz - longitude / 15;
  const ihtiyat = 2 / 60;
  const fmt = (t: number) => {
    const mins = Math.round((((t + adj) % 24) + 24) % 24 * 60);
    return `${String(Math.floor(mins / 60) % 24).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  };
  const fajr = mid - ha(20) + ihtiyat;
  const sunrise = mid - ha(0.833);
  return [
    { nama: "Imsak", jam: fmt(fajr - 10 / 60) },
    { nama: "Subuh", jam: fmt(fajr) },
    { nama: "Terbit", jam: fmt(sunrise) },
    { nama: "Duha", jam: fmt(sunrise + 28 / 60) },
    { nama: "Zuhur", jam: fmt(mid + ihtiyat) },
    { nama: "Asar", jam: fmt(mid + ha(-asrAlt) + ihtiyat) },
    { nama: "Magrib", jam: fmt(mid + ha(0.833) + ihtiyat) },
    { nama: "Isya", jam: fmt(mid + ha(18) + ihtiyat) },
  ];
}

/* Jadwal per koordinat: API lewat server dulu, cadangan hitung di perangkat */
async function ambilJadwalKoordinat(latitude: number, longitude: number, tz: number) {
  try {
    return await client.getJadwalLokasi({ latitude, longitude });
  } catch {
    return {
      timezone: `UTC${tz >= 0 ? "+" : ""}${tz}, dihitung di perangkat`,
      jadwal: hitungJadwalLokal(latitude, longitude, tz),
    };
  }
}

/* ---------- data ---------- */

const AYAT_HARIAN: {arab:string;arti:string;sumber:string}[] = [
 {arab:"فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",arti:"Maka ingatlah kepada-Ku, Aku pun akan ingat kepadamu. Bersyukurlah kepada-Ku, dan janganlah kamu ingkar kepada-Ku.",sumber:"QS. Al-Baqarah: 152"},
 {arab:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",arti:"Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",sumber:"QS. Ar-Ra'd: 28"},
 {arab:"إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",arti:"Sesungguhnya Allah bersama orang-orang yang sabar.",sumber:"QS. Al-Baqarah: 153"},
 {arab:"وَقُل رَّبِّ زِدْنِي عِلْمًا",arti:"Dan katakanlah: Ya Tuhanku, tambahkanlah ilmu kepadaku.",sumber:"QS. Taha: 114"},
 {arab:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",arti:"Sesungguhnya bersama kesulitan ada kemudahan.",sumber:"QS. Asy-Syarh: 5"},
 {arab:"وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",arti:"Barang siapa bertakwa kepada Allah, Dia akan membukakan jalan keluar baginya.",sumber:"QS. At-Talaq: 2"},
 {arab:"إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ",arti:"Sesungguhnya orang-orang mukmin itu bersaudara.",sumber:"QS. Al-Hujurat: 10"},
 {arab:"وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ",arti:"Tolong-menolonglah kamu dalam kebajikan dan takwa.",sumber:"QS. Al-Ma'idah: 2"},
 {arab:"لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ",arti:"Malam kemuliaan itu lebih baik daripada seribu bulan.",sumber:"QS. Al-Qadr: 3"},
 {arab:"وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ",arti:"Bekerjalah kamu, maka Allah akan melihat pekerjaanmu.",sumber:"QS. At-Taubah: 105"},
 {arab:"إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",arti:"Sesungguhnya Allah menyukai orang-orang yang berbuat baik.",sumber:"QS. Al-Baqarah: 195"},
 {arab:"وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ",arti:"Tidak ada taufik bagiku melainkan dengan pertolongan Allah.",sumber:"QS. Hud: 88"},
 {arab:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",arti:"Ya Tuhanku, lapangkanlah dadaku dan mudahkanlah urusanku.",sumber:"QS. Taha: 25-26"},
 {arab:"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",arti:"Cukuplah Allah menjadi penolong kami dan Dia sebaik-baik pelindung.",sumber:"QS. Ali 'Imran: 173"},
];
const ayatHariIni = () => AYAT_HARIAN[Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0).getTime()) / 86400000) % AYAT_HARIAN.length];

const NDY = [
  ["Bahagia mematuhi Allah Swt", "Bahagia mematuhi Allah Swt, ingat mati dan setia pada kebenaran."],
  ["Bersyukur, rendah hati", "Bersyukur, rendah hati dan sederhana."],
  ["Patuh pemimpin", "Patuh pemimpin dan taat peraturan."],
  ["Cinta ilmu", "Cinta ilmu dan suka diskusi."],
  ["Suka membantu", "Suka membantu, melayani dan memudahkan orang lain."],
  ["Responsif, solutif", "Responsif, solutif dan tidak pemarah."],
  ["Pembersih, bersih diri", "Pembersih, bersih diri dan bersih lingkungan."],
];

type MZ = { id: string; nama: string; kota: string; wilayah: string; alamat?: string; lat?: string; lng?: string; petaEmbed?: string; ringkasan?: string; jamaah: number; jadwal: string; hari: string };
const MZ_LIST: MZ[] = [
  { id: "mzfk", nama: "MZFK Majelis Zikir Fadlul Khaliq", kota: "Depok", wilayah: "Jawa Barat", alamat: "Jl. Anggrek, Kav. A5-A6 RT 04-05 RW.05, Kel. Sawangan, Kec. Sawangan, Kota Depok, Jawa Barat", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mzdk", nama: "MZDK Majelis Zikir Darul Khaliq", kota: "Deli Serdang", wilayah: "Sumatera Utara", alamat: "Jl. Bandar Meriah, Tj. Selamat, Kec. Sunggal, Kabupaten Deli Serdang, Sumatera Utara 20351", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mzmk", nama: "MZMK Mukasyafatul Khaliq", kota: "Banyuwangi", wilayah: "Jawa Timur", alamat: "Dsn. Darungan RT.01/RW.06, Tegalarum - Sempu, Banyuwangi", lat:"-8.3164469", lng:"114.1594314", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-iftikarul-khaliq", nama: "MZ Iftikarul Khaliq", kota: "Maros", wilayah: "Sulawesi Selatan", alamat: "Desa Moncong Loe, Moncongloe Lappara, Kec. Moncong Loe, Kabupaten Maros, Sulawesi Selatan 90562", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mzak", nama: "MZAK 'Atifatul Khaliq", kota: "Sleman", wilayah: "DI Yogyakarta", alamat: "Candi Dukuh, Sardonoharjo, Ngaglik, Sleman Regency, Special Region of Yogyakarta 55581", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-dumai", nama: "Majelis Zikir Dumai", kota: "Dumai", wilayah: "Riau", alamat: "Jl. Gatot Subroto No.kel, Mekar Sari, Kec. Dumai Selatan, Kota Dumai, Riau 28826", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-pontianak", nama: "Majelis Zikir Pontianak", kota: "Pontianak", wilayah: "Kalimantan Barat", alamat: "Dalam Bugis, Kec. Pontianak Tim., Kota Pontianak, Kalimantan Barat 78243", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-nurul-khalik", nama: "Majelis Zikir Nurul Khalik", kota: "Bungo", wilayah: "Jambi", alamat: "JL. Wijaya Kesuma RT.04 RW.02 Dusun Gapura Suci Kec. Pelapat Kab. Bungo Provinsi Jambi", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mzsk", nama: "MZSK", kota: "Tangerang Selatan", wilayah: "Banten", alamat: "Jln Japos Raya No. 38, Pondok Aren, Tangerang Selatan", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-kelapa-gading", nama: "MZ Kelapa Gading", kota: "Jakarta Utara", wilayah: "DKI Jakarta", alamat: "Jalan Rawa Sengon Blok F, Jakarta Utara", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-palmerah", nama: "MZ Palmerah", kota: "Jakarta Barat", wilayah: "DKI Jakarta", alamat: "Jl. Kemanggisan Gg. C1, Palmerah, Jakarta Barat", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-penjaringan", nama: "MZ Penjaringan", kota: "Jakarta Utara", wilayah: "DKI Jakarta", alamat: "Jalan Luar Batang II No.3, Jakarta Utara", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-serang", nama: "MZ Serang", kota: "Serang", wilayah: "Banten", alamat: "Griya Baladika Asri, Serang, Banten", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-bekasi", nama: "MZ Bekasi", kota: "Bekasi", wilayah: "Jawa Barat", alamat: "Jalan Karang Indah, Bekasi", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-bogor", nama: "MZ Bogor", kota: "Bogor", wilayah: "Jawa Barat", alamat: "Jln. Taman Cimanggu Poncol, Bogor", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-bandar-lampung", nama: "MZ Bandar Lampung", kota: "Bandar Lampung", wilayah: "Lampung", alamat: "Jl. Pulau Damar, Lampung", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-bakauheni", nama: "MZ Bakauheni", kota: "Lampung Selatan", wilayah: "Lampung", alamat: "Kp Penataan, Lampung Selatan", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-rumpin", nama: "MZ Rumpin", kota: "Bogor", wilayah: "Jawa Barat", alamat: "Kp. Panyandungan, Bogor", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-solear", nama: "MZ Solear", kota: "Tangerang", wilayah: "Banten", alamat: "Jalan Cisoka – Adiyasa, Tangerang", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-karawang", nama: "MZ Karawang", kota: "Karawang", wilayah: "Jawa Barat", alamat: "Kampung Jatimulya 2, Karawang", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-suka-banjar", nama: "MZ Suka Banjar", kota: "Pesawaran", wilayah: "Lampung", alamat: "Gedong Tataan, Lampung", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-pasar-minggu", nama: "MZ Pasar Minggu", kota: "Jakarta Selatan", wilayah: "DKI Jakarta", alamat: "Jl. Muhamad Dahlan No.11, Jakarta Selatan", jamaah: 0, jadwal: "19.30 WIB", hari: "Kamis malam Jumat" },
  { id: "mz-sembulung", nama: "Majelis Zikir Sembulung", kota: "Banyuwangi", wilayah: "Jawa Timur", alamat: "Dusun Talunrejo RT.03/RW.04, Desa Sembulung, Kecamatan Cluring, Kabupaten Banyuwangi", lat:"-8.448729", lng:"114.2031161", jamaah: 0, jadwal: "19.30 WIB", hari: "Sabtu malam Minggu" },
  { id: "mz-bali", nama: "Majelis Zikir Bali", kota: "Bali", wilayah: "Bali", alamat: "Bali", jamaah: 0, jadwal: "19.30 WITA", hari: "Kamis malam Jumat" },
  { id: "mz-lombok", nama: "Majelis Zikir Lombok", kota: "Lombok", wilayah: "Lombok", alamat: "Lombok, Nusa Tenggara Barat", jamaah: 0, jadwal: "19.30 WITA", hari: "Kamis malam Jumat" },
];

const SURAH_RAW = `Al-Fatihah|الفاتحة|Pembukaan|7|Makkiyah
Al-Baqarah|البقرة|Sapi Betina|286|Madaniyah
Ali 'Imran|آل عمران|Keluarga Imran|200|Madaniyah
An-Nisa'|النساء|Wanita|176|Madaniyah
Al-Ma'idah|المائدة|Hidangan|120|Madaniyah
Al-An'am|الأنعام|Binatang Ternak|165|Makkiyah
Al-A'raf|الأعراف|Tempat Tertinggi|206|Makkiyah
Al-Anfal|الأنفال|Rampasan Perang|75|Madaniyah
At-Taubah|التوبة|Pengampunan|129|Madaniyah
Yunus|يونس|Nabi Yunus|109|Makkiyah
Hud|هود|Nabi Hud|123|Makkiyah
Yusuf|يوسف|Nabi Yusuf|111|Makkiyah
Ar-Ra'd|الرعد|Guruh|43|Madaniyah
Ibrahim|إبراهيم|Nabi Ibrahim|52|Makkiyah
Al-Hijr|الحجر|Kaum Hijr|99|Makkiyah
An-Nahl|النحل|Lebah|128|Makkiyah
Al-Isra'|الإسراء|Memperjalankan Malam Hari|111|Makkiyah
Al-Kahf|الكهف|Goa|110|Makkiyah
Maryam|مريم|Maryam|98|Makkiyah
Taha|طه|Taha|135|Makkiyah
Al-Anbiya'|الأنبياء|Para Nabi|112|Makkiyah
Al-Hajj|الحج|Haji|78|Madaniyah
Al-Mu'minun|المؤمنون|Orang-Orang Mukmin|118|Makkiyah
An-Nur|النور|Cahaya|64|Madaniyah
Al-Furqan|الفرقان|Pembeda|77|Makkiyah
Asy-Syu'ara'|الشعراء|Para Penyair|227|Makkiyah
An-Naml|النمل|Semut|93|Makkiyah
Al-Qasas|القصص|Kisah-Kisah|88|Makkiyah
Al-'Ankabut|العنكبوت|Laba-Laba|69|Makkiyah
Ar-Rum|الروم|Bangsa Romawi|60|Makkiyah
Luqman|لقمان|Luqman|34|Makkiyah
As-Sajdah|السجدة|Sujud|30|Makkiyah
Al-Ahzab|الأحزاب|Golongan yang Bersekutu|73|Madaniyah
Saba'|سبأ|Kaum Saba'|54|Makkiyah
Fatir|فاطر|Pencipta|45|Makkiyah
Yasin|يس|Yasin|83|Makkiyah
As-Saffat|الصافات|Barisan-Barisan|182|Makkiyah
Sad|ص|Sad|88|Makkiyah
Az-Zumar|الزمر|Rombongan-Rombongan|75|Makkiyah
Gafir|غافر|Maha Pengampun|85|Makkiyah
Fussilat|فصلت|Dijelaskan|54|Makkiyah
Asy-Syura|الشورى|Musyawarah|53|Makkiyah
Az-Zukhruf|الزخرف|Perhiasan|89|Makkiyah
Ad-Dukhan|الدخان|Kabut|59|Makkiyah
Al-Jasiyah|الجاثية|Berlutut|37|Makkiyah
Al-Ahqaf|الأحقاف|Bukit-Bukit Pasir|35|Makkiyah
Muhammad|محمد|Nabi Muhammad|38|Madaniyah
Al-Fath|الفتح|Kemenangan|29|Madaniyah
Al-Hujurat|الحجرات|Kamar-Kamar|18|Madaniyah
Qaf|ق|Qaf|45|Makkiyah
Az-Zariyat|الذاريات|Angin yang Menerbangkan|60|Makkiyah
At-Tur|الطور|Bukit|49|Makkiyah
An-Najm|النجم|Bintang|62|Makkiyah
Al-Qamar|القمر|Bulan|55|Makkiyah
Ar-Rahman|الرحمن|Maha Pengasih|78|Madaniyah
Al-Waqi'ah|الواقعة|Hari Kiamat|96|Makkiyah
Al-Hadid|الحديد|Besi|29|Madaniyah
Al-Mujadalah|المجادلة|Wanita yang Mengajukan Gugatan|22|Madaniyah
Al-Hasyr|الحشر|Pengusiran|24|Madaniyah
Al-Mumtahanah|الممتحنة|Wanita yang Diuji|13|Madaniyah
As-Saff|الصف|Barisan|14|Madaniyah
Al-Jumu'ah|الجمعة|Hari Jumat|11|Madaniyah
Al-Munafiqun|المنافقون|Orang-Orang Munafik|11|Madaniyah
At-Tagabun|التغابن|Hari Ditampakkan Kesalahan|18|Madaniyah
At-Talaq|الطلاق|Talak|12|Madaniyah
At-Tahrim|التحريم|Mengharamkan|12|Madaniyah
Al-Mulk|الملك|Kerajaan|30|Makkiyah
Al-Qalam|القلم|Pena|52|Makkiyah
Al-Haqqah|الحاقة|Hari Kiamat|52|Makkiyah
Al-Ma'arij|المعارج|Tempat-Tempat Naik|44|Makkiyah
Nuh|نوح|Nabi Nuh|28|Makkiyah
Al-Jinn|الجن|Jin|28|Makkiyah
Al-Muzzammil|المزمل|Orang yang Berselimut|20|Makkiyah
Al-Muddassir|المدثر|Orang yang Berkemul|56|Makkiyah
Al-Qiyamah|القيامة|Hari Kiamat|40|Makkiyah
Al-Insan|الإنسان|Manusia|31|Madaniyah
Al-Mursalat|المرسلات|Malaikat yang Diutus|50|Makkiyah
An-Naba'|النبأ|Berita Besar|40|Makkiyah
An-Nazi'at|النازعات|Malaikat yang Mencabut|46|Makkiyah
'Abasa|عبس|Ia Bermuka Masam|42|Makkiyah
At-Takwir|التكوير|Menggulung|29|Makkiyah
Al-Infitar|الانفطار|Terbelah|19|Makkiyah
Al-Mutaffifin|المطففين|Orang-Orang yang Curang|36|Makkiyah
Al-Insyiqaq|الانشقاق|Terbelah|25|Makkiyah
Al-Buruj|البروج|Gugusan Bintang|22|Makkiyah
At-Tariq|الطارق|Yang Datang di Malam Hari|17|Makkiyah
Al-A'la|الأعلى|Maha Tinggi|19|Makkiyah
Al-Gasyiyah|الغاشية|Hari Pembalasan|26|Makkiyah
Al-Fajr|الفجر|Fajar|30|Makkiyah
Al-Balad|البلد|Negeri|20|Makkiyah
Asy-Syams|الشمس|Matahari|15|Makkiyah
Al-Lail|الليل|Malam|21|Makkiyah
Ad-Duha|الضحى|Waktu Duha|11|Makkiyah
Asy-Syarh|الشرح|Melapangkan|8|Makkiyah
At-Tin|التين|Buah Tin|8|Makkiyah
Al-'Alaq|العلق|Segumpal Darah|19|Makkiyah
Al-Qadr|القدر|Kemuliaan|5|Makkiyah
Al-Bayyinah|البينة|Bukti Nyata|8|Madaniyah
Az-Zalzalah|الزلزلة|Keguncangan|8|Madaniyah
Al-'Adiyat|العاديات|Kuda yang Berlari Kencang|11|Makkiyah
Al-Qari'ah|القارعة|Hari Kiamat|11|Makkiyah
At-Takasur|التكاثر|Bermegah-Megahan|8|Makkiyah
Al-'Asr|العصر|Masa|3|Makkiyah
Al-Humazah|الهمزة|Pengumpat|9|Makkiyah
Al-Fil|الفيل|Gajah|5|Makkiyah
Quraisy|قريش|Suku Quraisy|4|Makkiyah
Al-Ma'un|الماعون|Barang-Barang yang Berguna|7|Makkiyah
Al-Kausar|الكوثر|Nikmat yang Banyak|3|Makkiyah
Al-Kafirun|الكافرون|Orang-Orang Kafir|6|Makkiyah
An-Nasr|النصر|Pertolongan|3|Madaniyah
Al-Lahab|المسد|Sabut|5|Makkiyah
Al-Ikhlas|الإخلاص|Ikhlas|4|Makkiyah
Al-Falaq|الفلق|Waktu Subuh|5|Makkiyah
An-Nas|الناس|Manusia|6|Makkiyah`;

type Surah = { no: number; nama: string; arab: string; arti: string; ayat: number; turun: string };
const SURAH: Surah[] = SURAH_RAW.split("\n").map((l, i) => {
  const [nama, arab, arti, ayat, turun] = l.split("|");
  return { no: i + 1, nama, arab, arti, ayat: Number(ayat), turun };
});

const AYAT: Record<number, [string, string, string][]> = {
  1: [
    ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "Bismillahir-rahmanir-rahim", "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang."],
    ["الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "Al-hamdu lillahi rabbil-'alamin", "Segala puji bagi Allah, Tuhan seluruh alam."],
    ["الرَّحْمَٰنِ الرَّحِيمِ", "Ar-rahmanir-rahim", "Yang Maha Pengasih, Maha Penyayang."],
    ["مَالِكِ يَوْمِ الدِّينِ", "Maliki yaumid-din", "Pemilik hari pembalasan."],
    ["إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "Iyyaka na'budu wa iyyaka nasta'in", "Hanya kepada Engkau kami menyembah dan hanya kepada Engkau kami memohon pertolongan."],
    ["اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", "Ihdinas-siratal-mustaqim", "Tunjukilah kami jalan yang lurus."],
    ["صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", "Siratal-lazina an'amta 'alaihim, gairil-magdubi 'alaihim wa lad-dallin", "Jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai, dan bukan pula jalan mereka yang sesat."],
  ],
  103: [
    ["وَالْعَصْرِ", "Wal-'asr", "Demi masa."],
    ["إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", "Innal-insana lafi khusr", "Sungguh, manusia berada dalam kerugian."],
    ["إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", "Illal-lazina amanu wa 'amilus-salihati wa tawasau bil-haqqi wa tawasau bis-sabr", "Kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan kesabaran."],
  ],
  108: [
    ["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", "Inna a'tainakal-kausar", "Sungguh, Kami telah memberimu nikmat yang banyak."],
    ["فَصَلِّ لِرَبِّكَ وَانْحَرْ", "Fasalli lirabbika wanhar", "Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah."],
    ["إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", "Inna syani'aka huwal-abtar", "Sungguh, orang yang membencimu dialah yang terputus."],
  ],
  110: [
    ["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", "Iza ja'a nasrullahi wal-fath", "Apabila telah datang pertolongan Allah dan kemenangan."],
    ["وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", "Wa ra'aitan-nasa yadkhuluna fi dinillahi afwaja", "Dan engkau melihat manusia berbondong-bondong masuk agama Allah."],
    ["فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا", "Fasabbih bihamdi rabbika wastagfirh, innahu kana tawwaba", "Maka bertasbihlah dengan memuji Tuhanmu dan mohonlah ampunan kepada-Nya. Sungguh, Dia Maha Penerima tobat."],
  ],
  112: [
    ["قُلْ هُوَ اللَّهُ أَحَدٌ", "Qul huwallahu ahad", "Katakanlah, Dialah Allah, Yang Maha Esa."],
    ["اللَّهُ الصَّمَدُ", "Allahus-samad", "Allah tempat meminta segala sesuatu."],
    ["لَمْ يَلِدْ وَلَمْ يُولَدْ", "Lam yalid wa lam yulad", "Dia tidak beranak dan tidak pula diperanakkan."],
    ["وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", "Wa lam yakul lahu kufuwan ahad", "Dan tidak ada sesuatu yang setara dengan Dia."],
  ],
  113: [
    ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "Qul a'uzu birabbil-falaq", "Katakanlah, aku berlindung kepada Tuhan yang menguasai subuh."],
    ["مِن شَرِّ مَا خَلَقَ", "Min syarri ma khalaq", "Dari kejahatan makhluk yang Dia ciptakan."],
    ["وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", "Wa min syarri gasiqin iza waqab", "Dan dari kejahatan malam apabila telah gelap gulita."],
    ["وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", "Wa min syarrin-naffasati fil-'uqad", "Dan dari kejahatan perempuan-perempuan penyihir yang meniup pada buhul-buhul."],
    ["وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", "Wa min syarri hasidin iza hasad", "Dan dari kejahatan orang yang dengki apabila dia dengki."],
  ],
  114: [
    ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "Qul a'uzu birabbin-nas", "Katakanlah, aku berlindung kepada Tuhannya manusia."],
    ["مَلِكِ النَّاسِ", "Malikin-nas", "Raja manusia."],
    ["إِلَٰهِ النَّاسِ", "Ilahin-nas", "Sembahan manusia."],
    ["مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", "Min syarril-waswasil-khannas", "Dari kejahatan bisikan setan yang bersembunyi."],
    ["الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", "Allazi yuwaswisu fi sudurin-nas", "Yang membisikkan kejahatan ke dalam dada manusia."],
    ["مِنَ الْجِنَّةِ وَالنَّاسِ", "Minal-jinnati wan-nas", "Dari golongan jin dan manusia."],
  ],
};

const DOA = [
  { judul: "Doa Sebelum Makan", kat: "Harian", arab: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ", latin: "Bismillahi wa 'ala barakatillah", arti: "Dengan nama Allah dan atas berkah Allah.", sumber: "HR. Abu Dawud" },
  { judul: "Doa Sesudah Makan", kat: "Harian", arab: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ", latin: "Al-hamdu lillahil-lazi at'amana wa saqana wa ja'alana muslimin", arti: "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang muslim.", sumber: "HR. Abu Dawud" },
  { judul: "Doa Sebelum Tidur", kat: "Harian", arab: "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ", latin: "Bismikallahumma ahya wa amut", arti: "Dengan nama-Mu ya Allah, aku hidup dan aku mati.", sumber: "HR. Bukhari" },
  { judul: "Doa Bangun Tidur", kat: "Harian", arab: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", latin: "Al-hamdu lillahil-lazi ahyana ba'da ma amatana wa ilaihin-nusyur", arti: "Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.", sumber: "HR. Bukhari" },
  { judul: "Doa Masuk Masjid", kat: "Masjid", arab: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", latin: "Allahummaftah li abwaba rahmatik", arti: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.", sumber: "HR. Muslim" },
  { judul: "Doa Keluar Masjid", kat: "Masjid", arab: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", latin: "Allahumma inni as'aluka min fadlik", arti: "Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari karunia-Mu.", sumber: "HR. Muslim" },
  { judul: "Doa Sebelum Belajar", kat: "Ilmu", arab: "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا", latin: "Rabbi zidni 'ilman warzuqni fahma", arti: "Ya Tuhanku, tambahkanlah ilmu kepadaku dan karuniakanlah pemahaman kepadaku.", sumber: "QS. Taha: 114" },
  { judul: "Doa untuk Kedua Orang Tua", kat: "Keluarga", arab: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", latin: "Rabbirhamhuma kama rabbayani sagira", arti: "Ya Tuhanku, sayangilah keduanya sebagaimana mereka mendidikku waktu kecil.", sumber: "QS. Al-Isra': 24" },
  { judul: "Doa Kebaikan Dunia Akhirat", kat: "Pilihan", arab: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", latin: "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'azaban-nar", arti: "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.", sumber: "QS. Al-Baqarah: 201" },
];

const JADWAL: Record<string, [string, string][]> = {
  Jakarta: [["Imsak","04:28"],["Subuh","04:38"],["Terbit","05:52"],["Duha","06:20"],["Zuhur","11:56"],["Asar","15:18"],["Magrib","18:04"],["Isya","19:18"]],
  Bekasi: [["Imsak","04:27"],["Subuh","04:37"],["Terbit","05:51"],["Duha","06:19"],["Zuhur","11:55"],["Asar","15:17"],["Magrib","18:03"],["Isya","19:17"]],
  Bandung: [["Imsak","04:24"],["Subuh","04:34"],["Terbit","05:48"],["Duha","06:16"],["Zuhur","11:52"],["Asar","15:14"],["Magrib","18:00"],["Isya","19:14"]],
  Surabaya: [["Imsak","03:58"],["Subuh","04:08"],["Terbit","05:22"],["Duha","05:50"],["Zuhur","11:26"],["Asar","14:48"],["Magrib","17:34"],["Isya","18:48"]],
  Semarang: [["Imsak","04:10"],["Subuh","04:20"],["Terbit","05:34"],["Duha","06:02"],["Zuhur","11:38"],["Asar","15:00"],["Magrib","17:46"],["Isya","19:00"]],
  Makassar: [["Imsak","04:32"],["Subuh","04:42"],["Terbit","05:56"],["Duha","06:24"],["Zuhur","12:00"],["Asar","15:22"],["Magrib","18:08"],["Isya","19:22"]],
  Medan: [["Imsak","04:52"],["Subuh","05:02"],["Terbit","06:16"],["Duha","06:44"],["Zuhur","12:20"],["Asar","15:42"],["Magrib","18:28"],["Isya","19:42"]],
};

/* Koordinat pusat kota + zona waktu (UTC) untuk pilihan manual */
const KOTA_KOORD: Record<string, [number, number, number]> = {
  Jakarta: [-6.2088, 106.8456, 7], Bogor: [-6.5971, 106.806, 7], Depok: [-6.4025, 106.7942, 7],
  Tangerang: [-6.1702, 106.6403, 7], Bekasi: [-6.2383, 106.9756, 7], Bandung: [-6.9175, 107.6191, 7],
  Semarang: [-6.9667, 110.4167, 7], Yogyakarta: [-7.7956, 110.3695, 7], Surabaya: [-7.2575, 112.7521, 7],
  Malang: [-7.9666, 112.6326, 7], Banyuwangi: [-8.2191, 114.3691, 7], Denpasar: [-8.6705, 115.2126, 8],
  Medan: [3.5952, 98.6722, 7], Palembang: [-2.9761, 104.7754, 7], Makassar: [-5.1477, 119.4327, 8],
  Banjarmasin: [-3.3186, 114.5944, 8], Balikpapan: [-1.2379, 116.8529, 8], Pontianak: [-0.0263, 109.3425, 7],
  Manado: [1.4748, 124.8421, 8], Jayapura: [-2.5489, 140.7017, 9],
};

/* Provinsi tiap kota untuk filter Jadwal Shalat */
const PROVINSI_KOTA: Record<string, string> = {
  Jakarta: "DKI Jakarta", Bogor: "Jawa Barat", Depok: "Jawa Barat", Bekasi: "Jawa Barat",
  Bandung: "Jawa Barat", Tangerang: "Banten", Semarang: "Jawa Tengah", Yogyakarta: "DI Yogyakarta",
  Surabaya: "Jawa Timur", Malang: "Jawa Timur", Banyuwangi: "Jawa Timur", Denpasar: "Bali",
  Medan: "Sumatera Utara", Palembang: "Sumatera Selatan", Makassar: "Sulawesi Selatan",
  Banjarmasin: "Kalimantan Selatan", Balikpapan: "Kalimantan Timur", Pontianak: "Kalimantan Barat",
  Manado: "Sulawesi Utara", Jayapura: "Papua",
};
const LABEL_KOTA: Record<string, string> = { Banyuwangi: "Kab. Banyuwangi" };
const labelKota = (k: string) => LABEL_KOTA[k] ?? k;
const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const KAJIAN = [
  { judul: "Menjaga Hati dengan Zikir Pagi dan Petang", tema: "Zikir", kota: "Jakarta", pemateri: "Tim Kajian BKMZ", waktu: "Kamis, 19.30 WIB", tempat: "Majelis Zikir Jakarta Timur" },
  { judul: "Tafsir Surat Al-Kahf: Fitnah Akhir Zaman", tema: "Tafsir", kota: "Bekasi", pemateri: "Tim Kajian BKMZ", waktu: "Jumat, 19.45 WIB", tempat: "Majelis Zikir Bekasi" },
  { judul: "Fiqih Salat Berjamaah untuk Pemula", tema: "Fiqih", kota: "Bandung", pemateri: "Tim Kajian BKMZ", waktu: "Rabu, 19.30 WIB", tempat: "Majelis Zikir Bandung" },
  { judul: "Sirah Nabawiyah: Keteladanan Akhlak Rasulullah", tema: "Sirah", kota: "Depok", pemateri: "Tim Kajian BKMZ", waktu: "Sabtu, 09.00 WIB", tempat: "Majelis Zikir Depok" },
  { judul: "Akhlak kepada Orang Tua dan Guru", tema: "Akhlak", kota: "Surabaya", pemateri: "Tim Kajian BKMZ", waktu: "Kamis, 19.15 WIB", tempat: "Majelis Zikir Surabaya" },
  { judul: "Tahsin Al-Fatihah dan Surat Pendek", tema: "Tahsin", kota: "Bogor", pemateri: "Tim Kajian BKMZ", waktu: "Selasa, 19.30 WIB", tempat: "Majelis Zikir Bogor" },
  { judul: "Keluarga Sakinah dalam Bingkai Syariat", tema: "Keluarga", kota: "Tangerang", pemateri: "Tim Kajian BKMZ", waktu: "Ahad, 09.00 WIB", tempat: "Majelis Zikir Tangerang" },
  { judul: "Mengenal 7 Nilai Dasar Yayasan", tema: "NDY", kota: "Makassar", pemateri: "Tim Kajian BKMZ", waktu: "Kamis, 19.30 WITA", tempat: "Majelis Zikir Makassar" },
];

const TV = [
  { judul: "Zikir Akbar BKMZ", kat: "Zikir", jam: "19.30", durasi: "60 menit", desc: "Majelis zikir bersama seluruh Majelis Zikir, dipandu dari pusat BKMZ." },
  { judul: "Kajian Subuh: Tafsir Pilihan", kat: "Kajian", jam: "05.00", durasi: "45 menit", desc: "Pembahasan ayat pilihan dengan bahasa yang ringan untuk jamaah umum." },
  { judul: "Tahsin & Tilawah", kat: "Al-Quran", jam: "16.00", durasi: "40 menit", desc: "Perbaikan bacaan Al-Quran: makhraj, tajwid, dan tilawah bersama." },
  { judul: "AFAZ Menyapa", kat: "Pelatihan", jam: "20.30", durasi: "30 menit", desc: "Kabar pelatihan AFAZ dan cerita peserta dari berbagai Majelis Zikir." },
  { judul: "Doa & Muhasabah Malam", kat: "Zikir", jam: "21.30", durasi: "25 menit", desc: "Penutup hari dengan doa, istigfar, dan muhasabah diri." },
  { judul: "Kabar Majelis Zikir", kat: "Berita", jam: "18.30", durasi: "20 menit", desc: "Liputan kegiatan Majelis Zikir di berbagai kota dalam sebaran BKMZ." },
];

type Page = "dashboard" | "quran" | "doa" | "jadwal" | "kajian" | "itikaf" | "afaz" | "tv";
const MENU: { id: Page; label: string; icon: typeof Home }[] = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "quran", label: "Al-Quran", icon: BookOpen },
  { id: "doa", label: "Doa", icon: HandHeart },
  { id: "jadwal", label: "Jadwal Shalat", icon: Clock3 },
  { id: "kajian", label: "Kajian", icon: ScrollText },
  { id: "itikaf", label: "Itikaf", icon: MoonStar },
  { id: "afaz", label: "AFAZ", icon: GraduationCap },
  { id: "tv", label: "MZ TV", icon: Tv },
];

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  return now;
}
function nextPrayer(jadwal: [string, string][], now: Date) {
  const list = jadwal.filter(([n]) => !["Imsak", "Terbit", "Duha"].includes(n));
  for (const [nama, jam] of list) {
    const [h, m] = jam.split(":").map(Number);
    const t = new Date(now); t.setHours(h, m, 0, 0);
    if (t > now) return { nama, jam, diff: t.getTime() - now.getTime() };
  }
  const [nama, jam] = list[0];
  const [h, m] = jam.split(":").map(Number);
  const t = new Date(now); t.setDate(t.getDate() + 1); t.setHours(h, m, 0, 0);
  return { nama, jam, diff: t.getTime() - now.getTime() };
}
const fmtDiff = (ms: number) => {
  const min = Math.floor(ms / 60000);
  return `${Math.floor(min / 60)} jam ${min % 60} menit lagi`;
};
const fmtCountdown = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(total / 3600))}:${p(Math.floor((total % 3600) / 60))}:${p(total % 60)}`;
};
const menitDari = (jam: string) => {
  const [h, m] = jam.split(":").map(Number);
  return h * 60 + m;
};
const formatHijriah = (d: Date) => {
  try {
    return new Intl.DateTimeFormat("id-ID-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(d);
  } catch { return ""; }
};

const inputCls = "w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 pl-11 text-sm outline-none focus:border-[var(--primary)]";
const chip = (active: boolean) =>
  `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${active ? "bg-[var(--primary)] text-white" : "bg-[var(--soft)] text-[var(--primary)] hover:bg-[var(--line)]"}`;

/* Link layar MZ TV tiap Majelis Zikir: #/tv/<id-mz>, mis. #/tv/mz-bekasi.
   Link yang sama dibuka di browser desktop, Android, atau TV. */
const tvIdDariHash = (): string | null => {
  const bagian = window.location.hash.replace(/^#\/?/, "").split("/");
  return bagian[0] === "tv" && bagian[1] ? bagian[1] : null;
};

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [tvId, setTvId] = useState<string | null>(() => tvIdDariHash());
  /* Daftar MZ: mulai dari data lokal, lalu disinkronkan dari API GAS */
  const [mzList, setMzList] = useState<MZ[]>(MZ_LIST);
  const [gasStatus, setGasStatus] = useState<{ status: "memuat" | "sinkron" | "lokal"; pesan: string }>({
    status: "memuat", pesan: "Menyinkronkan daftar Majelis Zikir dari API GAS…",
  });
  const tvMz = mzList.find((m) => m.id === tvId) ?? null;
  useEffect(() => {
    const bacaHash = () => {
      setTvId(tvIdDariHash());
      if (window.location.hash.replace(/^#\/?/, "") === "tv") setPage("tv");
      const mzIdDariHash = window.location.hash.match(/^#\/mz\/([^/]+)/)?.[1];
      if (mzIdDariHash) { const m = mzList.find((x) => x.id === mzIdDariHash); if (m) setMzOpen(m); }
    };
    bacaHash();
    window.addEventListener("hashchange", bacaHash);
    return () => window.removeEventListener("hashchange", bacaHash);
  }, []);
  useEffect(() => { const id = window.location.hash.match(/^#\/mz\/([^/]+)/)?.[1];
    if (id && !mzOpen) { const m = mzList.find((x) => x.id === id); if (m) setMzOpen(m); } }, [mzList]);
  const keluarTv = () => {
    setTvId(null);
    if (window.location.hash.startsWith("#/tv") || window.location.hash.startsWith("#/mz")) window.location.hash = "";
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  };
  const [mzOpen, setMzOpen] = useState<MZ | null>(null);
  const [adminOpen,setAdminOpen]=useState(false);const [adminSandi,setAdminSandi]=useState("");const [adminGas,setAdminGas]=useState("");const [adminAktif,setAdminAktif]=useState(false);
  const [crudSheet,setCrudSheet]=useState("Galeri");const [crudAksi,setCrudAksi]=useState("tambah");const [crudBaris,setCrudBaris]=useState("");const [crudData,setCrudData]=useState('{"mzId":"mzmk","judul":"","tipe":"foto","url":"","deskripsi":""}');const [crudPesan,setCrudPesan]=useState("");
  const kirimCrud=async()=>{try{const data=JSON.parse(crudData||"{}");
    const r=await fetch(gasUrl(),{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({sandi:adminSandi,sheet:crudSheet,aksi:crudAksi,baris:Number(crudBaris)||0,data})});
    const j=await r.json();setCrudPesan(j.pesan||(j.ok?"Berhasil. Muat ulang halaman.":"Gagal."));}catch(e){setCrudPesan("Gagal: periksa JSON / URL GAS / deploy ulang Code.gs terbaru.");}};
  const klikFooterRef=useRef(0);const klikTimerRef=useRef<any>(null);
  const klikBkmzFooter=()=>{klikFooterRef.current++;clearTimeout(klikTimerRef.current);klikTimerRef.current=setTimeout(()=>klikFooterRef.current=0,2500);if(klikFooterRef.current>=5){klikFooterRef.current=0;setAdminOpen(true);}};
  const [kota, setKota] = useState("Jakarta");
  const [jadwal, setJadwal] = useState<[string, string][]>(JADWAL["Jakarta"]);
  const [sumberJadwal, setSumberJadwal] = useState("Jadwal cadangan Jakarta — ketuk Deteksi Lokasi untuk jadwal sesuai posisimu, atau pilih kota manual.");
  const [lokasiInfo, setLokasiInfo] = useState("");
  const [detecting, setDetecting] = useState(false);
  const [jadwalError, setJadwalError] = useState("");
  const [koordAktif, setKoordAktif] = useState<[number, number, number]>(KOTA_KOORD["Jakarta"]);
  const now = useNow();
  const next = nextPrayer(jadwal, now);

  /* Sinkron daftar Majelis Zikir dari API GAS (action listMZ).
     Data GAS menimpa kolom yang terisi; MZ baru ditambahkan.
     Bila GAS tidak terjangkau, data lokal tetap dipakai. */
  useEffect(() => {
    let hidup = true;
    client.listMzGas()
      .then((hasil) => {
        if (!hidup) return;
        if (!hasil.ok || !hasil.items.length) {
          setGasStatus({ status: "lokal", pesan: hasil.pesan || "API GAS belum terjangkau, memakai data lokal." });
          return;
        }
        const kunci = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
        setMzList((sebelum) => {
          const gabung = [...sebelum];
          for (const g of hasil.items) {
            const idx = gabung.findIndex((m) => (g.id && m.id === g.id) || kunci(m.nama) === kunci(g.nama));
            if (idx >= 0) {
              const lama = gabung[idx];
              gabung[idx] = {
                ...lama,
                kota: g.kota || lama.kota,
                wilayah: g.wilayah || lama.wilayah,
                alamat: (g as any).alamat || lama.alamat, lat:(g as any).lat||lama.lat, lng:(g as any).lng||lama.lng, petaEmbed:(g as any).petaEmbed||lama.petaEmbed, ringkasan:(g as any).ringkasan||lama.ringkasan,
                jamaah: g.jamaah || lama.jamaah,
                jadwal: g.jadwal || lama.jadwal,
                hari: g.hari || lama.hari,
              };
            } else {
              gabung.push({
                id: g.id || `mz-${kunci(g.nama).replace(/^majeliszikir/, "") || gabung.length}`,
                nama: g.nama,
                kota: g.kota || "—",
                wilayah: g.wilayah || "Lainnya",
                alamat: (g as any).alamat || "", lat:(g as any).lat||"", lng:(g as any).lng||"", petaEmbed:(g as any).petaEmbed||"", ringkasan:(g as any).ringkasan||"",
                jamaah: g.jamaah,
                jadwal: g.jadwal || "19.30 WIB",
                hari: g.hari || "Kamis malam Jumat",
              });
            }
          }
          return gabung;
        });
        setGasStatus({ status: "sinkron", pesan: hasil.pesan });
      })
      .catch(() => {
        if (hidup) setGasStatus({ status: "lokal", pesan: "API GAS belum terjangkau, memakai data lokal." });
      });
    return () => { hidup = false; };
  }, []);

  /* ===== PWA: tombol instal (beforeinstallprompt) + petunjuk manual ===== */
  const [panelInstal, setPanelInstal] = useState(false);
  const [bisaInstal, setBisaInstal] = useState(false);
  const [sudahInstal, setSudahInstal] = useState(false);
  const installEventRef = useRef<{ prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> } | null>(null);
  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) setSudahInstal(true);
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = "#1D3568";
    const tangkap = (e: Event) => {
      e.preventDefault();
      installEventRef.current = e as unknown as typeof installEventRef.current;
      setBisaInstal(true);
    };
    const terpasang = () => { setSudahInstal(true); setBisaInstal(false); setPanelInstal(false); };
    window.addEventListener("beforeinstallprompt", tangkap);
    window.addEventListener("appinstalled", terpasang);
    return () => {
      window.removeEventListener("beforeinstallprompt", tangkap);
      window.removeEventListener("appinstalled", terpasang);
    };
  }, []);
  const instalSekarang = async () => {
    const ev = installEventRef.current;
    if (!ev) { setPanelInstal(true); return; }
    await ev.prompt();
    const pilihan = await ev.userChoice.catch(() => ({ outcome: "dismissed" }));
    if (pilihan.outcome === "accepted") setSudahInstal(true);
    installEventRef.current = null;
    setBisaInstal(false);
    setPanelInstal(false);
  };

  const go = (p: Page) => {
    setPage(p); setMzOpen(null); setTvId(null);
    if (window.location.hash.startsWith("#/tv") || window.location.hash.startsWith("#/mz")) window.location.hash = "";
    window.scrollTo({ top: 0 });
  };

  const pilihKota = async (k: string) => {
    const koord = KOTA_KOORD[k];
    if (!koord) return;
    const kotaSebelum = kota;
    setKota(k); setJadwalError("");
    if (JADWAL[k]) setJadwal(JADWAL[k]);
    setSumberJadwal(`Memuat jadwal ${k} hari ini…`);
    try {
      const hasil = await ambilJadwalKoordinat(koord[0], koord[1], koord[2]);
      setJadwal(hasil.jadwal.map((j) => [j.nama, j.jam] as [string, string]));
      setKoordAktif(koord);
      setLokasiInfo("");
      setSumberJadwal(`Jadwal ${k} hari ini${hasil.timezone ? ` (${hasil.timezone})` : ""}, metode Kemenag RI.`);
    } catch {
      setKota(kotaSebelum);
      setSumberJadwal(`Jadwal ${k} gagal dimuat — jadwal yang tampil masih ${kotaSebelum}.`);
    }
  };

  /* Terapkan koordinat terdeteksi menjadi jadwal shalat setempat */
  const terapkanLokasi = async (latitude: number, longitude: number) => {
    const tz = -new Date().getTimezoneOffset() / 60;
    const hasil = await ambilJadwalKoordinat(latitude, longitude, tz);
    setJadwal(hasil.jadwal.map((j) => [j.nama, j.jam] as [string, string]));
    setKoordAktif([latitude, longitude, tz]);
    setKota("Lokasi Anda");
    setSumberJadwal(`Jadwal untuk lokasimu${hasil.timezone ? ` (${hasil.timezone})` : ""}, metode Kemenag RI, dari GPS perangkatmu.`);
  };

  /* Deteksi lokasi via GPS. Di dalam aplikasi ini GPS bisa diblokir oleh
     izin iframe (permissions-policy) — bila begitu, arahkan ke kota manual
     yang jadwalnya dihitung tepat dari koordinat kota tersebut. */
  const deteksiLokasi = () => {
    setJadwalError("");
    if (!("geolocation" in navigator)) {
      setJadwalError("Perangkat ini tidak mendukung GPS. Pilih kota terdekat secara manual di bawah — jadwalnya dihitung dari koordinat kota itu.");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLokasiInfo(`Koordinat GPS terdeteksi: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        await terapkanLokasi(latitude, longitude);
        setDetecting(false);
      },
      () => {
        setDetecting(false);
        setJadwalError("GPS diblokir atau izin lokasi ditolak di aplikasi ini, jadi posisi belum terdeteksi. Pilih kota terdekat secara manual di bawah — jadwalnya dihitung tepat dari koordinat kota itu.");
      },
      { timeout: 8000, maximumAge: 300000 },
    );
  };

  /* ===== Pemutar audio Al-Quran global: hidup di root, tidak mati saat pindah halaman ===== */
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCache = useRef<Map<number, Record<string, string>>>(new Map());
  const [trackNo, setTrackNo] = useState(1);
  const [qari, setQari] = useState("05");
  const [playing, setPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState("");
  const [curTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [repeat, setRepeat] = useState(false);
  /* Pemutar tampil minimize secara default; bisa diperbesar (max) atau ditutup */
  const [playerMode, setPlayerMode] = useState<"min" | "max" | "tutup">("min");
  const [temaId, setTemaId] = useState("biru");
  const tema = TEMA_PEMUTAR.find((t) => t.id === temaId) ?? TEMA_PEMUTAR[0];
  const trackTitle = SURAH[trackNo - 1]?.nama ?? "";
  /* Latar glass pemutar melayang: warna tema dibuat tembus cahaya */
  const latarGlassPlayer = `linear-gradient(135deg, color-mix(in srgb, ${tema.miniBg} 90%, transparent), color-mix(in srgb, ${tema.miniBg} 74%, transparent))`;
  const bayanganPlayer = `0 22px 55px rgba(18,38,77,0.42), 0 0 0 1px ${tema.aksen}59, inset 0 1px 0 rgba(255,255,255,0.28)`;
  const progresPill = duration > 0 ? Math.min(100, (curTime / duration) * 100) : 0;

  const muatAudio = async (no: number, q: string): Promise<string> => {
    let map = audioCache.current.get(no);
    if (!map) {
      const detail = await ambilDetailSurat(no);
      map = detail.audioFull;
      if (!Object.keys(map).length) throw new Error("audio kosong");
      audioCache.current.set(no, map);
    }
    return map[q] ?? Object.values(map)[0];
  };

  const putarSurat = async (no: number, q: string = qari, mulaiDari = 0) => {
    setTrackNo(no);
    setPlayerMode((m) => (m === "tutup" ? "min" : m));
    setAudioError("");
    const el = audioRef.current;
    if (!el) return;
    /* Pasang URL murottal EQuran langsung dan putar saat itu juga,
       tanpa menunggu panggilan API yang bisa gagal/ditolak. */
    const langsung = audioUrlLangsung(no, q);
    try {
      if (el.src !== langsung) { el.src = langsung; setCurTime(0); setDuration(0); }
      el.playbackRate = rate;
      if (mulaiDari > 0) el.currentTime = mulaiDari;
      await el.play();
    } catch {
      /* Cadangan: ambil URL resmi dari API EQuran lalu coba sekali lagi */
      setAudioLoading(true);
      try {
        const src = await muatAudio(no, q);
        if (!src || src === langsung) throw new Error("URL audio sama");
        el.src = src;
        el.playbackRate = rate;
        if (mulaiDari > 0) el.currentTime = mulaiDari;
        await el.play();
        setAudioError("");
      } catch {
        setPlaying(false);
        setAudioError("Audio belum dapat diputar. Periksa koneksi internet lalu ketuk tombol putar lagi.");
      } finally {
        setAudioLoading(false);
      }
    }
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) { el.pause(); return; }
    if (!el.src || audioError) { await putarSurat(trackNo); return; }
    setAudioError("");
    try { await el.play(); } catch { await putarSurat(trackNo); }
  };

  const gantiQari = async (q: string) => {
    setQari(q);
    const el = audioRef.current;
    if (!el?.src) return;
    if (playing) { await putarSurat(trackNo, q, el.currentTime); return; }
    const posisi = el.currentTime;
    el.src = audioUrlLangsung(trackNo, q);
    try { el.currentTime = posisi; } catch { /* posisi diatur ulang browser */ }
  };

  const gantiRate = (r: number) => {
    setRate(r);
    if (audioRef.current) audioRef.current.playbackRate = r;
  };
  const seekAudio = (v: number) => {
    setCurTime(v);
    if (audioRef.current) audioRef.current.currentTime = v;
  };
  const gantiVolume = (v: number) => {
    setVolume(v); setMuted(v === 0);
    if (audioRef.current) { audioRef.current.volume = v; audioRef.current.muted = v === 0; }
  };
  const toggleMute = () => {
    const m = !muted;
    setMuted(m);
    if (audioRef.current) audioRef.current.muted = m;
  };

  const tutupPlayer = () => {
    audioRef.current?.pause();
    setPlaying(false); setPlayerMode("tutup");
  };

  return (
    <div data-safe-area-inset-root className="min-h-screen bg-[var(--paper)] overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      {/* header BKMZ (disembunyikan saat layar MZ TV / dashboard MZ tampil,
          karena dashboard MZ punya top bar sendiri) */}
      {!tvMz && !mzOpen && (<header data-safe-area-sticky-top className="glass-header sticky z-40"
        style={{
          top: "var(--safe-area-inset-top)",
          background: "linear-gradient(180deg, rgba(255,255,255,0.97), rgba(232,238,249,0.93))",
          boxShadow: "inset 0 -2px 0 rgba(196,154,60,0.65), 0 14px 34px rgba(29,53,104,0.14)",
        }}>
        <div className="relative mx-auto flex max-w-6xl flex-nowrap items-center gap-x-2 gap-y-2 px-3 py-2.5 sm:gap-x-4 sm:px-4 sm:py-3">
          <button onClick={() => go("dashboard")} className="flex min-w-0 flex-1 items-center gap-2.5 text-left sm:gap-3">
            <span className="shrink-0 rounded-2xl bg-white p-0.5 shadow-[0_6px_18px_rgba(47,80,156,0.28)] ring-1 ring-[rgba(196,154,60,0.55)]">
              <LogoBkmz className="h-10 w-10 sm:h-12 sm:w-12" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold leading-tight tracking-tight text-[var(--deep)] sm:text-base">
                BKMZ <span aria-hidden="true" className="text-[var(--gold)]">✦</span>
              </span>
              <span className="block truncate text-[10px] font-semibold leading-tight text-[#40557A] sm:text-[11px]">Badan Koordinasi Majelis Zikir · Yayasan Abdul Khalik Fajduani</span>
            </span>
          </button>
          <div className="ml-auto hidden items-center gap-2 rounded-full border border-[rgba(196,154,60,0.45)] bg-[var(--soft)] px-4 py-2 text-xs font-bold text-[var(--deep)] shadow-[0_4px_14px_rgba(47,80,156,0.14)] md:flex">
            <Clock3 size={14} className="ikon-aksen text-[var(--gold)]" /> {next.nama} {next.jam} · {fmtDiff(next.diff)} ({kota})
          </div>
          {!sudahInstal && (
            <button onClick={() => (bisaInstal ? void instalSekarang() : setPanelInstal(!panelInstal))}
              aria-expanded={panelInstal}
              className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs sm:px-3.5 font-extrabold text-white shadow-[0_8px_20px_rgba(47,80,156,0.38)] ring-1 ring-[rgba(233,196,106,0.75)] md:ml-0 sm:text-[13px]"
              style={{ background: "linear-gradient(135deg,#2F509C,#5176B3)" }}>
              <Download size={15} className="ikon-aksen" /><span className="sm:hidden">Instal</span><span className="hidden sm:inline">Instal Aplikasi</span>
            </button>
          )}
          {panelInstal && !sudahInstal && (
            <div className="glass-header absolute right-3 top-full z-50 mt-2 w-[min(92vw,360px)] rounded-3xl border border-[rgba(196,154,60,0.5)] bg-white/95 p-4 shadow-[0_24px_55px_rgba(29,53,104,0.30)] sm:right-4">
              <div className="flex items-start gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--soft)] text-[var(--primary)] shadow-[0_5px_14px_rgba(47,80,156,0.22)]">
                  <Smartphone size={19} className="ikon-aksen" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-[var(--deep)]">Instal Dashboard BKMZ</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    Pasang sebagai aplikasi (PWA) di HP atau desktop agar terbuka layar penuh dari ikon di layar utama.
                  </p>
                </div>
                <button aria-label="Tutup petunjuk instal" onClick={() => setPanelInstal(false)}
                  className="shrink-0 rounded-full bg-[var(--soft)] p-1.5 text-[var(--primary)]"><X size={15} /></button>
              </div>
              {bisaInstal ? (
                <button onClick={() => void instalSekarang()}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(47,80,156,0.38)]"
                  style={{ background: "linear-gradient(135deg,#2F509C,#5176B3)" }}>
                  <Download size={16} /> Instal sekarang
                </button>
              ) : (
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[var(--ink)]">
                  <li><strong className="text-[var(--deep)]">Android / Desktop (Chrome, Edge):</strong> ketuk menu <strong>⋮</strong> lalu <strong>Instal aplikasi</strong> / <strong>Tambahkan ke layar utama</strong>. Bila tombol instal otomatis tersedia, tombol di atas langsung memasangnya.</li>
                  <li><strong className="text-[var(--deep)]">iPhone / iPad (Safari):</strong> ketuk tombol <strong>Bagikan</strong> lalu <strong>Tambah ke Layar Utama</strong>.</li>
                </ul>
              )}
            </div>
          )}
        </div>
        <nav className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 pb-2" aria-label="Menu utama">
          {MENU.map(({ id, label, icon: Icon }) => {
            const aktif = page === id && !mzOpen;
            return (
              <button key={id} onClick={() => go(id)} aria-pressed={aktif}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition sm:px-3.5 sm:py-2 sm:text-[13px] ${aktif
                  ? "text-white shadow-[0_8px_20px_rgba(47,80,156,0.40)] ring-1 ring-[rgba(233,196,106,0.85)]"
                  : "text-[var(--deep)] hover:bg-[var(--soft)] hover:text-[var(--primary)]"}`}
                style={aktif ? { background: "linear-gradient(135deg,#2F509C,#5176B3)" } : undefined}>
                <Icon size={15} className={`ikon-aksen ${aktif ? "text-[#E9C46A]" : "text-[var(--primary)]"}`} /> {label}
              </button>
            );
          })}
        </nav>
      </header>)}

      <main className={tvMz || mzOpen ? "" : "mx-auto max-w-6xl px-3 pb-44 sm:px-4 sm:pb-40"}>
        {tvMz ? (
          <MzTvScreen mz={tvMz} onExit={keluarTv} />
        ) : mzOpen ? (
          <MzDashboard mz={mzOpen} back={() => {setMzOpen(null);window.location.hash="";}} go={go} />
        ) : page === "dashboard" ? (
          <Dashboard go={go} openMz={(m:MZ)=>{setMzOpen(m);window.location.hash="#/mz/"+m.id;}} kota={kota} setKota={pilihKota} next={next}
            mzList={mzList} gasStatus={gasStatus}
            playSurah={(no) => void putarSurat(no)} deteksiLokasi={deteksiLokasi} detecting={detecting} />
        ) : page === "quran" ? (
          <QuranPage playSurah={(no) => void putarSurat(no)} togglePlay={() => void togglePlay()}
            trackNo={trackNo} playing={playing} qari={qari} gantiQari={(q) => void gantiQari(q)}
            curTime={curTime} duration={duration} seekAudio={seekAudio}
            rate={rate} gantiRate={gantiRate} volume={volume} muted={muted}
            gantiVolume={gantiVolume} toggleMute={toggleMute}
            repeat={repeat} toggleRepeat={() => setRepeat(!repeat)}
            audioLoading={audioLoading} audioError={audioError}
            tema={tema} temaId={temaId} setTemaId={setTemaId} />
        )
        : page === "doa" ? <DoaPage />
        : page === "jadwal" ? (
          <JadwalPage kota={kota} setKota={pilihKota} next={next} jadwal={jadwal} koord={koordAktif}
            deteksiLokasi={deteksiLokasi} detecting={detecting} lokasiInfo={lokasiInfo}
            sumberJadwal={sumberJadwal} jadwalError={jadwalError} />
        )
        : page === "kajian" ? <KajianPage />
        : page === "itikaf" ? <ItikafPage />
        : page === "afaz" ? <AfazPage />
        : <TvPage />}
      </main>

      {!tvMz && !mzOpen && (<footer className="border-t border-[var(--line)] bg-[var(--surface)] pb-48 sm:pb-40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-4 px-3 py-6 text-xs text-[var(--muted)] sm:px-4">
          <LogoBkmz size={40} /><LogoMz size={40} />
          <div className="min-w-[220px] flex-1">
            <p className="font-extrabold tracking-wide text-[var(--deep)]">YAYASAN ABDUL KHALIK FAJDUANI</p>
            <p className="mt-1"><span onClick={klikBkmzFooter} className="cursor-default select-none font-bold text-[var(--deep)]">BKMZ</span> Jakarta — BAKORMAS</p>
            <p className="mt-1">Membangun Generasi Bersyukur, Berilmu, dan Bermanfaat</p>
          </div>
          <div className="min-w-[220px] flex-1">
            <p className="font-bold text-[var(--deep)]">BKMZ Jakarta</p>
            <p className="mt-1">Majelis Zikir Fadlul Khaliq (MZFK)<br/>Jl. Anggrek, Kav. A5-A6 RT 04-05 RW.05<br/>Kel. Sawangan, Kec. Sawangan<br/>Kota Depok, Jawa Barat</p>
          </div>
          <div className="min-w-[200px] flex-1">
            <p className="flex items-center gap-2"><Phone size={14} strokeWidth={1.8} className="shrink-0 text-[var(--primary)]" /><span>Telp: <a className="font-semibold text-[var(--primary)]" href="tel:+6281775427966">+62 817-7542-7966</a></span></p>
            <p className="mt-1.5 flex items-center gap-2"><Mail size={14} strokeWidth={1.8} className="shrink-0 text-[var(--primary)]" /><span>Email: <a className="font-semibold text-[var(--primary)]" href="mailto:bkmz.dki@gmail.com">bkmz.dki@gmail.com</a></span></p>
            <p className="mt-1.5 flex items-start gap-2"><MapPin size={14} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--primary)]" /><span>MZFK, Jl. Anggrek, Kav. A5-A6, Sawangan, Depok</span></p>
          </div>
        </div>
      </footer>)}
      {adminOpen && (<div className="fixed inset-0 z-[90] grid place-items-center bg-black/60 p-4"><div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <h3 className="text-lg font-extrabold text-[var(--deep)]">Admin BKMZ</h3>
        {!adminAktif ? (<>
          <input type="password" value={adminSandi} onChange={(e)=>setAdminSandi(e.target.value)} placeholder="Sandi admin" className="mt-4 w-full rounded-xl border border-[var(--line)] px-3 py-2.5 text-sm"/>
          <button onClick={()=>adminSandi==="ubuder513"?setAdminAktif(true):alert("Sandi salah")} className="mt-3 w-full rounded-full bg-[var(--primary)] py-2.5 text-sm font-bold text-white">Masuk</button>
        </>) : (<>
          <p className="mt-2 text-xs text-[var(--muted)]">API GAS tersembunyi. Kosongkan untuk memakai bawaan.</p>
          <input value={adminGas} onChange={(e)=>setAdminGas(e.target.value)} placeholder="URL GAS baru" className="mt-3 w-full rounded-xl border border-[var(--line)] px-3 py-2.5 text-sm"/>
          <button onClick={()=>{adminGas?localStorage.setItem("bkmz_gas",adminGas):localStorage.removeItem("bkmz_gas");alert("Tersimpan. Muat ulang halaman untuk sinkronisasi.");}} className="mt-3 w-full rounded-full bg-[var(--primary)] py-2.5 text-sm font-bold text-white">Simpan</button>
          <div className="mt-5 border-t border-[var(--line)] pt-4 text-left">
            <p className="text-sm font-extrabold text-[var(--deep)]">Edit langsung / CRUD sheet</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <select value={crudSheet} onChange={(e)=>setCrudSheet(e.target.value)} className="rounded-xl border border-[var(--line)] px-2 py-2 text-xs">
                {["MZ","Galeri","Fasilitas","Kepengurusan","WiridBersama","Kegiatan","JamaahShalat","Itikaf","ItikafJadwal","AFAZ","Pengumuman","MzTv"].map(x=><option key={x}>{x}</option>)}
              </select>
              <select value={crudAksi} onChange={(e)=>setCrudAksi(e.target.value)} className="rounded-xl border border-[var(--line)] px-2 py-2 text-xs">
                <option value="tambah">Tambah baris</option><option value="ubah">Ubah baris</option><option value="hapus">Hapus baris</option>
              </select>
            </div>
            {crudAksi!=="tambah"&&<input value={crudBaris} onChange={(e)=>setCrudBaris(e.target.value)} placeholder="Nomor baris di sheet (mis. 2)" className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2 text-xs"/>}
            {crudAksi!=="hapus"&&<textarea value={crudData} onChange={(e)=>setCrudData(e.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-[var(--line)] px-3 py-2 font-mono text-[11px]" />}
            <button onClick={()=>void kirimCrud()} className="mt-2 w-full rounded-full bg-[var(--deep)] py-2.5 text-sm font-bold text-white">Kirim ke Spreadsheet</button>
            {crudPesan&&<p className="mt-2 text-xs text-[var(--muted)]">{crudPesan}</p>}
          </div>
        </>)}
        <button onClick={()=>setAdminOpen(false)} className="mt-2 w-full rounded-full bg-[var(--soft)] py-2.5 text-sm font-bold text-[var(--primary)]">Tutup</button>
      </div></div>)}

      {/* ===== Pemutar audio global (di luar routing halaman) ===== */}
      <audio ref={audioRef} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => {
          if (repeat) void putarSurat(trackNo, qari, 0);
          else if (trackNo < 114) void putarSurat(trackNo + 1);
          else setPlaying(false);
        }} />
      {tvMz ? null : playerMode === "max" ? (
        <div className="glass-player fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-[28px] border sm:inset-x-4 sm:bottom-4 lg:left-1/2 lg:right-auto lg:w-[min(1024px,calc(100vw-2rem))] lg:-translate-x-1/2"
          style={{ background: latarGlassPlayer, color: tema.miniTeks, borderColor: `${tema.aksen}66`, boxShadow: bayanganPlayer }}>
          <div aria-hidden="true" className="h-1 w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${tema.aksen}, transparent)` }} />
          <div className="px-3.5 py-3 sm:px-5 sm:py-3.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:gap-x-3">
              <span className="rounded-xl bg-white p-0.5 sm:p-1"><LogoMz className="h-8 w-8 sm:h-[38px] sm:w-[38px]" /></span>
              <span className="hidden shrink-0 items-center sm:flex" style={{ color: tema.miniRedup }} title={playing ? "Audio sedang berjalan" : "Audio berhenti"}>
                <EqBars playing={playing} height={22} />
              </span>
              <div className="min-w-0 flex-1 basis-28">
                <p className="truncate text-[13px] font-extrabold sm:text-sm">{trackNo}. {trackTitle}</p>
                <p className="truncate text-[11px] sm:text-xs" style={{ color: tema.miniRedup }}>
                  {audioLoading ? "Memuat audio dari EQuran…" : playing ? "Sedang diputar" : "Audio Al-Quran"} · {QARI[qari]}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
                <button aria-label="Surat sebelumnya" disabled={trackNo <= 1}
                  onClick={() => void putarSurat(trackNo - 1)}
                  className={`rounded-full p-1.5 disabled:opacity-40 sm:p-2 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}><SkipBack size={18} /></button>
                <button aria-label={playing ? "Jeda" : "Putar"} onClick={() => void togglePlay()}
                  className="flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
                  style={{ background: tema.playBg, color: tema.playTeks }}>
                  {playing ? <Pause size={19} /> : <Play size={19} className="ml-0.5" />}
                </button>
                <button aria-label="Surat berikutnya" disabled={trackNo >= 114}
                  onClick={() => void putarSurat(trackNo + 1)}
                  className={`rounded-full p-1.5 disabled:opacity-40 sm:p-2 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}><SkipForward size={18} /></button>
              </div>
              <button aria-label="Minimize pemutar" title="Minimize pemutar" onClick={() => setPlayerMode("min")}
                className={`order-none shrink-0 rounded-full p-1.5 ring-1 sm:order-3 sm:p-2 ${tema.gelap ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"}`}
                style={{ ["--tw-ring-color" as string]: `${tema.aksen}88`, color: tema.aksen }}>
                <ChevronDown size={17} className="ikon-aksen" />
              </button>
              <button aria-label="Tutup pemutar" title="Tutup pemutar" onClick={tutupPlayer}
                className={`order-none shrink-0 rounded-full p-1.5 sm:order-3 sm:p-2 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}><X size={16} /></button>
              <label className="order-1 flex w-full items-center gap-2 text-xs font-semibold sm:order-none sm:w-auto" style={{ color: tema.miniRedup }}>
                Qari
                <select value={qari} onChange={(e) => void gantiQari(e.target.value)} aria-label="Pilih qari"
                  className="min-w-0 flex-1 rounded-lg border px-2 py-1.5 text-xs font-bold outline-none sm:max-w-[170px] sm:flex-none"
                  style={{ background: tema.selectBg, color: tema.selectTeks, borderColor: tema.garis }}>
                  {Object.entries(QARI).map(([k, nama]) => <option key={k} value={k}>{nama}</option>)}
                </select>
              </label>
              <label className="order-2 hidden items-center gap-2 text-xs font-semibold md:flex" style={{ color: tema.miniRedup }}>
                Kecepatan
                <select value={rate} aria-label="Kecepatan putar"
                  onChange={(e) => { const r = Number(e.target.value); setRate(r); if (audioRef.current) audioRef.current.playbackRate = r; }}
                  className="rounded-lg border px-2 py-1.5 text-xs font-bold outline-none"
                  style={{ background: tema.selectBg, color: tema.selectTeks, borderColor: tema.garis }}>
                  {[0.75, 1, 1.25, 1.5].map((r) => <option key={r} value={r}>{r}×</option>)}
                </select>
              </label>
            </div>
            <div className="mt-1.5 flex items-center gap-2.5 text-[11px] font-semibold sm:mt-2 sm:gap-3" style={{ color: tema.miniRedup }}>
              <span className="w-9 text-right tabular-nums sm:w-10">{fmtTime(curTime)}</span>
              <input type="range" aria-label="Posisi audio" min={0} max={duration || 0} step={1} value={Math.min(curTime, duration || 0)}
                onChange={(e) => { const v = Number(e.target.value); setCurTime(v); if (audioRef.current) audioRef.current.currentTime = v; }}
                className="h-1.5 min-w-0 flex-1 cursor-pointer" style={{ accentColor: tema.aksen }} />
              <span className="w-9 tabular-nums sm:w-10">{fmtTime(duration)}</span>
            </div>
            {audioError && <p role="alert" className={`mt-1.5 text-xs font-semibold ${tema.gelap ? "text-amber-200" : "text-amber-700"}`}>{audioError}</p>}
          </div>
        </div>
      ) : playerMode === "min" ? (
        /* Pemutar minimize (default): pill glass melayang, sudut tumpul */
        <div className="glass-player player-naik fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-[26px] border sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[440px] sm:max-w-[calc(100vw-2rem)]"
          style={{ background: latarGlassPlayer, color: tema.miniTeks, borderColor: `${tema.aksen}66`, boxShadow: bayanganPlayer }}>
          <div className="flex items-center gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-3.5">
            <button onClick={() => setPlayerMode("max")} aria-label="Perbesar pemutar"
              className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
              <span className="shrink-0 rounded-2xl bg-white p-0.5 shadow-[0_5px_14px_rgba(0,0,0,0.28)] ring-1"
                style={{ ["--tw-ring-color" as string]: `${tema.aksen}99` }}>
                <LogoMz className="h-9 w-9" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-extrabold leading-tight">
                  {trackNo}. {trackTitle}
                </span>
                <span className="block truncate text-[11px] font-semibold leading-tight" style={{ color: tema.miniRedup }}>
                  {audioLoading ? "Memuat audio…" : playing ? "Sedang diputar" : "Audio Al-Quran"} · {QARI[qari]}
                </span>
              </span>
              <span className="hidden shrink-0 min-[420px]:flex" style={{ color: tema.aksen }}>
                <EqBars playing={playing} height={18} />
              </span>
            </button>
            <button aria-label={playing ? "Jeda" : "Putar"} onClick={() => void togglePlay()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.32)] ring-1"
              style={{ background: tema.playBg, color: tema.playTeks, ["--tw-ring-color" as string]: `${tema.aksen}99` }}>
              {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
            </button>
            <button aria-label="Surat berikutnya" disabled={trackNo >= 114}
              onClick={() => void putarSurat(trackNo + 1)}
              className={`shrink-0 rounded-full p-1.5 disabled:opacity-40 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}>
              <SkipForward size={17} />
            </button>
            <button aria-label="Perbesar pemutar" title="Perbesar pemutar" onClick={() => setPlayerMode("max")}
              className={`shrink-0 rounded-full p-1.5 ring-1 ${tema.gelap ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"}`}
              style={{ ["--tw-ring-color" as string]: `${tema.aksen}88`, color: tema.aksen }}>
              <ChevronUp size={17} className="ikon-aksen" />
            </button>
            <button aria-label="Tutup pemutar" title="Tutup pemutar" onClick={tutupPlayer}
              className={`shrink-0 rounded-full p-1.5 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}>
              <X size={16} />
            </button>
          </div>
          <div aria-hidden="true" className="h-[3px] w-full" style={{ background: tema.garis }}>
            <div className="h-full rounded-r-full transition-[width] duration-500"
              style={{ width: `${progresPill}%`, background: `linear-gradient(90deg, ${tema.aksen}, #FFF3D6)` }} />
          </div>
          {audioError && (
            <p role="alert" className={`px-3.5 pb-2.5 pt-1 text-xs font-semibold ${tema.gelap ? "text-amber-200" : "text-amber-700"}`}>{audioError}</p>
          )}
        </div>
      ) : (
        <button onClick={() => setPlayerMode("min")}
          className="glass-player player-naik fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-extrabold"
          style={{ background: latarGlassPlayer, color: tema.miniTeks, borderColor: `${tema.aksen}66`, boxShadow: bayanganPlayer }}>
          <Play size={16} style={{ color: tema.aksen }} /> Audio Al-Quran
        </button>
      )}
    </div>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard({ go, openMz, kota, setKota, next, playSurah, deteksiLokasi, detecting, mzList, gasStatus }: {
  go: (p: Page) => void; openMz: (m: MZ) => void; kota: string;
  setKota: (k: string) => void; next: { nama: string; jam: string; diff: number };
  playSurah: (no: number) => void; deteksiLokasi: () => void; detecting: boolean;
  mzList: MZ[]; gasStatus: { status: "memuat" | "sinkron" | "lokal"; pesan: string };
}) {
  const [q, setQ] = useState("");
  const [wilayah, setWilayah] = useState("Semua");
  const [tampil, setTampil] = useState(6);
  const URUT_WILAYAH=["Semua","DKI Jakarta","Jawa Barat","Banten","Jawa Timur","Banyuwangi","DI Yogyakarta","Lampung","Sumatera Utara","Riau","Jambi","Kalimantan Barat","Sulawesi Selatan","Bali","Lombok"];
  const wilayahs = URUT_WILAYAH.filter(w=>w==="Semua"||mzList.some(m=>(m.wilayah+" "+m.kota+" "+(m.alamat||"")).toLowerCase().includes(w.toLowerCase())));
  const list = mzList.filter((m) =>
    (wilayah === "Semua" || (m.wilayah+" "+m.kota+" "+(m.alamat||"")).toLowerCase().includes(wilayah.toLowerCase())) &&
    (m.nama + m.kota + m.wilayah).toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      {/* hero */}
      <section className="relative mt-4 overflow-hidden rounded-3xl bg-[var(--deep)] text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 opacity-20"><StarMark size={280} light /></div>
        <div className="pointer-events-none absolute -bottom-16 right-40 opacity-10 hidden sm:block"><StarMark size={180} light /></div>
        <div className="relative grid gap-6 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="inline-block rounded-3xl bg-white p-1.5 sm:p-2"><LogoBkmz className="h-[68px] w-[68px] sm:h-[92px] sm:w-[92px]" /></span>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B9CBEC] sm:mt-4 sm:text-xs">Dashboard BKMZ</p>
            <h1 className="mt-2 text-[clamp(1.55rem,6vw,2.8rem)] font-extrabold leading-tight">Majelis Zikir,<br />satu koordinasi.</h1>
            <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-[#D7E2F5] sm:mt-3 sm:text-sm">
              Pusat layanan jamaah Majelis Zikir di bawah Yayasan Abdul Khalik Fajduani: Al-Quran, doa,
              jadwal shalat, kajian, itikaf, pelatihan AFAZ, dan MZ TV.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              <button onClick={() => go("quran")} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[var(--deep)] sm:px-5 sm:py-2.5 sm:text-sm"><BookOpen size={16} /> Baca Al-Quran</button>
              <button onClick={() => playSurah(36)} className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-[13px] font-bold text-white hover:bg-white/10 sm:px-5 sm:py-2.5 sm:text-sm"><Play size={16} /> Putar Yasin</button>
              <button onClick={() => go("tv")} className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-[13px] font-bold text-white hover:bg-white/10 sm:px-5 sm:py-2.5 sm:text-sm"><Tv size={16} /> Tonton MZ TV</button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-8">
              <span><strong className="block text-xl font-extrabold text-[#F2D492] drop-shadow-[0_2px_8px_rgba(233,196,106,0.45)] sm:text-2xl">{mzList.length}</strong><span className="text-xs text-[#B9CBEC] sm:text-sm">Majelis Zikir</span></span>
              <span><strong className="block text-xl font-extrabold text-[#F2D492] drop-shadow-[0_2px_8px_rgba(233,196,106,0.45)] sm:text-2xl">{mzList.reduce((a, m) => a + m.jamaah, 0).toLocaleString("id-ID")}</strong><span className="text-xs text-[#B9CBEC] sm:text-sm">Jamaah terdata</span></span>
              <span><strong className="block text-xl font-extrabold text-[#F2D492] drop-shadow-[0_2px_8px_rgba(233,196,106,0.45)] sm:text-2xl">7</strong><span className="text-xs text-[#B9CBEC] sm:text-sm">Nilai Dasar Yayasan</span></span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur sm:p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B9CBEC]"><Sparkles size={14} /> Ayat hari ini</p>
              <p dir="rtl" className="font-arabic mt-2.5 text-right text-xl leading-relaxed sm:mt-3 sm:text-2xl">{ayatHariIni().arab}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#E4ECFA] sm:text-sm">“{ayatHariIni().arti}”</p>
              <p className="mt-2 text-xs font-semibold text-[#B9CBEC]">{ayatHariIni().sumber} · berganti otomatis tiap hari</p>
            </div>
            <div className="rounded-2xl bg-white p-4 text-[var(--ink)] sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Shalat berikutnya</p>
                <select value={kota} onChange={(e) => setKota(e.target.value)} aria-label="Pilih kota"
                  className="rounded-lg border border-[var(--line)] px-2 py-1 text-xs font-semibold text-[var(--primary)] outline-none">
                  {!KOTA_KOORD[kota] && <option>{kota}</option>}
                  {Object.keys(KOTA_KOORD).map((k) => <option key={k}>{k}</option>)}
                </select>
              </div>
              <p className="mt-1 text-3xl font-extrabold text-[var(--deep)]">{next.nama} <span className="text-[var(--primary-2)]">{next.jam}</span></p>
              <p className="text-sm text-[var(--muted)]">{fmtDiff(next.diff)} · {kota}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={deteksiLokasi} disabled={detecting}
                  className="flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
                  <LocateFixed size={15} /> {detecting ? "Mendeteksi…" : "Deteksi Lokasi"}
                </button>
                <button onClick={() => go("jadwal")} className="rounded-full bg-[var(--soft)] px-4 py-2 text-sm font-bold text-[var(--primary)]">Jadwal lengkap →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* menu cepat */}
      <section className="mt-6 grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
        {MENU.slice(1).concat(MENU[0]).map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => go(id)}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-1 py-3 text-center text-[10px] font-bold leading-tight text-[var(--deep)] transition hover:border-[var(--primary-2)] hover:bg-[var(--soft)] sm:gap-2 sm:py-4 sm:text-xs">
            <span className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--primary)] shadow-[0_6px_16px_rgba(47,80,156,0.22)] ring-1 ring-[rgba(196,154,60,0.45)]"
              style={{ background: "linear-gradient(145deg,#FFFFFF,var(--soft))" }}>
              <Icon size={18} className="ikon-aksen" />
            </span>
            {label}
          </button>
        ))}
      </section>

      {/* sebaran MZ */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--deep)]">Sebaran Majelis Zikir</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Setiap Majelis Zikir adalah bagian dari BKMZ dan memiliki dashboard serta MZ TV sendiri. Ketuk untuk membuka.</p>
          </div>
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <span className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--deep)] shadow-[0_4px_14px_rgba(47,80,156,0.10)]">
              <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${gasStatus.status === "sinkron" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" : gasStatus.status === "memuat" ? "animate-pulse bg-[var(--gold)]" : "bg-amber-500"}`} />
              {gasStatus.pesan}
            </span>
            <p className="text-sm font-bold text-[var(--primary)]">Menampilkan {Math.min(tampil, list.length)} dari {list.length} Majelis Zikir</p>
          </div>
        </div>
        <div className="relative mt-4">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setTampil(6); }} placeholder="Cari Majelis Zikir, kota, atau wilayah…" className={inputCls} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {wilayahs.map((w) => <button key={w} onClick={() => { setWilayah(w); setTampil(6); }} className={chip(wilayah === w)}>{w}</button>)}
        </div>
        {list.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">Tidak ada Majelis Zikir yang cocok dengan pencarian.</p>
        ) : (
          <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, tampil).map((m) => (
              <button key={m.id} onClick={() => openMz(m)}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-left transition hover:border-[var(--primary-2)] hover:shadow-[0_10px_30px_rgba(47,80,156,0.12)]">
                <span className="flex items-start justify-between">
                  <LogoMz size={52} />
                  <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)]">{m.wilayah}</span>
                </span>
                <span className="mt-3 block font-extrabold text-[var(--deep)] [overflow-wrap:anywhere]">{m.nama}</span>
                <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1"><MapPin size={13} /> {m.kota}</span>
                  <span className="flex items-center gap-1"><Users size={13} /> {m.jamaah} jamaah</span>
                  <span className="flex items-center gap-1"><CalendarDays size={13} /> {m.hari}, {m.jadwal}</span>
                </span>
                <span className="mt-4 block text-sm font-bold text-[var(--primary)] group-hover:underline">Buka dashboard Majelis Zikir →</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {tampil < list.length && (
              <button onClick={() => setTampil((t) => t + 6)}
                className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white">
                Lihat Selanjutnya ({list.length - tampil} Majelis Zikir lagi)
              </button>
            )}
            {tampil > 6 && (
              <button onClick={() => setTampil(6)}
                className="rounded-full bg-[var(--soft)] px-6 py-3 text-sm font-bold text-[var(--primary)]">
                Tampilkan 6 saja
              </button>
            )}
          </div>
          </>
        )}
      </section>

      <PetaLokasiSection />

      {/* 7 NDY */}
      <section className="mt-14 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
        <div className="grid lg:grid-cols-[1fr_1.6fr]">
          <div className="relative bg-[var(--primary)] p-6 text-white sm:p-10">
            <div className="pointer-events-none absolute -bottom-12 -left-12 opacity-20"><StarMark size={200} light /></div>
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-[#B9CBEC]">NDY</p>
            <h2 className="relative mt-2 text-3xl font-extrabold leading-tight">7 Nilai Dasar Yayasan</h2>
            <p className="relative mt-3 text-sm leading-relaxed text-[#D7E2F5]">
              Prinsip fundamental Majelis Zikir yang menjadi landasan gerak dan semangat kami dalam berkhidmat kepada umat.
            </p>
          </div>
          <ol className="divide-y divide-[var(--line)]">
            {NDY.map(([judul, isi], i) => (
              <li key={judul} className="flex gap-4 p-5 sm:px-7">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-sm font-extrabold text-[var(--primary)]">{i + 1}</span>
                <span>
                  <strong className="block text-[15px] text-[var(--deep)]">{judul}</strong>
                  <span className="mt-0.5 block text-sm leading-relaxed text-[var(--muted)]">{isi}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/* ================= PETA LOKASI MAJELIS ZIKIR ================= */
/* Hanya tempat dengan koordinat terverifikasi yang diberi pin.
   Sembulung belum ditemukan di peta, jadi tampil tanpa nomor & tanpa pin. */
const PETA_TEMPAT = [
  { label: "Majelis Zikir Bekasi", lat: -6.25666, lng: 106.99127, alamat: "Bekasi, JABODETABEK, Indonesia" },
  { label: "Majelis Zikir Mukasyafatul Khaliq", lat: -8.2379, lng: 114.35695, alamat: "Banyuwangi, Indonesia" },
];
const PETA_NAMA = [...PETA_TEMPAT.map((p) => p.label), "Majelis Zikir Sembulung"];

function PetaLokasiSection() {
  const [open, setOpen] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!open || unavailable) return;
    const el = mapRef.current;
    if (!el) return;
    const rows = rowRefs.current.filter((r): r is HTMLElement => r !== null);
    let map: { destroy: () => void } | undefined;
    try {
      map = mountPlaceListMap(
        el,
        { places: PETA_TEMPAT.map((p) => ({ label: p.label, lat: p.lat, lng: p.lng })), rows },
        () => setUnavailable(true),
      );
    } catch {
      setUnavailable(true);
    }
    return () => { try { map?.destroy(); } catch { /* peta sudah tertutup */ } };
  }, [open, unavailable]);

  const barisTempat = (p: (typeof PETA_TEMPAT)[number], nomor: number) => (
    <li key={p.label} ref={(el) => { rowRefs.current[nomor - 1] = el; }}
      className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold text-white">{nomor}</span>
      <span className="min-w-0 flex-1">
        <strong className="block text-[var(--deep)] [overflow-wrap:anywhere]">{p.label}</strong>
        <span className="mt-0.5 block text-sm text-[var(--muted)]">{p.alamat}</span>
        <span className="mt-0.5 block text-xs font-semibold text-[var(--muted)]">Lokasi perkiraan (tingkat kota)</span>
        <a href={mapsDirectionsUrl({ label: p.label, lat: p.lat, lng: p.lng })} target="_blank" rel="noopener"
          className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--primary)]">
          <Navigation size={13} /> Petunjuk Arah
        </a>
      </span>
    </li>
  );

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--deep)]">Peta Lokasi Majelis Zikir</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Klik Cari Lokasi untuk menampilkan peta dan petunjuk arahnya.</p>
        </div>
        <button onClick={() => { setOpen(!open); setUnavailable(false); }} aria-expanded={open}
          className="flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-bold text-white">
          <MapPin size={16} /> {open ? "Tutup Peta" : "Cari Lokasi"}
        </button>
      </div>
      {open && (
        <div className="mt-5">
          {unavailable && <p className="mb-3 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">Peta tidak tersedia saat ini — daftar lokasinya tetap bisa dibuka lewat Petunjuk Arah.</p>}
          <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.25fr]">
            <ol className="space-y-2.5">
              {barisTempat(PETA_TEMPAT[0], 1)}
              <li className="flex gap-3 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--muted)]"><MapPin size={15} /></span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[var(--deep)] [overflow-wrap:anywhere]">Majelis Zikir Sembulung</strong>
                  <span className="mt-0.5 block text-sm font-semibold text-[var(--muted)]">Tidak ada di peta</span>
                </span>
              </li>
              {barisTempat(PETA_TEMPAT[1], 2)}
            </ol>
            {!unavailable && (
              <div ref={mapRef} className="h-[420px] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--soft)]" aria-label="Peta lokasi Majelis Zikir" />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* ================= DETAIL MAJELIS ZIKIR: GALERI, FASILITAS, PENGURUS, WIRID ================= */
const kapasitasMz = (mz: MZ) => ({
  pria: Math.round((mz.jamaah * 0.55) / 10) * 10,
  wanita: Math.round((mz.jamaah * 0.45) / 10) * 10,
});

function jadwalWirid(mz: MZ) {
  const idx = Math.max(0, MZ_LIST.findIndex((m) => m.id === mz.id));
  const hariLain = ["Ahad malam Senin", "Senin malam Selasa", "Selasa malam Rabu", "Rabu malam Kamis", "Kamis malam Jumat", "Jumat malam Sabtu", "Sabtu malam Ahad"];
  let kedua = hariLain[(idx + 3) % hariLain.length];
  if (kedua === mz.hari) kedua = hariLain[(idx + 4) % hariLain.length];
  const utama = { hari: mz.hari, waktu: `Ba'da Isya · ${mz.jadwal}` };
  /* Sebagian Majelis Zikir wirid 2× seminggu, sebagian 1× seminggu */
  return idx % 3 === 1 ? [utama] : [utama, { hari: kedua, waktu: `Ba'da Isya · ${mz.jadwal}` }];
}

const GALERI_MZ = [
  { label: "Tampak Depan", desc: "Foto tampak depan gedung Majelis Zikir.", icon: Landmark },
  { label: "Taman", desc: "Taman dan halaman Majelis Zikir.", icon: TreePine },
  { label: "Tempat Kajian", desc: "Ruang kajian dan majelis ilmu.", icon: BookOpen },
  { label: "Ruang Jamaah Pria", desc: "Ruang utama jamaah pria.", icon: Users },
  { label: "Ruang Jamaah Wanita", desc: "Ruang jamaah wanita.", icon: Users },
  { label: "Dapur", desc: "Dapur untuk konsumsi jamaah.", icon: UtensilsCrossed },
  { label: "Kamar Mandi & Tempat Wudhu", desc: "Kamar mandi dan tempat wudhu jamaah.", icon: Droplets },
  { label: "Parkiran", desc: "Area parkir kendaraan jamaah.", icon: Car },
];

const PENGURUS_MZ = ["Ketua", "Wakil Ketua", "Sekretaris", "Bendahara", "Koordinator Kajian", "Koordinator Wirid", "Humas", "Perlengkapan"];

/* Popout foto: ketuk foto/kartu untuk melihat lebih besar */
function FotoPopout({ judul, sub, icon: Icon, onClose }: {
  judul: string; sub: string; icon: typeof Home; onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/60 px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
      role="dialog" aria-modal="true" aria-label={judul} onClick={onClose}>
      <div className="flex min-h-full items-center justify-center">
        <div className="w-full max-w-lg rounded-3xl bg-[var(--surface)] p-5" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-[var(--deep)] [overflow-wrap:anywhere]">{judul}</p>
              <p className="mt-0.5 text-sm text-[var(--muted)] [overflow-wrap:anywhere]">{sub}</p>
            </div>
            <button aria-label="Tutup" onClick={onClose} className="rounded-full bg-[var(--soft)] p-2 text-[var(--primary)]"><X size={17} /></button>
          </div>
          <div className="relative mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[var(--soft)]">
            <span className="pointer-events-none absolute opacity-25"><StarMark size={240} /></span>
            <span className="relative flex flex-col items-center gap-2 text-[var(--primary)]">
              <LogoMz size={84} />
              <Icon size={34} />
            </span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-[var(--muted)]">
            <ImageIcon size={16} className="shrink-0 text-[var(--primary)]" />
            Foto belum diunggah. Unggah foto PNG/gambar belum tersedia saat ini.
          </p>
        </div>
      </div>
    </div>
  );
}


function GrafikJamaah({ mz }: { mz: MZ }) {
  const [data,setData]=useState<{nama:string;jumlah:number}[]>([]);
  useEffect(()=>{let h=true;client.ambilKonten("jamaah",{mzId:mz.id}).then((rows:any[])=>{if(!h)return;
    const r=rows[0]||{};const amb=(k:string)=>Number(String(r[k]??"").replace(/[^0-9]/g,""))||0;
    const d=[["Subuh","subuh"],["Zuhur","zuhur"],["Asar","asar"],["Magrib","magrib"],["Isya","isya"]].map(([n,k])=>({nama:n,jumlah:amb(k)}));
    if(d.some(x=>x.jumlah>0))setData(d);});return()=>{h=false;};},[mz.id]);
  const tampil=data.length?data:[["Subuh",0],["Zuhur",0],["Asar",0],["Magrib",0],["Isya",0]].map(([nama,jumlah])=>({nama:nama as string,jumlah:jumlah as number}));
  const maks=Math.max(1,...tampil.map(x=>x.jumlah));
  return (<section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
    <h2 className="flex items-center gap-2 font-extrabold text-[var(--deep)]"><BarChart3 size={17} strokeWidth={1.8} className="text-[var(--primary)]" /> Jumlah Jamaah Shalat Berjamaah 5 Waktu</h2>
    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{data.length?`Data jamaah ${mz.nama} dari pengurus (sheet JamaahShalat).`:`Data jamaah ${mz.nama} belum diisi pengurus di sheet JamaahShalat.`}</p>
    <div className="mt-4 flex h-32 items-end gap-2">
      {tampil.map(x=>(<div key={x.nama} className="flex flex-1 flex-col items-center gap-1.5">
        <span className="text-xs font-extrabold tabular-nums text-[var(--primary)]">{x.jumlah||"—"}</span>
        <span className="w-full rounded-t-lg bg-gradient-to-t from-[var(--primary)] to-[var(--primary-2)]" style={{height:`${Math.max(4,(x.jumlah/maks)*84)}px`}} />
        <span className="text-[11px] font-bold text-[var(--muted)]">{x.nama}</span></div>))}
    </div></section>);
}


function LokasiMz({ mz }: { mz: MZ }) {
  const [jarak,setJarak]=useState("");
  const deteksiJarak=()=>{if(!navigator.geolocation||!mz.lat||!mz.lng){setJarak("Koordinat MZ belum diisi di sheet.");return;}
    setJarak("Mendeteksi posisi Anda…");
    navigator.geolocation.getCurrentPosition((pos)=>{const R=6371,dLa=(Number(mz.lat)-pos.coords.latitude)*Math.PI/180,dLo=(Number(mz.lng)-pos.coords.longitude)*Math.PI/180;
      const a=Math.sin(dLa/2)**2+Math.cos(pos.coords.latitude*Math.PI/180)*Math.cos(Number(mz.lat)*Math.PI/180)*Math.sin(dLo/2)**2;
      setJarak(`Jarak dari posisi Anda: ±${(2*R*Math.asin(Math.sqrt(a))).toFixed(1).replace(".",",")} km`);},
      ()=>setJarak("Izin lokasi ditolak browser. Aktifkan izin lokasi untuk melihat jarak."));};
  const src = (()=>{const t=String(mz.petaEmbed||"");const m=t.match(/src=["']([^"']+)["']/);if(m)return m[1];if(t.startsWith("http"))return t;
    const q=mz.lat&&mz.lng?`${mz.lat},${mz.lng}`:(mz.alamat||`${mz.nama} ${mz.kota}`);
    return "https://www.google.com/maps?q="+encodeURIComponent(q)+"&output=embed";})();
  const arah="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(mz.lat&&mz.lng?`${mz.lat},${mz.lng}`:(mz.alamat||mz.nama));
  return (<div className="mt-5 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
    <div className="p-5 sm:p-6">
      <h2 className="text-xl font-extrabold tracking-tight text-[var(--deep)]">Peta Lokasi Majelis Zikir</h2>
      <p className="mt-1 flex items-center gap-2 font-bold text-[var(--deep)]"><MapPin size={16} strokeWidth={1.8} className="text-[var(--primary)]" /> {mz.nama}</p>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{mz.alamat||`${mz.kota}, ${mz.wilayah}`}</p>
      {mz.ringkasan&&<p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{mz.ringkasan}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a href={arah} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-bold text-white"><Navigation size={13} /> Petunjuk Arah</a>
        <button onClick={deteksiJarak} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--soft)] px-4 py-2 text-xs font-bold text-[var(--primary)]"><LocateFixed size={13} /> Deteksi Jarak Saya</button>
        {mz.lat&&mz.lng&&<span className="text-xs font-semibold tabular-nums text-[var(--muted)]">{mz.lat}, {mz.lng}</span>}
      </div>
      {jarak&&<p className="mt-2 text-xs font-semibold text-[var(--primary)]">{jarak}</p>}
    </div>
    <iframe title={`Peta ${mz.nama}`} src={src} className="h-[380px] w-full border-0" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
  </div>);
}

function GaleriMz({ mz }: { mz: MZ }) {
  const [pop, setPop] = useState<(typeof GALERI_MZ)[number] | null>(null);
  const [fotoSheet,setFotoSheet]=useState<any[]>([]);
  useEffect(()=>{let h=true;client.ambilKonten("galeri",{mzId:mz.id}).then((r:any[])=>{if(h)setFotoSheet(r.filter((g:any)=>!String(g.url||g.foto||"").includes("GANTI_")));});return()=>{h=false;};},[mz.id]);
  const urlFoto=(v:string)=>{const t=String(v||"").trim();const m=t.match(/drive\.google\.com\/file\/d\/([\w-]+)/)||t.match(/[?&]id=([\w-]+)/);return m?`https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200`:t;};
  const srcIframe=(v:string)=>{const t=String(v||"");const m=t.match(/src=["']([^"']+)["']/);return m?m[1]:t.trim();};
  return (
    <div className="mt-5">
      <h2 className="text-lg font-extrabold text-[var(--deep)]">Galeri {mz.nama}</h2>
      <p className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]">
        <ImageIcon size={15} className="shrink-0 text-[var(--primary)]" />
        Foto PNG/JPG dan tur 360° dari sheet Galeri (kolom tipe: foto / 360). Ketuk foto untuk memperbesar.
      </p>
      {fotoSheet.length>0 && (<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {fotoSheet.map((g:any,i:number)=>{const is360=String(g.tipe||"").includes("360")||String(g.url||g.foto||"").includes("<iframe");
          return (<figure key={i} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
            {is360?<iframe title={g.judul||"Tur 360"} src={srcIframe(g.url||g.foto)} className="aspect-[4/3] w-full border-0" loading="lazy" allowFullScreen />
            :<img src={urlFoto(g.url||g.foto)} alt={g.judul||"Galeri"} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
            <figcaption className="p-3.5"><strong className="block text-sm text-[var(--deep)]">{g.judul||g.label||"Galeri"}</strong>
            {g.deskripsi&&<span className="mt-0.5 block text-xs text-[var(--muted)]">{g.deskripsi}</span>}</figcaption></figure>);})}
      </div>)}
      {fotoSheet.length===0 && (<div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {GALERI_MZ.map((g) => {
          const Icon = g.icon;
          return (
            <button key={g.label} onClick={() => setPop(g)}
              className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-left transition hover:border-[var(--primary-2)]">
              <span className="relative flex aspect-[4/3] items-center justify-center bg-[var(--soft)] text-[var(--primary)]">
                <span className="pointer-events-none absolute opacity-25"><StarMark size={130} /></span>
                <Icon size={36} className="relative" />
                <span className="absolute bottom-2 right-2 rounded-full bg-white/90 p-1.5 text-[var(--primary)]"><Maximize2 size={13} /></span>
              </span>
              <span className="block p-3.5">
                <strong className="block text-sm text-[var(--deep)] [overflow-wrap:anywhere]">{g.label}</strong>
                <span className="mt-0.5 block text-xs leading-relaxed text-[var(--muted)]">{g.desc}</span>
              </span>
            </button>
          );
        })}
      </div>)}
      {pop && <FotoPopout judul={`${pop.label} — ${mz.nama}`} sub={pop.desc} icon={pop.icon} onClose={() => setPop(null)} />}
    </div>
  );
}

function FasilitasMz({ mz }: { mz: MZ }) {
  const kap = kapasitasMz(mz);
  const fasilitas: [typeof Home, string, string][] = [
    [Users, "Ruang jamaah pria", `Kapasitas ±${kap.pria} jamaah`],
    [Users, "Ruang jamaah wanita", `Kapasitas ±${kap.wanita} jamaah`],
    [BookOpen, "Tempat kajian", "Ruang kajian & majelis ilmu"],
    [Droplets, "Tempat wudhu & kamar mandi", "Terpisah pria dan wanita"],
    [UtensilsCrossed, "Dapur", "Untuk konsumsi jamaah"],
    [TreePine, "Taman", "Halaman & taman Majelis Zikir"],
    [Car, "Parkiran", "Area parkir kendaraan jamaah"],
  ];
  return (
    <div className="mt-5">
      <h2 className="text-lg font-extrabold text-[var(--deep)]">Fasilitas {mz.nama}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-[var(--primary)] p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B9CBEC]">Kapasitas ruang jamaah pria</p>
          <p className="mt-1 text-4xl font-extrabold">±{kap.pria} <span className="text-base font-bold">jamaah</span></p>
        </div>
        <div className="rounded-2xl bg-[var(--deep)] p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B9CBEC]">Kapasitas ruang jamaah wanita</p>
          <p className="mt-1 text-4xl font-extrabold">±{kap.wanita} <span className="text-base font-bold">jamaah</span></p>
        </div>
      </div>
      <ul className="mt-4 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
        {fasilitas.map(([Icon, nama, ket]) => (
          <li key={nama} className="flex items-center gap-3.5 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)]"><Icon size={18} /></span>
            <span className="min-w-0">
              <strong className="block text-sm text-[var(--deep)]">{nama}</strong>
              <span className="block text-sm text-[var(--muted)]">{ket}</span>
            </span>
            <Check size={17} className="ml-auto shrink-0 text-[var(--primary)]" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PengurusMz({ mz }: { mz: MZ }) {
  const [pop, setPop] = useState<string | null>(null);
  return (
    <div className="mt-5">
      <h2 className="text-lg font-extrabold text-[var(--deep)]">Kepengurusan {mz.nama}</h2>
      <p className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]">
        <ImageIcon size={15} className="shrink-0 text-[var(--primary)]" />
        Ketuk foto pengurus untuk memperbesar. Unggah foto PNG/gambar belum tersedia saat ini.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {PENGURUS_MZ.map((jabatan) => (
          <button key={jabatan} onClick={() => setPop(jabatan)}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-center transition hover:border-[var(--primary-2)]">
            <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)]">
              <User size={38} />
              <span className="absolute -bottom-1 -right-1 rounded-full bg-white p-1 shadow"><Maximize2 size={12} /></span>
            </span>
            <strong className="mt-3 block text-sm text-[var(--deep)] [overflow-wrap:anywhere]">{jabatan}</strong>
            <span className="mt-0.5 block text-xs text-[var(--muted)]">Nama &amp; foto belum diisi</span>
          </button>
        ))}
      </div>
      {pop && <FotoPopout judul={`${pop} — ${mz.nama}`} sub="Nama & foto pengurus belum diisi" icon={User} onClose={() => setPop(null)} />}
    </div>
  );
}

function WiridMz({ mz }: { mz: MZ }) {
  const wirid = jadwalWirid(mz);
  return (
    <div className="mt-5">
      <h2 className="text-lg font-extrabold text-[var(--deep)]">Jadwal Wirid Bersama</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        {mz.nama} wirid bersama {wirid.length}× seminggu, ba&apos;da Isya. Tiap Majelis Zikir jadwalnya berbeda-beda.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {wirid.map((w, i) => (
          <div key={w.hari} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <span className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)]"><MoonStar size={18} /></span>
              <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)]">{wirid.length}× seminggu</span>
            </span>
            <p className="mt-3 font-extrabold text-[var(--deep)]">Wirid Bersama {wirid.length > 1 ? `ke-${i + 1}` : ""}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]"><CalendarDays size={14} className="text-[var(--primary)]" /> {w.hari}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]"><Clock3 size={14} className="text-[var(--primary)]" /> {w.waktu}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[var(--muted)]"><MapPin size={14} className="shrink-0 text-[var(--primary)]" /> <span className="[overflow-wrap:anywhere]">{mz.nama}, {mz.kota}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Hitung wirid bersama berikutnya dari jadwal MZ (hari + jam ba'da Isya) */
const HARI_IDX: Record<string, number> = { Ahad: 0, Minggu: 0, Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };
function wiridBerikutnya(mz: MZ, now: Date) {
  const [h, m] = mz.jadwal.replace(".", ":").split(":").map((s) => parseInt(s, 10) || 0);
  const kandidat = jadwalWirid(mz).map((w) => {
    const target = new Date(now);
    target.setHours(h, m, 0, 0);
    let selisihHari = ((HARI_IDX[w.hari.split(" ")[0]] ?? 4) - now.getDay() + 7) % 7;
    if (selisihHari === 0 && target.getTime() <= now.getTime()) selisihHari = 7;
    target.setDate(target.getDate() + selisihHari);
    return { ...w, target };
  });
  kandidat.sort((a, b) => a.target.getTime() - b.target.getTime());
  return kandidat[0];
}
function fmtSisaWirid(ms: number) {
  const menit = Math.max(0, Math.floor(ms / 60000));
  const hari = Math.floor(menit / 1440);
  const jam = Math.floor((menit % 1440) / 60);
  const sisaMenit = menit % 60;
  if (hari > 0) return `${hari} hari ${jam} jam lagi`;
  if (jam > 0) return `${jam} jam ${sisaMenit} menit lagi`;
  return `${sisaMenit} menit lagi`;
}
const menitTambah = (jam: string, tambah: number) => {
  const [h, m] = jam.replace(".", ":").split(":").map((s) => parseInt(s, 10) || 0);
  const total = h * 60 + m + tambah;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}.${String(total % 60).padStart(2, "0")}`;
};

/* ================= DASHBOARD MAJELIS ZIKIR ================= */
function MzDashboard({ mz, back, go }: { mz: MZ; back: () => void; go: (p: Page) => void }) {
  const [tab, setTab] = useState<"ringkasan" | "lokasi" | "galeri" | "fasilitas" | "pengurus" | "wirid" | "kegiatan" | "tv">("ringkasan");
  const now = useNow();
  const kap = kapasitasMz(mz);
  const wirid = jadwalWirid(mz);
  const berikut = wiridBerikutnya(mz, now);
  const kajianMz = KAJIAN.find((k) => k.tempat === mz.nama) ?? KAJIAN.find((k) => k.kota === mz.kota) ?? KAJIAN[0];
  const [konten,setKonten]=useState<{wirid:any[];kegiatan:any[];pengumuman:any[];mztv:any[]}>({wirid:[],kegiatan:[],pengumuman:[],mztv:[]});
  useEffect(()=>{let h=true;Promise.all(["wirid","kegiatan","pengumuman","mztv"].map(a=>client.ambilKonten(a,{mzId:mz.id})))
    .then(([wirid,kegiatan,pengumuman,mztv])=>{if(h)setKonten({wirid,kegiatan,pengumuman,mztv});});return()=>{h=false;};},[mz.id]);
  const rundownSheet=String(konten.wirid[0]?.rundown||"").split(";").map(x=>x.trim()).filter(Boolean)
    .map(x=>{const m=x.match(/^(\d{1,2}[.:]\d{2})\s+(.*)$/);return m?[m[1],m[2]]:["",x];});
  const kegiatan = konten.kegiatan.length?konten.kegiatan.map((k:any)=>[String(k.judul||""),String(k.jadwal||k.hari||""),String(k.jam||k.lokasi||"")]):[
    ["Wirid Bersama", wirid.map((w) => w.hari).join(" & "), `Ba'da Isya · ${mz.jadwal}`],
    ["Kajian Tafsir & Akhlak", "Pekan ke-2 & ke-4", mz.jadwal],
    ["Tahsin Al-Quran Jamaah", "Sabtu pagi", "07.00"],
    ["Itikaf & Qiyamul Lail", "Malam Jumat pekan terakhir", "21.00"],
  ];
  const tabs = ([["ringkasan", "Ringkasan"], ["lokasi", "Lokasi & Peta"], ["galeri", "Galeri"], ["fasilitas", "Fasilitas"], ["pengurus", "Kepengurusan"], ["wirid", "Wirid Bersama"], ["kegiatan", "Kegiatan"], ["tv", "MZ TV " + mz.kota]] as const);
  return (
    <div>
      {/* ===== Top bar dashboard MZ sendiri ===== */}
      <div data-safe-area-sticky-top className="glass-header sticky z-40"
        style={{
          top: "var(--safe-area-inset-top)",
          background: "linear-gradient(180deg, rgba(255,255,255,0.97), rgba(232,238,249,0.93))",
          boxShadow: "inset 0 -2px 0 rgba(196,154,60,0.65), 0 14px 34px rgba(29,53,104,0.14)",
        }}>
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
          <button onClick={back} aria-label="Kembali ke Dashboard BKMZ"
            className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--soft)] py-1.5 pl-1.5 pr-2.5 text-xs font-extrabold text-[var(--primary)]">
            <ChevronLeft size={15} /> BKMZ
          </button>
          <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-[var(--line)] sm:block" />
          <LogoMz className="h-10 w-10" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-extrabold leading-tight text-[var(--deep)] sm:text-base">{mz.nama}</span>
            <span className="block truncate text-[11px] font-semibold leading-tight text-[var(--muted)]">
              Dashboard Majelis Zikir · {mz.kota}, {mz.wilayah}
            </span>
          </span>
          <span className="hidden shrink-0 items-center gap-2 rounded-full bg-[var(--soft)] px-3.5 py-2 text-xs font-bold text-[var(--primary)] lg:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--gold)]" />
            Wirid berikutnya: {berikut.hari} · {fmtSisaWirid(berikut.target.getTime() - now.getTime())}
          </span>
          <a href={`#/tv/${mz.id}`}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--primary)] px-3.5 py-2 text-xs font-extrabold text-white sm:px-4 sm:text-sm">
            <MonitorPlay size={15} /> <span className="hidden sm:inline">Buka</span> MZ TV
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-3 pb-44 sm:px-4 sm:pb-40">
        {/* ===== Hero cover MZ ===== */}
        <section className="relative mt-4 overflow-hidden rounded-[28px] text-white shadow-[0_24px_60px_rgba(29,53,104,0.30)]"
          style={{ background: "radial-gradient(640px 320px at 88% -10%, rgba(233,196,106,0.35), transparent 60%), radial-gradient(560px 380px at -10% 115%, rgba(81,118,179,0.55), transparent 60%), linear-gradient(135deg,#12264D,#2F509C 58%,#5176B3)" }}>
          <div className="pointer-events-none absolute -right-14 -top-14 opacity-20"><StarMark size={300} light /></div>
          <div className="pointer-events-none absolute -bottom-20 right-48 hidden opacity-10 sm:block"><StarMark size={190} light /></div>
          <div className="relative p-5 sm:p-9">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="rounded-[24px] border border-white/40 bg-white/95 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.30)]">
                <LogoMz className="h-[76px] w-[76px] sm:h-[104px] sm:w-[104px]" />
              </span>
              <div className="min-w-0 flex-1 basis-56">
                <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E9C46A]">
                  <LayoutDashboard size={14} /> Dashboard Majelis Zikir
                </p>
                <h1 className="mt-1.5 text-[clamp(1.7rem,5.5vw,3rem)] font-extrabold leading-[1.05] tracking-tight [overflow-wrap:anywhere]">{mz.nama}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#D7E2F5]">
                  <MapPin size={15} className="shrink-0 text-[#E9C46A]" /> {mz.kota}, {mz.wilayah} · Bagian dari BKMZ Yayasan Abdul Khalik Fajduani
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
                    <Users size={13} className="text-[#E9C46A]" /> {mz.jamaah} jamaah aktif
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
                    <MoonStar size={13} className="text-[#E9C46A]" /> Wirid {wirid.length}× seminggu
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
                    <Landmark size={13} className="text-[#E9C46A]" /> Kapasitas ±{kap.pria + kap.wanita} jamaah
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold text-[#1D2A12]"
                    style={{ background: "#E9C46A" }}>
                    <Clock3 size={13} /> Wirid {fmtSisaWirid(berikut.target.getTime() - now.getTime())}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => setTab("lokasi")}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-extrabold text-[var(--deep)] sm:text-sm">
                <MapPin size={16} /> Cari Lokasi
              </button>
              <button onClick={() => setTab("wirid")}
                className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-white/10 sm:text-sm">
                <MoonStar size={16} /> Jadwal Wirid
              </button>
              <a href={`#/tv/${mz.id}`}
                className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-white/10 sm:text-sm">
                <Tv size={16} /> MZ TV {mz.kota}
              </a>
              <button onClick={() => go("quran")}
                className="flex items-center gap-2 rounded-full border border-white/50 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-white/10 sm:text-sm">
                <BookOpen size={16} /> Baca Al-Quran
              </button>
            </div>
          </div>
        </section>

        {/* ===== Tab dashboard MZ ===== */}
        <nav aria-label="Menu dashboard Majelis Zikir"
          className="no-scrollbar mt-4 flex gap-1 overflow-x-auto rounded-full border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[0_8px_28px_rgba(29,53,104,0.07)]">
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} aria-pressed={tab === id}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-bold transition sm:px-4 sm:text-sm ${tab === id
                ? "bg-[var(--primary)] text-white shadow-[0_6px_18px_rgba(47,80,156,0.35)]"
                : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--primary)]"}`}>
              {label}
            </button>
          ))}
        </nav>

      {tab === "ringkasan" && (
        <div className="mt-5">
          {/* kartu statistik */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {([
              [Users, "Jamaah aktif", String(mz.jamaah), "Terdata mengikuti majelis rutin"],
              [User, "Kapasitas pria", `±${kap.pria}`, "Ruang jamaah pria"],
              [Users, "Kapasitas wanita", `±${kap.wanita}`, "Ruang jamaah wanita"],
              [CalendarDays, "Kegiatan rutin", `${kegiatan.length} agenda`, "Wirid, kajian, tahsin, itikaf"],
            ] as [typeof Users, string, string, string][]).map(([Icon, label, nilai, ket]) => (
              <div key={label} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_8px_28px_rgba(29,53,104,0.06)] sm:p-5">
                <span className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--soft)] text-[var(--primary)]"><Icon size={18} /></span>
                  <span aria-hidden="true" className="flex items-end gap-[3px]">
                    {[5, 8, 6, 11, 9, 14].map((hgt, i) => (
                      <span key={i} className="w-[3px] rounded-full" style={{ height: hgt, background: i === 5 ? "var(--gold)" : "var(--primary-2)", opacity: 0.45 + i * 0.11 }} />
                    ))}
                  </span>
                </span>
                <p className="mt-3 text-[11px] font-extrabold uppercase tracking-widest text-[var(--muted)]">{label}</p>
                <p className="mt-0.5 text-2xl font-extrabold leading-none text-[var(--deep)] sm:text-3xl">{nilai}</p>
                <p className="mt-1.5 text-xs leading-snug text-[var(--muted)]">{ket}</p>
              </div>
            ))}
          </div>

          {/* proporsi kapasitas */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_8px_28px_rgba(29,53,104,0.06)] sm:p-5">
            <div className="min-w-0 flex-1 basis-64">
              <p className="text-sm font-extrabold text-[var(--deep)]">Proporsi ruang jamaah</p>
              <div className="mt-2.5 flex h-3 overflow-hidden rounded-full bg-[var(--soft)]" role="img"
                aria-label={`Kapasitas pria ±${kap.pria}, wanita ±${kap.wanita}`}>
                <span style={{ width: `${(kap.pria / (kap.pria + kap.wanita)) * 100}%`, background: "linear-gradient(90deg,#2F509C,#5176B3)" }} />
                <span className="flex-1" style={{ background: "linear-gradient(90deg,#E9C46A,#C49A3C)" }} />
              </div>
              <p className="mt-2 flex flex-wrap gap-x-4 text-xs font-semibold text-[var(--muted)]">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" /> Pria ±{kap.pria}</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[var(--gold)]" /> Wanita ±{kap.wanita}</span>
              </p>
            </div>
            <button onClick={() => setTab("fasilitas")}
              className="flex items-center gap-1.5 rounded-full bg-[var(--soft)] px-4 py-2 text-sm font-bold text-[var(--primary)]">
              Lihat fasilitas <ArrowRight size={15} />
            </button>
          </div>

          <div className="mt-3 grid items-start gap-3 lg:grid-cols-3">
            {/* wirid berikutnya + rundown */}
            <section className="relative overflow-hidden rounded-3xl p-5 text-white shadow-[0_18px_44px_rgba(29,53,104,0.28)]"
              style={{ background: "radial-gradient(380px 200px at 90% -10%, rgba(233,196,106,0.35), transparent 60%), linear-gradient(150deg,#12264D,#1D3568 60%,#2F509C)" }}>
              <div className="pointer-events-none absolute -right-8 -top-8 opacity-15"><StarMark size={150} light /></div>
              <p className="relative flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E9C46A]">
                <MoonStar size={14} /> Wirid bersama berikutnya
              </p>
              <p className="relative mt-2 text-2xl font-extrabold leading-tight">{berikut.hari}</p>
              <p className="relative mt-1 text-sm text-[#D7E2F5]">{berikut.waktu}</p>
              <span className="relative mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold text-[#1D2A12]" style={{ background: "#E9C46A" }}>
                <Clock3 size={13} /> {fmtSisaWirid(berikut.target.getTime() - now.getTime())}
              </span>
              <ol className="relative mt-5 space-y-2.5 border-t border-white/15 pt-4 text-sm">
                {(rundownSheet.length?rundownSheet:[
                  [mz.jadwal.split(" ")[0], "Pembukaan & tawasul"],
                  [menitTambah(mz.jadwal, 15), "Wirid bersama"],
                  [menitTambah(mz.jadwal, 45), "Doa & mauizhah"],
                  [menitTambah(mz.jadwal, 60), "Ramah tamah jamaah"],
                ]).map(([jam, acara]) => (
                  <li key={acara} className="flex items-center gap-3">
                    <span className="w-12 shrink-0 rounded-lg bg-white/10 px-1.5 py-1 text-center text-xs font-extrabold tabular-nums">{jam}</span>
                    <span className="font-medium text-[#E4ECFA]">{acara}</span>
                  </li>
                ))}
              </ol>
              <button onClick={() => setTab("wirid")}
                className="relative mt-5 flex items-center gap-1.5 text-sm font-extrabold text-[#E9C46A] hover:underline">
                Semua jadwal wirid <ArrowRight size={15} />
              </button>
            </section>

            {/* kegiatan terdekat */}
            <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-extrabold text-[var(--deep)]">Kegiatan terdekat</h2>
                <button onClick={() => setTab("kegiatan")} className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--primary)]">
                  Semua <ArrowRight size={13} />
                </button>
              </div>
              <ol className="relative mt-4 space-y-4 border-l-2 border-[var(--soft)] pl-5">
                {kegiatan.map(([nama, hari, jam], i) => (
                  <li key={nama} className="relative">
                    <span aria-hidden="true" className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white"
                      style={{ background: i === 0 ? "var(--gold)" : "var(--primary-2)", boxShadow: "0 0 0 2px var(--soft)" }} />
                    <p className="text-sm font-extrabold leading-snug text-[var(--deep)]">{nama}</p>
                    <p className="mt-0.5 text-xs font-medium leading-snug text-[var(--muted)]">{hari}</p>
                    <span className="mt-1.5 inline-block rounded-full bg-[var(--soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--primary)]">{jam}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* pengumuman + kas */}
            <div className="space-y-3">
              <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
                <h2 className="flex items-center gap-2 font-extrabold text-[var(--deep)]">
                  <Megaphone size={17} className="text-[var(--primary)]" /> Pengumuman
                </h2>
                <ul className="mt-3 space-y-3 text-sm">
                  {konten.pengumuman.length?konten.pengumuman.map((pg:any,i:number)=>(
                    <li key={i} className="flex gap-2.5"><Megaphone size={16} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                      <span className="leading-snug text-[var(--muted)]">{pg.judul&&<strong className="text-[var(--deep)]">{pg.judul} </strong>}{pg.isi||pg.deskripsi}</span></li>
                  )):(<>
                  <li className="flex gap-2.5"><MoonStar size={16} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                    <span className="leading-snug text-[var(--muted)]">Wirid bersama <strong className="text-[var(--deep)]">{berikut.hari}</strong>, {berikut.waktu.toLowerCase()}.</span></li>
                  <li className="flex gap-2.5"><Sparkles size={16} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                    <span className="leading-snug text-[var(--muted)]">Jaga kebersihan majelis dan rapikan sandal di rak yang tersedia.</span></li>
                  </>)}
                </ul>
              </section>
              <GrafikJamaah mz={mz} />
            </div>
          </div>

          <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
            {/* pratinjau galeri */}
            <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-extrabold text-[var(--deep)]">Galeri {mz.kota}</h2>
                <button onClick={() => setTab("galeri")} className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--primary)]">
                  Lihat semua <ArrowRight size={13} />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {GALERI_MZ.slice(0, 4).map((g) => {
                  const Icon = g.icon;
                  return (
                    <button key={g.label} onClick={() => setTab("galeri")} aria-label={`Galeri ${g.label}`}
                      className="group overflow-hidden rounded-2xl border border-[var(--line)] text-left transition hover:border-[var(--primary-2)]">
                      <span className="relative flex aspect-square items-center justify-center bg-[var(--soft)] text-[var(--primary)]">
                        <span className="pointer-events-none absolute opacity-25"><StarMark size={72} /></span>
                        <Icon size={24} className="relative transition group-hover:scale-110" />
                      </span>
                      <span className="block truncate px-2 py-1.5 text-[11px] font-bold text-[var(--deep)]">{g.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* pratinjau kepengurusan */}
            <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-extrabold text-[var(--deep)]">Kepengurusan</h2>
                <button onClick={() => setTab("pengurus")} className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--primary)]">
                  Lihat semua <ArrowRight size={13} />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {PENGURUS_MZ.slice(0, 4).map((jabatan) => (
                  <button key={jabatan} onClick={() => setTab("pengurus")} className="rounded-2xl px-1 py-2 text-center transition hover:bg-[var(--soft)]">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)] ring-2 ring-[var(--line)]">
                      <User size={26} />
                    </span>
                    <span className="mt-2 block truncate text-xs font-extrabold text-[var(--deep)]">{jabatan}</span>
                    <span className="block text-[11px] text-[var(--muted)]">Nama belum diisi</span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* 7 NDY + layanan jamaah */}
          <section className="mt-3 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)] sm:p-6">
            <h2 className="font-extrabold text-[var(--deep)]">Berpegang pada 7 Nilai Dasar Yayasan</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {NDY.map(([judul], i) => (
                <span key={judul} className="flex items-center gap-2 rounded-full bg-[var(--soft)] py-1.5 pl-1.5 pr-3 text-xs font-bold text-[var(--primary)]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-extrabold text-white">{i + 1}</span>
                  {judul}
                </span>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-5 sm:grid-cols-6">
              {([
                ["quran", "Al-Quran", BookOpen], ["doa", "Doa", HandHeart], ["jadwal", "Jadwal Shalat", Clock3],
                ["kajian", "Kajian", ScrollText], ["itikaf", "Itikaf", MoonStar], ["afaz", "AFAZ", GraduationCap],
              ] as [Page, string, typeof BookOpen][]).map(([id, label, Icon]) => (
                <button key={id} onClick={() => go(id)}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-[var(--line)] px-1 py-3 text-center text-[11px] font-bold leading-tight text-[var(--deep)] transition hover:border-[var(--primary-2)] hover:bg-[var(--soft)] sm:text-xs">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)]"><Icon size={17} /></span>
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
      {tab === "lokasi" && <LokasiMz mz={mz} />}
      {tab === "galeri" && <GaleriMz mz={mz} />}
      {tab === "fasilitas" && <FasilitasMz mz={mz} />}
      {tab === "pengurus" && <PengurusMz mz={mz} />}
      {tab === "wirid" && <WiridMz mz={mz} />}
      {tab === "kegiatan" && (
        <div className="mt-5">
          <h2 className="text-lg font-extrabold text-[var(--deep)]">Kegiatan Rutin {mz.nama}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Agenda majelis yang berjalan berkala untuk jamaah {mz.kota}.</p>
          <ol className="relative mt-5 space-y-3 border-l-2 border-[var(--soft)] pl-6 sm:pl-8">
            {kegiatan.map(([n, h, j], i) => (
              <li key={n} className="relative rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_8px_28px_rgba(29,53,104,0.06)]">
                <span aria-hidden="true" className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white sm:-left-[41px]"
                  style={{ background: i === 0 ? "var(--gold)" : "var(--primary-2)", boxShadow: "0 0 0 2px var(--soft)" }} />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="min-w-0 flex-1 basis-48">
                    <strong className="block text-[var(--deep)] [overflow-wrap:anywhere]">{n}</strong>
                    <span className="mt-0.5 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                      <CalendarDays size={14} className="shrink-0 text-[var(--primary)]" /> {h}
                    </span>
                  </span>
                  <span className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-xs font-extrabold text-[var(--primary)]">{j}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
      {tab === "tv" && (
        <>
        <div className="mt-5 rounded-3xl bg-[var(--deep)] p-6 text-white">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B9CBEC]"><MonitorPlay size={15} /> Layar MZ TV {mz.kota}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#D7E2F5]">
            Layar jadwal shalat, jam, hitung mundur adzan &amp; iqomah, slide info, dan running text khusus {mz.nama}.
            Buka linknya di browser desktop, Android, atau TV.
          </p>
          <p className="mt-3 break-all rounded-xl bg-white/10 px-3.5 py-2 font-mono text-sm font-bold">#/tv/{mz.id}</p>
          <a href={`#/tv/${mz.id}`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[var(--deep)]">
            <MonitorPlay size={16} /> Buka Layar TV {mz.kota}
          </a>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {(konten.mztv.length?konten.mztv.map((t:any)=>({judul:String(t.judul||""),jam:String(t.jam||""),desc:String(t.deskripsi||"")})):TV.slice(0, 4)).map((p) => (
            <div key={p.judul} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--primary)]"><Radio size={14} /> MZ TV {mz.kota} · {p.jam}</p>
              <p className="mt-2 font-extrabold text-[var(--deep)]">{p.judul}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{p.desc}</p>
            </div>
          ))}
          <button onClick={() => go("tv")} className="rounded-2xl bg-[var(--deep)] p-5 text-left font-bold text-white sm:col-span-2">
            Buka MZ TV pusat BKMZ →
          </button>
        </div>
        </>
      )}

        {/* kaki dashboard MZ */}
        <footer className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">
          <LogoMz size={36} />
          <p className="min-w-0 flex-1 basis-52">
            <strong className="text-[var(--deep)]">{mz.nama}</strong> — {mz.kota}, {mz.wilayah}, bagian dari BKMZ Yayasan Abdul Khalik Fajduani.
          </p>
          <button onClick={back} className="flex items-center gap-1 rounded-full bg-[var(--soft)] px-3.5 py-2 font-extrabold text-[var(--primary)]">
            <ChevronLeft size={14} /> Dashboard BKMZ
          </button>
        </footer>
      </div>
    </div>
  );
}

/* ================= AL-QURAN ================= */
function QuranPage({ playSurah, togglePlay, trackNo, playing, qari, gantiQari, curTime, duration,
  seekAudio, rate, gantiRate, volume, muted, gantiVolume, toggleMute, repeat, toggleRepeat,
  audioLoading, audioError, tema, temaId, setTemaId }: {
  playSurah: (no: number) => void; togglePlay: () => void; trackNo: number; playing: boolean;
  qari: string; gantiQari: (q: string) => void; curTime: number; duration: number;
  seekAudio: (v: number) => void; rate: number; gantiRate: (r: number) => void;
  volume: number; muted: boolean; gantiVolume: (v: number) => void; toggleMute: () => void;
  repeat: boolean; toggleRepeat: () => void; audioLoading: boolean; audioError: string;
  tema: TemaPemutar; temaId: string; setTemaId: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const [qPutar, setQPutar] = useState("");
  /* Daftar putar dibatasi 11 surat per halaman (001-011, lalu Next/Prev) */
  const PER_HALAMAN = 11;
  const [halamanPutar, setHalamanPutar] = useState(0);
  /* Halaman surat yang sedang diputar tampil otomatis (next/prev surat) */
  useEffect(() => {
    if (!qPutar) setHalamanPutar(Math.floor((trackNo - 1) / PER_HALAMAN));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackNo]);
  const [filter, setFilter] = useState("Semua");
  const [open, setOpen] = useState<Surah | null>(null);
  const [latin, setLatin] = useState(true);
  const [arti, setArti] = useState(true);
  const [size, setSize] = useState(30);
  const [surahList, setSurahList] = useState<Surah[]>(SURAH);
  const [apiStatus, setApiStatus] = useState("Memuat daftar surat dari API EQuran…");
  const [ayatApi, setAyatApi] = useState<{ arab: string; latin: string; arti: string }[] | null>(null);
  const [ayatLoading, setAyatLoading] = useState(false);

  /* Daftar 114 surat dari API EQuran; data lokal jadi cadangan bila API tak terjangkau */
  useEffect(() => {
    let hidup = true;
    ambilDaftarSurat()
      .then((data) => {
        if (!hidup || data.length !== 114) throw new Error("format");
        setSurahList(data);
        setApiStatus("Terhubung ke API EQuran.id — teks, latin, terjemahan & audio surat lengkap.");
      })
      .catch(() => { if (hidup) setApiStatus("API EQuran tidak terjangkau — menampilkan data cadangan. Audio tetap dicoba dari API saat diputar."); });
    return () => { hidup = false; };
  }, []);

  /* Ayat surat terpilih dari API EQuran */
  useEffect(() => {
    if (!open) { setAyatApi(null); return; }
    let hidup = true;
    setAyatApi(null); setAyatLoading(true);
    ambilDetailSurat(open.no)
      .then((detail) => {
        if (!hidup || !detail.ayat.length) throw new Error("format");
        setAyatApi(detail.ayat);
      })
      .catch(() => { if (hidup) setAyatApi(null); })
      .finally(() => { if (hidup) setAyatLoading(false); });
    return () => { hidup = false; };
  }, [open]);

  const list = surahList.filter((s) =>
    (filter === "Semua" || s.turun === filter) &&
    (s.nama + s.arti + s.no).toLowerCase().includes(q.toLowerCase()));
  const track = surahList[trackNo - 1] ?? SURAH[trackNo - 1];
  const daftarPutar = surahList.filter((s) =>
    (s.nama + s.arti + s.no + s.arab).toLowerCase().includes(qPutar.toLowerCase()));
  const totalHalamanPutar = Math.max(1, Math.ceil(daftarPutar.length / PER_HALAMAN));
  const halamanAman = Math.min(halamanPutar, totalHalamanPutar - 1);
  const daftarHalaman = daftarPutar.slice(halamanAman * PER_HALAMAN, halamanAman * PER_HALAMAN + PER_HALAMAN);
  const rentangMulai = daftarPutar.length ? halamanAman * PER_HALAMAN + 1 : 0;
  const rentangSelesai = Math.min(daftarPutar.length, halamanAman * PER_HALAMAN + PER_HALAMAN);
  const pad3 = (n: number) => String(n).padStart(3, "0");
  const progresAudio = duration > 0 ? Math.min(1, curTime / duration) : 0;
  const statusPutar = audioLoading ? "MEMUAT AUDIO" : playing ? "SEDANG DIPUTAR" : "SIAP DIPUTAR";

  if (open) {
    const ayatLokal = AYAT[open.no]?.map(([arab, latinT, artiT]) => ({ arab, latin: latinT, arti: artiT }));
    const ayat = ayatApi ?? ayatLokal;
    return (
      <div className="mt-4">
        <button onClick={() => setOpen(null)} className="flex items-center gap-1 text-sm font-bold text-[var(--primary)]"><ChevronLeft size={16} /> Daftar surat</button>
        <section className="relative mt-3 overflow-hidden rounded-3xl bg-[var(--deep)] p-6 text-center text-white sm:p-10">
          <div className="pointer-events-none absolute -left-10 -top-10 opacity-15"><StarMark size={200} light /></div>
          <p dir="rtl" className="font-arabic relative text-5xl">{open.arab}</p>
          <h1 className="relative mt-2 text-2xl font-extrabold">{open.no}. {open.nama}</h1>
          <p className="relative mt-1 text-sm text-[#B9CBEC]">{open.arti} · {open.turun} · {open.ayat} ayat</p>
          <div className="relative mt-5 flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => (playing && trackNo === open.no ? togglePlay() : playSurah(open.no))}
              className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[var(--deep)]">
              {playing && trackNo === open.no
                ? <span className="text-[var(--primary)]"><EqBars playing height={16} /></span>
                : <Play size={16} />}
              {playing && trackNo === open.no ? "Sedang diputar — ketuk untuk jeda" : "Putar audio surat ini"}
            </button>
            <button onClick={() => setLatin(!latin)} className={chip(latin)}>Latin</button>
            <button onClick={() => setArti(!arti)} className={chip(arti)}>Terjemahan</button>
            <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1">
              <button aria-label="Perkecil huruf Arab" onClick={() => setSize(Math.max(22, size - 4))} className="p-1"><Minus size={15} /></button>
              <span className="text-xs font-bold">Huruf</span>
              <button aria-label="Perbesar huruf Arab" onClick={() => setSize(Math.min(48, size + 4))} className="p-1"><Plus size={15} /></button>
            </span>
          </div>
        </section>
        {ayat ? (
          <ol className="mt-5 space-y-3">
            {open.no !== 1 && (
              <li className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-center">
                <p dir="rtl" className="font-arabic" style={{ fontSize: size, lineHeight: 1.9 }}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              </li>
            )}
            {ayat.map((a, i) => (
              <li key={i} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--soft)] text-xs font-extrabold text-[var(--primary)]">{i + 1}</span>
                <p dir="rtl" className="font-arabic mt-2 text-right" style={{ fontSize: size, lineHeight: 1.9 }}>{a.arab}</p>
                {latin && <p className="mt-3 text-sm italic text-[var(--primary)]">{a.latin}</p>}
                {arti && <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{a.arti}</p>}
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center">
            <span className="inline-block"><LogoBkmz size={64} /></span>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              {ayatLoading
                ? `Memuat ${open.ayat} ayat surat ${open.nama} dari API EQuran…`
                : <>Surat <strong className="text-[var(--deep)]">{open.nama}</strong> ({open.arti}) terdiri dari {open.ayat} ayat dan tergolong surat {open.turun}.
                  Teks ayatnya belum termuat karena API EQuran tidak terjangkau — periksa koneksi lalu buka lagi surat ini. Audionya tetap bisa dicoba lewat tombol putar di atas.</>}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {[1, 112, 113, 114].map((n) => (
                <button key={n} onClick={() => setOpen(surahList[n - 1])} className={chip(false)}>Baca {surahList[n - 1].nama}</button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-5 flex justify-between gap-3">
          <button disabled={open.no === 1} onClick={() => setOpen(surahList[open.no - 2])} className="rounded-full bg-[var(--soft)] px-4 py-2 text-sm font-bold text-[var(--primary)] disabled:opacity-40">← Surat sebelumnya</button>
          <button disabled={open.no === 114} onClick={() => setOpen(surahList[open.no])} className="rounded-full bg-[var(--soft)] px-4 py-2 text-sm font-bold text-[var(--primary)] disabled:opacity-40">Surat berikutnya →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 sm:mt-6">
      <h1 className="text-2xl font-extrabold tracking-tight text-[var(--deep)] sm:text-3xl">Al-Quran</h1>
      <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)] sm:text-sm">114 surat lengkap dengan teks Arab, latin, terjemahan, dan audio pilihan qari. {apiStatus}</p>

      {/* pilihan tema pemutar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--muted)]">Tema pemutar</span>
        {TEMA_PEMUTAR.map((t) => (
          <button key={t.id} onClick={() => setTemaId(t.id)} aria-pressed={temaId === t.id}
            className={`flex items-center gap-1.5 rounded-full border py-1.5 pl-1.5 pr-3 text-xs font-bold transition ${temaId === t.id
              ? "border-[var(--primary)] bg-[var(--soft)] text-[var(--deep)]"
              : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--primary-2)]"}`}>
            <span aria-hidden="true" className="h-5 w-5 rounded-full border border-black/10" style={{ background: t.swatch }} />
            {t.nama}
            {temaId === t.id && <Check size={13} className="text-[var(--primary)]" />}
          </button>
        ))}
      </div>

      {/* ===== Player Al-Quran besar + daftar putar ===== */}
      <div className="mt-4 grid items-start gap-4 sm:mt-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <section aria-label="Pemutar audio Al-Quran" className="relative overflow-hidden rounded-[24px] border shadow-[0_24px_60px_rgba(29,53,104,0.30)] sm:rounded-[28px]"
            style={{ background: tema.bg, color: tema.teks, borderColor: `${tema.aksen}66`, boxShadow: `0 24px 60px rgba(29,53,104,0.30), inset 0 1px 0 rgba(255,255,255,0.25)` }}>
            <div className="relative p-4 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.18em]" style={{ color: tema.redup }}>
                  <span className={`h-2 w-2 rounded-full ${playing ? "animate-pulse" : ""}`}
                    style={{ background: playing ? tema.aksen : tema.redup }} />
                  {statusPutar}
                </p>
                <button onClick={() => setOpen(track)}
                  className={`flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-bold ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                  style={{ color: tema.redup }}>
                  <BookOpen size={14} /> Baca surat
                </button>
              </div>

              <div className="mt-4 flex items-center gap-4 sm:mt-5 sm:gap-5">
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl border sm:w-52 sm:rounded-3xl"
                  style={{ background: tema.cover, borderColor: tema.garis }}>
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"><StarMark size={210} light={tema.gelap} /></span>
                  <span className="pointer-events-none absolute inset-3 rounded-full border sm:inset-4" style={{ borderColor: tema.garis }} />
                  <span dir="rtl" className="font-arabic absolute inset-0 flex items-center justify-center px-2 text-center text-[clamp(1.4rem,6vw,3rem)] leading-snug sm:px-3" style={{ color: tema.teks }}>{track.arab}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold tracking-[0.18em] sm:text-[11px] sm:tracking-[0.22em]" style={{ color: tema.redup }}>
                    SURAT {String(track.no).padStart(3, "0")} · {track.ayat} AYAT · {track.turun.toUpperCase()}
                  </p>
                  <h2 className="mt-1 text-[clamp(1.7rem,7vw,3.6rem)] font-extrabold leading-none tracking-tight [overflow-wrap:anywhere]">{track.nama}</h2>
                  <p className="mt-1.5 text-sm sm:mt-2 sm:text-base" style={{ color: tema.redup }}>{track.arti}</p>
                  <div className="mt-3 flex max-w-full items-center gap-2 rounded-full border py-1 pl-1 pr-2.5 sm:mt-4 sm:gap-2.5 sm:pr-3"
                    style={{ borderColor: tema.aksen }}>
                    <AvatarQari kode={qari} size={34} grad={tema.avatar} />
                    <span className="relative min-w-0 flex-1">
                      <select value={qari} onChange={(e) => gantiQari(e.target.value)} aria-label="Pilih qari"
                        className="w-full cursor-pointer appearance-none truncate bg-transparent pr-5 text-[13px] font-bold outline-none [&>option]:text-black sm:pr-6 sm:text-sm"
                        style={{ color: tema.teks }}>
                        {Object.entries(QARI).map(([k, nama]) => <option key={k} value={k}>{nama}</option>)}
                      </select>
                      <ChevronDown size={15} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" style={{ color: tema.redup }} />
                    </span>
                  </div>
                </div>
              </div>

              {/* gelombang EQ mengikuti tema pemutar */}
              <div aria-hidden="true" className={`mt-5 flex h-9 items-center gap-[3px] overflow-hidden sm:mt-7 sm:h-10 ${playing ? "wave-playing" : ""}`}>
                {Array.from({ length: 56 }, (_, i) => {
                  const rasio = i / 55;
                  const r = Math.round(tema.waveDari[0] + (tema.waveKe[0] - tema.waveDari[0]) * rasio);
                  const g = Math.round(tema.waveDari[1] + (tema.waveKe[1] - tema.waveDari[1]) * rasio);
                  const b = Math.round(tema.waveDari[2] + (tema.waveKe[2] - tema.waveDari[2]) * rasio);
                  const tinggi = 5 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16 + ((i * 37) % 9));
                  return (
                    <span key={i} className="wave-bar min-w-[2px] flex-1"
                      style={{
                        height: tinggi,
                        background: `rgb(${r},${g},${b})`,
                        opacity: duration > 0 && rasio > progresAudio ? 0.35 : 0.95,
                        animationDelay: `${(i % 14) * 0.07}s`,
                        animationDuration: `${0.7 + ((i * 13) % 5) * 0.12}s`,
                      }} />
                  );
                })}
              </div>

              <input type="range" aria-label="Posisi audio surat" min={0} max={duration || 0} step={1}
                value={Math.min(curTime, duration || 0)} disabled={!duration}
                onChange={(e) => seekAudio(Number(e.target.value))}
                className="mt-2 h-1.5 w-full cursor-pointer disabled:cursor-default disabled:opacity-50"
                style={{ accentColor: tema.aksen }} />
              <div className="mt-1 flex justify-between text-xs font-semibold tabular-nums" style={{ color: tema.redup }}>
                <span>{fmtTime(curTime)}</span>
                <span>{duration ? fmtTime(duration) : "--:--"}</span>
              </div>
              {audioError && <p role="alert" className={`mt-2 text-xs font-semibold ${tema.gelap ? "text-amber-200" : "text-amber-700"}`}>{audioError}</p>}

              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:mt-4">
                <div className="flex items-center gap-0.5 sm:gap-2">
                  <button onClick={toggleRepeat} aria-pressed={repeat} aria-label="Ulangi surat ini"
                    title={repeat ? "Pengulangan nyala" : "Ulangi surat ini"}
                    className={`rounded-full p-2 sm:p-2.5 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                    style={{ color: repeat ? tema.aksen : tema.redup }}>
                    <Repeat size={18} />
                  </button>
                  <button onClick={toggleMute} aria-label={muted ? "Bunyikan suara" : "Senyapkan suara"}
                    className={`rounded-full p-2 sm:p-2.5 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                    style={{ color: tema.redup }}>
                    {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <input type="range" aria-label="Volume" min={0} max={1} step={0.05}
                    value={muted ? 0 : volume} onChange={(e) => gantiVolume(Number(e.target.value))}
                    className="hidden w-20 cursor-pointer sm:block" style={{ accentColor: tema.aksen }} />
                </div>
                <div className="flex items-center gap-1.5 sm:gap-3">
                  <button aria-label="Surat sebelumnya" disabled={trackNo <= 1} onClick={() => playSurah(trackNo - 1)}
                    className={`rounded-full p-1.5 disabled:opacity-35 sm:p-2 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                    style={{ color: tema.teks }}><SkipBack size={21} /></button>
                  <button aria-label={playing ? "Jeda" : `Putar surat ${track.nama}`} onClick={togglePlay}
                    className="flex h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:scale-105 sm:h-16 sm:w-16"
                    style={{ background: tema.playBg, color: tema.playTeks }}>
                    {playing ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
                  </button>
                  <button aria-label="Surat berikutnya" disabled={trackNo >= 114} onClick={() => playSurah(trackNo + 1)}
                    className={`rounded-full p-1.5 disabled:opacity-35 sm:p-2 ${tema.gelap ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                    style={{ color: tema.teks }}><SkipForward size={21} /></button>
                </div>
                <div className="flex justify-end">
                  <span className="relative">
                    <select value={rate} onChange={(e) => gantiRate(Number(e.target.value))} aria-label="Kecepatan putar"
                      className="cursor-pointer appearance-none rounded-full border py-1.5 pl-3 pr-7 text-[13px] font-bold outline-none [&>option]:text-black sm:py-2 sm:pl-3.5 sm:pr-8 sm:text-sm"
                      style={{ borderColor: tema.garis, background: tema.selectBg, color: tema.selectTeks }}>
                      {[0.75, 1, 1.25, 1.5].map((r) => <option key={r} value={r}>{r}×</option>)}
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" style={{ color: tema.selectTeks }} />
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* pilih qari */}
          <h2 className="mt-6 text-base font-extrabold text-[var(--deep)] sm:mt-7 sm:text-lg">Pilih qari</h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-2.5 xl:grid-cols-3">
            {Object.entries(QARI).map(([kode, nama]) => {
              const aktif = kode === qari;
              return (
                <button key={kode} onClick={() => gantiQari(kode)} aria-pressed={aktif}
                  className="flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition sm:gap-3 sm:p-3"
                  style={aktif
                    ? { borderColor: tema.qariBorder, background: tema.qariBg, boxShadow: "0 8px 24px rgba(29,53,104,0.14)" }
                    : { borderColor: "var(--line)", background: "var(--surface)" }}>
                  <AvatarQari kode={kode} size={40} grad={tema.avatar} />
                  <span className="min-w-0 flex-1">
                    <strong className="block text-xs leading-tight text-[var(--deep)] [overflow-wrap:anywhere] sm:text-sm">{nama}</strong>
                    <span className="mt-0.5 block text-[11px] text-[var(--muted)] sm:text-xs">{QARI_INFO[kode].negara}</span>
                  </span>
                  {aktif && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full sm:h-6 sm:w-6"
                      style={{ background: tema.aksen, color: tema.aksenTeks }}>
                      <Check size={13} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[var(--muted)]">Avatar qari berupa monogram — foto qari belum tersedia sebagai file. Audio tetap jalan walau pindah halaman.</p>
        </div>

        {/* daftar putar: 11 surat per halaman */}
        <aside aria-label="Daftar putar surat" className="flex flex-col rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-3.5 shadow-[0_16px_40px_rgba(29,53,104,0.08)] sm:rounded-[28px] sm:p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-base font-extrabold text-[var(--deep)] sm:text-lg">Daftar putar</h2>
            <p className="shrink-0 text-xs font-bold tabular-nums text-[var(--muted)]">
              {qPutar
                ? `${rentangMulai}–${rentangSelesai} dari ${daftarPutar.length} hasil`
                : `${pad3(rentangMulai)}–${pad3(rentangSelesai)} dari 114`}
            </p>
          </div>
          <div className="relative mt-3">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input value={qPutar} onChange={(e) => { setQPutar(e.target.value); setHalamanPutar(0); }}
              placeholder="Cari nama, nomor, atau arti…"
              className="w-full rounded-full border border-[var(--line)] bg-[#FAF7EF] py-2.5 pl-11 pr-4 text-sm outline-none focus:border-[var(--primary)]" />
          </div>
          <div className="mt-2.5 space-y-0.5">
            {daftarHalaman.length === 0 && (
              <p className="p-6 text-center text-sm text-[var(--muted)]">Surat tidak ditemukan.</p>
            )}
            {daftarHalaman.map((s) => {
              const aktif = s.no === trackNo;
              return (
                <button key={s.no}
                  onClick={() => (aktif ? togglePlay() : playSurah(s.no))}
                  aria-label={aktif && playing ? `Jeda surat ${s.nama}` : `Putar surat ${s.nama}`}
                  className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-[var(--soft)] sm:gap-3 sm:px-3 sm:py-2.5"
                  style={aktif ? { background: tema.aktifBg } : undefined}>
                  <span className="relative flex w-9 shrink-0 items-center justify-center text-xs font-bold tabular-nums text-[var(--muted)]">
                    {aktif ? (
                      <span style={{ color: tema.aktifAksen }}><EqBars playing={playing} height={14} /></span>
                    ) : (
                      <>
                        <span className="transition group-hover:opacity-0">{String(s.no).padStart(3, "0")}</span>
                        <Play size={14} className="absolute opacity-0 transition group-hover:opacity-100" style={{ color: tema.aktifAksen }} />
                      </>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block truncate text-sm" style={{ color: aktif ? tema.aktifTeks : "var(--deep)" }}>{s.nama}</strong>
                    <span className="block truncate text-xs text-[var(--muted)]">{s.arti}</span>
                  </span>
                  <span dir="rtl" className="font-arabic shrink-0 text-lg sm:text-xl"
                    style={{ color: aktif ? tema.aktifAksen : "var(--muted)" }}>{s.arab}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
            <button onClick={() => setHalamanPutar(Math.max(0, halamanAman - 1))}
              disabled={halamanAman <= 0} aria-label="Halaman daftar putar sebelumnya"
              className="flex items-center gap-1 rounded-full bg-[var(--soft)] px-3.5 py-2 text-xs font-extrabold text-[var(--primary)] disabled:opacity-40">
              <ChevronLeft size={14} /> Prev
            </button>
            <p className="text-xs font-bold tabular-nums text-[var(--muted)]">
              Halaman {halamanAman + 1} / {totalHalamanPutar}
            </p>
            <button onClick={() => setHalamanPutar(Math.min(totalHalamanPutar - 1, halamanAman + 1))}
              disabled={halamanAman >= totalHalamanPutar - 1} aria-label="Halaman daftar putar berikutnya"
              className="flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-extrabold text-white disabled:opacity-40"
              style={{ background: tema.aktifAksen }}>
              Next <ChevronRight size={14} />
            </button>
          </div>
        </aside>
      </div>

      <h2 className="mt-8 flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[var(--deep)] sm:mt-12 sm:text-2xl">
        <span aria-hidden="true" className="h-7 w-1.5 shrink-0 rounded-full shadow-[0_3px_10px_rgba(196,154,60,0.55)]"
          style={{ background: "linear-gradient(180deg,#E9C46A,var(--gold))" }} />
        Semua surat
      </h2>
      <div className="relative mt-4">
        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama surat, arti, atau nomor…" className={inputCls} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["Semua", "Makkiyah", "Madaniyah"].map((f) => <button key={f} onClick={() => setFilter(f)} className={chip(filter === f)}>{f}</button>)}
        <span className="ml-auto self-center text-xs font-semibold text-[var(--muted)]">{list.length} surat</span>
      </div>
      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">Surat tidak ditemukan.</p>
      ) : (
        <div className="mt-4 grid min-w-0 grid-cols-1 gap-2 min-[560px]:grid-cols-2 sm:mt-5 sm:gap-2.5 xl:grid-cols-3">
          {list.map((s) => (
            <div key={s.no}
              className={`flex min-w-0 items-center gap-1.5 overflow-hidden rounded-[20px] border bg-[var(--surface)] p-2.5 shadow-[0_5px_18px_rgba(29,53,104,0.06)] transition hover:border-[var(--primary-2)] hover:shadow-[0_10px_26px_rgba(47,80,156,0.14)] sm:gap-2 sm:p-3 ${trackNo === s.no ? "border-[var(--primary)] ring-1 ring-[rgba(196,154,60,0.55)]" : "border-[var(--line)]"}`}>
              <button onClick={() => setOpen(s)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left sm:gap-3">
                <span className="ml-1 flex h-9 w-9 shrink-0 rotate-45 items-center justify-center rounded-[9px] shadow-[inset_0_0_0_1px_rgba(196,154,60,0.5)] sm:h-10 sm:w-10 sm:rounded-[10px]"
                  style={{ background: "linear-gradient(145deg,#FFFFFF,var(--soft))" }}>
                  <span className="-rotate-45 text-xs font-extrabold text-[var(--primary)]">{s.no}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block truncate text-sm text-[var(--deep)] sm:text-[15px]">{s.nama}</strong>
                  <span className="block truncate text-[11px] text-[var(--muted)] sm:text-xs">{s.arti} · {s.turun} · {s.ayat} ayat</span>
                </span>
                <span dir="rtl" className="font-arabic min-w-0 shrink truncate text-[clamp(1.05rem,5vw,1.5rem)] leading-none text-[var(--primary)]">{s.arab}</span>
              </button>
              <button onClick={() => (playing && trackNo === s.no ? togglePlay() : playSurah(s.no))}
                aria-label={playing && trackNo === s.no ? `Jeda audio surat ${s.nama}` : `Putar audio surat ${s.nama}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-[0_6px_16px_rgba(47,80,156,0.35)] ring-1 ring-[rgba(233,196,106,0.65)] sm:h-10 sm:w-10 ${playing && trackNo === s.no ? "bg-[var(--deep)] text-white" : "text-white"}`}
                style={playing && trackNo === s.no ? undefined : { background: "linear-gradient(135deg,#2F509C,#5176B3)" }}>
                {playing && trackNo === s.no ? <EqBars playing height={15} /> : <Play size={16} className="ml-0.5" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= DOA ================= */
function DoaPage() {
  const [q, setQ] = useState("");
  const [kat, setKat] = useState("Semua");
  const [open, setOpen] = useState<string | null>(DOA[0].judul);
  const kats = ["Semua", ...Array.from(new Set(DOA.map((d) => d.kat)))];
  const list = DOA.filter((d) => (kat === "Semua" || d.kat === kat) && (d.judul + d.arti).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mt-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--deep)]">Doa Harian</h1>
      <p className="mt-1 text-sm text-[var(--muted)]">Doa sehari-hari lengkap dengan Arab, latin, arti, dan sumbernya.</p>
      <div className="relative mt-5">
        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari doa…" className={inputCls} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{kats.map((k) => <button key={k} onClick={() => setKat(k)} className={chip(kat === k)}>{k}</button>)}</div>
      <div className="mt-5 space-y-3">
        {list.length === 0 && <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">Doa tidak ditemukan.</p>}
        {list.map((d) => {
          const isOpen = open === d.judul;
          return (
            <article key={d.judul} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <button onClick={() => setOpen(isOpen ? null : d.judul)} className="flex w-full items-center gap-3 p-5 text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--primary)]"><HandHeart size={18} /></span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[var(--deep)] [overflow-wrap:anywhere]">{d.judul}</strong>
                  <span className="text-xs font-semibold text-[var(--muted)]">{d.kat} · {d.sumber}</span>
                </span>
                <ChevronDown size={18} className={`shrink-0 text-[var(--muted)] transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="border-t border-[var(--line)] bg-[var(--paper)] p-5">
                  <p dir="rtl" className="font-arabic text-right text-[28px] leading-[1.9] text-[var(--deep)]">{d.arab}</p>
                  <p className="mt-3 text-sm italic text-[var(--primary)]">{d.latin}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{d.arti}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Sumber: {d.sumber}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ================= JADWAL SHALAT ================= */
/* Kartu animasi matahari: matahari berjalan di busur emas dari Subuh ke
   Isya mengikuti jam perangkat; segmen yang sudah lewat garis emas penuh,
   sisanya titik-titik. */
function KartuMatahari({ jadwal, kotaLabel, now, nextLocal, onLihatLengkap }: {
  jadwal: [string, string][]; kotaLabel: string; now: Date;
  nextLocal: { nama: string; jam: string; diff: number }; onLihatLengkap: () => void;
}) {
  const entri = Object.fromEntries(jadwal);
  const titikNama = ["Subuh", "Terbit", "Zuhur", "Asar", "Magrib", "Isya"];
  const awal = menitDari(entri["Subuh"] ?? "04:30");
  const akhir = menitDari(entri["Isya"] ?? "19:30");
  const tDari = (menit: number) => Math.min(1, Math.max(0, (menit - awal) / Math.max(1, akhir - awal)));
  const titikBusur = (t: number) => {
    const x0 = 14, y0 = 118, cx = 300, cy = -46, x1 = 586, y1 = 118;
    const u = 1 - t;
    return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1 };
  };
  const menitSekarang = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const tMatahari = tDari(menitSekarang);
  const matahari = titikBusur(tMatahari);
  const segmenLewat = Array.from({ length: 25 }, (_, i) => {
    const p = titikBusur((tMatahari * i) / 24);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");
  const hijriah = formatHijriah(now);
  return (
    <section className="mt-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_10px_36px_rgba(29,53,104,0.08)] sm:p-7">
      <div className="grid items-center gap-6 lg:grid-cols-[260px_1fr]">
        <div>
          <p className="flex items-center gap-1.5 text-base font-extrabold text-[var(--deep)]">
            <MapPin size={17} className="shrink-0 text-[var(--primary)]" />
            <span className="[overflow-wrap:anywhere]">{kotaLabel}</span>
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
            {hijriah && <> · {hijriah}</>}
          </p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Menuju {nextLocal.nama}</p>
          <p className="mt-1 text-[clamp(2.2rem,8vw,3.2rem)] font-extrabold leading-none tabular-nums text-[var(--deep)]">
            {fmtCountdown(nextLocal.diff)}
          </p>
          <button onClick={onLihatLengkap} className="mt-4 flex items-center gap-2 text-sm font-bold text-[var(--primary)] hover:underline">
            Lihat jadwal lengkap <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="min-w-0">
          <svg viewBox="0 0 600 132" className="w-full" role="img"
            aria-label={`Posisi matahari menuju ${nextLocal.nama} pukul ${nextLocal.jam}`}>
            <defs>
              <linearGradient id="langit-jadwal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DCEBF8" />
                <stop offset="100%" stopColor="#F4F9FE" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="600" height="132" rx="16" fill="url(#langit-jadwal)" />
            <line x1="10" y1="118" x2="590" y2="118" stroke="#C9D9EE" strokeWidth="1.5" />
            <path d="M14,118 Q300,-46 586,118" fill="none" stroke="#A9BCD6" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
            {tMatahari > 0 && (
              <polyline points={segmenLewat} fill="none" stroke="#C49A3C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            )}
            {titikNama.map((nama) => {
              const t = tDari(menitDari(entri[nama] ?? "12:00"));
              const p = titikBusur(t);
              const lewat = menitSekarang >= menitDari(entri[nama] ?? "12:00");
              return <circle key={nama} cx={p.x} cy={p.y} r="4" fill={lewat ? "#C49A3C" : "#9DB2CE"} stroke="#FFFFFF" strokeWidth="1.5" />;
            })}
            <g transform={`translate(${matahari.x.toFixed(1)} ${matahari.y.toFixed(1)})`}>
              <circle className="sun-halo" r="17" fill="#F2B33D" />
              <g className="sun-rays" stroke="#E9A820" strokeWidth="2.4" strokeLinecap="round">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
                  const rad = (a * Math.PI) / 180;
                  return <line key={a} x1={Math.cos(rad) * 14} y1={Math.sin(rad) * 14} x2={Math.cos(rad) * 19} y2={Math.sin(rad) * 19} />;
                })}
              </g>
              <circle r="10.5" fill="#F5B93F" stroke="#FFF3D6" strokeWidth="2.5" />
            </g>
          </svg>
          <div className="mt-2 grid grid-cols-6 gap-1">
            {titikNama.map((nama) => {
              const aktif = nama === nextLocal.nama;
              const lewat = menitSekarang >= menitDari(entri[nama] ?? "12:00") && !aktif;
              return (
                <div key={nama} className={`rounded-xl px-1 py-2 text-center ${aktif ? "bg-[var(--soft)]" : ""}`}>
                  <p className={`truncate text-[11px] font-semibold sm:text-xs ${aktif ? "text-[var(--primary)]" : "text-[var(--muted)]"}`}>{nama}</p>
                  <p className={`text-[13px] font-extrabold tabular-nums sm:text-lg ${aktif ? "text-[var(--deep)]" : lewat ? "text-[#A9BCD6]" : "text-[var(--ink)]"}`}>
                    {entri[nama] ?? "--:--"}
                  </p>
                  {aktif && <p className="text-[10px] font-bold text-[var(--primary)]">Berikutnya</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function JadwalPage({ kota, setKota, next, jadwal, koord, deteksiLokasi, detecting, lokasiInfo, sumberJadwal, jadwalError }: {
  kota: string; setKota: (k: string) => void; next: { nama: string; jam: string; diff: number };
  jadwal: [string, string][]; koord: [number, number, number];
  deteksiLokasi: () => void; detecting: boolean;
  lokasiInfo: string; sumberJadwal: string; jadwalError: string;
}) {
  const [nowSec, setNowSec] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNowSec(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const nextLocal = nextPrayer(jadwal, nowSec);
  const provinsiAktif = PROVINSI_KOTA[kota] ?? "Lokasi Anda";
  const kotaAktifLabel = kota === "Lokasi Anda" ? "Lokasi Anda" : labelKota(kota);

  /* Pilihan filter: Provinsi → Kabupaten/Kota → Bulan/Tahun, diterapkan
     saat tombol Tampilkan diketuk */
  const provinsis = Array.from(new Set(Object.values(PROVINSI_KOTA)));
  const [provPilih, setProvPilih] = useState(PROVINSI_KOTA[kota] ?? "DKI Jakarta");
  const [kotaPilih, setKotaPilih] = useState(KOTA_KOORD[kota] ? kota : "Jakarta");
  const bulanIni = `${nowSec.getFullYear()}-${nowSec.getMonth()}`;
  const [bulanPilih, setBulanPilih] = useState(bulanIni);
  const [bulanTampil, setBulanTampil] = useState(bulanIni);
  useEffect(() => {
    if (PROVINSI_KOTA[kota]) { setProvPilih(PROVINSI_KOTA[kota]); setKotaPilih(kota); }
  }, [kota]);
  const kotaDiProvinsi = Object.keys(KOTA_KOORD).filter((k) => PROVINSI_KOTA[k] === provPilih);
  const opsiBulan = Array.from({ length: 24 }, (_, i) => {
    const y = nowSec.getFullYear() + Math.floor(i / 12);
    const m = i % 12;
    return { nilai: `${y}-${m}`, label: `${NAMA_BULAN[m]} ${y}` };
  });
  const tampilkan = () => {
    setBulanTampil(bulanPilih);
    if (kotaPilih !== kota) setKota(kotaPilih);
    document.getElementById("jadwal-hari-ini")?.scrollIntoView({ behavior: "smooth" });
  };

  /* Daftar komplit satu bulan penuh, dihitung per hari dari koordinat
     kota terpilih (metode Kemenag RI) */
  const [tahunTampil, bulanIdxTampil] = bulanTampil.split("-").map(Number);
  const barisBulan = useMemo(() => {
    const jumlahHari = new Date(tahunTampil, bulanIdxTampil + 1, 0).getDate();
    return Array.from({ length: jumlahHari }, (_, i) => {
      const tanggal = new Date(tahunTampil, bulanIdxTampil, i + 1);
      const entri = Object.fromEntries(
        hitungJadwalLokal(koord[0], koord[1], koord[2], tanggal).map((j) => [j.nama, j.jam]),
      );
      return { tanggal, entri };
    });
  }, [koord, tahunTampil, bulanIdxTampil]);

  const entriHariIni = Object.fromEntries(jadwal);
  const menitSekarang = nowSec.getHours() * 60 + nowSec.getMinutes();
  const kotakHariIni: { nama: string; icon: typeof Sun }[] = [
    { nama: "Subuh", icon: Sunrise }, { nama: "Terbit", icon: Sunrise },
    { nama: "Duha", icon: Sun }, { nama: "Zuhur", icon: Sun },
    { nama: "Asar", icon: Sun }, { nama: "Magrib", icon: Sunset },
    { nama: "Isya", icon: MoonStar },
  ];
  const statusKotak = (nama: string) => {
    if (nama === nextLocal.nama) return "Shalat berikutnya";
    if (nama === "Terbit") return "Waktu terbit";
    if (nama === "Duha") return "Shalat sunah";
    return menitSekarang >= menitDari(entriHariIni[nama] ?? "23:59") ? "Sudah lewat" : "Belum tiba";
  };
  const selectCls = "w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3 text-sm font-medium text-[var(--ink)] outline-none focus:border-[var(--primary)]";

  return (
    <div className="mt-4">
      {/* hero */}
      <section className="relative overflow-hidden rounded-3xl bg-[var(--deep)] p-6 text-white sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 opacity-15"><StarMark size={260} light /></div>
        <p className="relative text-xs font-semibold text-[#B9CBEC]">~ / jadwal-shalat</p>
        <p className="relative mt-5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#E9C46A]">
          Jadwal Shalat · {provinsiAktif}
        </p>
        <h1 className="relative mt-2 text-[clamp(1.9rem,5.5vw,3.2rem)] font-extrabold leading-tight">
          Waktu shalat di<br /><span className="text-[#E9C46A]">{kotaAktifLabel}.</span>
        </h1>
        <p className="relative mt-3 text-sm text-[#D7E2F5] sm:text-base">
          Pilih wilayah dan bulan untuk melihat jadwal. Tidak perlu login.
        </p>
      </section>

      {/* filter wilayah & bulan */}
      <section className="mt-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">Provinsi</span>
            <select value={provPilih} aria-label="Pilih provinsi" className={selectCls}
              onChange={(e) => {
                const p = e.target.value;
                setProvPilih(p);
                const pertama = Object.keys(KOTA_KOORD).find((k) => PROVINSI_KOTA[k] === p);
                if (pertama) setKotaPilih(pertama);
              }}>
              {provinsis.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">Kabupaten / Kota</span>
            <select value={kotaPilih} aria-label="Pilih kabupaten atau kota" className={selectCls}
              onChange={(e) => setKotaPilih(e.target.value)}>
              {kotaDiProvinsi.map((k) => <option key={k} value={k}>{labelKota(k)}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">Bulan / {bulanPilih.split("-")[0]}</span>
            <select value={bulanPilih} aria-label="Pilih bulan dan tahun" className={selectCls}
              onChange={(e) => setBulanPilih(e.target.value)}>
              {opsiBulan.map((o) => <option key={o.nilai} value={o.nilai}>{o.label}</option>)}
            </select>
          </label>
          <button onClick={tampilkan}
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-extrabold text-white">
            <CalendarDays size={16} /> Tampilkan
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-4">
          <button onClick={deteksiLokasi} disabled={detecting}
            className="flex items-center gap-2 rounded-full bg-[var(--soft)] px-4 py-2 text-sm font-bold text-[var(--primary)] disabled:opacity-60">
            <LocateFixed size={15} /> {detecting ? "Mendeteksi lokasi…" : "Deteksi Lokasi Saya"}
          </button>
          <p className="min-w-0 flex-1 basis-56 text-sm text-[var(--muted)]">
            {sumberJadwal}
            {lokasiInfo && <span className="font-semibold text-[var(--primary)]"> {lokasiInfo}</span>}
          </p>
        </div>
        {jadwalError && <p role="alert" className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">{jadwalError}</p>}
      </section>

      {/* animasi matahari */}
      <KartuMatahari jadwal={jadwal} kotaLabel={kotaAktifLabel} now={nowSec} nextLocal={nextLocal}
        onLihatLengkap={() => document.getElementById("jadwal-bulan")?.scrollIntoView({ behavior: "smooth" })} />

      {/* kartu hari ini */}
      <section id="jadwal-hari-ini" className="relative mt-4 overflow-hidden rounded-3xl bg-[var(--deep)] p-5 text-white sm:p-7">
        <div className="pointer-events-none absolute -right-8 -top-8 opacity-10"><StarMark size={200} light /></div>
        <div className="relative flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              {nowSec.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#B9CBEC]">
              <MapPin size={14} /> {kotaAktifLabel}{provinsiAktif !== "Lokasi Anda" && <>, {provinsiAktif}</>}
              {formatHijriah(nowSec) && <> · {formatHijriah(nowSec)}</>}
            </p>
          </div>
          <p className="text-sm font-extrabold tabular-nums text-[#E9C46A]">
            {[nowSec.getHours(), nowSec.getMinutes(), nowSec.getSeconds()].map((n) => String(n).padStart(2, "0")).join(".")}
          </p>
        </div>
        <div className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {kotakHariIni.map(({ nama, icon: Icon }) => {
            const aktif = nama === nextLocal.nama;
            const status = statusKotak(nama);
            return (
              <div key={nama} className="rounded-2xl border p-4"
                style={aktif
                  ? { borderColor: "#E9C46A", background: "rgba(233,196,106,0.10)" }
                  : { borderColor: "rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.04)" }}>
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  <Icon size={16} className={aktif ? "text-[#E9C46A]" : "text-[#B9CBEC]"} /> {nama}
                </p>
                <p className="mt-2 text-2xl font-extrabold tabular-nums">{entriHariIni[nama] ?? "--:--"}</p>
                <p className={`mt-1 text-xs font-semibold ${aktif ? "text-[#E9C46A]" : "text-[#B9CBEC]"}`}>{status}</p>
              </div>
            );
          })}
        </div>
        <p className="relative mt-4 text-sm text-[#D7E2F5]">
          Penanda berikutnya mengikuti lima shalat wajib. Terbit adalah informasi matahari; Duha adalah shalat sunah.
        </p>
        <div className="relative mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-4">
          <p className="flex items-center gap-2 text-sm">
            <Bell size={16} className="text-[#E9C46A]" />
            Shalat berikutnya: <strong>{nextLocal.nama}</strong>
            <span className="tabular-nums">{nextLocal.jam}</span>
          </p>
          <p className="ml-auto text-lg font-extrabold tabular-nums text-[#E9C46A]">{fmtCountdown(nextLocal.diff)}</p>
        </div>
        <p className="relative mt-2 text-xs text-[#B9CBEC]">
          Hitung mundur mengikuti jam perangkat. Cocokkan zona waktu perangkat dengan wilayah yang dipilih.
        </p>
        <p className="relative mt-2 rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed text-[#E9C46A]">*Catatan Isya: Waktu salat Isya di setiap MZ bisa berbeda; ada yang ditunda mulai pukul 20.00 WIB dan ada yang sesuai waktu resmi Kemenag.</p>
      </section>

      {/* daftar komplit satu bulan */}
      <section id="jadwal-bulan" className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--deep)]">
          Jadwal bulan {NAMA_BULAN[bulanIdxTampil]}
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {kotaAktifLabel}{provinsiAktif !== "Lokasi Anda" && <>, {provinsiAktif}</>} · {barisBulan.length} hari · {tahunTampil}
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="bg-[var(--soft)] text-left text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
                <th className="p-3.5">Tanggal</th>
                {kotakHariIni.map(({ nama }) => <th key={nama} className="p-3.5">{nama}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {barisBulan.map(({ tanggal, entri }) => {
                const hariIni = tanggal.getFullYear() === nowSec.getFullYear()
                  && tanggal.getMonth() === nowSec.getMonth()
                  && tanggal.getDate() === nowSec.getDate();
                return (
                  <tr key={tanggal.getDate()} className={hariIni ? "bg-[var(--soft)] font-bold text-[var(--primary)]" : "text-[var(--muted)]"}>
                    <td className="whitespace-nowrap p-3.5">
                      {tanggal.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" })}
                      {hariIni && <span className="ml-2 rounded-full bg-[var(--primary)] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">Hari ini</span>}
                    </td>
                    {kotakHariIni.map(({ nama }) => (
                      <td key={nama} className="p-3.5 tabular-nums">{entri[nama] ?? "--:--"}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
          Jadwal bulanan dihitung dari koordinat {kotaAktifLabel} dengan metode Kemenag RI (Subuh 20°, Isya 18°, ihtiyat 2 menit).
          Sesuaikan dengan jadwal resmi setempat. Imsak hari ini pukul {entriHariIni["Imsak"] ?? "--:--"}.
        </p>
        <p className="mt-2 rounded-xl bg-[var(--soft)] px-3 py-2 text-xs leading-relaxed text-[var(--deep)]">*Catatan Isya: Waktu salat Isya di setiap MZ bisa berbeda; ada yang ditunda mulai pukul 20.00 WIB dan ada yang sesuai waktu resmi Kemenag.</p>
      </section>
    </div>
  );
}

/* ================= KAJIAN ================= */
function KajianPage() {
  const [q, setQ] = useState("");
  const [tema, setTema] = useState("Semua");
  const temas = ["Semua", ...Array.from(new Set(KAJIAN.map((k) => k.tema)))];
  const list = KAJIAN.filter((k) =>
    (tema === "Semua" || k.tema === tema) &&
    (k.judul + k.kota + k.tema + k.pemateri + k.tempat).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mt-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--deep)]">Kajian</h1>
      <p className="mt-1 text-sm text-[var(--muted)]">Jadwal kajian di Majelis Zikir sebaran BKMZ. Cari berdasarkan kota, tema, atau pemateri.</p>
      <div className="relative mt-5">
        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari kajian, kota, tema, pemateri…" className={inputCls} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{temas.map((t) => <button key={t} onClick={() => setTema(t)} className={chip(tema === t)}>{t}</button>)}</div>
      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">Kajian tidak ditemukan.</p>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {list.map((k) => (
            <article key={k.judul} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)]">{k.tema}</span>
              <h2 className="mt-3 font-extrabold leading-snug text-[var(--deep)] [overflow-wrap:anywhere]">{k.judul}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
                <li className="flex items-center gap-2"><Users size={14} className="text-[var(--primary)]" /> {k.pemateri}</li>
                <li className="flex items-center gap-2"><CalendarDays size={14} className="text-[var(--primary)]" /> {k.waktu}</li>
                <li className="flex items-center gap-2"><MapPin size={14} className="text-[var(--primary)]" /> {k.tempat}, {k.kota}</li>
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= ITIKAF ================= */
function ItikafPage() {
  const persiapan = ["Niat itikaf karena Allah", "Al-Quran & buku doa/zikir", "Perlengkapan salat & sajadah", "Pakaian ganti secukupnya", "Air minum & kurma untuk sahur", "Catatan muhasabah dan target ibadah"];
  const [cek, setCek] = useState<boolean[]>(Array(persiapan.length).fill(false));
  const [jadwalSheet,setJadwalSheet]=useState<string[][]>([]);
  const [tabelItikaf,setTabelItikaf]=useState<any[]>([]);
  useEffect(()=>{let h=true;client.ambilKonten("itikafJadwal").then((r:any[])=>{if(h)setTabelItikaf(r);});return()=>{h=false;};},[]);
  const urlPdf=(v:string)=>{const t=String(v||"");const m=t.match(/drive\.google\.com\/file\/d\/([\w-]+)/);return m?`https://drive.google.com/file/d/${m[1]}/preview`:t;};
  const [persiapanSheet,setPersiapanSheet]=useState<string[]>([]);
  useEffect(()=>{let h=true;client.ambilKonten("itikaf").then((rows:any[])=>{if(!h||!rows.length)return;
    const j=rows.filter(r=>r.jam||r.acara).map(r=>[String(r.jam||""),String(r.acara||r.kegiatan||"")]);
    const pr=rows.map(r=>String(r.persiapan||"")).filter(Boolean);
    if(j.length)setJadwalSheet(j); if(pr.length)setPersiapanSheet(pr);});return()=>{h=false;};},[]);
  const jadwal = jadwalSheet.length?jadwalSheet:[
    ["21.00", "Salat Isya & tarawih berjamaah"],
    ["22.30", "Kajian singkat & zikir bersama"],
    ["23.30", "Istirahat / tilawah pribadi"],
    ["02.30", "Qiyamul lail & witir"],
    ["03.30", "Sahur bersama"],
    ["04.30", "Salat Subuh & zikir pagi"],
  ];
  return (
    <div className="mt-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--deep)]">Itikaf</h1>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        Program itikaf BKMZ di Majelis Zikir: menghidupkan malam dengan salat, tilawah, zikir, dan muhasabah,
        terutama pada sepuluh malam terakhir Ramadan dan malam Jumat pekan terakhir.
      </p>
      <section className="relative mt-5 overflow-hidden rounded-3xl bg-[var(--deep)] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-8 -top-8 opacity-15"><StarMark size={200} light /></div>
        <p className="relative text-xs font-bold uppercase tracking-widest text-[#B9CBEC]">Ayat pilihan hari ini</p>
        <p dir="rtl" className="font-arabic relative mt-2 text-right text-2xl leading-relaxed">{ayatHariIni().arab}</p>
        <p className="relative mt-2 text-sm text-[#D7E2F5]">“{ayatHariIni().arti}” — {ayatHariIni().sumber}</p>
      </section>
      {tabelItikaf.length>0 && (<section className="mt-6">
        <h2 className="text-lg font-extrabold text-[var(--deep)]">Jadwal Itikaf</h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <table className="w-full min-w-[640px] text-sm"><thead><tr className="bg-[var(--soft)] text-left text-xs font-bold uppercase tracking-wide text-[var(--primary)]">
            <th className="p-3.5">Tanggal</th><th className="p-3.5">Hari</th><th className="p-3.5">Jam</th><th className="p-3.5">Acara</th><th className="p-3.5">Lokasi</th></tr></thead>
            <tbody className="divide-y divide-[var(--line)]">{tabelItikaf.filter((r:any)=>r.tanggal||r.acara).map((r:any,i:number)=>(
              <tr key={i} className="text-[var(--muted)]"><td className="p-3.5">{String(r.tanggal||"").slice(0,10)}</td><td className="p-3.5">{r.hari}</td><td className="p-3.5 tabular-nums">{r.jam}</td><td className="p-3.5 font-semibold text-[var(--deep)]">{r.acara}</td><td className="p-3.5">{r.lokasi}</td></tr>))}</tbody></table>
        </div>
        {tabelItikaf.filter((r:any)=>r.pdf).map((r:any,i:number)=>(<div key={i} className="mt-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <p className="flex items-center justify-between gap-2 p-4 text-sm font-bold text-[var(--deep)]">{r.judulPdf||"Jadwal Itikaf (PDF)"}
          <a href={urlPdf(r.pdf)} target="_blank" rel="noopener" className="text-xs font-bold text-[var(--primary)] underline">Buka PDF</a></p>
          <iframe title="Jadwal Itikaf PDF" src={urlPdf(r.pdf)} className="h-[520px] w-full border-0" loading="lazy" /></div>))}
      </section>)}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="text-lg font-extrabold text-[var(--deep)]">Rangkaian satu malam</h2>
          <ol className="mt-3 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
            {jadwal.map(([jam, acara]) => (
              <li key={jam} className="flex items-center gap-4 p-4">
                <span className="w-14 shrink-0 rounded-lg bg-[var(--soft)] px-2 py-1 text-center text-sm font-extrabold text-[var(--primary)]">{jam}</span>
                <span className="text-sm font-medium text-[var(--ink)]">{acara}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-lg font-extrabold text-[var(--deep)]">Persiapan pribadi</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{cek.filter(Boolean).length} dari {persiapan.length} siap</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--soft)]">
            <div className="h-full rounded-full bg-[var(--primary)] transition-all" style={{ width: `${(cek.filter(Boolean).length / persiapan.length) * 100}%` }} />
          </div>
          <ul className="mt-3 space-y-2">
            {(persiapanSheet.length?persiapanSheet:persiapan).map((p, i) => (
              <li key={p}>
                <button onClick={() => setCek(cek.map((c, j) => (j === i ? !c : c)))}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${cek[i] ? "border-[var(--primary)] bg-[var(--soft)] text-[var(--deep)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"}`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${cek[i] ? "bg-[var(--primary)] text-white" : "border border-[var(--line)]"}`}>
                    {cek[i] && <Check size={15} />}
                  </span>
                  <span className={cek[i] ? "line-through opacity-70" : ""}>{p}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ================= ALFAIZIN ================= */
function AfazPage() {
  const tracks = [
    { nama: "AFAZ Dasar", desc: "Pondasi akidah, ibadah, dan 7 NDY untuk jamaah baru.", modul: ["Mengenal BKMZ & 7 NDY", "Tata cara wudu dan salat", "Zikir pagi dan petang", "Adab majelis ilmu"] },
    { nama: "AFAZ Tahsin", desc: "Memperbaiki bacaan Al-Quran dari dasar sampai lancar.", modul: ["Makhraj huruf hijaiyah", "Hukum nun sukun & tanwin", "Mad dan waqaf", "Tilawah surat pilihan"] },
    { nama: "AFAZ Kader", desc: "Menyiapkan penggerak dan pelayan jamaah di Majelis Zikir.", modul: ["Kepemimpinan & ketaatan", "Mengelola majelis zikir", "Melayani dan memudahkan jamaah", "Komunikasi & diskusi"] },
  ];
  const [open, setOpen] = useState(0);
  const [pelatihan,setPelatihan]=useState<any[]>([]);
  useEffect(()=>{let h=true;client.ambilKonten("afaz").then((r:any[])=>{if(h)setPelatihan(r);});return()=>{h=false;};},[]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggle = (key: string) => setDone((prev) => { const n = new Set(prev); if (n.has(key)) n.delete(key); else n.add(key); return n; });
  return (
    <div className="mt-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--deep)]">AFAZ <span className="text-lg font-bold text-[var(--muted)]">(Pelatihan)</span></h1>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
        Program pelatihan BKMZ untuk membina jamaah Majelis Zikir: cinta ilmu, suka diskusi, dan siap berkhidmat.
        Ketuk modul yang sudah diikuti untuk menandai kemajuanmu.
      </p>
      {pelatihan.length>0 && (<div className="mt-5 grid gap-3 sm:grid-cols-2">
        {pelatihan.map((t:any,i:number)=>(<article key={i} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="font-extrabold text-[var(--deep)]">{t.judul||t.nama||"Pelatihan AFAZ"}</h2>
          {t.deskripsi&&<p className="mt-1 text-sm text-[var(--muted)]">{t.deskripsi}</p>}
          <p className="mt-3 flex items-center gap-2 text-sm text-[var(--muted)]"><CalendarDays size={15} strokeWidth={1.8} className="text-[var(--primary)]" /> {t.jadwal||"-"}</p>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-[var(--muted)]"><MapPin size={15} strokeWidth={1.8} className="text-[var(--primary)]" /> {t.lokasi||"-"}</p>
          {t.modul&&<p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">Modul: {String(t.modul).split(/[;\n]/).filter(Boolean).join(" · ")}</p>}
        </article>))}
      </div>)}
      <div className="mt-5 flex flex-wrap gap-2">
        {tracks.map((t, i) => <button key={t.nama} onClick={() => setOpen(i)} className={chip(open === i)}>{t.nama}</button>)}
      </div>
      <section className="mt-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--soft)] text-[var(--primary)]"><GraduationCap size={24} /></span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold text-[var(--deep)]">{tracks[open].nama}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{tracks[open].desc}</p>
          </div>
          <span className="rounded-full bg-[var(--soft)] px-3 py-1 text-xs font-bold text-[var(--primary)]">
            {tracks[open].modul.filter((m) => done.has(tracks[open].nama + m)).length}/{tracks[open].modul.length} modul
          </span>
        </div>
        <ol className="mt-6 space-y-2.5">
          {tracks[open].modul.map((m, i) => {
            const key = tracks[open].nama + m;
            const isDone = done.has(key);
            return (
              <li key={m}>
                <button onClick={() => toggle(key)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${isDone ? "border-[var(--primary)] bg-[var(--soft)]" : "border-[var(--line)] hover:border-[var(--primary-2)]"}`}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${isDone ? "bg-[var(--primary)] text-white" : "bg-[var(--soft)] text-[var(--primary)]"}`}>
                    {isDone ? <Check size={16} /> : i + 1}
                  </span>
                  <span className={`font-semibold ${isDone ? "text-[var(--deep)] line-through opacity-70" : "text-[var(--ink)]"}`}>{m}</span>
                  <span className="ml-auto text-xs font-bold text-[var(--muted)]">{isDone ? "Selesai" : "Tandai selesai"}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/* ================= LAYAR MZ TV (per Majelis Zikir) ================= */
/* Seperti TV Masjid: jam besar, hitung mundur adzan & iqomah, kartu jadwal
   shalat, slide info bergantian, running text. Dibuka lewat link sendiri
   tiap Majelis Zikir (#/tv/<id>) di browser desktop / Android / TV. */
const TEMA_TV: Record<string, { nama: string; bg: string; panel: string; teks: string; redup: string; aksen: string; aksenTeks: string; glow: string; cover: string }> = {
  biru: { nama: "Biru BKMZ", bg: "radial-gradient(1000px 560px at 85% -10%, rgba(233,196,106,0.22), transparent 60%), radial-gradient(900px 600px at -10% 110%, rgba(81,118,179,0.45), transparent 60%), linear-gradient(135deg,#0B1D42,#1D3568 55%,#2F509C)", panel: "rgba(255,255,255,0.08)", teks: "#FFFFFF", redup: "#B9CBEC", aksen: "#E9C46A", aksenTeks: "#1D2A12", glow: "rgba(233,196,106,0.38)", cover: "linear-gradient(135deg,#2F509C,#12264D)" },
  hijau: { nama: "Hijau Tua", bg: "radial-gradient(1000px 560px at 85% -10%, rgba(233,196,106,0.18), transparent 60%), radial-gradient(900px 600px at -10% 110%, rgba(45,212,191,0.22), transparent 60%), linear-gradient(135deg,#03211C,#07332B 55%,#0A4A3E)", panel: "rgba(255,255,255,0.07)", teks: "#FFFFFF", redup: "#A7C4BC", aksen: "#E9C46A", aksenTeks: "#1D2A12", glow: "rgba(45,212,191,0.30)", cover: "linear-gradient(135deg,#0F766E,#04231E)" },
  led: { nama: "LED Digital", bg: "radial-gradient(900px 520px at 85% -10%, rgba(255,176,0,0.16), transparent 60%), linear-gradient(135deg,#050505,#141414 60%,#050505)", panel: "rgba(255,255,255,0.05)", teks: "#F5F5F5", redup: "#9A9A9A", aksen: "#FFB000", aksenTeks: "#1A1200", glow: "rgba(255,176,0,0.34)", cover: "linear-gradient(135deg,#2A2A2A,#050505)" },
  emas: { nama: "Cokelat Emas", bg: "radial-gradient(1000px 560px at 85% -10%, rgba(233,196,106,0.30), transparent 60%), radial-gradient(900px 600px at -10% 110%, rgba(176,126,30,0.35), transparent 60%), linear-gradient(135deg,#1D1206,#3A2410 55%,#5C3D0E)", panel: "rgba(255,255,255,0.07)", teks: "#FFF8EC", redup: "#D8C3A5", aksen: "#E9C46A", aksenTeks: "#241407", glow: "rgba(233,196,106,0.42)", cover: "linear-gradient(135deg,#B07E1E,#3A2410)" },
};

function koordinatMz(mz: MZ): [number, number, number] {
  if (mz.id === "mz-sembulung" || mz.id === "mz-mukasyafatul-khaliq") return KOTA_KOORD["Banyuwangi"];
  return KOTA_KOORD[mz.kota] ?? KOTA_KOORD["Jakarta"];
}

const pad2 = (n: number) => String(n).padStart(2, "0");
const fmtHitungMundur = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${pad2(Math.floor(total / 3600))}:${pad2(Math.floor((total % 3600) / 60))}:${pad2(total % 60)}`;
};
const tambahMenit = (jam: string, menit: number) => {
  const [h, m] = jam.split(":").map(Number);
  const t = h * 60 + m + menit;
  return `${pad2(Math.floor(t / 60) % 24)}:${pad2(t % 60)}`;
};

function MzTvScreen({ mz, onExit }: { mz: MZ; onExit: () => void }) {
  const [now, setNow] = useState(() => new Date());
  const [tema, setTema] = useState("biru");
  const [iqomahMenit, setIqomahMenit] = useState(10);
  const [slide, setSlide] = useState(0);
  const [kontrol, setKontrol] = useState(true);
  const [beepOn, setBeepOn] = useState(false);
  const [panelUmum, setPanelUmum] = useState(false);
  const [teksUmum, setTeksUmum] = useState("");
  const [pengumuman, setPengumuman] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const beepRef = useRef("");
  const kontrolTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = TEMA_TV[tema];

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { setSlide(0); }, [mz.id]);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % 6), 8000);
    return () => clearInterval(id);
  }, []);
  /* Layar jangan tidur selama MZ TV tampil (bila browser mendukung) */
  useEffect(() => {
    let lock: { release: () => Promise<void> } | undefined;
    const nav = navigator as Navigator & { wakeLock?: { request: (k: string) => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request("screen").then((l) => { lock = l; }).catch(() => {});
    return () => { lock?.release().catch(() => {}); };
  }, []);
  useEffect(() => {
    if (!pengumuman) return;
    const id = setTimeout(() => setPengumuman(null), 20000);
    return () => clearTimeout(id);
  }, [pengumuman]);

  /* Kontrol melayang gaya Android TV: muncul saat layar disentuh / mouse
     bergerak / tombol difokuskan, lalu sembunyi sendiri setelah 5 detik */
  const tampilkanKontrol = () => {
    setKontrol(true);
    if (kontrolTimer.current) clearTimeout(kontrolTimer.current);
    if (!panelUmum) kontrolTimer.current = setTimeout(() => setKontrol(false), 5000);
  };
  useEffect(() => {
    if (panelUmum) {
      setKontrol(true);
      if (kontrolTimer.current) clearTimeout(kontrolTimer.current);
      return;
    }
    kontrolTimer.current = setTimeout(() => setKontrol(false), 5000);
    return () => { if (kontrolTimer.current) clearTimeout(kontrolTimer.current); };
  }, [panelUmum]);

  const [lat, lng, tz] = koordinatMz(mz);
  const jadwal = hitungJadwalLokal(lat, lng, tz);
  const entri = Object.fromEntries(jadwal.map((j) => [j.nama, j.jam]));
  const buatJam = (jam: string, plusHari = 0) => {
    const [h, m] = jam.split(":").map(Number);
    const d = new Date(now);
    d.setDate(d.getDate() + plusHari);
    d.setHours(h, m, 0, 0);
    return d;
  };
  const utama = ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"].map((nama) => ({ nama, waktu: buatJam(entri[nama]) }));
  let fase: { jenis: "menuju" | "iqomah" | "shalat"; nama: string; target: Date; mulai: Date } | null = null;
  for (const p of utama) {
    const iqomah = new Date(p.waktu.getTime() + iqomahMenit * 60000);
    const selesai = new Date(iqomah.getTime() + 10 * 60000);
    if (now >= p.waktu && now < iqomah) fase = { jenis: "iqomah", nama: p.nama, target: iqomah, mulai: p.waktu };
    else if (now >= iqomah && now < selesai) fase = { jenis: "shalat", nama: p.nama, target: selesai, mulai: iqomah };
  }
  if (!fase) {
    const berikut = utama.find((p) => p.waktu > now);
    const target = berikut ? berikut.waktu : buatJam(entri["Subuh"], 1);
    const sebelum = [...utama].reverse().find((p) => p.waktu <= now);
    fase = {
      jenis: "menuju",
      nama: berikut ? berikut.nama : "Subuh",
      target,
      mulai: sebelum ? sebelum.waktu : buatJam(entri["Isya"], -1),
    };
  }
  const sisaMs = fase.target.getTime() - now.getTime();
  const sisaDetik = Math.ceil(sisaMs / 1000);
  const progres = Math.min(100, Math.max(0,
    ((now.getTime() - fase.mulai.getTime()) / (fase.target.getTime() - fase.mulai.getTime())) * 100));
  const labelFase = fase.jenis === "iqomah" ? `Iqomah ${fase.nama} dalam`
    : fase.jenis === "shalat" ? `Shalat ${fase.nama} berlangsung` : `Menuju ${fase.nama}`;

  /* Bunyi beep di 3 detik terakhir menuju adzan/iqomah (bila diaktifkan) */
  useEffect(() => {
    if (!beepOn || sisaDetik > 3 || sisaDetik < 1 || fase.jenis === "shalat") return;
    const kunci = `${fase.jenis}-${fase.nama}-${sisaDetik}`;
    if (beepRef.current === kunci) return;
    beepRef.current = kunci;
    try {
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.08;
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.18);
    } catch { /* bunyi tidak didukung perangkat ini */ }
  }, [sisaDetik, beepOn, fase.jenis, fase.nama]);

  const toggleBeep = () => {
    if (!beepOn && !audioCtxRef.current) {
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AC();
      } catch { /* abaikan */ }
    }
    void audioCtxRef.current?.resume().catch(() => {});
    setBeepOn(!beepOn);
  };
  const layarPenuh = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else void document.documentElement.requestFullscreen().catch(() => {});
  };

  const wirid = jadwalWirid(mz);
  const kap = kapasitasMz(mz);
  const kajianMz = KAJIAN.find((k) => k.tempat === mz.nama) ?? KAJIAN.find((k) => k.kota === mz.kota) ?? KAJIAN[0];
  const ndyHariIni = NDY[Math.floor(now.getTime() / 86400000) % NDY.length];
  const slides: { judul: string; headline: string; arab: string; icon: typeof MoonStar; baris: [string, string][] }[] = [
    {
      judul: "Ayat Hari Ini",
      headline: ayatHariIni().sumber,
      arab: ayatHariIni().arab,
      icon: BookOpen,
      baris: [["Terjemahan", ayatHariIni().arti]],
    },
    {
      judul: "Wirid Bersama",
      headline: `${wirid.length}× seminggu, ba'da Isya`,
      arab: "",
      icon: MoonStar,
      baris: [
        ...wirid.map((w, i) => [`Wirid ke-${i + 1}`, `${w.hari} · ${w.waktu}`] as [string, string]),
        ["Majelis rutin", `${mz.hari} · ${mz.jadwal}`],
        ["Jamaah terdata", `${mz.jamaah} jamaah`],
      ],
    },
    {
      judul: "Info Jumat",
      headline: "Petugas Shalat Jumat",
      arab: "",
      icon: CalendarDays,
      baris: [
        ["Khatib", "Ditetapkan pengurus MZ"],
        ["Imam", "Ditetapkan pengurus MZ"],
        ["Muadzin", "Ditetapkan pengurus MZ"],
      ],
    },
    {
      judul: "Kajian",
      headline: kajianMz.judul,
      arab: "",
      icon: ScrollText,
      baris: [
        ["Tema", kajianMz.tema],
        ["Waktu", kajianMz.waktu],
        ["Tempat", `${kajianMz.tempat}, ${kajianMz.kota}`],
      ],
    },
    {
      judul: "Fasilitas & Kepengurusan",
      headline: `Fasilitas ${mz.nama}`,
      arab: "",
      icon: Landmark,
      baris: [
        ["Ruang jamaah pria", `Kapasitas ±${kap.pria} jamaah`],
        ["Ruang jamaah wanita", `Kapasitas ±${kap.wanita} jamaah`],
        ["Pengurus", PENGURUS_MZ.slice(0, 4).join(", ") + ", dll."],
      ],
    },
    {
      judul: "7 Nilai Dasar Yayasan",
      headline: ndyHariIni[0],
      arab: "",
      icon: Sparkles,
      baris: [["Nilai hari ini", ndyHariIni[1]]],
    },
  ];
  const slideAktif = slides[slide % slides.length];
  const ticker = [
    `Selamat datang di ${mz.nama}, ${mz.kota}, ${mz.wilayah}`,
    `Wirid bersama ${wirid.map((w) => w.hari).join(" & ")}, ba'da Isya ${mz.jadwal}`,
    `Kajian: ${kajianMz.judul} — ${kajianMz.waktu} di ${kajianMz.tempat}`,
    "Mohon rapikan sandal di rak yang tersedia",
    "Matikan atau senyapkan ponsel selama majelis berlangsung",
    `7 NDY: ${ndyHariIni[1]}`,
  ].join("  ✦  ") + "  ✦  ";

  let hijriah = "";
  try {
    hijriah = new Intl.DateTimeFormat("id-ID-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(now);
  } catch { hijriah = ""; }
  const masehi = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const kartu: [string, string, string, typeof Sun][] = [
    ["Subuh", entri["Subuh"], `Iqomah ${tambahMenit(entri["Subuh"], iqomahMenit)}`, Sunrise],
    ["Terbit", entri["Terbit"], `Duha ${entri["Duha"]}`, Sun],
    ["Zuhur", entri["Zuhur"], `Iqomah ${tambahMenit(entri["Zuhur"], iqomahMenit)}`, Sun],
    ["Asar", entri["Asar"], `Iqomah ${tambahMenit(entri["Asar"], iqomahMenit)}`, Sunset],
    ["Magrib", entri["Magrib"], `Iqomah ${tambahMenit(entri["Magrib"], iqomahMenit)}`, Sunset],
    ["Isya", entri["Isya"], `Iqomah ${tambahMenit(entri["Isya"], iqomahMenit)}`, MoonStar],
  ];
  const btnKontrol = "flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2.5 text-[13px] font-bold text-white transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:px-4 sm:text-sm";
  const jamTarget = `${pad2(fase.target.getHours())}:${pad2(fase.target.getMinutes())}`;

  return (
    <section aria-label={`Layar MZ TV ${mz.nama}`} className="relative flex flex-col overflow-hidden"
      onPointerMove={tampilkanKontrol} onPointerDown={tampilkanKontrol} onFocus={tampilkanKontrol}
      style={{ height: "calc(100dvh - var(--safe-area-inset-top))", background: t.bg, color: t.teks }}>
      {/* lapisan latar: orb cahaya + pola bintang geometris */}
      <div aria-hidden="true" className="tv-orb pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full blur-3xl" style={{ background: t.glow }} />
      <div aria-hidden="true" className="tv-orb pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full opacity-60 blur-3xl" style={{ background: t.glow }} />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-140px] top-1/2 hidden -translate-y-1/2 opacity-[0.08] md:block"><StarMark size={560} light /></div>
      <div aria-hidden="true" className="pointer-events-none absolute left-[-90px] top-[-90px] opacity-[0.06]"><StarMark size={300} light /></div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 sm:gap-4 sm:p-5 lg:overflow-hidden xl:p-8">
        {/* kepala layar: bilah kaca */}
        <div className="flex items-center justify-between gap-3 rounded-3xl border border-white/15 px-3.5 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-5 sm:py-3.5"
          style={{ background: t.panel }}>
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="shrink-0 rounded-2xl bg-white p-1 shadow-lg"><LogoMz className="h-10 w-10 sm:h-14 sm:w-14" /></span>
            <span className="min-w-0">
              <span className="block truncate text-base font-extrabold leading-tight sm:text-2xl xl:text-3xl">{mz.nama}</span>
              <span className="block truncate text-[11px] font-semibold sm:text-sm" style={{ color: t.redup }}>
                {mz.kota}, {mz.wilayah} · MZ TV · BKMZ Yayasan Abdul Khalik Fajduani
              </span>
            </span>
          </div>
          <div className="max-w-[40%] shrink-0 text-right">
            <p className="text-xs font-extrabold leading-tight sm:text-base xl:text-lg">{masehi}</p>
            {hijriah && <p className="mt-0.5 text-[11px] font-bold leading-tight sm:text-sm" style={{ color: t.aksen }}>{hijriah}</p>}
          </div>
        </div>

        {/* jam besar + slide info: panel kaca mengisi tengah layar */}
        <div className="grid gap-3 sm:gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-[1.35fr_1fr] lg:gap-5">
          <div className="flex min-w-0 flex-col justify-between rounded-[28px] border border-white/15 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.30)] backdrop-blur-xl sm:p-7 xl:p-9"
            style={{ background: t.panel }}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: t.aksen }} />
                MZ TV · {mz.kota}
              </span>
              <span className="rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] sm:text-xs"
                style={{ background: t.aksen, color: t.aksenTeks }}>
                {fase.jenis === "shalat" ? `Shalat ${fase.nama}` : fase.jenis === "iqomah" ? `Iqomah ${fase.nama}` : `Berikutnya ${fase.nama}`}
              </span>
            </div>
            <div className="py-4 sm:py-6">
              <p className="font-extrabold leading-none tracking-tight tabular-nums"
                style={{ fontSize: "clamp(4rem, min(15vw, 27vh), 12rem)", textShadow: "0 18px 50px rgba(0,0,0,0.45)" }}>
                {pad2(now.getHours())}:{pad2(now.getMinutes())}
                <span className="ml-2 align-baseline tabular-nums sm:ml-3"
                  style={{ fontSize: "clamp(1.5rem, min(5vw, 9vh), 3.8rem)", color: t.redup }}>
                  {pad2(now.getSeconds())}
                </span>
              </p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-4">
                <span className="text-base font-bold sm:text-2xl" style={{ color: t.redup }}>{labelFase}</span>
                <span className="text-4xl font-extrabold tabular-nums sm:text-6xl" style={{ color: t.aksen }}>
                  {fase.jenis === "shalat" ? "Mohon tenang" : fmtHitungMundur(sisaMs)}
                </span>
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full transition-[width] duration-1000"
                  style={{ width: `${progres}%`, background: `linear-gradient(90deg, ${t.aksen}, #FFF3D6)`, boxShadow: `0 0 18px ${t.glow}` }} />
              </div>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-black/25 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ background: t.aksen, color: t.aksenTeks }}><Bell size={18} /></span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-widest" style={{ color: t.redup }}>
                    {fase.jenis === "menuju" ? `Adzan ${fase.nama}` : fase.jenis === "iqomah" ? `Iqomah ${fase.nama}` : "Selesai sekitar"}
                  </span>
                  <span className="block text-lg font-extrabold tabular-nums sm:text-xl">{jamTarget}</span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-black/25 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12" style={{ color: t.aksen }}>
                  <MoonStar size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-widest" style={{ color: t.redup }}>Wirid bersama</span>
                  <span className="block truncate text-sm font-extrabold leading-snug sm:text-base">
                    {wirid.map((w) => w.hari).join(" & ")}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* slide info besar dengan sampul gradien */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.30)] backdrop-blur-xl"
            style={{ background: t.panel }}>
            <div key={`sampul-${slide}`} className="tv-slide-in relative overflow-hidden p-5 sm:p-6 xl:p-7" style={{ background: t.cover }}>
              <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 opacity-20"><StarMark size={170} light /></span>
              <div className="relative flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur sm:h-14 sm:w-14"
                  style={{ color: t.aksen }}>
                  {(() => { const IkonSlide = slideAktif.icon; return <IkonSlide size={26} />; })()}
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.22em] sm:text-xs" style={{ color: t.aksen }}>
                    {slideAktif.judul}
                  </span>
                  <span className="mt-1 block text-xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-2xl xl:text-[2rem]">
                    {slideAktif.headline}
                  </span>
                </span>
              </div>
              {slideAktif.arab && (
                <p dir="rtl" className="font-arabic relative mt-4 text-right text-2xl leading-relaxed sm:text-3xl xl:text-4xl">
                  {slideAktif.arab}
                </p>
              )}
            </div>
            <dl key={`isi-${slide}`} className="tv-slide-in flex-1 divide-y divide-white/10 px-5 sm:px-6 xl:px-7">
              {slideAktif.baris.map(([label, nilai]) => (
                <div key={label} className="py-3 sm:py-3.5">
                  <dt className="text-[11px] font-bold uppercase tracking-widest" style={{ color: t.redup }}>{label}</dt>
                  <dd className="mt-0.5 text-base font-bold leading-snug [overflow-wrap:anywhere] sm:text-lg xl:text-xl">{nilai}</dd>
                </div>
              ))}
            </dl>
            <div className="px-5 pb-5 pt-2 sm:px-6 xl:px-7">
              <div className="h-1 overflow-hidden rounded-full bg-white/15">
                <div key={`progres-${slide}`} className="tv-progress-bar h-full rounded-full" style={{ background: t.aksen }} />
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {slides.map((s, i) => (
                  <button key={s.judul} aria-label={`Slide ${s.judul}`} onClick={() => setSlide(i)}
                    className="h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    style={{ width: i === slide % slides.length ? 26 : 9, background: i === slide % slides.length ? t.aksen : "rgba(255,255,255,0.3)" }} />
                ))}
                <span className="ml-auto text-xs font-bold tabular-nums" style={{ color: t.redup }}>
                  {(slide % slides.length) + 1} / {slides.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* kartu jadwal shalat */}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5 xl:gap-3">
          {kartu.map(([nama, jam, bawah, IkonKartu]) => {
            const aktif = nama === fase.nama;
            return (
              <div key={nama}
                className={`flex flex-col items-center gap-0.5 rounded-3xl border px-2 py-3 text-center backdrop-blur-xl transition sm:py-4 ${aktif ? "sm:-translate-y-1.5" : ""}`}
                style={aktif
                  ? { background: `linear-gradient(160deg,#F6D488,${t.aksen})`, color: t.aksenTeks, borderColor: t.aksen, boxShadow: `0 16px 42px ${t.glow}` }
                  : { background: t.panel, borderColor: "rgba(255,255,255,0.14)" }}>
                <IkonKartu size={20} style={{ color: aktif ? t.aksenTeks : t.aksen }} />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] sm:text-xs"
                  style={{ color: aktif ? t.aksenTeks : t.redup }}>{nama}</p>
                <p className="font-extrabold leading-none tabular-nums" style={{ fontSize: "clamp(1.3rem,4.2vw,2.5rem)" }}>{jam}</p>
                <p className="text-[11px] font-semibold tabular-nums sm:text-xs" style={{ color: aktif ? t.aksenTeks : t.redup }}>{bawah}</p>
              </div>
            );
          })}
        </div>

      </div>

      {/* kontrol melayang gaya Android TV: otomatis sembunyi, muncul saat
          layar disentuh / mouse bergerak / tombol difokuskan */}
      <div aria-hidden={!kontrol}
        className={`absolute inset-x-3 bottom-16 z-30 transition-all duration-500 sm:inset-x-auto sm:left-1/2 sm:w-max sm:max-w-[96vw] sm:-translate-x-1/2 ${kontrol ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"}`}>
        <div className="flex max-h-[48dvh] flex-wrap items-center justify-center gap-2 overflow-y-auto rounded-[28px] border border-white/20 bg-black/60 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:rounded-full sm:px-4">
          <button onClick={layarPenuh} className={btnKontrol}><Maximize size={15} /> Layar Penuh</button>
          <label className="flex items-center gap-1.5 text-[13px] font-bold sm:text-sm" style={{ color: t.redup }}>
            Tema
            <select value={tema} onChange={(e) => setTema(e.target.value)} aria-label="Tema layar MZ TV"
              className="rounded-full border border-white/25 bg-black/50 px-3 py-2.5 text-[13px] font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm">
              {Object.entries(TEMA_TV).map(([k, v]) => <option key={k} value={k}>{v.nama}</option>)}
            </select>
          </label>
          <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-bold text-white sm:text-sm">
            Iqomah
            <button aria-label="Kurangi jeda iqomah" onClick={() => setIqomahMenit(Math.max(5, iqomahMenit - 1))}
              className="rounded-full p-1.5 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"><Minus size={14} /></button>
            <span className="tabular-nums">{iqomahMenit} mnt</span>
            <button aria-label="Tambah jeda iqomah" onClick={() => setIqomahMenit(Math.min(30, iqomahMenit + 1))}
              className="rounded-full p-1.5 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"><Plus size={14} /></button>
          </span>
          <button onClick={toggleBeep} className={btnKontrol} aria-pressed={beepOn}>
            {beepOn ? <Volume2 size={15} /> : <VolumeX size={15} />} Beep {beepOn ? "nyala" : "mati"}
          </button>
          <button onClick={() => setPanelUmum(!panelUmum)} className={btnKontrol} aria-expanded={panelUmum}>
            <Megaphone size={15} /> Pengumuman kilat
          </button>
          <button onClick={() => setKontrol(false)} className={btnKontrol}><EyeOff size={15} /> Sembunyikan</button>
          <button onClick={onExit} className={btnKontrol}><X size={15} /> Keluar</button>
          {panelUmum && (
            <span className="flex w-full flex-wrap gap-2">
              <input value={teksUmum} onChange={(e) => setTeksUmum(e.target.value)}
                placeholder="Tulis pengumuman, mis. Mobil B 1234 XYZ mohon dipindahkan"
                className="min-w-0 flex-1 basis-64 rounded-full border border-white/25 bg-black/50 px-4 py-2.5 text-sm font-semibold text-white outline-none placeholder:text-white/50 focus-visible:ring-2 focus-visible:ring-amber-300" />
              <button disabled={!teksUmum.trim()}
                onClick={() => { setPengumuman(teksUmum.trim()); setPanelUmum(false); }}
                className="rounded-full px-4 py-2.5 text-sm font-extrabold disabled:opacity-40"
                style={{ background: t.aksen, color: t.aksenTeks }}>
                Tampilkan di layar
              </button>
            </span>
          )}
        </div>
      </div>
      {!kontrol && (
        <button onClick={tampilkanKontrol} aria-label="Tampilkan kontrol layar"
          className="absolute bottom-16 right-4 z-30 rounded-full border border-white/20 bg-black/40 p-3 text-white opacity-50 backdrop-blur transition hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
          <Eye size={17} />
        </button>
      )}

      {/* running text */}
      <div className="relative z-10 flex items-stretch border-t border-white/15 bg-black/40 backdrop-blur-xl">
        <span className="flex shrink-0 items-center px-3.5 text-[11px] font-extrabold uppercase tracking-[0.18em] sm:px-5 sm:text-xs"
          style={{ background: t.aksen, color: t.aksenTeks }}>Info</span>
        <div className="tv-ticker min-w-0 flex-1 py-3">
          <div className="tv-ticker-track text-sm font-bold sm:text-base">
            <span className="whitespace-nowrap pr-2">{ticker}</span>
            <span className="whitespace-nowrap pr-2" aria-hidden="true">{ticker}</span>
          </div>
        </div>
      </div>

      {/* pengumuman kilat menutupi layar */}
      {pengumuman && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm" role="alert">
          <div className="max-w-3xl text-center">
            <p className="flex items-center justify-center gap-2 text-sm font-extrabold uppercase tracking-[0.25em]" style={{ color: t.aksen }}>
              <Megaphone size={18} /> Pengumuman
            </p>
            <p className="mt-4 text-[clamp(1.8rem,6vw,3.8rem)] font-extrabold leading-tight text-white [overflow-wrap:anywhere]">{pengumuman}</p>
            <button onClick={() => setPengumuman(null)}
              className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-black">Tutup pengumuman</button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ================= MZ TV ================= */
function TvPage() {
  const [kat, setKat] = useState("Semua");
  const [pilih, setPilih] = useState(TV[0]);
  const [qTv, setQTv] = useState("");
  const mzTvList = MZ_LIST.filter((m) =>
    (m.nama + m.kota + m.wilayah).toLowerCase().includes(qTv.toLowerCase()));
  const kats = ["Semua", ...Array.from(new Set(TV.map((t) => t.kat)))];
  const list = TV.filter((t) => kat === "Semua" || t.kat === kat);
  return (
    <div className="mt-6">
      <div className="flex items-center gap-4">
        <LogoMz size={64} />
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--deep)]">MZ TV</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">Siaran Majelis Zikir BKMZ dan Majelis Zikir di seluruh sebaran.</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--deep)]">Layar TV tiap Majelis Zikir</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Setiap Majelis Zikir punya link layarnya sendiri, berisi nama, jadwal shalat kota tersebut, wirid,
          kajian, dan info MZ itu. Buka linknya di browser desktop, Android, atau TV, lalu ketuk
          <strong className="text-[var(--deep)]"> Layar Penuh</strong> di layarnya. Link layarnya adalah link aplikasi ini
          ditambah akhiran di bawah, mis. <span className="font-mono font-bold text-[var(--primary)]">#/tv/mz-bekasi</span>.
        </p>
        <div className="relative mt-4">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input value={qTv} onChange={(e) => setQTv(e.target.value)} placeholder="Cari Majelis Zikir untuk layarnya…" className={inputCls} />
        </div>
        {mzTvList.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">Majelis Zikir tidak ditemukan.</p>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mzTvList.map((m) => (
              <article key={m.id} className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="flex items-start justify-between gap-2">
                  <LogoMz size={48} />
                  <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)]">{m.wilayah}</span>
                </span>
                <h3 className="mt-3 font-extrabold text-[var(--deep)] [overflow-wrap:anywhere]">MZ TV {m.kota}</h3>
                <p className="mt-0.5 text-sm text-[var(--muted)] [overflow-wrap:anywhere]">{m.nama}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
                  <MoonStar size={13} className="shrink-0 text-[var(--primary)]" />
                  Wirid {jadwalWirid(m).map((w) => w.hari).join(" & ")}
                </p>
                <p className="mt-3 break-all rounded-lg bg-[var(--soft)] px-3 py-1.5 font-mono text-xs font-bold text-[var(--primary)]">#/tv/{m.id}</p>
                <a href={`#/tv/${m.id}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-white">
                  <MonitorPlay size={16} /> Buka Layar TV
                </a>
              </article>
            ))}
          </div>
        )}
      </section>

      <h2 className="mt-12 text-2xl font-extrabold tracking-tight text-[var(--deep)]">Program MZ TV Pusat BKMZ</h2>
      <section className="relative mt-4 overflow-hidden rounded-3xl bg-[var(--deep)] text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 opacity-20"><StarMark size={260} light /></div>
        <div className="relative flex min-h-[260px] flex-col items-start justify-end p-6 sm:p-10">
          <span className="flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Jadwal siaran
          </span>
          <h2 className="mt-3 text-[clamp(1.5rem,4vw,2.3rem)] font-extrabold leading-tight">{pilih.judul}</h2>
          <p className="mt-1 max-w-lg text-sm leading-relaxed text-[#D7E2F5]">{pilih.desc}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 text-sm font-semibold text-[#B9CBEC]">
            <span className="flex items-center gap-1"><Clock3 size={15} /> Pukul {pilih.jam}</span>
            <span>{pilih.durasi}</span>
            <span>{pilih.kat}</span>
          </p>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap gap-2">{kats.map((k) => <button key={k} onClick={() => setKat(k)} className={chip(kat === k)}>{k}</button>)}</div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <button key={p.judul} onClick={() => { setPilih(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`rounded-2xl border p-5 text-left transition ${pilih.judul === p.judul ? "border-[var(--primary)] bg-[var(--soft)]" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary-2)]"}`}>
            <span className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-white"><Play size={16} /></span>
              <span className="text-xs font-extrabold text-[var(--primary)]">{p.jam} · {p.durasi}</span>
            </span>
            <span className="mt-3 block font-extrabold leading-snug text-[var(--deep)]">{p.judul}</span>
            <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{p.desc}</span>
            <span className="mt-3 inline-block rounded-full bg-[var(--surface)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary)]">{p.kat}</span>
          </button>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]">
        <Landmark size={17} className="shrink-0 text-[var(--primary)]" />
        Setiap Majelis Zikir juga memiliki MZ TV sendiri — buka dari kartu Majelis Zikir di Dashboard.
      </p>
    </div>
  );
}
