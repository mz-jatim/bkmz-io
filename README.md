# Dashboard BKMZ — GitHub Pages

Struktur sama seperti aslinya. `src/server.ts` tidak dipakai (Pages hanya
statis); penggantinya `src/api.ts` (EQuran.id + jadwal Kemenag RI) dan
`src/maps.ts` (Leaflet/OpenStreetMap). URL backend GAS ada di `src/api.ts`.

## Langkah tayang
1. Tempel App.tsx asli ke `src/App.tsx`, ganti import (petunjuk di file itu).
2. Upload semua isi zip ke repo GitHub, branch `main`.
3. Settings > Pages > Source: **GitHub Actions**.
4. Situs: `https://<username>.github.io/<repo>/` — layar TV tiap MZ
   tambahkan `#/tv/mz-bekasi` dst.

Di GitHub Pages GPS tidak diblokir iframe, jadi Deteksi Lokasi berfungsi penuh.
