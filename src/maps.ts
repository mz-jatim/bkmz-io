/* Pengganti @meta-ai/artifact-maps: Leaflet + OpenStreetMap.
   Tanda tangan fungsi sama dengan yang dipakai App.tsx. */
type Place = { label: string; lat: number; lng: number };
export function mapsDirectionsUrl(p: Place): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
}
declare global { interface Window { L?: any } }
function muatLeaflet(): Promise<any> {
  if (window.L) return Promise.resolve(window.L);
  return new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    js.onload = () => resolve(window.L); js.onerror = reject;
    document.head.appendChild(js);
  });
}
export function mountPlaceListMap(el: HTMLElement, opts: { places: Place[]; rows: HTMLElement[] }, onFail: () => void): { destroy: () => void } {
  let map: any = null; let hidup = true;
  muatLeaflet().then((L) => {
    if (!hidup) return;
    map = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(map);
    const bounds: [number, number][] = [];
    opts.places.forEach((p, i) => {
      bounds.push([p.lat, p.lng]);
      const icon = L.divIcon({ className: "", html: `<span class="pin" style="display:flex;align-items:center;justify-content:center;width:30px;height:30px">${i + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] });
      const marker = L.marker([p.lat, p.lng], { icon }).addTo(map).bindPopup(p.label);
      const row = opts.rows[i];
      if (row) { row.style.cursor = "pointer"; row.onclick = () => { map.setView([p.lat, p.lng], 13); marker.openPopup(); }; }
    });
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [40, 40] });
    else if (bounds.length === 1) map.setView(bounds[0], 13);
    setTimeout(() => map && map.invalidateSize(), 200);
  }).catch(() => { if (hidup) onFail(); });
  return { destroy: () => { hidup = false; if (map) map.remove(); } };
}
